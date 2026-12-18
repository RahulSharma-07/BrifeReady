'use client';

import { useState, useCallback } from 'react';
import { Shield, ChevronDown, Copy, Check, AlertTriangle, AlertCircle, Info, Package, Loader2 } from 'lucide-react';
import type { ScopeCheckResult, ScopeRisk, HiddenDeliverable, RiskSeverity } from '@/types/scope';
import type { AnalysisResult } from '@/types/analysis';

interface Props {
  originalRequest: string;
  analysis: AnalysisResult;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

const SEVERITY_CONFIG: Record<RiskSeverity, { label: string; bg: string; border: string; text: string; icon: typeof AlertCircle }> = {
  high:   { label: 'High Risk',   bg: '#FEF2F2', border: '#FECACA', text: '#DC2626', icon: AlertCircle },
  medium: { label: 'Medium Risk', bg: '#FFF7ED', border: '#FED7AA', text: '#C2410C', icon: AlertTriangle },
  low:    { label: 'Low Risk',    bg: '#FFFBEB', border: '#FDE68A', text: '#D97706', icon: Info },
};

const CATEGORY_LABEL: Record<string, string> = {
  undefined_timeline:        'Undefined Timeline',
  unlimited_revisions:       'Unlimited Revisions',
  open_ended_requirement:    'Open-Ended Requirement',
  scope_expansion:           'Scope Expansion',
  hidden_deliverable_trigger:'Hidden Deliverable Trigger',
  unclear_responsibility:    'Unclear Responsibility',
};

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={handleCopy} type="button" title="Copy"
      style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 500, border: '1px solid #E6E5F0', background: 'white', color: copied ? '#23865C' : '#69677D', cursor: 'pointer', flexShrink: 0 }}>
      {copied ? <Check size={11} /> : <Copy size={11} />}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

// ── Summary bar ──────────────────────────────────────────────────────────────
function SummaryBar({ data }: { data: ScopeCheckResult }) {
  const { summary } = data;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
      {[
        { label: 'Total Risks',          value: summary.totalRisks,                     bg: '#EEECFF', text: '#27187E' },
        { label: 'High Risk',            value: summary.high,                           bg: '#FEF2F2', text: '#DC2626' },
        { label: 'Medium Risk',          value: summary.medium,                         bg: '#FFF7ED', text: '#C2410C' },
        { label: 'Low Risk',             value: summary.low,                            bg: '#FFFBEB', text: '#D97706' },
        { label: 'Hidden Deliverables',  value: summary.potentialAdditionalDeliverables, bg: '#F0FDF4', text: '#16A34A' },
      ].map(({ label, value, bg, text }) => (
        <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 8, background: bg, border: `1px solid ${bg}` }}>
          <span style={{ fontSize: 20, fontWeight: 800, color: text, lineHeight: 1 }}>{value}</span>
          <span style={{ fontSize: 11, color: '#69677D', lineHeight: 1.3 }}>{label}</span>
        </div>
      ))}
    </div>
  );
}

// ── Risk detail panel ────────────────────────────────────────────────────────
function RiskDetail({ risk }: { risk: ScopeRisk }) {
  const cfg = SEVERITY_CONFIG[risk.severity];
  const SevIcon = cfg.icon;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, animation: 'fadeIn 0.2s ease-out' }}>
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}`}</style>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 20, background: cfg.bg, border: `1px solid ${cfg.border}`, fontSize: 11, fontWeight: 700, color: cfg.text }}>
          <SevIcon size={11} /> {cfg.label}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', padding: '4px 10px', borderRadius: 20, background: '#EEECFF', border: '1px solid #D9D6FF', fontSize: 11, fontWeight: 600, color: '#27187E' }}>
          {CATEGORY_LABEL[risk.category] ?? risk.category}
        </span>
      </div>

      {/* Source quote */}
      <div style={{ background: '#F7F7FF', border: '1px solid #E6E5F0', borderRadius: 8, padding: '10px 14px' }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: '#9898A8', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.4px' }}>Original Client Statement</p>
        <p style={{ fontSize: 13, color: '#17152F', fontStyle: 'italic', lineHeight: 1.5 }}>
          &ldquo;{risk.sourceQuote}&rdquo;
        </p>
      </div>

      {/* Explanation */}
      <div style={{ background: cfg.bg, border: `1px solid ${cfg.border}`, borderRadius: 8, padding: '12px 14px' }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: cfg.text, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.4px' }}>Why This Is Risky</p>
        <p style={{ fontSize: 13, color: '#17152F', lineHeight: 1.6 }}>{risk.explanation}</p>
      </div>

      {/* Recommended boundary */}
      <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 8, padding: '12px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#16A34A', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Recommended Boundary Clause</p>
          <CopyBtn text={risk.recommendedBoundary} />
        </div>
        <p style={{ fontSize: 13, color: '#17152F', lineHeight: 1.6 }}>{risk.recommendedBoundary}</p>
      </div>

      {/* Client question */}
      <div style={{ background: '#EEECFF', border: '1px solid #D9D6FF', borderRadius: 8, padding: '12px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#27187E', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Ask Your Client</p>
          <CopyBtn text={risk.clientQuestion} />
        </div>
        <p style={{ fontSize: 13, color: '#17152F', lineHeight: 1.6 }}>&#8220;{risk.clientQuestion}&#8221;</p>
      </div>
    </div>
  );
}

// ── Hidden deliverables list ─────────────────────────────────────────────────
function HiddenDeliverablesList({ items }: { items: HiddenDeliverable[] }) {
  if (!items.length) return null;
  return (
    <div style={{ marginTop: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Package size={15} color="#27187E" />
        <span style={{ fontSize: 13, fontWeight: 700, color: '#17152F' }}>Potential Hidden Deliverables</span>
        <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 20, background: '#EEECFF', color: '#27187E' }}>{items.length}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map((hd) => (
          <div key={hd.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '10px 14px', background: 'white', border: '1px solid #E6E5F0', borderRadius: 8 }}>
            <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#FFF2D6', border: '1px solid #FDE68A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
              <span style={{ fontSize: 9, fontWeight: 800, color: '#D97706' }}>?</span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 2 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#17152F' }}>{hd.name}</span>
                <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 20, background: '#FFF2D6', color: '#D97706' }}>To be confirmed</span>
              </div>
              <p style={{ fontSize: 12, color: '#69677D', lineHeight: 1.4 }}>{hd.reason}</p>
              {hd.relatedPhrase && (
                <p style={{ fontSize: 11, color: '#9898A8', marginTop: 3 }}>
                  Related phrase: &ldquo;{hd.relatedPhrase}&rdquo;
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function ScopeBoundaryChecker({ originalRequest, analysis }: Props) {
  const [result, setResult]           = useState<ScopeCheckResult | null>(null);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState<string | null>(null);
  const [selectedRiskId, setSelectedRiskId] = useState<string>('');
  const [dropdownOpen, setDropdownOpen]     = useState(false);

  const selectedRisk = result?.risks.find((r) => r.id === selectedRiskId) ?? result?.risks[0] ?? null;

  const runCheck = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/scope-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          original_request: originalRequest,
          confirmed: analysis.confirmed,
          unclear: analysis.unclear,
          vague_terms: analysis.vague_terms,
          deliverables: analysis.deliverables,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error ?? 'Scope check failed. Please try again.');
        return;
      }
      setResult(json.data as ScopeCheckResult);
      if (json.data.risks.length > 0) {
        setSelectedRiskId(json.data.risks[0].id);
      }
    } catch {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }, [originalRequest, analysis]);

  // ── Before check ─────────────────────────────────────────────────────────
  if (!result && !loading && !error) {
    return (
      <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E6E5F0', overflow: 'hidden' }}>
        <div style={{ padding: '20px 22px', display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ width: 42, height: 42, borderRadius: 11, background: '#EEECFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Shield size={20} color="#27187E" />
          </div>
          <div style={{ flex: 1, minWidth: 220 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#17152F', marginBottom: 4 }}>Scope Boundary Checker</h3>
            <p style={{ fontSize: 13, color: '#69677D', lineHeight: 1.5 }}>
              Identify open-ended expectations and hidden deliverables that could expand your project scope. Set clear boundaries before work begins.
            </p>
          </div>
          <button onClick={runCheck} type="button"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '10px 18px', borderRadius: 8, background: '#27187E', border: 'none', fontSize: 13, fontWeight: 600, color: 'white', cursor: 'pointer', boxShadow: '0 2px 8px rgba(39,24,126,0.25)', flexShrink: 0, whiteSpace: 'nowrap' }}>
            <Shield size={14} /> Check Scope Risks
          </button>
        </div>
      </div>
    );
  }

  // ── Loading ───────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E6E5F0', padding: '28px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 42, height: 42, borderRadius: 11, background: '#EEECFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Loader2 size={20} color="#27187E" style={{ animation: 'spinner 0.75s linear infinite' }} />
          </div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#17152F', marginBottom: 2 }}>Analysing scope risks...</p>
            <p style={{ fontSize: 12, color: '#69677D' }}>AI is reviewing the client message for potential boundary issues.</p>
          </div>
        </div>
        <div style={{ marginTop: 16, height: 3, background: '#E6E5F0', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ height: '100%', background: '#27187E', borderRadius: 99, animation: 'progress-bar 8s ease-out forwards' }} />
        </div>
        <style>{`
          @keyframes spinner { to { transform: rotate(360deg); } }
          @keyframes progress-bar { 0%{width:0%} 50%{width:60%} 85%{width:88%} 100%{width:94%} }
        `}</style>
      </div>
    );
  }

  // ── Error ────────────────────────────────────────────────────────────────
  if (error) {
    return (
      <div style={{ background: 'white', borderRadius: 12, border: '1px solid #FECACA', padding: '20px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <AlertCircle size={18} color="#DC2626" style={{ flexShrink: 0, marginTop: 1 }} />
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#991B1B', marginBottom: 4 }}>Scope check failed</p>
            <p style={{ fontSize: 12, color: '#B91C1C', lineHeight: 1.4 }}>{error}</p>
          </div>
          <button onClick={runCheck} type="button"
            style={{ padding: '7px 14px', borderRadius: 7, background: '#27187E', border: 'none', fontSize: 12, fontWeight: 600, color: 'white', cursor: 'pointer', flexShrink: 0 }}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!result) return null;

  // ── No risks found ────────────────────────────────────────────────────────
  if (result.risks.length === 0 && result.hiddenDeliverables.length === 0) {
    return (
      <div style={{ background: 'white', borderRadius: 12, border: '1px solid #BBF7D0', padding: '24px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
          <div style={{ width: 42, height: 42, borderRadius: 11, background: '#F0FDF4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Shield size={20} color="#16A34A" />
          </div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#17152F', marginBottom: 4 }}>No major scope risks detected</p>
            <p style={{ fontSize: 13, color: '#69677D', lineHeight: 1.5, maxWidth: 480 }}>{result.overallAssessment}</p>
          </div>
        </div>
      </div>
    );
  }

  // ── Full results ─────────────────────────────────────────────────────────
  return (
    <div style={{ background: 'white', borderRadius: 12, border: '1px solid #E6E5F0', overflow: 'hidden' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', borderBottom: '1px solid #F1F1EC', flexWrap: 'wrap' }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: '#EEECFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Shield size={17} color="#27187E" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#17152F', marginBottom: 1 }}>Scope Boundary Checker</h3>
          <p style={{ fontSize: 11, color: '#69677D' }}>
            {result.overallAssessment}
          </p>
        </div>
        <button onClick={() => { setResult(null); setError(null); }} type="button"
          style={{ padding: '5px 12px', borderRadius: 7, background: 'transparent', border: '1px solid #E6E5F0', fontSize: 11, fontWeight: 500, color: '#69677D', cursor: 'pointer', flexShrink: 0 }}>
          Re-check
        </button>
      </div>

      <div style={{ padding: '18px 20px' }}>

        {/* Summary bar */}
        <SummaryBar data={result} />

        {/* Inspect Risk Phrase dropdown */}
        {result.risks.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: '#69677D', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>
              Inspect Risk Phrase
            </p>

            {/* Custom dropdown */}
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 8, border: '1px solid #E6E5F0', background: '#F7F7FF', cursor: 'pointer', fontSize: 13, color: '#17152F', textAlign: 'left' }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                  {selectedRisk && (
                    <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: selectedRisk.severity === 'high' ? '#DC2626' : selectedRisk.severity === 'medium' ? '#C2410C' : '#D97706', flexShrink: 0 }} />
                  )}
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {selectedRisk
                      ? `"${selectedRisk.phrase}" — ${CATEGORY_LABEL[selectedRisk.category]}`
                      : 'Select a risk phrase to inspect'}
                  </span>
                </span>
                <ChevronDown size={15} color="#69677D" style={{ flexShrink: 0, transform: dropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>

              {dropdownOpen && (
                <div style={{ position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0, background: 'white', border: '1px solid #E6E5F0', borderRadius: 8, boxShadow: '0 4px 16px rgba(0,0,0,0.08)', zIndex: 50, overflow: 'hidden' }}>
                  {result.risks.map((risk) => {
                    const isActive = risk.id === (selectedRisk?.id ?? '');
                    const dot = risk.severity === 'high' ? '#DC2626' : risk.severity === 'medium' ? '#C2410C' : '#D97706';
                    return (
                      <button
                        key={risk.id}
                        type="button"
                        onClick={() => { setSelectedRiskId(risk.id); setDropdownOpen(false); }}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', border: 'none', background: isActive ? '#EEECFF' : 'transparent', cursor: 'pointer', textAlign: 'left', borderBottom: '1px solid #F7F7FF' }}
                      >
                        <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: dot, flexShrink: 0 }} />
                        <span style={{ flex: 1, minWidth: 0 }}>
                          <span style={{ fontSize: 13, fontWeight: 600, color: '#17152F', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            &ldquo;{risk.phrase}&rdquo;
                          </span>
                          <span style={{ fontSize: 11, color: '#69677D' }}>{CATEGORY_LABEL[risk.category]}</span>
                        </span>
                        <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 20, background: SEVERITY_CONFIG[risk.severity].bg, color: SEVERITY_CONFIG[risk.severity].text, flexShrink: 0 }}>
                          {SEVERITY_CONFIG[risk.severity].label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Risk detail */}
        {selectedRisk && <RiskDetail key={selectedRisk.id} risk={selectedRisk} />}

        {/* Hidden deliverables */}
        <HiddenDeliverablesList items={result.hiddenDeliverables} />
      </div>
    </div>
  );
}
