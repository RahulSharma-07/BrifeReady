'use client';

import { useState } from 'react';
import { FileText, Edit3, Copy, Download, Check, Plus, Trash2 } from 'lucide-react';
import type { ProjectBrief } from '@/types/project';

const TBC = ['to be confirmed', 'to be clarified', 'not specified'];
const isTBC = (v: string) => TBC.some((t) => (v ?? '').toLowerCase().includes(t));

interface Props { brief: ProjectBrief; onUpdate: (b: ProjectBrief) => void; onExportPDF?: () => void; }

const MAIN: { key: keyof ProjectBrief; label: string; type: 'text' | 'list' }[] = [
  { key: 'project_overview',    label: 'Project Overview',    type: 'text' },
  { key: 'project_objectives',  label: 'Objectives',          type: 'list' },
  { key: 'confirmed_scope',     label: 'Confirmed Scope',     type: 'list' },
  { key: 'deliverables',        label: 'Deliverables',        type: 'list' },
  { key: 'features',            label: 'Features',            type: 'list' },
  { key: 'acceptance_criteria', label: 'Acceptance Criteria', type: 'list' },
  { key: 'open_decisions',      label: 'Open Decisions',      type: 'list' },
];

const SIDE: { key: keyof ProjectBrief; label: string; type: 'text' | 'list' }[] = [
  { key: 'timeline',         label: 'Timeline',         type: 'text' },
  { key: 'constraints',      label: 'Constraints',      type: 'list' },
  { key: 'responsibilities', label: 'Responsibilities', type: 'list' },
];

export default function BriefEditor({ brief, onUpdate, onExportPDF }: Props) {
  const [editing, setEditing] = useState(false);
  const [local, setLocal] = useState<ProjectBrief>(brief);
  const [copied, setCopied] = useState(false);

  const save = () => { onUpdate(local); setEditing(false); };
  const cancel = () => { setLocal(brief); setEditing(false); };
  const copy = async () => {
    const lines = [`PROJECT BRIEF: ${brief.project_title}`, '', 'OVERVIEW', brief.project_overview, '',
      'DELIVERABLES', ...brief.deliverables.map((d) => `â€¢ ${d}`), '', 'TIMELINE', brief.timeline,
      '', 'OPEN DECISIONS', ...brief.open_decisions.map((o) => `â€¢ ${o}`)];
    await navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  const updArr = (k: keyof ProjectBrief, i: number, v: string) => {
    const a = [...(local[k] as string[])]; a[i] = v; setLocal({ ...local, [k]: a });
  };
  const addArr = (k: keyof ProjectBrief) => setLocal({ ...local, [k]: [...(local[k] as string[]), ''] });
  const delArr = (k: keyof ProjectBrief, i: number) =>
    setLocal({ ...local, [k]: (local[k] as string[]).filter((_, idx) => idx !== i) });

  const d = editing ? local : brief;

  const renderText = (k: keyof ProjectBrief, v: string) =>
    editing
      ? <textarea value={v} onChange={(e) => setLocal({ ...local, [k]: e.target.value })}
          style={{ width: '100%', border: '1px solid #E2E8E0', borderRadius: 7, padding: '8px 10px', fontSize: 13, color: '#1A2332', resize: 'none', outline: 'none', minHeight: 70, fontFamily: 'inherit', lineHeight: 1.5, background: '#FAFAFA' }} />
      : <p style={{ fontSize: 13, color: isTBC(v) ? '#D97706' : '#374151', lineHeight: 1.6, fontStyle: isTBC(v) ? 'italic' : 'normal' }}>{v}</p>;

  const renderList = (k: keyof ProjectBrief, items: string[]) => (
    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>
      {items.map((item, i) => (
        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <span style={{ color: '#27187E', fontSize: 13, marginTop: 2, flexShrink: 0 }}></span>
          {editing ? (
            <div style={{ flex: 1, display: 'flex', gap: 6 }}>
              <input value={item} onChange={(e) => updArr(k, i, e.target.value)}
                style={{ flex: 1, border: '1px solid #E2E8E0', borderRadius: 6, padding: '5px 9px', fontSize: 12, outline: 'none', fontFamily: 'inherit', background: '#FAFAFA' }} />
              <button onClick={() => delArr(k, i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF' }}><Trash2 size={12} /></button>
            </div>
          ) : (
            <span style={{ fontSize: 13, color: isTBC(item) ? '#D97706' : '#374151', fontStyle: isTBC(item) ? 'italic' : 'normal', lineHeight: 1.5 }}>{item}</span>
          )}
        </li>
      ))}
      {editing && (
        <li>
          <button onClick={() => addArr(k)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: '#27187E', display: 'flex', alignItems: 'center', gap: 4, marginLeft: 20 }}>
            <Plus size={12} /> Add item
          </button>
        </li>
      )}
    </ul>
  );

  return (
    <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E2E8E0', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid #F1F1EC', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: '#ECEAFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <FileText size={15} color="#27187E" />
          </div>
          <div style={{ minWidth: 0 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#1A2332' }}>Project Brief</p>
            <p style={{ fontSize: 11, color: '#9CA3AF' }}>{editing ? 'Editing...' : 'Generated from confirmed data only'}</p>
          </div>
        </div>
        <div className="brief-header-btns">
          {!editing ? (
            <>
              <BtnOutline onClick={copy} icon={copied ? <Check size={12} color="#10B981" /> : <Copy size={12} />}>{copied ? 'Copied!' : 'Copy'}</BtnOutline>
              {onExportPDF && <BtnOutline onClick={onExportPDF} icon={<Download size={12} />}>Export PDF</BtnOutline>}
              <BtnOutline onClick={() => { setLocal(brief); setEditing(true); }} icon={<Edit3 size={12} />}>Edit</BtnOutline>
            </>
          ) : (
            <>
              <BtnOutline onClick={cancel}>Cancel</BtnOutline>
              <BtnTeal onClick={save}>Save changes</BtnTeal>
            </>
          )}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '20px' }}>
        {/* Title */}
        <div style={{ marginBottom: 20 }}>
          {editing
            ? <input value={local.project_title} onChange={(e) => setLocal({ ...local, project_title: e.target.value })}
                style={{ fontSize: 20, fontWeight: 800, color: '#1A2332', border: 'none', borderBottom: '2px solid #27187E', paddingBottom: 4, width: '100%', outline: 'none', fontFamily: 'inherit', background: 'transparent' }} />
            : <h2 style={{ fontSize: 20, fontWeight: 800, color: '#1A2332' }}>{brief.project_title}</h2>}
        </div>

        <div className="brief-layout">
          {/* Main sections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {MAIN.map(({ key, label, type }) => (
              <div key={key as string}>
                <h4 style={{ fontSize: 11, fontWeight: 700, color: '#27187E', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 8 }}>{label}</h4>
                {type === 'text' ? renderText(key, d[key] as string) : renderList(key, d[key] as string[])}
              </div>
            ))}
          </div>

          {/* Key details sidebar */}
          <div>
            <div style={{ background: '#F9FAF8', borderRadius: 10, border: '1px solid #E2E8E0', padding: '14px', display: 'flex', flexDirection: 'column', gap: 14 }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Key Details</p>
              {SIDE.map(({ key, label, type }) => (
                <div key={key as string}>
                  <p style={{ fontSize: 11, fontWeight: 600, color: '#27187E', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 5 }}>{label}</p>
                  {type === 'text' ? (
                    editing
                      ? <textarea value={d[key] as string} onChange={(e) => setLocal({ ...local, [key]: e.target.value })}
                          style={{ width: '100%', border: '1px solid #E2E8E0', borderRadius: 6, padding: '6px 8px', fontSize: 12, resize: 'none', outline: 'none', minHeight: 48, fontFamily: 'inherit', background: '#FAFAFA' }} />
                      : <p style={{ fontSize: 12, color: isTBC(d[key] as string) ? '#D97706' : '#374151', fontStyle: isTBC(d[key] as string) ? 'italic' : 'normal' }}>{d[key] as string}</p>
                  ) : (
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {(d[key] as string[]).map((item, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                          <span style={{ color: '#27187E', fontSize: 11, flexShrink: 0 }}>+</span>
                          {editing ? (
                            <div style={{ flex: 1, display: 'flex', gap: 4 }}>
                              <input value={item} onChange={(e) => updArr(key, i, e.target.value)}
                                style={{ flex: 1, border: '1px solid #E2E8E0', borderRadius: 5, padding: '4px 7px', fontSize: 11, outline: 'none', fontFamily: 'inherit' }} />
                              <button onClick={() => delArr(key, i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF' }}><Trash2 size={11} /></button>
                            </div>
                          ) : (
                            <span style={{ fontSize: 12, color: isTBC(item) ? '#D97706' : '#374151', fontStyle: isTBC(item) ? 'italic' : 'normal' }}>{item}</span>
                          )}
                        </li>
                      ))}
                      {editing && <li><button onClick={() => addArr(key)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 11, color: '#27187E', display: 'flex', gap: 3, alignItems: 'center' }}><Plus size={11} />Add</button></li>}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BtnOutline({ onClick, icon, children }: { onClick: () => void; icon?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <button onClick={onClick} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 7, fontSize: 12, fontWeight: 500, color: '#374151', background: 'white', border: '1px solid #E2E8E0', cursor: 'pointer' }}>
      {icon}{children}
    </button>
  );
}
function BtnTeal({ onClick, children }: { onClick: () => void; children?: React.ReactNode }) {
  return (
    <button className="button-primary" onClick={onClick} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 14px', borderRadius: 7, fontSize: 12, fontWeight: 600, color: 'white', background: '#27187E', border: 'none', cursor: 'pointer' }}>
      {children}
    </button>
  );
}
