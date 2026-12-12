'use client';

import { useState } from 'react';
import { Sparkles, AlertCircle, FileText, Flag, MessageSquare, AlignLeft } from 'lucide-react';
import RequestInput from '@/components/request-input/RequestInput';
import SummaryCards from '@/components/analysis/SummaryCards';
import ConfirmedList from '@/components/analysis/ConfirmedList';
import UnclearList from '@/components/analysis/UnclearList';
import MissingList from '@/components/analysis/MissingList';
import VagueTermsList from '@/components/analysis/VagueTermsList';
import ContradictionsList from '@/components/analysis/ContradictionsList';
import BriefEditor from '@/components/brief-editor/BriefEditor';
import DeliverableChecklist from '@/components/deliverables/DeliverableChecklist';
import ClientQuestions from '@/components/client-questions/ClientQuestions';
import { useAnalysis } from '@/hooks/useAnalysis';
import { useAuth } from '@/hooks/useAuth';

type Tab = 'confirmed' | 'unclear' | 'missing' | 'vague' | 'contradictions';

const TABS: { key: Tab; label: string }[] = [
  { key: 'confirmed',      label: 'Clear' },
  { key: 'unclear',        label: 'Unclear' },
  { key: 'missing',        label: 'Missing' },
  { key: 'vague',          label: 'Vague Terms' },
  { key: 'contradictions', label: 'Contradictions' },
];

const FEATURES = [
  { icon: Flag,          title: 'Flags missing scope',      desc: 'Catches unstated deliverables and vague timelines.' },
  { icon: MessageSquare, title: 'Drafts client questions',  desc: 'Generates polite follow-ups ready to copy and send.' },
  { icon: AlignLeft,     title: 'Structures a brief',       desc: 'Turns scattered messages into a clean project spec.' },
];

export default function MainDashboard() {
  const { user } = useAuth();
  const {
    status, originalRequest, analysis, projectBrief, checklist, questions,
    error, setupRequired, analyze, generateBrief, regenerateQuestions,
    updateBrief, updateChecklist, updateQuestions, reset,
  } = useAnalysis();

  const [activeTab, setActiveTab] = useState<Tab>('confirmed');
  const [generatingBrief, setGeneratingBrief] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [regenLoading, setRegenLoading] = useState(false);

  const handleGenerateBrief = async () => {
    setGeneratingBrief(true); setBriefError(null);
    try { await generateBrief(); }
    catch (e) { setBriefError(e instanceof Error ? e.message : 'Failed'); }
    finally { setGeneratingBrief(false); }
  };

  const [saveError, setSaveError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!analysis) return;
    if (!user) {
      // Redirect to signup with return URL
      window.location.href = '/signup';
      return;
    }
    setSaving(true);
    setSaveError(null);
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          project_title: projectBrief?.project_title || 'Untitled Project',
          original_request: originalRequest,
          analysis_result: analysis,
          project_brief: projectBrief,
          deliverables: checklist,
          client_questions: questions,
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      } else {
        setSaveError(json.error || 'Failed to save project.');
      }
    } catch {
      setSaveError('Network error. Could not save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleExportPDF = async () => {
    if (!projectBrief) return;
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF(); let y = 20;
    const line = (t: string, size = 11, bold = false) => {
      doc.setFontSize(size); doc.setFont('helvetica', bold ? 'bold' : 'normal');
      const ls = doc.splitTextToSize(t, 170);
      doc.text(ls, 20, y); y += ls.length * (size * 0.5) + 4;
      if (y > 270) { doc.addPage(); y = 20; }
    };
    line(`PROJECT BRIEF: ${projectBrief.project_title}`, 16, true); y += 4;
    line('Overview', 13, true); line(projectBrief.project_overview); y += 2;
    line('Deliverables', 13, true); projectBrief.deliverables.forEach((d) => line(`â€¢ ${d}`)); y += 2;
    line('Timeline', 13, true); line(projectBrief.timeline); y += 2;
    line('Open Decisions', 13, true); projectBrief.open_decisions.forEach((o) => line(`â€¢ ${o}`));
    doc.save(`brief-${projectBrief.project_title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
  };

  const tabCounts = {
    confirmed: analysis?.confirmed.length ?? 0,
    unclear: analysis?.unclear.length ?? 0,
    missing: analysis?.missing.length ?? 0,
    vague: analysis?.vague_terms.length ?? 0,
    contradictions: analysis?.contradictions.length ?? 0,
  };

  return (
    <div style={{ padding: '24px 32px 60px', maxWidth: 740, margin: '0 auto' }}>

      {/* AI badge */}
      <div style={{ marginBottom: 18 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 12px', borderRadius: 20, background: 'rgba(13,148,136,0.09)', border: '1px solid rgba(13,148,136,0.22)', fontSize: 11, fontWeight: 600, color: '#0D9488', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          <Sparkles size={10} /> AI Clarification
        </span>
      </div>

      {/* Heading row */}
      <div style={{ position: 'relative', marginBottom: 12 }}>
        <h1 style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.18, color: '#1A2332', letterSpacing: '-0.4px', paddingRight: status === 'done' ? 180 : 0 }}>
          Paste your client&apos;s message,{' '}
          <span style={{ color: '#27187E' }}>and let AI do the clarity for you</span>
        </h1>
        {status === 'done' && (
          <div style={{ position: 'absolute', right: 0, top: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <BtnOutline onClick={handleSave} disabled={saving}>
                {saving
                  ? <SpinIcon />
                  : saved
                  ? <CheckCircle2Icon />
                  : <SaveIcon />}
                {saved ? 'Saved!' : user ? 'Save' : 'Save (Sign in)'}
              </BtnOutline>
              <BtnGhost onClick={reset}><RotateCcwIcon /> New Brief</BtnGhost>
            </div>
            {saveError && (
              <span style={{ fontSize: 11, color: '#DC2626' }}>{saveError}</span>
            )}
          </div>
        )}
      </div>

      <p style={{ fontSize: 15, color: '#4A5568', marginBottom: 28, lineHeight: 1.55, maxWidth: 560 }}>
        Spot what&apos;s unclear, what&apos;s missing, and what needs clarification before you send a quote or kick off work.
      </p>

      {/* Input */}
      <RequestInput onAnalyze={analyze} isAnalyzing={status === 'analyzing'} error={error} setupRequired={setupRequired} />

      {/* Setup */}
      {setupRequired && (
        <div id="setup" style={{ marginTop: 16, padding: '16px 20px', borderRadius: 12, background: '#FFFBEB', border: '1px solid #FDE68A' }} className="fade-up">
          <p style={{ fontSize: 13, fontWeight: 600, color: '#92400E', marginBottom: 8 }}>âš™ï¸ AI Provider Setup Required</p>
          <p style={{ fontSize: 12, color: '#78350F', marginBottom: 10, lineHeight: 1.5 }}>
            Add at least one key to <code style={{ background: '#FEF3C7', padding: '1px 6px', borderRadius: 4, fontSize: 11 }}>.env.local</code>:
          </p>
          <pre style={{ background: '#27187E', borderRadius: 8, padding: '12px 14px', fontSize: 11, color: '#5EEAD4', overflow: 'auto', lineHeight: 1.6 }}>{`GROQ_API_KEY=your_key_here    # fastest & free
GEMINI_API_KEY=your_key_here  # or use Gemini`}</pre>
          <div style={{ marginTop: 10, display: 'flex', gap: 16 }}>
            <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: '#0D9488', fontWeight: 500 }}>ðŸ”‘ Get free Groq key â†’</a>
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: '#0D9488', fontWeight: 500 }}>ðŸ”‘ Get free Gemini key â†’</a>
          </div>
        </div>
      )}

      {/* Feature highlights (before analysis) */}
      {status === 'idle' && (
        <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }} className="fade-up">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} style={{ padding: '14px 16px', background: 'white', borderRadius: 10, border: '1px solid #E8EBE6' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: '#E6F4F3', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={12} color="#0D9488" />
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#1A2332' }}>{title}</span>
              </div>
              <p style={{ fontSize: 12, color: '#6B7280', lineHeight: 1.5 }}>{desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* Analysis results */}
      {status === 'done' && analysis && (
        <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 18 }} className="fade-up">

          {/* Summary strip */}
          <div style={{ padding: '12px 16px', background: 'white', borderRadius: 10, border: '1px solid #E8EBE6', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <Sparkles size={14} color="#0D9488" style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6 }}>{analysis.summary}</p>
          </div>

          {/* Summary cards */}
          <SummaryCards analysis={analysis} activeTab={activeTab} onTabChange={(t) => setActiveTab(t as Tab)} />

          {/* Detail tabs */}
          <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E8EBE6', overflow: 'hidden' }}>
            <div style={{ display: 'flex', borderBottom: '1px solid #F1F1EC', overflowX: 'auto' }} className="scrollbar-hide">
              {TABS.map((tab) => (
                <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '11px 16px', fontSize: 13, fontWeight: 500,
                  cursor: 'pointer', background: 'transparent', border: 'none',
                  borderBottom: activeTab === tab.key ? '2px solid #0D9488' : '2px solid transparent',
                  color: activeTab === tab.key ? '#0D9488' : '#6B7280',
                  whiteSpace: 'nowrap', marginBottom: -1, flexShrink: 0,
                }}>
                  {tab.label}
                  <span style={{ fontSize: 11, fontWeight: 700, padding: '1px 7px', borderRadius: 10, background: activeTab === tab.key ? 'rgba(13,148,136,0.1)' : '#F3F4F6', color: activeTab === tab.key ? '#0D9488' : '#9CA3AF' }}>
                    {tabCounts[tab.key]}
                  </span>
                </button>
              ))}
            </div>
            <div style={{ padding: 16 }}>
              {activeTab === 'confirmed'      && <ConfirmedList items={analysis.confirmed} />}
              {activeTab === 'unclear'        && <UnclearList items={analysis.unclear} />}
              {activeTab === 'missing'        && <MissingList items={analysis.missing} />}
              {activeTab === 'vague'          && <VagueTermsList items={analysis.vague_terms} />}
              {activeTab === 'contradictions' && <ContradictionsList items={analysis.contradictions} />}
            </div>
          </div>

          {/* Generate Brief CTA */}
          {!projectBrief && (
            <div style={{ padding: '18px 20px', background: 'white', borderRadius: 12, border: '1px solid #E8EBE6', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <div style={{ width: 26, height: 26, borderRadius: 7, background: '#E6F4F3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FileText size={13} color="#0D9488" />
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#1A2332' }}>Generate Project Brief</span>
                </div>
                <p style={{ fontSize: 12, color: '#6B7280', lineHeight: 1.5 }}>Create an editable brief, checklist, and client questions from this analysis.</p>
                {briefError && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 5 }}>
                    <AlertCircle size={12} color="#DC2626" />
                    <span style={{ fontSize: 12, color: '#DC2626' }}>{briefError}</span>
                  </div>
                )}
              </div>
              <BtnTeal onClick={handleGenerateBrief} disabled={generatingBrief}>
                {generatingBrief ? <><SpinIcon /> Generating...</> : <><Sparkles size={14} /> Generate Brief</>}
              </BtnTeal>
            </div>
          )}

          {/* Brief + Checklist */}
          {projectBrief && (
            <>
              <BriefEditor brief={projectBrief} onUpdate={updateBrief} onExportPDF={handleExportPDF} />
              {checklist.length > 0 && <DeliverableChecklist items={checklist} onUpdate={updateChecklist} />}
            </>
          )}

          {/* Questions */}
          {questions.length > 0 && (
            <ClientQuestions questions={questions} onUpdate={updateQuestions}
              onRegenerate={async () => { setRegenLoading(true); await regenerateQuestions(); setRegenLoading(false); }}
              isRegenerating={regenLoading} />
          )}

          {/* Guest save nudge */}
          {!user && (
            <div style={{ padding: '16px 20px', background: 'white', borderRadius: 12, border: '1px solid #E8EBE6', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#1A2332' }}>Want to save your brief?</p>
                <p style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>Create a free account to save and revisit your project briefs.</p>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <a href="/login" style={{ display: 'inline-flex', alignItems: 'center', padding: '7px 14px', borderRadius: 8, fontSize: 12, fontWeight: 500, color: '#374151', background: 'white', border: '1px solid #E2E8E0', textDecoration: 'none' }}>Sign In</a>
                <a href="/signup" style={{ display: 'inline-flex', alignItems: 'center', padding: '7px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, color: 'white', background: '#0D9488', textDecoration: 'none' }}>Sign Up Free</a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function BtnOutline({ onClick, disabled, children }: { onClick: () => void; disabled?: boolean; children?: React.ReactNode }) {
  return <button type="button" onClick={onClick} disabled={disabled} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 7, fontSize: 12, fontWeight: 500, color: '#374151', background: 'white', border: '1px solid #E2E8E0', cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.6 : 1 }}>{children}</button>;
}
function BtnGhost({ onClick, children }: { onClick: () => void; children?: React.ReactNode }) {
  return <button type="button" onClick={onClick} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 7, fontSize: 12, fontWeight: 500, color: '#6B7280', background: 'transparent', border: 'none', cursor: 'pointer' }}>{children}</button>;
}
function BtnTeal({ onClick, disabled, children }: { onClick: () => void; disabled?: boolean; children?: React.ReactNode }) {
  return <button type="button" onClick={onClick} disabled={disabled} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '9px 18px', borderRadius: 8, fontSize: 13, fontWeight: 600, color: 'white', background: disabled ? '#9CA3AF' : '#0D9488', border: 'none', cursor: disabled ? 'default' : 'pointer', boxShadow: disabled ? 'none' : '0 1px 6px rgba(13,148,136,0.3)', whiteSpace: 'nowrap', flexShrink: 0 }}>{children}</button>;
}

function SpinIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ animation: 'spinner 0.75s linear infinite', flexShrink: 0 }}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></svg>;
}
function SaveIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>;
}
function CheckCircle2Icon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
}
function RotateCcwIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.35"/></svg>;
}

// keyframes injected globally
if (typeof document !== 'undefined') {
  const id = 'briefready-keyframes';
  if (!document.getElementById(id)) {
    const s = document.createElement('style');
    s.id = id;
    s.textContent = '@keyframes spinner { to { transform: rotate(360deg); } }';
    document.head.appendChild(s);
  }
}
