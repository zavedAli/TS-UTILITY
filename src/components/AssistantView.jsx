import React, { useState } from 'react';
import { Bot, Send, Calculator, ShieldAlert, FileQuestion } from 'lucide-react';

const PRESET_ANSWERS = [
  {
    q: 'Is Summit Horizon Freight safe?',
    a: 'Summit Horizon Freight Inc (MC-912044 / DOT-3401192) has ACTIVE FMCSA authority, but 19 verified carrier reports show an average of 47 days to pay and 3 payment risk flags (late pay / chargebacks). Overall rating: 2.6 / 5.',
    source: 'FMCSA Public Data + 19 Verified Carrier Reports',
  },
  {
    q: "What's the wait at Sysco Fort Worth?",
    a: 'Sysco North Texas Distribution (Fort Worth, TX) averages 2h 22m (142 minutes) dock wait across 28 GPS-verified Arrived/Left reports. Only 32% of polled drivers rated the wait fair. Lumper required ($185). Related Q&A thread: "Sysco Fort Worth Dock B — overnight staging allowed again?"',
    source: '28 Verified Driver GPS Reports + Q&A Communities',
  },
  {
    q: 'Can you give me tax advice on per diem deductions?',
    a: 'I cannot provide legal, tax, or medical advice. Please consult a qualified trucking CPA or tax professional for IRS per-diem eligibility.',
    source: 'Guardrail Policy (Routed to Professional)',
  },
];

export default function AssistantView() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Ask me about broker safety, receiver wait times, detention math, or run a quick load profit / cost-per-mile calculation.',
      source: 'TruckerSocial AI v2 • Grounded in FMCSA & Verified Reports',
    },
  ]);
  const [input, setInput] = useState('');
  const [backlog, setBacklog] = useState([]);

  // Calculator state
  const [miles, setMiles] = useState(850);
  const [rate, setRate] = useState(2150);
  const [fuelPrice, setFuelPrice] = useState(3.85);
  const [mpg, setMpg] = useState(6.8);
  const [fixedCpm, setFixedCpm] = useState(0.78);

  const fuelCost = (miles / mpg) * fuelPrice;
  const fixedCost = miles * fixedCpm;
  const totalCost = fuelCost + fixedCost;
  const netProfit = rate - totalCost;
  const trueCpm = totalCost / (miles || 1);

  const handleAsk = (questionText) => {
    const q = (questionText || input).trim();
    if (!q) return;

    const match = PRESET_ANSWERS.find((p) =>
      q.toLowerCase().includes(p.q.toLowerCase().slice(0, 12))
    );

    const reply = match
      ? { role: 'assistant', text: match.a, source: match.source }
      : {
          role: 'assistant',
          text: `Data is thin or outside current verified profiles for "${q}". I will not guess. I have logged this question to the feature backlog.`,
          source: 'Unanswered Question Logged',
          logged: true,
        };

    if (!match) {
      setBacklog((b) => [...b, q]);
    }

    setMessages((m) => [...m, { role: 'user', text: q }, reply]);
    if (!questionText) setInput('');
  };

  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      {/* Chat Assistant */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Bot size={20} color="#9e1b1b" />
            <h3 style={{ fontSize: 17, fontWeight: 700 }}>Driver & Carrier AI Assistant</h3>
          </div>
          <span className="badge badge-red">AI Labeled • Cited</span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {PRESET_ANSWERS.map((p) => (
            <button
              key={p.q}
              className="btn-secondary"
              style={{ fontSize: 11, padding: '6px 10px' }}
              onClick={() => handleAsk(p.q)}
            >
              {p.q}
            </button>
          ))}
        </div>

        <div style={{ background: '#080000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 14, minHeight: 280, maxHeight: 360, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '88%',
                background: m.role === 'user' ? '#9e1b1b' : '#18181d',
                border: m.role === 'user' ? 'none' : '1px solid var(--border-strong)',
                padding: '10px 13px',
                borderRadius: 10,
                fontSize: 13,
              }}
            >
              <div>{m.text}</div>
              {m.source && (
                <div style={{ fontSize: 10, color: '#9ca3af', marginTop: 6, borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 4 }}>
                  Source: {m.source}
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <input
            className="input-field"
            placeholder="Ask about a broker, receiver wait time, or pay math..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          />
          <button className="btn-primary" onClick={() => handleAsk()}>
            <Send size={15} />
          </button>
        </div>

        <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <ShieldAlert size={13} color="#d47373" /> Guardrail: No legal, tax, or medical advice. Every data answer cites FMCSA or report count.
        </div>

        {backlog.length > 0 && (
          <div style={{ fontSize: 12, background: '#080000', padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontWeight: 700, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
              <FileQuestion size={13} color="#9e1b1b" /> Logged to Feature Backlog ({backlog.length})
            </div>
            {backlog.map((b, idx) => (
              <div key={idx} style={{ color: 'var(--text-secondary)' }}>• {b}</div>
            ))}
          </div>
        )}
      </div>

      {/* v1 Load Profit & Cost Per Mile Calculator */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Calculator size={20} color="#9e1b1b" />
          <h3 style={{ fontSize: 17, fontWeight: 700 }}>Load Profit & Cost-Per-Mile Calculator</h3>
        </div>

        <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Loaded + Deadhead Miles</label>
            <input type="number" className="input-field" value={miles} onChange={(e) => setMiles(Number(e.target.value))} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Linehaul Rate ($)</label>
            <input type="number" className="input-field" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Diesel Price ($/gal)</label>
            <input type="number" step="0.05" className="input-field" value={fuelPrice} onChange={(e) => setFuelPrice(Number(e.target.value))} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Truck MPG</label>
            <input type="number" step="0.1" className="input-field" value={mpg} onChange={(e) => setMpg(Number(e.target.value))} />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Fixed + Maintenance CPM ($/mi)</label>
            <input type="number" step="0.02" className="input-field" value={fixedCpm} onChange={(e) => setFixedCpm(Number(e.target.value))} />
          </div>
        </div>

        <div style={{ background: '#080000', border: '1px solid var(--border-subtle)', borderRadius: 12, padding: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 12 }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>EST. FUEL COST</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>${fuelCost.toFixed(2)}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>ALL-IN COST / MILE</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>${trueCpm.toFixed(2)}/mi</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>RATE / MILE</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>${(rate / (miles || 1)).toFixed(2)}/mi</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>EST. NET LOAD PROFIT</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: netProfit >= 0 ? '#d47373' : '#9e1b1b' }}>
              ${netProfit.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
