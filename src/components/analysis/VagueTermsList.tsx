'use client';

import { Eye } from 'lucide-react';
import type { VagueTerm } from '@/types/analysis';

export default function VagueTermsList({ items }: { items: VagueTerm[] }) {
  if (!items.length) return <Empty msg="No vague terms detected." />;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((item, i) => (
        <div key={i} style={{ borderRadius: 10, border: '1px solid #E9D5FF', background: '#FAF5FF', padding: '12px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <div style={{ width: 26, height: 26, borderRadius: 7, background: '#F3E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Eye size={13} color="#9333EA" />
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#1A2332' }}>&quot;{item.term}&quot;</span>
            <span style={{ fontSize: 10, background: '#E9D5FF', color: '#7C3AED', padding: '2px 8px', borderRadius: 20, fontWeight: 600 }}>vague</span>
          </div>
          <div style={{ marginLeft: 34, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Row label="In context" value={`"${item.source_phrase}"`} italic />
            <Row label="Why vague" value={item.reason} />
            <div style={{ padding: '7px 11px', borderRadius: 7, background: '#F5F3FF', border: '1px solid #C4B5FD' }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: '#7C3AED', display: 'block', marginBottom: 2 }}>Ask instead</span>
              <span style={{ fontSize: 12, color: '#374151' }}>{item.suggested_clarification}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Row({ label, value, italic }: { label: string; value: string; italic?: boolean }) {
  return (
    <div style={{ padding: '7px 10px', borderRadius: 7, background: 'white', border: '1px solid #E9D5FF' }}>
      <span style={{ fontSize: 10, fontWeight: 600, color: '#9CA3AF', display: 'block', marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{label}</span>
      <span style={{ fontSize: 12, color: '#374151', fontStyle: italic ? 'italic' : 'normal' }}>{value}</span>
    </div>
  );
}
function Empty({ msg }: { msg: string }) {
  return <div style={{ padding: 24, textAlign: 'center', fontSize: 13, color: '#9CA3AF' }}>{msg}</div>;
}
