'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, AlertCircle, FileText, Flag, MessageSquare, AlignLeft, Check, ClipboardPenLine, ScanSearch, ListChecks, Download } from 'lucide-react';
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
import ScopeBoundaryChecker from '@/components/scope/ScopeBoundaryChecker';
import { useAnalysis } from '@/hooks/useAnalysis';
import { useAuth } from '@/hooks/useAuth';

type Tab = 'confirmed' | 'unclear' | 'missing' | 'vague' | 'contradictions';

const TABS: { key: Tab; label: string }[] = [
  { key: 'confirmed',      label: 'Clear' },
  { key: 'unclear',        label: 'Unclear' },
  { key: 'missing',        label: 'Missing' },
  { key: 'vague',          label: 'Vague' },
  { key: 'contradictions', label: 'Conflicts' },
];

const FEATURES = [
  { icon: Flag,          title: 'Flags missing scope',     desc: 'Catches unstated deliverables and vague timelines.' },
  { icon: MessageSquare, title: 'Drafts client questions', desc: 'Generates polite follow-ups ready to copy and send.' },
  { icon: AlignLeft,     title: 'Structures a brief',      desc: 'Turns scattered messages into a clean project spec.' },
];

const WORKFLOW = [
  { title: 'Enter Client Request', icon: ClipboardPenLine },
  { title: 'Analyze Requirements', icon: ScanSearch },
  { title: 'Review Confirmed, Unclear and Missing Requirements', icon: ListChecks },
  { title: 'Generate Project Brief', icon: FileText },
  { title: 'Review, Save and Export', icon: Download },
];

export default function MainDashboard({ initialText }: { initialText?: string }) {
  const router = useRouter();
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
  const [saveError, setSaveError] = useState<string | null>(null);
  const [regenLoading, setRegenLoading] = useState(false);
  const [questionsError, setQuestionsError] = useState<string | null>(null);
  const activeStage = status === 'idle' ? 0
    : status === 'analyzing' || status === 'error' ? 1
      : generatingBrief || briefError ? 3
        : projectBrief ? 4 : 2;

  const handleGenerateBrief = async () => {
    setGeneratingBrief(true); setBriefError(null);
    try { await generateBrief(); }
    catch (e) { setBriefError(e instanceof Error ? e.message : 'Failed'); }
    finally { setGeneratingBrief(false); }
  };

  const handleRegenerateQuestions = async () => {
    setRegenLoading(true);
    setQuestionsError(null);
    try { await regenerateQuestions(); }
    catch (e) { setQuestionsError(e instanceof Error ? e.message : 'Question generation failed.'); }
    finally { setRegenLoading(false); }
  };

  const handleSave = async () => {
    if (!analysis) return;
    if (!user) { router.push('/signup'); return; }
    setSaving(true); setSaveError(null);

    // Derive a meaningful title: use brief title > first confirmed > first word of request
    const smartTitle = projectBrief?.project_title
      || (analysis.confirmed[0]?.title
          ? `${analysis.confirmed[0].title} Project`
          : originalRequest.trim().split(/\s+/).slice(0, 6).join(' ') + '…');

    try {
      const res = await fetch('/api/projects', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin',
        body: JSON.stringify({
          project_title: smartTitle,
          original_request: originalRequest,
          analysis_result: analysis,
          project_brief: projectBrief,
          deliverables: checklist,
          client_questions: questions,
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) { setSaved(true); setTimeout(() => setSaved(false), 3000); }
      else { setSaveError(json.error || 'Failed to save.'); }
    } catch { setSaveError('Network error.'); } finally { setSaving(false); }
  };

  const handleExportPDF = async () => {
    if (!projectBrief) return;
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF(); let y = 20;
    const line = (t: string, size = 11, bold = false) => {
      doc.setFontSize(size); doc.setFont('helvetica', bold ? 'bold' : 'normal');
      const ls = doc.splitTextToSize(t, 170); doc.text(ls, 20, y);
      y += ls.length * (size * 0.5) + 4; if (y > 270) { doc.addPage(); y = 20; }
    };
    line(`PROJECT BRIEF: ${projectBrief.project_title}`, 16, true); y += 4;
    line('Overview', 13, true); line(projectBrief.project_overview); y += 2;
    line('Deliverables', 13, true); projectBrief.deliverables.forEach((d) => line(`• ${d}`)); y += 2;
    line('Timeline', 13, true); line(projectBrief.timeline); y += 2;
    line('Open Decisions', 13, true); projectBrief.open_decisions.forEach((o) => line(`• ${o}`));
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
    <div className="page-pad dashboard-page">

      {/* ── Header ──────────────────────────────────────── */}
      <header className="dashboard-hero">
        <div className="dashboard-heading">
          <div style={{ marginBottom: 12 }}>
            <span className="dashboard-eyebrow">
              <Sparkles size={12} /> BriefReady workspace
            </span>
          </div>
          <h1 className="page-title">
            Turn client requests into <span className="heading-accent">clear project briefs.</span>
          </h1>
          <p className="dashboard-intro">
            Start by pasting the client&apos;s message. Review what&apos;s clear, what needs clarification, and shape it into a brief you can confidently share.
          </p>

          {status === 'done' && (
            <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
              <BtnOutline onClick={handleSave} disabled={saving}>
                {saving ? <SpinIcon /> : saved ? <CheckIcon /> : <SaveIcon />}
                {saved ? 'Saved!' : user ? 'Save' : 'Save (Sign in)'}
              </BtnOutline>
              <BtnGhost onClick={reset}><RotateIcon /> New Brief</BtnGhost>
              {saveError && <span style={{ fontSize: 11, color: '#DC2626', alignSelf: 'center' }}>{saveError}</span>}
            </div>
          )}
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-orb-scene">
            <span className="hero-orbit hero-orbit-back" />
            <span className="hero-orbit hero-orbit-front" />
            <div className="hero-orb">
              <span className="hero-orb-core" />
              <span className="hero-orb-glint" />
            </div>
            <div className="hero-glass-card hero-signal-card">
              <span className="hero-card-kicker"><Sparkles size={12} /> Requirement signal</span>
              <span className="hero-card-title">Clarity, taking shape</span>
              <span className="hero-signal-bars"><i /><i /><i /><i /><i /><i /><i /></span>
              <span className="hero-card-caption">From scattered notes to a shared plan</span>
            </div>
            <div className="hero-glass-card hero-note-card">
              <span className="hero-note-icon"><Check size={12} /></span>
              <span><strong>Scope, in focus</strong><small>Every detail has a place</small></span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Input ───────────────────────────────────────── */}
      <RequestInput onAnalyze={analyze} isAnalyzing={status === 'analyzing'} error={error} setupRequired={setupRequired} initialText={initialText} />

      <section className="workflow-section" aria-labelledby="workflow-title">
        <div className="workflow-heading">
          <div>
            <p className="workflow-kicker">Your workflow</p>
            <h2 id="workflow-title">From first message to ready-to-share brief</h2>
          </div>
          <p>Each step builds on the client&apos;s original request.</p>
        </div>
        <ol className="workflow-steps">
          {WORKFLOW.map(({ title, icon: Icon }, index) => {
            const complete = index < activeStage;
            const current = index === activeStage;
            return (
              <li key={title} className={`workflow-step${complete ? ' is-complete' : ''}${current ? ' is-current' : ''}`} aria-current={current ? 'step' : undefined}>
                <span className="workflow-marker" aria-hidden="true">
                  {complete ? <Check size={15} strokeWidth={2.5} /> : <Icon size={15} strokeWidth={1.8} />}
                </span>
                <span className="workflow-number">0{index + 1}</span>
                <span className="workflow-label">{title}</span>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ── Setup notice ────────────────────────────────── */}
      {setupRequired && (
        <div id="setup" style={{ marginTop: 16, padding: '16px 20px', borderRadius: 12, background: '#FFFBEB', border: '1px solid #FDE68A' }} className="fade-up">
          <p style={{ fontSize: 13, fontWeight: 600, color: '#92400E', marginBottom: 8 }}>⚙️ AI Provider Setup Required</p>
          <p style={{ fontSize: 12, color: '#78350F', marginBottom: 10, lineHeight: 1.5 }}>
            Add at least one key to <code style={{ background: '#FEF3C7', padding: '1px 6px', borderRadius: 4, fontSize: 11 }}>.env.local</code>:
          </p>
          <pre style={{ background: '#14243A', borderRadius: 8, padding: '12px 14px', fontSize: 11, color: '#A5B4FC', overflow: 'auto', lineHeight: 1.6 }}>{`GROQ_API_KEY=your_key_here\nGEMINI_API_KEY=your_key_here`}</pre>
          <div style={{ marginTop: 10, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: '#27187E', fontWeight: 500 }}>🔑 Get free Groq key →</a>
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: '#27187E', fontWeight: 500 }}>🔑 Get free Gemini key →</a>
          </div>
        </div>
      )}

      {/* ── Feature highlights ──────────────────────────── */}
      {status === 'idle' && (
        <div className="feature-cards fade-up">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="feature-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                <div style={{ width: 26, height: 26, borderRadius: 7, background: '#ECEAFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={13} color="#27187E" />
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#1A2332' }}>{title}</span>
              </div>
              <p style={{ fontSize: 12, color: '#6B7280', lineHeight: 1.5 }}>{desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* ── Analysis results ────────────────────────────── */}
      {status === 'done' && analysis && (
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16 }} className="fade-up">

          {/* Summary */}
          <div style={{ padding: '12px 16px', background: 'white', borderRadius: 10, border: '1px solid #E8EBE6', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <Sparkles size={14} color="#27187E" style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6 }}>{analysis.summary}</p>
          </div>

          {/* Summary cards */}
          <SummaryCards analysis={analysis} activeTab={activeTab} onTabChange={(t) => setActiveTab(t as Tab)} />

          {/* Detail tabs */}
          <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E8EBE6', overflow: 'hidden' }}>
            <div style={{ display: 'flex', borderBottom: '1px solid #F1F1EC', overflowX: 'auto' }} className="scrollbar-hide">
              {TABS.map((tab) => (
                <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '10px 14px', fontSize: 12, fontWeight: 500, cursor: 'pointer', background: 'transparent', border: 'none', borderBottom: activeTab === tab.key ? '2px solid #27187E' : '2px solid transparent', color: activeTab === tab.key ? '#27187E' : '#6B7280', whiteSpace: 'nowrap', marginBottom: -1, flexShrink: 0, transition: 'color 0.15s' }}>
                  {tab.label}
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 10, background: activeTab === tab.key ? 'rgba(39,24,126,0.1)' : '#F3F4F6', color: activeTab === tab.key ? '#27187E' : '#9CA3AF' }}>
                    {tabCounts[tab.key]}
                  </span>
                </button>
              ))}
            </div>
            <div style={{ padding: 14 }}>
              {activeTab === 'confirmed'      && <ConfirmedList items={analysis.confirmed} />}
              {activeTab === 'unclear'        && <UnclearList items={analysis.unclear} />}
              {activeTab === 'missing'        && <MissingList items={analysis.missing} />}
              {activeTab === 'vague'          && <VagueTermsList items={analysis.vague_terms} />}
              {activeTab === 'contradictions' && <ContradictionsList items={analysis.contradictions} />}
            </div>
          </div>

          {/* Generate Brief CTA */}
          {!projectBrief && (
            <div style={{ padding: '16px 18px', background: 'white', borderRadius: 12, border: '1px solid #E8EBE6', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
                  <div style={{ width: 26, height: 26, borderRadius: 7, background: '#ECEAFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FileText size={13} color="#27187E" />
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#1A2332' }}>Generate Project Brief</span>
                </div>
                <p style={{ fontSize: 12, color: '#6B7280', lineHeight: 1.5 }}>Create an editable brief, checklist, and client questions from this analysis.</p>
                {briefError && <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 5 }}><AlertCircle size={12} color="#DC2626" /><span style={{ fontSize: 12, color: '#DC2626' }}>{briefError}</span></div>}
              </div>
              <BtnPersian onClick={handleGenerateBrief} disabled={generatingBrief}>
                {generatingBrief ? <><SpinIcon color="white" /> Generating...</> : <><Sparkles size={14} /> Generate Brief</>}
              </BtnPersian>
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
          {analysis && (
            <ClientQuestions questions={questions} onUpdate={updateQuestions}
              onRegenerate={handleRegenerateQuestions}
              isRegenerating={regenLoading}
              regenerateError={questionsError} />
          )}

          {/* Scope Boundary Checker */}
          <ScopeBoundaryChecker originalRequest={originalRequest} analysis={analysis} />

          {/* Guest save nudge */}
          {!user && (
            <div style={{ padding: '14px 18px', background: 'white', borderRadius: 12, border: '1px solid #E8EBE6', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#1A2332' }}>Want to save your brief?</p>
                <p style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>Create a free account to save and revisit your project briefs.</p>
              </div>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <a href="/login" style={{ display: 'inline-flex', alignItems: 'center', padding: '7px 14px', borderRadius: 8, fontSize: 12, fontWeight: 500, color: '#374151', background: 'white', border: '1px solid #E2E8E0', textDecoration: 'none' }}>Sign In</a>
                <a href="/signup" style={{ display: 'inline-flex', alignItems: 'center', padding: '7px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, color: 'white', background: '#27187E', textDecoration: 'none' }}>Sign Up Free</a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function BtnOutline({ onClick, disabled, children }: { onClick: () => void; disabled?: boolean; children?: React.ReactNode }) {
  return <button type="button" onClick={onClick} disabled={disabled} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '7px 13px', borderRadius: 7, fontSize: 12, fontWeight: 500, color: '#374151', background: 'white', border: '1px solid #E2E8E0', cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.6 : 1 }}>{children}</button>;
}
function BtnGhost({ onClick, children }: { onClick: () => void; children?: React.ReactNode }) {
  return <button type="button" onClick={onClick} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '7px 12px', borderRadius: 7, fontSize: 12, fontWeight: 500, color: '#6B7280', background: 'transparent', border: 'none', cursor: 'pointer' }}>{children}</button>;
}
function BtnPersian({ onClick, disabled, children }: { onClick: () => void; disabled?: boolean; children?: React.ReactNode }) {
  return <button type="button" onClick={onClick} disabled={disabled} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '9px 18px', borderRadius: 8, fontSize: 13, fontWeight: 600, color: 'white', background: disabled ? '#9CA3AF' : '#27187E', border: 'none', cursor: disabled ? 'default' : 'pointer', boxShadow: disabled ? 'none' : '0 2px 8px rgba(39,24,126,0.3)', whiteSpace: 'nowrap', flexShrink: 0 }}>{children}</button>;
}
function SpinIcon({ color = 'currentColor' }: { color?: string }) {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" style={{ animation: 'spinner 0.75s linear infinite', flexShrink: 0 }}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></svg>;
}
function SaveIcon() { return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>; }
function CheckIcon() { return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>; }
function RotateIcon() { return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.35"/></svg>; }
