import React, { useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Edit3,
  Database,
  Send,
  Flag,
  PauseCircle,
} from 'lucide-react';
import { ROADMAP_WORKSTREAMS } from '../data/mockData';

const ANALYTICS_PRESETS = [
  {
    q: 'Average wait time by receiver in Fort Worth',
    sql: `SELECT facility_name, ROUND(AVG(wait_minutes)) AS avg_wait_min, COUNT(*) AS reports\nFROM curated_views.facility_visits\nWHERE city = 'Fort Worth' AND report_count >= 3\nGROUP BY facility_name ORDER BY avg_wait_min DESC;`,
    explanation: 'Sysco North Texas averages 142 min across 28 verified GPS reports, while LoneStar Cold Storage #4 averages 46 min across 41 reports.',
    rows: [
      { facility: 'Sysco North Texas Distribution', wait: '142 min', reports: 28 },
      { facility: 'LoneStar Cold Storage #4', wait: '46 min', reports: 41 },
    ],
  },
  {
    q: 'Day-7 return rate: ratings & assistant users vs feed-only',
    sql: `SELECT cohort, ROUND(AVG(d7_retained)*100, 1) AS d7_return_pct, users\nFROM curated_views.retention_cohorts\nGROUP BY cohort;`,
    explanation: 'Verified drivers who opened a facility/broker profile or used the AI assistant returned at 54.2% on Day 7, compared to 19.8% for feed-only users.',
    rows: [
      { facility: 'Ratings / Assistant Users', wait: '54.2% D7 Return', reports: 412 },
      { facility: 'Feed-Only Users', wait: '19.8% D7 Return', reports: 1280 },
    ],
  },
];

export function AdminView({ queue, onDecideQueue, section = 'queue' }) {
  const subTab = section;
  const [auditLog, setAuditLog] = useState([]);
  const [askInput, setAskInput] = useState('');
  const [activeQuery, setActiveQuery] = useState(ANALYTICS_PRESETS[0]);
  const [showSql, setShowSql] = useState(false);

  const handleDecision = (item, decision) => {
    onDecideQueue(item.id, decision);
    setAuditLog((prev) => [
      {
        id: item.id,
        target: item.target,
        aiSuggested: item.aiAction,
        humanDecision: decision,
        time: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);
  };

  const handleAskData = (preset) => {
    if (preset) {
      setActiveQuery(preset);
      return;
    }
    const found = ANALYTICS_PRESETS.find((p) =>
      p.q.toLowerCase().includes(askInput.toLowerCase().slice(0, 10))
    );
    setActiveQuery(found || ANALYTICS_PRESETS[0]);
    setAskInput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {subTab === 'queue' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', background: '#141417', border: '1px solid var(--border-subtle)', padding: '10px 14px', borderRadius: 10 }}>
            <strong>Moderation Rule:</strong> AI pre-screens verification, policy, risky wording, and patterns. A negative rating or tone is never grounds for holding or rejecting a review.
          </div>

          {queue.map((item) => (
            <div key={item.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="badge badge-red">{item.type}</span>
                  <h4 style={{ fontSize: 16, fontWeight: 700 }}>{item.target}</h4>
                </div>
                <span className={`badge ${item.status === 'Pending Human' ? 'badge-amber' : 'badge-green'}`}>
                  {item.status}
                </span>
              </div>

              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>
                Submitted by: {item.submittedBy}
              </div>

              <div style={{ background: '#080000', padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)', fontSize: 13, marginBottom: 10 }}>
                "{item.snippet}"
              </div>

              <div style={{ fontSize: 12, background: 'rgba(188, 2, 2,0.08)', border: '1px solid rgba(188, 2, 2,0.25)', padding: 10, borderRadius: 8, marginBottom: 12 }}>
                <strong>AI Pre-Screen ({item.aiAction} • {item.confidence} confidence):</strong> {item.evidence}
              </div>

              {item.status === 'Pending Human' && (
                <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                  <button className="btn-primary" onClick={() => handleDecision(item, 'Approved')}>
                    <CheckCircle2 size={14} /> Approve
                  </button>
                  <button className="btn-secondary" onClick={() => handleDecision(item, 'Asked Reviewer to Edit')}>
                    <Edit3 size={14} /> Ask to Edit
                  </button>
                  <button className="btn-secondary" onClick={() => handleDecision(item, 'Rejected')}>
                    <XCircle size={14} /> Reject
                  </button>
                </div>
              )}
            </div>
          ))}

          {auditLog.length > 0 && (
            <div className="card">
              <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Logged Admin Decisions (Dispute Defense Audit)</h4>
              {auditLog.map((log, i) => (
                <div key={i} style={{ fontSize: 12, color: 'var(--text-secondary)', padding: '4px 0', borderTop: '1px solid var(--border-subtle)' }}>
                  [{log.time}] <strong>{log.target}</strong> — AI: {log.aiSuggested} → Human: <strong>{log.humanDecision}</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {subTab === 'bigquery' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>Ask the Data (Read-Only Curated BigQuery Views)</h3>
              <span className="badge badge-green">PII Excluded • Min Group ≥ 5</span>
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
              {ANALYTICS_PRESETS.map((p) => (
                <button key={p.q} className="btn-secondary" style={{ fontSize: 12 }} onClick={() => handleAskData(p)}>
                  {p.q}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                className="input-field"
                placeholder="Ask a plain-English analytics question..."
                value={askInput}
                onChange={(e) => setAskInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAskData()}
              />
              <button className="btn-primary" onClick={() => handleAskData()}>
                <Send size={14} /> Run
              </button>
            </div>
          </div>

          <div className="grid-2">
            <div className="card">
              <div style={{ fontSize: 11, fontWeight: 700, color: '#9e1b1b', marginBottom: 6 }}>PLAIN-ENGLISH ANSWER</div>
              <p style={{ fontSize: 13, marginBottom: 14 }}>{activeQuery.explanation}</p>
              <button
                className="btn-secondary"
                style={{ fontSize: 12, padding: '5px 10px', marginBottom: showSql ? 10 : 0 }}
                onClick={() => setShowSql(!showSql)}
              >
                {showSql ? 'Hide SQL' : 'View Underlying SQL'}
              </button>
              {showSql && (
                <pre style={{ background: '#080000', padding: 12, borderRadius: 8, fontSize: 11, overflowX: 'auto', color: '#9ca3af', border: '1px solid var(--border-subtle)' }}>
                  {activeQuery.sql}
                </pre>
              )}
            </div>

            <div className="card">
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10 }}>QUERY RESULT</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', textAlign: 'left' }}>
                    <th style={{ padding: '8px 4px' }}>Segment / Facility</th>
                    <th style={{ padding: '8px 4px' }}>Metric</th>
                    <th style={{ padding: '8px 4px' }}>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {activeQuery.rows.map((r) => (
                    <tr key={r.facility} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <td style={{ padding: '10px 4px', fontWeight: 600 }}>{r.facility}</td>
                      <td style={{ padding: '10px 4px', color: '#d47373' }}>{r.wait}</td>
                      <td style={{ padding: '10px 4px', color: 'var(--text-secondary)' }}>{r.reports}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function RoadmapView() {
  const weeks = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 700 }}>12-Week Utility Roadmap • 14 Workstreams, 2 Gates</h3>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
              Recruiting and ratings ship first; polls and Reels wait for the Week 8 usage & pilot review.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <span className="badge badge-blue">Gate 1: W4 Ratings Beta</span>
            <span className="badge badge-red">Gate 2: W8 Pilot Review</span>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <div style={{ minWidth: 760 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '230px repeat(12, 1fr)', gap: 4, marginBottom: 8, fontSize: 11, color: 'var(--text-muted)', fontWeight: 700 }}>
              <div>WORKSTREAM</div>
              {weeks.map((w) => (
                <div key={w} style={{ textAlign: 'center', color: w === 4 || w === 8 ? '#9e1b1b' : 'var(--text-muted)' }}>
                  W{w} {w === 4 || w === 8 ? '◆' : ''}
                </div>
              ))}
            </div>

            {ROADMAP_WORKSTREAMS.map((ws) => {
              const barColor =
                ws.category === 'Core utility'
                  ? '#5c1414'
                  : ws.category === 'AI tools'
                  ? '#9e1b1b'
                  : '#52525b';
              return (
                <div
                  key={ws.name}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '230px repeat(12, 1fr)',
                    gap: 4,
                    alignItems: 'center',
                    padding: '6px 0',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 600, paddingRight: 8 }}>{ws.name}</div>
                  {weeks.map((w) => {
                    const active = w >= ws.start && w <= ws.end;
                    return (
                      <div key={w} style={{ height: 18, display: 'flex', alignItems: 'center' }}>
                        {active && (
                          <div
                            style={{
                              width: '100%',
                              height: 14,
                              background: barColor,
                              borderRadius: w === ws.start && w === ws.end ? 6 : w === ws.start ? '6px 0 0 6px' : w === ws.end ? '0 6px 6px 0' : 0,
                              opacity: 0.9,
                            }}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Flag size={18} color="#9e1b1b" />
            <h4 style={{ fontSize: 15, fontWeight: 700 }}>Continue in Parallel (Current Scope)</h4>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Rooms revamp, Jobs, Marketplace, and Find Friends continue as scheduled alongside the utility build.
          </p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <PauseCircle size={18} color="#9e1b1b" />
            <h4 style={{ fontSize: 15, fontWeight: 700 }}>Paused Until Week 8 Review</h4>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Video rooms, Live video, music catalog, and contest mechanics (compete with larger platforms; no tangible driver benefit).
          </p>
        </div>
      </div>
    </div>
  );
}
