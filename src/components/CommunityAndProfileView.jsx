import React, { useState } from 'react';
import {
  MessageSquare,
  ThumbsUp,
  Award,
  Gift,
  ShieldCheck,
  Eye,
  EyeOff,
  FileCheck,
  AlertCircle,
  Plus,
} from 'lucide-react';
import { QA_THREADS, PRIZE_CATALOG } from '../data/mockData';
import {
  MugIllustration,
  HeadsetIllustration,
  FuelCreditIllustration,
  DriverAvatar,
} from './Illustrations';

const PRIZE_ART = {
  'pr-1': MugIllustration,
  'pr-2': HeadsetIllustration,
  'pr-3': FuelCreditIllustration,
};

const COMMUNITIES = ['All', 'Owner-Operators', 'New CDL', 'Reefer', 'Flatbed', 'Dry Van', 'Women Truckers', 'Pay and Settlements'];

export function QAView() {
  const [selectedComm, setSelectedComm] = useState('All');
  const [threads, setThreads] = useState(
    QA_THREADS.map((t) => ({
      ...t,
      comments: [
        { author: 'Verified driver', time: '1h ago', text: t.preview },
      ],
    }))
  );
  const [openThreadId, setOpenThreadId] = useState(QA_THREADS[0].id);
  const [replyText, setReplyText] = useState('');
  const [newTitle, setNewTitle] = useState('');

  const filtered = selectedComm === 'All' ? threads : threads.filter((t) => t.community === selectedComm);

  const handleUpvote = (id) => {
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, upvotes: t.upvotes + 1 } : t)));
  };

  const handlePost = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const id = `qa-${Date.now()}`;
    setThreads((prev) => [
      {
        id,
        community: selectedComm === 'All' ? 'Reefer' : selectedComm,
        title: newTitle,
        author: 'Verified driver',
        replies: 0,
        upvotes: 1,
        linkedEntity: null,
        timeAgo: 'Just now',
        preview: 'No replies yet — be the first driver to answer.',
        comments: [],
      },
      ...prev,
    ]);
    setOpenThreadId(id);
    setNewTitle('');
  };

  const handleReplySubmit = (e, threadId) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              replies: t.replies + 1,
              comments: [...(t.comments || []), { author: 'Verified driver (You)', time: 'Just now', text: replyText }],
            }
          : t
      )
    );
    setReplyText('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {COMMUNITIES.map((c) => (
          <button
            key={c}
            className={`pill-btn ${selectedComm === c ? 'active' : ''}`}
            style={{ background: selectedComm === c ? 'var(--accent-red)' : 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
            onClick={() => setSelectedComm(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <form onSubmit={handlePost} className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <input
          className="input-field"
          style={{ flex: '1 1 200px' }}
          placeholder="Ask a question..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button type="submit" className="btn-primary">
          <Plus size={15} /> Post Question
        </button>
      </form>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map((t) => {
          const isOpen = openThreadId === t.id;
          return (
            <div key={t.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => setOpenThreadId(isOpen ? null : t.id)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                    <span className="badge badge-red">{t.community}</span>
                    {t.linkedEntity && <span className="badge badge-blue">Linked: {t.linkedEntity}</span>}
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.author} • {t.timeAgo}</span>
                  </div>
                  <h4 style={{ fontSize: 16, fontWeight: 600 }}>{t.title}</h4>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6 }}>{t.preview}</p>
                </div>
                <button className="btn-secondary" style={{ minWidth: 74, justifyContent: 'center' }} onClick={() => handleUpvote(t.id)}>
                  <ThumbsUp size={14} color="#9e1b1b" /> {t.upvotes}
                </button>
              </div>

              <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                  style={{ color: 'var(--text-secondary)', fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 5 }}
                  onClick={() => setOpenThreadId(isOpen ? null : t.id)}
                >
                  <MessageSquare size={13} /> {t.replies} replies · {isOpen ? 'Hide replies' : 'View & reply'}
                </button>
              </div>

              {isOpen && (
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {(t.comments || []).map((c, idx) => (
                    <div key={idx} style={{ background: '#000000', padding: '10px 12px', borderRadius: 8, fontSize: 13 }}>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 3 }}>
                        <strong style={{ color: 'var(--text-secondary)' }}>{c.author}</strong> · {c.time}
                      </div>
                      <div>{c.text}</div>
                    </div>
                  ))}
                  <form onSubmit={(e) => handleReplySubmit(e, t.id)} style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                    <input
                      className="input-field"
                      placeholder="Write a reply..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                    />
                    <button type="submit" className="btn-primary">Reply</button>
                  </form>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PointsView({ pointsBalance, pendingPoints, ledger, onRedeem }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="grid-3">
        <div className="card">
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>AVAILABLE POINTS</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#d47373', marginTop: 4 }}>{pointsBalance} pts</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Earned for verified reports, never rating direction</div>
        </div>
        <div className="card">
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>PENDING HOLD (FRAUD CHECK)</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#d47373', marginTop: 4 }}>{pendingPoints} pts</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Reversed if report is removed</div>
        </div>
        <div className="card">
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>EARNING RULES</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 6, lineHeight: 1.6 }}>
            Facility Report: <strong>+15</strong> • Broker Rating: <strong>+20</strong><br />
            Verified Poll: <strong>+3</strong> • Community Poll: <strong>+1</strong>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Gift size={18} color="#9e1b1b" />
          <h3 style={{ fontSize: 17, fontWeight: 700 }}>Prize Catalog (v1 Admin-Approved Fulfillment)</h3>
        </div>
        <div className="grid-3">
          {PRIZE_CATALOG.map((p) => {
            const canRedeem = pointsBalance >= p.points;
            const Art = PRIZE_ART[p.id];
            return (
              <div key={p.id} style={{ background: '#080000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
                <div>
                  {Art && <div style={{ marginBottom: 10 }}><Art /></div>}
                  <span className="badge badge-outline" style={{ marginBottom: 8 }}>{p.tier}</span>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{p.name}</div>
                  <div style={{ fontSize: 13, color: '#9e1b1b', fontWeight: 700, marginTop: 4 }}>{p.points} points</div>
                </div>
                <button
                  className={canRedeem ? 'btn-primary' : 'btn-secondary'}
                  disabled={!canRedeem}
                  style={{ opacity: canRedeem ? 1 : 0.5, justifyContent: 'center' }}
                  onClick={() => onRedeem(p)}
                >
                  {canRedeem ? 'Redeem Prize' : `Need ${p.points - pointsBalance} more pts`}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Award size={18} color="#9e1b1b" />
          <h3 style={{ fontSize: 17, fontWeight: 700 }}>Points Ledger</h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', textAlign: 'left' }}>
                <th style={{ padding: '8px 4px' }}>Event</th>
                <th style={{ padding: '8px 4px' }}>Points</th>
                <th style={{ padding: '8px 4px' }}>Status</th>
                <th style={{ padding: '8px 4px' }}>Time</th>
                <th style={{ padding: '8px 4px' }}>Reason</th>
              </tr>
            </thead>
            <tbody>
              {ledger.map((row) => (
                <tr key={row.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '10px 4px', fontWeight: 600 }}>{row.event}</td>
                  <td style={{ padding: '10px 4px', color: row.points > 0 ? '#d47373' : '#9e1b1b', fontWeight: 700 }}>
                    {row.points > 0 ? `+${row.points}` : row.points}
                  </td>
                  <td style={{ padding: '10px 4px' }}>
                    <span className={`badge ${row.status.includes('Approved') ? 'badge-green' : 'badge-amber'}`}>{row.status}</span>
                  </td>
                  <td style={{ padding: '10px 4px', color: 'var(--text-secondary)' }}>{row.time}</td>
                  <td style={{ padding: '10px 4px', color: 'var(--text-secondary)' }}>{row.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function ProfileView({ driver }) {
  const [searchable, setSearchable] = useState(driver.searchableOptIn);
  const [hideContact, setHideContact] = useState(driver.hideContactUntilConnect);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <DriverAvatar />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span className="badge badge-green"><ShieldCheck size={12} /> Stripe Identity CDL Verified</span>
                <span className="badge badge-blue">{driver.cdlClass} • {driver.state}</span>
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 700 }}>{driver.name}</h2>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                {driver.experienceYears} yrs experience • {driver.equipment.join(' / ')} • {driver.payPreference}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button
              className={searchable ? 'btn-primary' : 'btn-secondary'}
              onClick={() => setSearchable(!searchable)}
            >
              {searchable ? <Eye size={15} /> : <EyeOff size={15} />}
              {searchable ? 'Searchable by Verified Carriers: ON' : 'Searchable by Carriers: OFF'}
            </button>
            <button
              className="btn-secondary"
              style={{ fontSize: 12 }}
              onClick={() => setHideContact(!hideContact)}
            >
              {hideContact ? 'Last name & phone hidden until connect' : 'Contact visible to matched carriers'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>Endorsements & Preferences</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {driver.endorsements.map((e) => (
              <span key={e} className="badge badge-red">{e}</span>
            ))}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            <div><strong>Preferred Lanes:</strong> {driver.preferredLanes.join(', ')}</div>
            <div><strong>Home Time:</strong> {driver.homeTimePref}</div>
            <div><strong>Availability:</strong> {driver.availability}</div>
            <div><strong>Privacy Guardrail:</strong> No SSN or Date of Birth stored or shown.</div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>Uploaded Documents (AI-Extracted)</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {driver.documents.map((d) => (
              <div key={d.id} style={{ background: '#080000', border: '1px solid var(--border-subtle)', borderRadius: 8, padding: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <FileCheck size={14} color="#d47373" /> {d.name}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2 }}>{d.status}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: d.alert ? '#d47373' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    {d.alert && <AlertCircle size={12} />} Exp: {d.expiry}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
