import React, { useState } from 'react';
import { MessageSquare, Flag, CheckCircle2, BarChart2, Send, Plus, Package } from 'lucide-react';
import { FACILITIES } from '../data/mockData';

const INITIAL_LOADS = [
  {
    id: 'LD-4918',
    lane: 'Fort Worth, TX → Chicago, IL',
    equipment: '53ft Reefer',
    rate: '$2,450',
    targetType: 'Carrier / Company',
    assignedTo: 'Gemstar Express',
    apptType: 'Appointment (06:00)',
    status: 'Assigned',
  },
  {
    id: 'LD-4922',
    lane: 'Fort Worth, TX → Atlanta, GA',
    equipment: '53ft Dry Van',
    rate: '$2,180',
    targetType: 'Broker',
    assignedTo: 'Apex Cold Chain Logistics (MC-849201)',
    apptType: 'FCFS',
    status: 'Open',
  },
  {
    id: 'LD-4925',
    lane: 'Fort Worth, TX → Dallas, TX',
    equipment: '53ft Reefer',
    rate: '$680',
    targetType: 'Driver',
    assignedTo: 'Marcus Vance (Class A TX)',
    apptType: 'Live / Drop',
    status: 'In Transit',
  },
];

export default function FacilityView({ section = 'facility_overview' }) {
  const [facility] = useState(FACILITIES[0]);
  const [reviews, setReviews] = useState(FACILITIES[0].reviews);
  const [replyText, setReplyText] = useState('');
  const [disputedId, setDisputedId] = useState(null);

  // Loads state
  const [loads, setLoads] = useState(INITIAL_LOADS);
  const [loadFilter, setLoadFilter] = useState('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLoad, setNewLoad] = useState({
    lane: '',
    equipment: '53ft Reefer',
    rate: '',
    targetType: 'Driver',
    assignedTo: '',
    apptType: 'Appointment',
  });
  const [customQuestion, setCustomQuestion] = useState(
    'Is our new Dock B check-in process faster than last month?'
  );
  const [activePoll, setActivePoll] = useState({
    question: 'Is our new Dock B check-in process faster than last month?',
    responses: 14,
    yesPct: 71,
  });

  const handlePostReply = (e, revId) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setReviews((prev) =>
      prev.map((r) =>
        r.id === revId
          ? { ...r, companyReply: `Response from ${facility.name}: ${replyText}` }
          : r
      )
    );
    setReplyText('');
  };

  const handleLaunchPoll = (e) => {
    e.preventDefault();
    if (!customQuestion.trim()) return;
    setActivePoll({
      question: customQuestion,
      responses: 0,
      yesPct: 0,
    });
  };

  const handleAddLoad = (e) => {
    e.preventDefault();
    if (!newLoad.lane.trim() || !newLoad.rate.trim()) return;
    const id = `LD-${Math.floor(4930 + Math.random() * 500)}`;
    setLoads((prev) => [
      {
        id,
        lane: newLoad.lane,
        equipment: newLoad.equipment,
        rate: newLoad.rate.startsWith('$') ? newLoad.rate : `$${newLoad.rate}`,
        targetType: newLoad.targetType,
        assignedTo: newLoad.assignedTo.trim() || `Open to ${newLoad.targetType}s`,
        apptType: newLoad.apptType,
        status: newLoad.assignedTo.trim() ? 'Assigned' : 'Open',
      },
      ...prev,
    ]);
    setNewLoad({
      lane: '',
      equipment: '53ft Reefer',
      rate: '',
      targetType: 'Driver',
      assignedTo: '',
      apptType: 'Appointment',
    });
    setShowAddForm(false);
  };

  const handleCycleStatus = (id) => {
    const order = ['Open', 'Assigned', 'In Transit', 'Delivered'];
    setLoads((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        const next = order[(order.indexOf(l.status) + 1) % order.length];
        return { ...l, status: next };
      })
    );
  };

  if (section === 'facility_loads') {
    const filteredLoads =
      loadFilter === 'All' ? loads : loads.filter((l) => l.targetType === loadFilter);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div className="pill-switcher">
            {['All', 'Driver', 'Carrier / Company', 'Broker'].map((f) => (
              <button
                key={f}
                className={`pill-btn ${loadFilter === f ? 'active' : ''}`}
                onClick={() => setLoadFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <button className="btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
            <Plus size={15} /> {showAddForm ? 'Cancel' : 'Add Load'}
          </button>
        </div>

        {showAddForm && (
          <form onSubmit={handleAddLoad} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Post or Assign a New Load</div>
            <div className="grid-2">
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                  Route (Origin → Destination)
                </label>
                <input
                  className="input-field"
                  placeholder="e.g. Fort Worth, TX → Dallas, TX"
                  value={newLoad.lane}
                  onChange={(e) => setNewLoad({ ...newLoad, lane: e.target.value })}
                />
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                  Rate ($)
                </label>
                <input
                  className="input-field"
                  placeholder="e.g. $1,850"
                  value={newLoad.rate}
                  onChange={(e) => setNewLoad({ ...newLoad, rate: e.target.value })}
                />
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                  Assign / Open To
                </label>
                <select
                  className="input-field"
                  value={newLoad.targetType}
                  onChange={(e) => setNewLoad({ ...newLoad, targetType: e.target.value })}
                >
                  <option value="Driver">Driver</option>
                  <option value="Carrier / Company">Carrier / Company</option>
                  <option value="Broker">Broker</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                  Driver / Company / Broker Name (optional)
                </label>
                <input
                  className="input-field"
                  placeholder="Leave blank to keep open"
                  value={newLoad.assignedTo}
                  onChange={(e) => setNewLoad({ ...newLoad, assignedTo: e.target.value })}
                />
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                  Equipment
                </label>
                <select
                  className="input-field"
                  value={newLoad.equipment}
                  onChange={(e) => setNewLoad({ ...newLoad, equipment: e.target.value })}
                >
                  <option value="53ft Reefer">53ft Reefer</option>
                  <option value="53ft Dry Van">53ft Dry Van</option>
                  <option value="Flatbed">Flatbed</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                  Dock Appointment
                </label>
                <select
                  className="input-field"
                  value={newLoad.apptType}
                  onChange={(e) => setNewLoad({ ...newLoad, apptType: e.target.value })}
                >
                  <option value="Appointment">Appointment</option>
                  <option value="FCFS">FCFS</option>
                  <option value="Live / Drop">Live / Drop</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn-primary">Save Load</button>
            </div>
          </form>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filteredLoads.map((load) => (
            <div key={load.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#d47373' }}>{load.id}</span>
                  <span className="badge badge-outline">{load.targetType}</span>
                  <span className="badge badge-outline">{load.equipment}</span>
                  <span className="badge badge-outline">{load.apptType}</span>
                </div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{load.lane}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
                  <Package size={13} style={{ display: 'inline', marginRight: 5, verticalAlign: '-2px' }} />
                  {load.assignedTo}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{load.rate}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{load.status}</div>
                </div>
                <button
                  className="btn-secondary"
                  style={{ fontSize: 12, padding: '6px 10px' }}
                  onClick={() => handleCycleStatus(load.id)}
                >
                  Update Status
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'facility_overview') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span className="badge badge-red">{facility.type}</span>
              <span className="badge badge-outline">Claimed Profile</span>
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 700 }}>{facility.name}</h2>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>
              {facility.address} • Dock hours: {facility.dockHours}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Reply Rate</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{facility.replyRate}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Typical reply: {facility.typicalReplyTime}</div>
          </div>
        </div>

        {/* Benchmark vs DFW Area (from PDF Page 10) */}
        <div className="grid-3">
          <div className="card">
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>YOUR AVG DOCK WAIT</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#d47373' }}>
              {Math.floor(facility.avgWaitMinutes / 60)}h {facility.avgWaitMinutes % 60}m
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
              From {facility.reportCount} verified driver visits
            </div>
          </div>

          <div className="card">
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>DFW AREA RECEIVER AVG</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>1h 35m</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
              Your dock is 47 min slower than area peers
            </div>
          </div>

          <div className="card">
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>OVERALL DRIVER RATING</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>{facility.rating} / 5</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
              Speed {facility.breakdown.speed} • Treatment {facility.breakdown.treatment}
            </div>
          </div>
        </div>

        <div className="card" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>Platform trust rule:</strong> Claimed facilities can reply publicly to driver reviews and benchmark wait times, but cannot edit, hide, or pay to remove reviews.
        </div>
      </div>
    );
  }

  if (section === 'facility_reviews') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          You can post <strong>one public reply per review</strong> (no promotions or contact details) or flag a review if it is not tied to a real visit. A negative rating alone is never grounds for removal.
        </div>

        {reviews.map((r) => (
          <div key={r.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div style={{ fontSize: 13 }}>
                <strong>{r.author}</strong> · <span style={{ color: 'var(--text-secondary)' }}>{r.date}</span> ·{' '}
                <span style={{ color: '#d47373' }}>{r.waitTime}</span>
              </div>
              <span className="badge badge-outline">Rating: {r.rating} / 5</span>
            </div>

            <p style={{ fontSize: 14 }}>{r.summary}</p>

            {r.companyReply ? (
              <div style={{ background: '#000000', borderLeft: '3px solid #9e1b1b', padding: 12, borderRadius: 6, fontSize: 13 }}>
                <MessageSquare size={13} style={{ display: 'inline', marginRight: 6 }} />
                {r.companyReply}
              </div>
            ) : (
              <form onSubmit={(e) => handlePostReply(e, r.id)} style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <input
                  className="input-field"
                  style={{ flex: '1 1 240px' }}
                  placeholder="Write your official public response..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                />
                <button type="submit" className="btn-primary">
                  <Send size={14} /> Post Reply
                </button>
              </form>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              {disputedId === r.id ? (
                <span style={{ fontSize: 12, color: '#d47373', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <CheckCircle2 size={14} /> Flagged for moderator check against arrival record
                </span>
              ) : (
                <button
                  className="btn-secondary"
                  style={{ fontSize: 12, padding: '6px 10px' }}
                  onClick={() => setDisputedId(r.id)}
                >
                  <Flag size={12} /> Dispute / Flag Review
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>Ask Verified Visitors One Question</h3>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
            Sent automatically to every verified driver who visits during the poll window. You cannot hand-pick who receives it, and results are shown separately from your overall rating.
          </p>
          <form onSubmit={handleLaunchPoll} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input
              className="input-field"
              value={customQuestion}
              onChange={(e) => setCustomQuestion(e.target.value)}
              placeholder="Ask one custom question..."
            />
            <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
              Launch Company Poll
            </button>
          </form>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <BarChart2 size={17} color="#9e1b1b" />
            <h3 style={{ fontSize: 16, fontWeight: 600 }}>Active Poll ("Poll requested by company")</h3>
          </div>
          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 10 }}>{activePoll.question}</div>
          <div style={{ background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 8, padding: 14 }}>
            {activePoll.responses >= 5 ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span>Yes: <strong>{activePoll.yesPct}%</strong></span>
                <span style={{ color: 'var(--text-secondary)' }}>{activePoll.responses} verified responses</span>
              </div>
            ) : (
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                Results stay hidden until at least 5 verified visitors respond ({activePoll.responses}/5).
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
