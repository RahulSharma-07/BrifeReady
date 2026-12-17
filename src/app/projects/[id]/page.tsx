'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import BriefEditor from '@/components/brief-editor/BriefEditor';
import DeliverableChecklist from '@/components/deliverables/DeliverableChecklist';
import ClientQuestions from '@/components/client-questions/ClientQuestions';
import SummaryCards from '@/components/analysis/SummaryCards';
import ConfirmedList from '@/components/analysis/ConfirmedList';
import UnclearList from '@/components/analysis/UnclearList';
import MissingList from '@/components/analysis/MissingList';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import type { Project } from '@/types/project';
import type { ProjectBrief, ChecklistItem, ClientQuestionItem } from '@/types/project';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'confirmed' | 'unclear' | 'missing' | 'vague' | 'contradictions'>('confirmed');

  const id = params?.id as string;

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }
    if (user && id) fetchProject();
  }, [user, authLoading, id]);

  const fetchProject = async () => {
    try {
      const res = await fetch(`/api/projects/${id}`);
      if (!res.ok) throw new Error('Project not found');
      const json = await res.json();
      setProject(json.data);
    } catch {
      setError('Could not load this project.');
    } finally {
      setLoading(false);
    }
  };

  const saveChanges = async (updates: Partial<Project>) => {
    if (!project) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        const json = await res.json();
        setProject(json.data);
      }
    } catch {
      // silent
    } finally {
      setSaving(false);
    }
  };

  const updateBrief = (brief: ProjectBrief) => {
    setProject((p) => p ? { ...p, project_brief: brief } : p);
    saveChanges({ project_brief: brief });
  };

  const updateChecklist = (deliverables: ChecklistItem[]) => {
    setProject((p) => p ? { ...p, deliverables } : p);
    saveChanges({ deliverables });
  };

  const updateQuestions = (client_questions: ClientQuestionItem[]) => {
    setProject((p) => p ? { ...p, client_questions } : p);
    saveChanges({ client_questions });
  };

  if (loading || authLoading) {
    return (
      <AppShell>
        <div className="flex justify-center py-24">
          <Loader2 className="w-6 h-6 text-[#27187E] animate-spin" />
        </div>
      </AppShell>
    );
  }

  if (error || !project) {
    return (
      <AppShell>
        <div className="workspace-theme max-w-2xl mx-auto px-4 py-16 text-center">
          <div style={{ width: 48, height: 48, margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AlertCircle size={40} color="#DC6B6B" />
          </div>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1A2332', marginBottom: 8 }}>Project not found</h2>
          <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 20 }}>{error ?? 'This project does not exist or you do not have access.'}</p>
          <Link href="/projects" style={{ display: 'inline-flex', alignItems: 'center', padding: '8px 18px', borderRadius: 8, border: '1px solid #E2E8E0', fontSize: 13, fontWeight: 500, color: '#374151', textDecoration: 'none', background: 'white' }}>
            Back to Projects
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="workspace-theme max-w-4xl mx-auto px-4 py-6 space-y-5">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link href="/projects">
            <button className="text-[#27187E]/60 hover:text-[#27187E] transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-[#27187E] truncate">{project.project_title}</h1>
            <p className="text-xs text-[#27187E]/60 mt-0.5 line-clamp-1">{project.original_request}</p>
          </div>
          {saving && (
            <div className="flex items-center gap-1.5 text-xs text-[#27187E]/60">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Saving...
            </div>
          )}
        </div>

        {/* Original request */}
        <div className="rounded-2xl bg-[#F7F7FF]/80 border border-[#27187E]/15 p-4">
          <h3 className="text-xs font-semibold text-[#27187E]/70 uppercase tracking-wider mb-2">Original Request</h3>
          <p className="text-sm text-[#27187E]/85 leading-relaxed">{project.original_request}</p>
        </div>

        {/* Summary + Analysis */}
        {project.analysis_result && (
          <>
            <div className="rounded-2xl bg-[#F7F7FF]/80 border border-[#27187E]/15 p-4">
              <p className="text-sm text-[#27187E]/85 leading-relaxed">{project.analysis_result.summary}</p>
            </div>
            <SummaryCards
              analysis={project.analysis_result}
              activeTab={activeTab}
              onTabChange={(tab) => setActiveTab(tab as typeof activeTab)}
            />
            <div className="analysis-tabs rounded-xl border border-[#E8EBE6] bg-white p-3">
              {activeTab === 'confirmed' && (
                <ConfirmedList items={project.analysis_result.confirmed} originalRequest={project.original_request} />
              )}
              {activeTab === 'unclear' && (
                <UnclearList items={project.analysis_result.unclear} originalRequest={project.original_request} />
              )}
              {activeTab === 'missing' && (
                <MissingList items={project.analysis_result.missing} />
              )}
            </div>
          </>
        )}

        {/* Brief */}
        {project.project_brief && (
          <BriefEditor
            brief={project.project_brief}
            onUpdate={updateBrief}
          />
        )}

        {/* Checklist */}
        {project.deliverables?.length > 0 && (
          <DeliverableChecklist
            items={project.deliverables}
            onUpdate={updateChecklist}
          />
        )}

        {/* Questions */}
        {project.client_questions?.length > 0 && (
          <ClientQuestions
            questions={project.client_questions}
            onUpdate={updateQuestions}
          />
        )}
      </div>
    </AppShell>
  );
}
