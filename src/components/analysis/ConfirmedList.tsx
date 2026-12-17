'use client';

import { CheckCircle2 } from 'lucide-react';
import type { ConfirmedRequirement } from '@/types/analysis';
import { getExactSourcePhrase } from '@/lib/utils';

export default function ConfirmedList({ items, originalRequest }: { items: ConfirmedRequirement[]; originalRequest: string }) {
  if (!items.length) return <Empty msg="No confirmed requirements found." />;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((item) => (
        <div key={item.id} style={{ borderRadius: 10, border: '1px solid #D1FAE5', background: '#F0FDF4', padding: '12px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, marginBottom: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle2 size={14} color="#10B981" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: '#1A2332' }}>{item.title}</span>
            </div>
            <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
              <Chip bg="#D1FAE5" color="#27187E">Confirmed</Chip>
              {item.category && <Chip bg="#F3F4F6" color="#6B7280">{item.category}</Chip>}
            </div>
          </div>
          <p style={{ fontSize: 12, color: '#374151', marginLeft: 22, lineHeight: 1.5, marginBottom: 8 }}>{item.description}</p>
          <EvidencePhrase phrase={getExactSourcePhrase(originalRequest, item.source_phrase)} />
        </div>
      ))}
    </div>
  );
}

function EvidencePhrase({ phrase }: { phrase: string | null }) {
  return (
    <div style={{ marginLeft: 22, padding: '7px 11px', borderRadius: 7, background: phrase ? '#ECFDF5' : '#FFFBEB', border: `1px solid ${phrase ? '#6EE7B7' : '#FCD34D'}` }}>
      <span style={{ fontSize: 10, fontWeight: 600, color: phrase ? '#27187E' : '#D97706', display: 'block', marginBottom: 2 }}>
        {phrase ? 'Source evidence' : 'Source evidence unavailable'}
      </span>
      <span style={{ fontSize: 12, color: '#374151', fontStyle: phrase ? 'italic' : 'normal' }}>
        {phrase ? `"${phrase}"` : 'No verified source evidence available'}
      </span>
    </div>
  );
}

function Chip({ bg, color, children }: { bg: string; color: string; children: React.ReactNode }) {
  return <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 20, background: bg, color }}>{children}</span>;
}
function Empty({ msg }: { msg: string }) {
  return <div style={{ padding: 24, textAlign: 'center', fontSize: 13, color: '#9CA3AF' }}>{msg}</div>;
}
