'use client';
'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { FileText, Plus, Trash2, Calendar, Loader2, LogIn } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import { useAuth } from '@/hooks/useAuth';
import { formatDate } from '@/lib/utils';

interface ProjectSummary { id: string; project_title: string; original_request: string; created_at: string; updated_at: string; }

export default function ProjectsPage() {
  const { user, loading: authLoading } = useAuth();
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    const res = await fetch('/api/projects');
    if (!res.ok) throw new Error('Could not load your saved briefs.');
    const j = await res.json();
    return (j.data ?? []) as ProjectSummary[];
  }, []);
  const isLoading = authLoading || (Boolean(user) && loading);

  useEffect(() => {
    if (user && !authLoading) {
      void fetchProjects()
        .then((data) => {
          setProjects(data);
          setError(null);
        })
        .catch((err: unknown) => {
          setError(err instanceof Error ? err.message : 'Could not load your saved briefs.');
        })
        .finally(() => setLoading(false));
    }
  }, [user, authLoading, fetchProjects]);

  const del = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Could not delete this brief.');
      setProjects((p) => p.filter((x) => x.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete this brief.');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <AppShell>
      <div className="page-pad" style={{ maxWidth: 760, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1A2332' }}>My Briefs</h1>
            <p style={{ fontSize: 13, color: '#6B7280', marginTop: 3 }}>Your saved project analyses</p>
          </div>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '9px 18px', borderRadius: 8, background: '#27187E', color: 'white', fontSize: 13, fontWeight: 600, textDecoration: 'none', boxShadow: '0 1px 6px rgba(39,24,126,0.3)' }}>
            <Plus size={14} /> New Brief
          </Link>
        </div>

        {isLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '64px 0' }}><Loader2 size={22} color="#27187E" style={{ animation: "spinner 0.75s linear infinite", flexShrink: 0 }} /></div>
        ) : !user ? (
          <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E2E8E0', padding: '48px 32px', textAlign: 'center' }}>
            <LogIn size={36} color="#E2E8E0" style={{ margin: '0 auto 12px' }} />
            <p style={{ fontSize: 15, fontWeight: 700, color: '#1A2332', marginBottom: 6 }}>Sign in to view your briefs</p>
            <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 20 }}>Create a free account to save and manage your project briefs.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
              <Link href="/login" style={{ padding: '8px 18px', borderRadius: 8, border: '1px solid #E2E8E0', fontSize: 13, fontWeight: 500, color: '#374151', textDecoration: 'none', background: 'white' }}>Sign In</Link>
              <Link href="/signup" style={{ padding: '8px 18px', borderRadius: 8, background: '#27187E', fontSize: 13, fontWeight: 600, color: 'white', textDecoration: 'none' }}>Sign Up Free</Link>
            </div>
          </div>
        ) : error ? (
          <p role="alert" style={{ color: '#B91C1C', fontSize: 13 }}>{error}</p>
        ) : projects.length === 0 ? (
          <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E2E8E0', padding: '48px 32px', textAlign: 'center' }}>
            <FileText size={36} color="#E2E8E0" style={{ margin: '0 auto 12px' }} />
            <p style={{ fontSize: 15, fontWeight: 700, color: '#1A2332', marginBottom: 6 }}>No saved briefs yet</p>
            <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 20 }}>Analyse a client request and save it to see it here.</p>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '9px 18px', borderRadius: 8, background: '#27187E', color: 'white', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
              <Plus size={14} /> Create Your First Brief
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {projects.map((p) => (
              <div key={p.id} style={{ background: 'white', borderRadius: 12, border: '1px solid #E2E8E0', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: '#ECEAFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FileText size={16} color="#27187E" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Link href={`/projects/${p.id}`} style={{ fontSize: 13, fontWeight: 600, color: '#1A2332', textDecoration: 'none', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {p.project_title}
                  </Link>
                  <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.original_request}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 4 }}>
                    <Calendar size={11} color="#9CA3AF" />
                    <span style={{ fontSize: 11, color: '#9CA3AF' }}>{formatDate(p.updated_at)}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 7, flexShrink: 0 }}>
                  <Link href={`/projects/${p.id}`} style={{ padding: '6px 12px', borderRadius: 7, border: '1px solid #E2E8E0', fontSize: 12, fontWeight: 500, color: '#374151', textDecoration: 'none', background: 'white' }}>View</Link>
                  <button onClick={() => del(p.id)} disabled={deleting === p.id} style={{ padding: '6px 8px', borderRadius: 7, border: '1px solid #FEE2E2', background: 'white', cursor: 'pointer', color: '#DC2626', display: 'flex', alignItems: 'center' }}>
                    {deleting === p.id ? <Loader2 size={13} style={{ animation: "spinner 0.75s linear infinite", flexShrink: 0 }} /> : <Trash2 size={13} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
