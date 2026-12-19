'use client';

import { useState } from 'react';
import { MessageSquare, Copy, Check, Trash2, RefreshCw, Edit3 } from 'lucide-react';
import type { ClientQuestionItem } from '@/types/project';

const P_STYLE: Record<string, { dot: string; badge: string; badgeText: string }> = {
  high:   { dot: '#EF4444', badge: '#FEF2F2', badgeText: '#DC2626' },
  medium: { dot: '#F59E0B', badge: '#FFFBEB', badgeText: '#D97706' },
  low:    { dot: '#3B82F6', badge: '#EFF6FF', badgeText: '#2563EB' },
};

interface Props {
  questions: ClientQuestionItem[];
  onUpdate: (q: ClientQuestionItem[]) => void;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
  regenerateError?: string | null;
}

export default function ClientQuestions({ questions, onUpdate, onRegenerate, isRegenerating, regenerateError }: Props) {
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const sorted = [...questions].sort((a, b) => ({ high: 0, medium: 1, low: 2 }[a.priority] - { high: 0, medium: 1, low: 2 }[b.priority]));

  const copyAll = async () => {
    const text = sorted.map((q, i) => `${i + 1}. ${q.question}`).join('\n');
    await navigator.clipboard.writeText(text);
    setCopiedAll(true); setTimeout(() => setCopiedAll(false), 2000);
  };

  const copyAsMessage = async () => {
    const lines = ['Hi! Before we start, I have a few quick questions:', '', ...sorted.map((q, i) => `${i + 1}. ${q.question}`), '', 'Thanks!'];
    await navigator.clipboard.writeText(lines.join('\n'));
    setCopiedAll(true); setTimeout(() => setCopiedAll(false), 2000);
  };

  const copyOne = async (q: ClientQuestionItem) => {
    await navigator.clipboard.writeText(q.question);
    setCopiedId(q.id); setTimeout(() => setCopiedId(null), 2000);
  };

  const saveEdit = (id: string) => {
    onUpdate(questions.map((q) => q.id === id ? { ...q, question: editText } : q));
    setEditingId(null);
  };

  return (
    <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E2E8E0', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid #F1F1EC', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MessageSquare size={15} color="#6B7280" />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#1A2332' }}>Questions to Ask</p>
            <p style={{ fontSize: 11, color: '#9CA3AF' }}>{questions.length} project-specific questions for your client</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 7 }}>
          {onRegenerate && (
            <Btn onClick={onRegenerate} disabled={isRegenerating} icon={<RefreshCw size={12} style={isRegenerating ? { animation: 'spinner 0.75s linear infinite' } : {}} />}>
              {questions.length ? 'Regenerate 6-7' : 'Generate 6-7'}
            </Btn>
          )}
          <Btn onClick={copyAsMessage} icon={<MessageSquare size={12} />}>As message</Btn>
          <BtnTeal onClick={copyAll} icon={copiedAll ? <Check size={12} /> : <Copy size={12} />}>Copy All</BtnTeal>
        </div>
      </div>

      {/* List */}
      <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {regenerateError && <p role="alert" style={{ fontSize: 12, color: '#DC2626', padding: '4px 2px' }}>{regenerateError}</p>}
        {!questions.length && (
          <p style={{ fontSize: 13, color: '#69677D', padding: '10px 4px' }}>
            Generate 6-7 tailored questions to clarify this project with your client.
          </p>
        )}
        {sorted.map((q, i) => {
          const ps = P_STYLE[q.priority];
          return (
            <div key={q.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, border: '1px solid #F1F1EC', background: '#FAFAFA' }}>
              {/* Number */}
              <div style={{ width: 24, height: 24, borderRadius: '50%', background: ps.badge, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: ps.badgeText }}>{i + 1}</span>
              </div>

              {/* Text */}
              {editingId === q.id ? (
                <div style={{ flex: 1, display: 'flex', gap: 7 }}>
                  <input value={editText} onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(q.id); if (e.key === 'Escape') setEditingId(null); }}
                    autoFocus
                    style={{ flex: 1, border: '1px solid #27187E', borderRadius: 7, padding: '5px 10px', fontSize: 13, outline: 'none', fontFamily: 'inherit' }} />
                  <button onClick={() => saveEdit(q.id)} style={{ padding: '5px 10px', borderRadius: 7, background: '#27187E', border: 'none', fontSize: 12, fontWeight: 600, color: 'white', cursor: 'pointer' }}>Save</button>
                  <button onClick={() => setEditingId(null)} style={{ padding: '5px 10px', borderRadius: 7, background: 'white', border: '1px solid #E2E8E0', fontSize: 12, cursor: 'pointer' }}>Cancel</button>
                </div>
              ) : (
                <span style={{ flex: 1, fontSize: 13, color: '#1A2332', lineHeight: 1.5 }}>{q.question}</span>
              )}

              {/* Priority + actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 20, background: ps.badge, color: ps.badgeText, textTransform: 'capitalize' }}>{q.priority}</span>
                <button onClick={() => { setEditingId(q.id); setEditText(q.question); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', display: 'flex', padding: 3 }}><Edit3 size={12} /></button>
                <button onClick={() => copyOne(q)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', display: 'flex', padding: 3 }}>
                  {copiedId === q.id ? <Check size={12} color="#10B981" /> : <Copy size={12} />}
                </button>
                <button onClick={() => onUpdate(questions.filter((x) => x.id !== q.id))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', display: 'flex', padding: 3 }}><Trash2 size={12} /></button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Btn({ onClick, icon, children, disabled }: { onClick: () => void; icon?: React.ReactNode; children?: React.ReactNode; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 7, fontSize: 12, fontWeight: 500, color: '#374151', background: 'white', border: '1px solid #E2E8E0', cursor: disabled ? 'wait' : 'pointer', opacity: disabled ? 0.65 : 1 }}>
      {icon}{children}
    </button>
  );
}
function BtnTeal({ onClick, icon, children }: { onClick: () => void; icon?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <button onClick={onClick} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 7, fontSize: 12, fontWeight: 600, color: 'white', background: '#27187E', border: 'none', cursor: 'pointer' }}>
      {icon}{children}
    </button>
  );
}
