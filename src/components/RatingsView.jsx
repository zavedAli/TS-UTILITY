import React, { useState } from 'react';
import {
  Search,
  Star,
  MapPin,
  ShieldCheck,
  AlertTriangle,
  Building2,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Globe,
} from 'lucide-react';
import { FACILITIES, BROKERS } from '../data/mockData';

export default function RatingsView() {
  const [subTab, setSubTab] = useState('facilities'); // facilities | brokers
  const [query, setQuery] = useState('');
  const [localFacilities, setLocalFacilities] = useState(FACILITIES);
  const [selectedFacId, setSelectedFacId] = useState(FACILITIES[0].id);
  const [selectedBrkId, setSelectedBrkId] = useState(BROKERS[0].id);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState('');

  const filteredFacilities = localFacilities.filter(
    (f) =>
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.address.toLowerCase().includes(query.toLowerCase())
  );

  const filteredBrokers = BROKERS.filter(
    (b) =>
      b.name.toLowerCase().includes(query.toLowerCase()) ||
      b.mc.toLowerCase().includes(query.toLowerCase()) ||
      b.dot.toLowerCase().includes(query.toLowerCase())
  );

  const activeFac =
    filteredFacilities.find((f) => f.id === selectedFacId) || filteredFacilities[0];
  const activeBrk =
    filteredBrokers.find((b) => b.id === selectedBrkId) || filteredBrokers[0];

  const handlePostReply = (facId) => {
    if (!replyText.trim()) return;
    setLocalFacilities((prev) =>
      prev.map((f) => {
        if (f.id !== facId) return f;
        const updatedReviews = f.reviews.map((r, idx) =>
          idx === 0 ? { ...r, companyReply: `Response from ${f.name}: ${replyText}` } : r
        );
        return { ...f, claimed: true, reviews: updatedReviews };
      })
    );
    setReplyText('');
    setReplyOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Top Switcher & Search */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div className="pill-switcher">
          <button
            className={`pill-btn ${subTab === 'facilities' ? 'active' : ''}`}
            onClick={() => setSubTab('facilities')}
          >
            <Building2 size={14} /> Facilities (Shippers & Receivers)
          </button>
          <button
            className={`pill-btn ${subTab === 'brokers' ? 'active' : ''}`}
            onClick={() => setSubTab('brokers')}
          >
            <ShieldCheck size={14} /> Brokers (FMCSA)
          </button>
        </div>

        <div style={{ position: 'relative', flex: '1 1 240px', width: '100%' }}>
          <Search size={15} color="#9e1b1b" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            className="input-field"
            style={{ paddingLeft: 36 }}
            placeholder={subTab === 'facilities' ? 'Search shipper, receiver, city...' : 'Search broker, MC #, DOT #...'}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Master-Detail Split */}
      {subTab === 'facilities' && (
        <div className="split-layout">
          <div className="master-list">
            {filteredFacilities.map((fac) => (
              <button
                key={fac.id}
                className={`master-item ${activeFac?.id === fac.id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedFacId(fac.id);
                  setReplyOpen(false);
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: 'var(--accent-red)', fontWeight: 600 }}>{fac.type}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{fac.reportCount} reports</span>
                </div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{fac.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                  {fac.address.split(',').slice(1).join(',').trim()}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, fontSize: 12 }}>
                  {fac.reportCount >= 3 ? (
                    <span style={{ color: fac.avgWaitMinutes > 120 ? '#9e1b1b' : '#d47373', fontWeight: 600 }}>
                      {Math.floor(fac.avgWaitMinutes / 60)}h {fac.avgWaitMinutes % 60}m avg wait
                    </span>
                  ) : (
                    <span style={{ color: '#d47373' }}>Hidden (&lt;3 reports)</span>
                  )}
                  {fac.rating && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                      <Star size={12} fill="#d47373" color="#d47373" /> {fac.rating}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>

          {activeFac && (
            <div className="detail-pane" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                    <span className="badge badge-red">{activeFac.type}</span>
                    <span className="badge badge-outline">{activeFac.appointmentType}</span>
                    {activeFac.claimed ? (
                      <span className="badge badge-green">Claimed • {activeFac.replyRate} reply rate</span>
                    ) : (
                      <span className="badge badge-amber">Unclaimed</span>
                    )}
                  </div>
                  <h2 style={{ fontSize: 20, fontWeight: 700 }}>{activeFac.name}</h2>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                    <MapPin size={13} color="#9e1b1b" style={{ display: 'inline', marginRight: 5, verticalAlign: '-2px' }} />
                    {activeFac.address} • Dock hours: {activeFac.dockHours}
                  </div>
                </div>

                <div style={{ textAlign: 'right', background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: '10px 14px' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>AVERAGE WAIT</div>
                  {activeFac.reportCount >= 3 ? (
                    <div style={{ fontSize: 20, fontWeight: 700, color: activeFac.avgWaitMinutes > 120 ? '#9e1b1b' : '#d47373' }}>
                      {Math.floor(activeFac.avgWaitMinutes / 60)}h {activeFac.avgWaitMinutes % 60}m
                    </div>
                  ) : (
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#d47373', marginTop: 4 }}>
                      Needs {3 - activeFac.reportCount} more report
                    </div>
                  )}
                </div>
              </div>

              <div className="grid-2" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 14 }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>AMENITIES</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 12 }}>
                    {[
                      ['Restrooms', activeFac.amenities.restrooms],
                      ['Overnight Parking', activeFac.amenities.overnightParking],
                      ['Lounge', activeFac.amenities.lounge],
                      ['Scale', activeFac.amenities.scale],
                    ].map(([label, ok]) => (
                      <span key={label} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: ok ? '#d47373' : '#71717a' }}>
                        {ok ? <CheckCircle2 size={13} /> : <XCircle size={13} />} {label}
                      </span>
                    ))}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 6 }}>
                    Lumper: {activeFac.amenities.lumperRequired ? activeFac.amenities.lumperFee : 'None'}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>NEARBY PARKING (~10 MI)</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, color: 'var(--text-secondary)' }}>
                    {activeFac.nearbyParking.map((p) => (
                      <span key={p.name}>{p.name} ({p.distance})</span>
                    ))}
                  </div>
                </div>
              </div>

              {activeFac.pollResults.count >= 5 && (
                <div style={{ background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 12 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>
                    VERIFIED VISIT POLL ({activeFac.pollResults.count} RESPONSES)
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, fontSize: 13 }}>
                    <span>Wait fair: <strong>{activeFac.pollResults.waitFair}%</strong></span>
                    <span>Treated respectfully: <strong>{activeFac.pollResults.treatedRespectfully}%</strong></span>
                    <span>Restrooms & parking: <strong>{activeFac.pollResults.restroomsAndParking}%</strong></span>
                  </div>
                </div>
              )}

              {activeFac.reviews.length > 0 && (
                <div style={{ background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>
                    <span><strong>{activeFac.reviews[0].author}</strong> • {activeFac.reviews[0].waitTime}</span>
                    {activeFac.reviews[0].rewarded && <span className="badge badge-outline">Submitted for rewards</span>}
                  </div>
                  <p style={{ fontSize: 13 }}>{activeFac.reviews[0].summary}</p>
                  {activeFac.reviews[0].companyReply && (
                    <div style={{ marginTop: 10, padding: 10, background: 'rgba(188, 2, 2,0.08)', borderLeft: '3px solid #5c1414', borderRadius: 6, fontSize: 12 }}>
                      <MessageSquare size={12} style={{ display: 'inline', marginRight: 5 }} />
                      {activeFac.reviews[0].companyReply}
                    </div>
                  )}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                {replyOpen ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, width: '100%' }}>
                    <input
                      className="input-field"
                      placeholder="Write official company reply (no promotions or contact info)..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                    />
                    <button className="btn-primary" onClick={() => handlePostReply(activeFac.id)}>Post</button>
                    <button className="btn-secondary" onClick={() => setReplyOpen(false)}>Cancel</button>
                  </div>
                ) : (
                  <button className="btn-secondary" onClick={() => setReplyOpen(true)}>
                    {activeFac.claimed ? 'Post Company Reply' : 'Claim Profile (MC/DOT)'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {subTab === 'brokers' && (
        <div className="split-layout">
          <div className="master-list">
            {filteredBrokers.map((brk) => (
              <button
                key={brk.id}
                className={`master-item ${activeBrk?.id === brk.id ? 'active' : ''}`}
                onClick={() => setSelectedBrkId(brk.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: '#d47373', fontWeight: 600 }}>FMCSA {brk.authorityStatus}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{brk.reportCount} reports</span>
                </div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{brk.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                  {brk.mc} • {brk.dot}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12 }}>
                  <span>{brk.daysToPay} days to pay</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    <Star size={12} fill="#d47373" color="#d47373" /> {brk.rating}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {activeBrk && (
            <div className="detail-pane" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                    <span className="badge badge-green">FMCSA {activeBrk.authorityStatus}</span>
                    {activeBrk.paymentRiskFlags > 0 && (
                      <span className="badge badge-red">
                        <AlertTriangle size={12} /> {activeBrk.paymentRiskFlags} Payment Risk Flags
                      </span>
                    )}
                  </div>
                  <h2 style={{ fontSize: 20, fontWeight: 700 }}>{activeBrk.name}</h2>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                    {activeBrk.mc} • {activeBrk.dot} • {activeBrk.address}
                  </div>
                </div>

                <div style={{ textAlign: 'right', background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: '10px 14px' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>AVG DAYS TO PAY</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: activeBrk.daysToPay > 35 ? '#9e1b1b' : '#d47373' }}>
                    {activeBrk.daysToPay} days
                  </div>
                </div>
              </div>

              <div style={{ background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 14, fontSize: 13 }}>
                <div><strong>Bond & Insurance:</strong> {activeBrk.bondInsurance}</div>
                <div style={{ marginTop: 6 }}><strong>Quick-Pay Fee:</strong> {activeBrk.quickPayFee}</div>
                <div style={{ marginTop: 6 }}><strong>Profile Status:</strong> {activeBrk.claimed ? `Claimed (${activeBrk.replyRate} reply rate)` : 'Unclaimed'}</div>
              </div>

              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>CARRIER-REPORTED PRACTICE TAGS</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {activeBrk.tags.map((t) => (
                    <span
                      key={t}
                      className={`badge ${t.includes('Late') || t.includes('Double') || t.includes('Chargeback') ? 'badge-red' : 'badge-outline'}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
