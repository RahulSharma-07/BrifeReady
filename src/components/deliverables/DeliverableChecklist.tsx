'use client';

import { useState } from 'react';
import { CheckSquare, Square, Plus, Trash2, Copy, Check } from 'lucide-react';
import type { ChecklistItem } from '@/types/project';
import { generateId } from '@/lib/utils';

interface Props { items: ChecklistItem[]; onUpdate: (i: ChecklistItem[]) => void; }

export default function DeliverableChecklist({ items, onUpdate }: Props) {
  const [copied, setCopied] = useState(false);
  const [newItem, setNewItem] = useState('');

  const toggle = (id: string) => onUpdate(items.map((i) => i.id === id ? { ...i, checked: !i.checked } : i));
  const del = (id: string) => onUpdate(items.filter((i) => i.id !== id));
  const add = () => {
    if (!newItem.trim()) return;
    onUpdate([...items, { id: generateId('chk'), title: newItem.trim(), description: '', status: 'to_be_confirmed', related_requirement_ids: [], checked: false }]);
    setNewItem('');
  };
  const copy = async () => {
    await navigator.clipboard.writeText(items.map((i) => `[${i.checked ? 'x' : ' '}] ${i.title}`).join('\n'));
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  const done = items.filter((i) => i.checked).length;

  return (
    <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E2E8E0', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid #F1F1EC' }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#1A2332' }}>Deliverables Checklist</p>
          <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 1 }}>{done}/{items.length} complete</p>
        </div>
        <button onClick={copy} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 7, fontSize: 12, fontWeight: 500, color: '#374151', background: 'white', border: '1px solid #E2E8E0', cursor: 'pointer' }}>
          {copied ? <Check size={12} color="#10B981" /> : <Copy size={12} />}{copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {items.length > 0 && (
        <div style={{ padding: '10px 18px 2px' }}>
          <div style={{ height: 3, background: '#F1F1EC', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: '#27187E', borderRadius: 99, width: `${(done / items.length) * 100}%`, transition: 'width 0.4s' }} />
          </div>
        </div>
      )}

      <div style={{ padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {items.map((item) => (
          <div key={item.id} onClick={() => toggle(item.id)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 10px', borderRadius: 8, cursor: 'pointer', background: item.checked ? '#F0FDF4' : '#FAFAFA', border: `1px solid ${item.checked ? '#D1FAE5' : '#F1F1EC'}`, transition: 'all 0.15s' }}>
            <div style={{ flexShrink: 0 }}>
              {item.checked ? <CheckSquare size={15} color="#10B981" /> : <Square size={15} color="#9CA3AF" />}
            </div>
            <span style={{ flex: 1, fontSize: 13, color: item.checked ? '#6B7280' : '#1A2332', textDecoration: item.checked ? 'line-through' : 'none' }}>{item.title}</span>
            <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 20, background: item.status === 'confirmed' ? '#ECFDF5' : '#FEF3C7', color: item.status === 'confirmed' ? '#27187E' : '#D97706' }}>
              {item.status === 'confirmed' ? 'Confirmed' : 'TBC'}
            </span>
            <button onClick={(e) => { e.stopPropagation(); del(item.id); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#D1D5DB', display: 'flex', padding: 2 }}>
              <Trash2 size={12} />
            </button>
          </div>
        ))}

        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
          <input value={newItem} onChange={(e) => setNewItem(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()}
            placeholder="Add a deliverable..."
            style={{ flex: 1, border: '1px solid #E2E8E0', borderRadius: 8, padding: '8px 12px', fontSize: 13, outline: 'none', fontFamily: 'inherit', color: '#1A2332', background: '#FAFAFA' }} />
          <button className="button-primary" onClick={add} disabled={!newItem.trim()} style={{ padding: '8px 14px', borderRadius: 8, background: newItem.trim() ? '#27187E' : '#E2E8E0', border: 'none', cursor: newItem.trim() ? 'pointer' : 'default', color: newItem.trim() ? 'white' : '#9CA3AF', display: 'flex', alignItems: 'center' }}>
            <Plus size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
