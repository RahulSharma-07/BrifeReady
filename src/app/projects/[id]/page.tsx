'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, FileText, Loader2 } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import BriefEditor from '@/components/brief-editor/BriefEditor';
import DeliverableChecklist from '@/components/deliverables/DeliverableChecklist';
import ClientQuestions from '@/components/client-questions/ClientQuestions';
import ScopeBoundaryChecker from '@/components/scope/ScopeBoundaryChecker';
import SummaryCards from '@/components/analysis/SummaryCards';
import ConfirmedList from '@/components/analysis/ConfirmedList';
import UnclearList from '@/components/analysis/UnclearList';
import MissingList from '@/components/analysis/MissingList';
import VagueTermsList from '@/components/analysis/VagueTermsList';
import ContradictionsList from '@/components/analysis/ContradictionsList';
import { useAuth } from '@/hooks/useAuth';
import type { Project } from '@/types/project';
import type { ProjectBrief, ChecklistItem, ClientQuestionItem } from '@/types/project';

type Tab = 'confirmed' | 'unclear' | 'missing' | 'vague' | 'contradictions';

const TABS: { key: Tab; label: string }[] = [
  { key: 'confirmed',      label: 'Clear' },
  { key: 'unclear',        label: 'Unclear' },
  { key: 'missing',        label: 'Missing' },
  { key: 'vague',          label: 'Vague Terms' },
  { key: 'contradictions', label: 'Contradictions' },
];

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [project,    setProject]    = useState<Project | null>(null);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState<string | null>(null);
  const [saving,     setSaving]     = useState(false);
  const [generatingBrief, setGeneratingBrief] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [regeneratingQuestions, setRegeneratingQuestions] = useState(false);
  const [questionError, setQuestionError] = useState<string | null>(null);
  const [activeTab,  setActiveTab]  = useState<Tab>('confirmed');
  const id = params?.id as string;

  const fetchProject = useCallback(async () => {
    const res = await fetch(`/api/projects/${id}`);
    if (!res.ok) throw new Error('Project not found');
    const json = await res.json();
    return json.data as Project;
  }, [id]);

  useEffect(() => {
    if (!authLoading && !user) { router.push('/login'); return; }
    if (user && id) {
      void fetchProject()
        .then(setProject)
        .catch(() => setError('Could not load this project.'))
        .finally(() => setLoading(false));
    }
  }, [user, authLoading, id, router, fetchProject]);

  const saveChanges = async (updates: Partial<Project>) => {
    if (!project) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (res.ok) { const json = await res.json(); setProject(json.data); }
    } catch { /* silent */ }
    finally { setSaving(false); }
  };

  const generateProjectBrief = async () => {
    if (!project?.analysis_result) return;
    setGeneratingBrief(true);
    setBriefError(null);
    try {
      const generationResponse = await fetch('/api/generate-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          analysis: project.analysis_result,
          original_request: project.original_request,
        }),
      });
      const generationJson = await generationResponse.json();
      if (!generationResponse.ok || !generationJson.success) {
        throw new Error(generationJson.error ?? 'Failed to generate project brief.');
      }

      const saveResponse = await fetch(`/api/projects/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project_brief: generationJson.data }),
      });
      const saveJson = await saveResponse.json();
      if (!saveResponse.ok || !saveJson.success) {
        throw new Error(saveJson.error ?? 'Could not save the generated project brief.');
      }
      setProject(saveJson.data as Project);
    } catch (err) {
      setBriefError(err instanceof Error ? err.message : 'Failed to generate project brief.');
    } finally {
      setGeneratingBrief(false);
    }
  };

  const updateBrief      = (brief: ProjectBrief)             => { setProject((p) => p ? { ...p, project_brief: brief } : p); saveChanges({ project_brief: brief }); };
  const updateChecklist  = (deliverables: ChecklistItem[])    => { setProject((p) => p ? { ...p, deliverables } : p); saveChanges({ deliverables }); };
  const updateQuestions  = (client_questions: ClientQuestionItem[]) => { setProject((p) => p ? { ...p, client_questions } : p); saveChanges({ client_questions }); };
  const regenerateQuestions = async () => {
    if (!project?.analysis_result) return;
    setRegeneratingQuestions(true);
    setQuestionError(null);
    try {
      const res = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          confirmed: project.analysis_result.confirmed,
          unclear: project.analysis_result.unclear,
          missing: project.analysis_result.missing,
          vague_terms: project.analysis_result.vague_terms,
          deliverables: project.analysis_result.deliverables,
          original_request: project.original_request,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error ?? 'Question generation failed.');
      }
      updateQuestions(json.data);
    } catch (err) {
      setQuestionError(err instanceof Error ? err.message : 'Question generation failed.');
    } finally {
      setRegeneratingQuestions(false);
    }
  };

  const tabCounts = project?.analysis_result ? {
    confirmed:      project.analysis_result.confirmed.length,
    unclear:        project.analysis_result.unclear.length,
    missing:        project.analysis_result.missing.length,
    vague:          project.analysis_result.vague_terms?.length ?? 0,
    contradictions: project.analysis_result.contradictions?.length ?? 0,
  } : { confirmed: 0, unclear: 0, missing: 0, vague: 0, contradictions: 0 };

  /* ── Loading ───────────────────────────────────────────────── */
  if (loading || authLoading) {
    return (
      <AppShell>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '96px 0' }}>
          <SpinSvg size={22} color="#27187E" />
        </div>
      </AppShell>
    );
  }

  /* ── Error ─────────────────────────────────────────────────── */
  if (error || !project) {
    return (
      <AppShell>
        <div style={{ maxWidth: 500, margin: '0 auto', padding: '64px 24px', textAlign: 'center' }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>📄</div>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#17152F', marginBottom: 8 }}>Project not found</h2>
          <p style={{ fontSize: 13, color: '#69677D', marginBottom: 20 }}>{error ?? 'This project does not exist or you do not have access.'}</p>
          <Link href="/projects" style={{ display: 'inline-flex', alignItems: 'center', padding: '8px 18px', borderRadius: 8, border: '1px solid #E6E5F0', fontSize: 13, fontWeight: 500, color: '#17152F', textDecoration: 'none', background: 'white' }}>
            ← Back to My Briefs
          </Link>
        </div>
      </AppShell>
    );
  }

  /* ── Full detail view ──────────────────────────────────────── */
  return (
    <AppShell>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '24px 24px 72px', display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* Back + title */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <Link href="/projects" style={{ color: '#69677D', display: 'flex', alignItems: 'center', marginTop: 3, flexShrink: 0 }}>
            <ArrowLeft size={18} />
          </Link>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: '#17152F', letterSpacing: '-0.3px', marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {project.project_title}
            </h1>
            <p style={{ fontSize: 12, color: '#9898A8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {project.original_request}
            </p>
          </div>
          {saving && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#69677D', flexShrink: 0 }}>
              <SpinSvg size={12} color="#69677D" /> Saving...
            </div>
          )}
        </div>

        {/* Original request card */}
        <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E6E5F0', padding: '14px 18px' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#9898A8', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>Original Client Request</p>
          <p style={{ fontSize: 13, color: '#17152F', lineHeight: 1.6 }}>{project.original_request}</p>
        </div>

        {/* AI Analysis */}
        {project.analysis_result && (
          <>
            {/* Summary text */}
            <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E6E5F0', padding: '14px 18px', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>✨</span>
              <p style={{ fontSize: 13, color: '#17152F', lineHeight: 1.65 }}>{project.analysis_result.summary}</p>
            </div>

            {/* Summary cards */}
            <SummaryCards
              analysis={project.analysis_result}
              activeTab={activeTab}
              onTabChange={(tab) => setActiveTab(tab as Tab)}
            />

            {/* Tabs + detail */}
            <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E6E5F0', overflow: 'hidden' }}>
              {/* Tab strip */}
              <div style={{ display: 'flex', borderBottom: '1px solid #F1F1EC', overflowX: 'auto' }} className="scrollbar-hide">
                {TABS.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 5,
                      padding: '10px 14px', fontSize: 12, fontWeight: 500,
                      cursor: 'pointer', background: 'transparent', border: 'none',
                      borderBottom: activeTab === tab.key ? '2px solid #27187E' : '2px solid transparent',
                      color: activeTab === tab.key ? '#27187E' : '#69677D',
                      whiteSpace: 'nowrap', marginBottom: -1, flexShrink: 0,
                      transition: 'color 0.15s',
                    }}
                  >
                    {tab.label}
                    <span style={{
                      fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 10,
                      background: activeTab === tab.key ? 'rgba(39,24,126,0.1)' : '#F3F4F6',
                      color: activeTab === tab.key ? '#27187E' : '#9CA3AF',
                    }}>
                      {tabCounts[tab.key]}
                    </span>
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div style={{ padding: 14 }}>
                {activeTab === 'confirmed'      && <ConfirmedList      items={project.analysis_result.confirmed} />}
                {activeTab === 'unclear'        && <UnclearList        items={project.analysis_result.unclear} />}
                {activeTab === 'missing'        && <MissingList        items={project.analysis_result.missing} />}
                {activeTab === 'vague'          && <VagueTermsList     items={project.analysis_result.vague_terms ?? []} />}
                {activeTab === 'contradictions' && <ContradictionsList items={project.analysis_result.contradictions ?? []} />}
              </div>
            </div>
          </>
        )}

        {/* Project Brief */}
        {project.project_brief && (
          <BriefEditor
            brief={project.project_brief}
            onUpdate={updateBrief}
          />
        )}

        {/* Deliverables Checklist */}
        {project.deliverables && project.deliverables.length > 0 && (
          <DeliverableChecklist
            items={project.deliverables}
            onUpdate={updateChecklist}
          />
        )}

        {/* Client Questions */}
        {project.analysis_result && (
          <ClientQuestions
            questions={project.client_questions ?? []}
            onUpdate={updateQuestions}
            onRegenerate={regenerateQuestions}
            isRegenerating={regeneratingQuestions}
            regenerateError={questionError}
          />
        )}

        {project.analysis_result && (
          <ScopeBoundaryChecker
            originalRequest={project.original_request}
            analysis={project.analysis_result}
          />
        )}

        {/* Empty state when analysis exists but no brief yet */}
        {project.analysis_result && !project.project_brief && (
          <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E6E5F0', padding: '20px 24px', textAlign: 'center' }}>
            <p style={{ fontSize: 13, color: '#69677D' }}>
              No project brief was saved with this conversation. Generate one now from its saved analysis.
            </p>
            <button
              type="button"
              onClick={generateProjectBrief}
              disabled={generatingBrief}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 7, marginTop: 14, padding: '9px 16px', borderRadius: 8, border: 'none', background: '#27187E', color: 'white', fontSize: 13, fontWeight: 600, cursor: generatingBrief ? 'wait' : 'pointer', opacity: generatingBrief ? 0.7 : 1 }}
            >
              {generatingBrief
                ? <Loader2 size={14} style={{ animation: 'spinner 0.75s linear infinite' }} />
                : <FileText size={14} />}
              {generatingBrief ? 'Generating brief...' : 'Generate Project Brief'}
            </button>
            {briefError && <p role="alert" style={{ marginTop: 10, color: '#B91C1C', fontSize: 12 }}>{briefError}</p>}
          </div>
        )}
      </div>
    </AppShell>
  );
}

function SpinSvg({ size = 14, color = '#27187E' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round"
      style={{ animation: 'spin 0.75s linear infinite', flexShrink: 0 }}>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  );
}
