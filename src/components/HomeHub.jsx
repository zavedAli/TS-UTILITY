import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  DollarSign,
} from 'lucide-react';
import { FACILITIES, BROKERS } from '../data/mockData';
import { RouteRigIllustration } from './Illustrations';

export default function HomeHub({
  driver,
  pointsBalance,
  pendingPoints,
  onAwardPoints,
  setActiveTab,
}) {
  const [step, setStep] = useState(1);
  const [selectedFacilityId, setSelectedFacilityId] = useState(FACILITIES[0].id);
  const [selectedBrokerId, setSelectedBrokerId] = useState(BROKERS[0].id);

  const [visitState, setVisitState] = useState('idle');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [pollAnswers, setPollAnswers] = useState({ waitFair: '', respectful: '', amenities: '' });
  const [brokerLogged, setBrokerLogged] = useState(false);

  const [miles, setMiles] = useState(850);
  const [rate, setRate] = useState(2150);

  useEffect(() => {
    if (visitState !== 'arrived') return;
    const timer = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [visitState]);

  const fac = FACILITIES.find((f) => f.id === selectedFacilityId) || FACILITIES[0];
  const brk = BROKERS.find((b) => b.id === selectedBrokerId) || BROKERS[0];

  const handleArrive = () => {
    setElapsedSec(0);
    setVisitState('arrived');
  };

  const handleLeft = () => {
    setVisitState('poll');
  };

  const handleSubmitPoll = (e) => {
    e.preventDefault();
    onAwardPoints(`Dock Check-In (${fac.name})`, 18, 'Verified arrival & departure');
    setVisitState('done');
  };

  const handleBrokerLog = () => {
    setBrokerLogged(true);
    onAwardPoints(`Load Confirmed (${brk.name})`, 20, 'Confirmed broker load');
  };

  const steps = [
    { num: 1, title: 'Check the load', sub: 'Wait times & pay speed' },
    { num: 2, title: 'At the dock', sub: 'Tap Arrived & Left' },
    { num: 3, title: 'Confirm broker', sub: 'Log load & earn points' },
    { num: 4, title: 'Trip math', sub: 'Check your rate per mile' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Simple 4-step bar */}
      <div className="journey-rail">
        {steps.map((s) => (
          <button
            key={s.num}
            className={`journey-step ${step === s.num ? 'active' : ''}`}
            onClick={() => setStep(s.num)}
          >
            <div className="journey-step-num">STEP {s.num}</div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{s.title}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s.sub}</div>
          </button>
        ))}
      </div>

      <div className="split-layout" style={{ gridTemplateColumns: '1fr 320px' }}>
        <div className="detail-pane">
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>Check a warehouse and broker first</h2>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                  Pick where you're heading and who you're hauling for to see real driver wait times and pay speed.
                </p>
              </div>

              <div className="grid-2">
                <div>
                  <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
                    Warehouse / Receiver
                  </label>
                  <select
                    className="input-field"
                    value={selectedFacilityId}
                    onChange={(e) => {
                      setSelectedFacilityId(e.target.value);
                      setVisitState('idle');
                    }}
                  >
                    {FACILITIES.map((f) => (
                      <option key={f.id} value={f.id}>{f.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
                    Broker
                  </label>
                  <select
                    className="input-field"
                    value={selectedBrokerId}
                    onChange={(e) => {
                      setSelectedBrokerId(e.target.value);
                      setBrokerLogged(false);
                    }}
                  >
                    {BROKERS.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid-2">
                <div style={{ background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Typical Dock Wait</div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{fac.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6 }}>
                    {fac.reportCount >= 3 ? (
                      <>Usually takes <strong style={{ color: fac.avgWaitMinutes > 120 ? '#9e1b1b' : '#d47373' }}>{Math.floor(fac.avgWaitMinutes / 60)}h {fac.avgWaitMinutes % 60}m</strong> ({fac.reportCount} drivers)</>
                    ) : (
                      <span style={{ color: '#d47373' }}>Not enough reports yet ({fac.reportCount} of 3)</span>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                    Overnight parking: {fac.amenities.overnightParking ? 'Yes' : 'No'} • Lumper: {fac.amenities.lumperRequired ? fac.amenities.lumperFee : 'None'}
                  </div>
                </div>

                <div style={{ background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Broker Pay Speed</div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{brk.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6 }}>
                    Authority: <strong style={{ color: '#d47373' }}>{brk.authorityStatus}</strong> • Pays in {brk.daysToPay} days avg
                  </div>
                  <div style={{ fontSize: 12, color: brk.paymentRiskFlags > 0 ? '#9e1b1b' : 'var(--text-secondary)', marginTop: 4 }}>
                    {brk.paymentRiskFlags > 0 ? `${brk.paymentRiskFlags} late-pay warnings` : 'No late-pay warnings'}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 4 }}>
                <button className="btn-secondary" onClick={() => setActiveTab('ratings')}>
                  See Full Details
                </button>
                <button className="btn-primary" onClick={() => setStep(2)}>
                  Next: Check In at Dock <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>Check in at {fac.name}</h2>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                  Tap "I Arrived" when you get to the gate, and "I Left" when you pull out. Answer 3 quick questions to earn +18 points.
                </p>
              </div>

              {visitState === 'idle' && (
                <div style={{ background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{fac.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                      <MapPin size={13} color="#9e1b1b" style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
                      Location verified at this facility
                    </div>
                  </div>
                  <button className="btn-primary" onClick={handleArrive}>I Arrived</button>
                </div>
              )}

              {visitState === 'arrived' && (
                <div style={{ background: '#000000', border: '1px solid var(--accent-red)', borderRadius: 10, padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Time at dock</div>
                    <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>
                      <Clock size={17} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} />
                      {Math.floor(elapsedSec / 60)}m {elapsedSec % 60}s
                    </div>
                  </div>
                  <button className="btn-primary" onClick={handleLeft}>I Left — Rate Visit</button>
                </div>
              )}

              {visitState === 'poll' && (
                <form onSubmit={handleSubmitPoll} style={{ background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ fontWeight: 600 }}>3 quick questions about your stop (+18 pts)</div>
                  {[
                    ['waitFair', '1. Was the wait fair?'],
                    ['respectful', '2. Did staff treat you respectfully?'],
                    ['amenities', '3. Were restrooms and parking available?'],
                  ].map(([key, label]) => (
                    <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 13 }}>{label}</span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {['Yes', 'No'].map((v) => (
                          <button
                            type="button"
                            key={v}
                            onClick={() => setPollAnswers({ ...pollAnswers, [key]: v })}
                            className={pollAnswers[key] === v ? 'badge badge-red' : 'badge badge-outline'}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-end' }}>
                    Save & Earn +18 Points
                  </button>
                </form>
              )}

              {visitState === 'done' && (
                <div style={{ background: '#000000', border: '1px solid var(--border-strong)', borderRadius: 10, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#d47373', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <CheckCircle2 size={16} /> Thanks! +18 points added to your account.
                  </span>
                  <button className="btn-primary" onClick={() => setStep(3)}>
                    Next: Confirm Broker <ArrowRight size={14} />
                  </button>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 4 }}>
                <button className="btn-secondary" onClick={() => setStep(1)}>Back</button>
                <button className="btn-secondary" onClick={() => setStep(3)}>Skip</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>Confirm your broker load</h2>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                  Let us know you hauled for {brk.name} to earn +20 points and help other drivers see real pay times.
                </p>
              </div>

              <div style={{ background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{brk.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                    {brk.mc} • Pays in ~{brk.daysToPay} days
                  </div>
                </div>
                {brokerLogged ? (
                  <span className="badge badge-green">Confirmed (+20 pts)</span>
                ) : (
                  <button className="btn-primary" onClick={handleBrokerLog}>
                    I hauled for this broker (+20 pts)
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 4 }}>
                <button className="btn-secondary" onClick={() => setStep(2)}>Back</button>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn-secondary" onClick={() => setActiveTab('points')}>See Rewards</button>
                  <button className="btn-primary" onClick={() => setStep(4)}>Next: Trip Math <ArrowRight size={14} /></button>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 600 }}>Quick trip math</h2>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                  Enter miles and rate to see what the load pays per mile.
                </p>
              </div>

              <div className="grid-2">
                <div>
                  <label style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Total Miles</label>
                  <input type="number" className="input-field" value={miles} onChange={(e) => setMiles(Number(e.target.value))} />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Load Pay ($)</label>
                  <input type="number" className="input-field" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
                </div>
              </div>

              <div style={{ background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Pay Per Mile</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: '#d47373' }}>
                    <DollarSign size={16} style={{ display: 'inline', verticalAlign: '-2px' }} />
                    {(rate / (miles || 1)).toFixed(2)} / mi
                  </div>
                </div>
                <button className="btn-secondary" onClick={() => setActiveTab('assistant')}>
                  Full Fuel & Profit Calculator
                </button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 4 }}>
                <button className="btn-secondary" onClick={() => setStep(3)}>Back</button>
                <button className="btn-primary" onClick={() => setActiveTab('qa')}>
                  Read Driver Q&A <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Simple Right Summary */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <RouteRigIllustration />
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{driver.name}</div>
            <div style={{ fontSize: 12, color: '#d47373', display: 'flex', alignItems: 'center', gap: 5, marginTop: 3 }}>
              <ShieldCheck size={14} /> {driver.cdlClass} ({driver.state}) Verified
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span style={{ color: 'var(--text-secondary)' }}>Available points</span>
              <strong>{pointsBalance} pts</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
              <span>Pending approval</span>
              <span>{pendingPoints} pts</span>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12 }}>
            <button className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setActiveTab('jobs')}>
              Find Jobs (1-Tap Apply)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
