import React, { useState } from 'react';
import {
  Briefcase,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Send,
  AlertTriangle,
  UserCheck,
  FileText,
} from 'lucide-react';
import { JOBS, RECRUITER_INBOX, RETENTION_CHECKINS } from '../data/mockData';

export default function JobsRecruiterView({ role, section = 'inbox' }) {
  const [jobs, setJobs] = useState(JOBS);
  const [selectedJobId, setSelectedJobId] = useState(JOBS[0].id);

  const recruiterTab = section;
  const [inbox, setInbox] = useState(RECRUITER_INBOX);
  const [selectedAppId, setSelectedAppId] = useState(RECRUITER_INBOX[0].id);

  const [rawPost, setRawPost] = useState(
    'Hiring Class A CDL Reefer drivers out of Dallas! 68-74 cpm, home every weekend, 2025 Cascadias, DFW to Chicago lanes.'
  );
  const [structuredPost, setStructuredPost] = useState(null);

  const activeJob = jobs.find((j) => j.id === selectedJobId) || jobs[0];
  const activeApp = inbox.find((a) => a.id === selectedAppId) || inbox[0];

  const handleOneTapApply = (jobId) => {
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, applied: true } : j)));
  };

  const handleBuildPost = () => {
    setStructuredPost({
      title: 'OTR Reefer Company Driver – DFW to Chicago',
      pay: '$0.68 – $0.74 CPM',
      homeTime: 'Every weekend (34–48 hr reset)',
      equipment: '2025 Freightliner Cascadia • 53ft Reefer',
      lanes: 'DFW ↔ Chicago',
      aiFlags: [
        'Missing detail drivers always ask about: Detention & layover pay policy',
        'Missing detail: Pet & rider policy',
      ],
    });
  };

  const handleSendDraft = (appId) => {
    setInbox((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: 'Replied (Logged)' } : a))
    );
  };

  if (role !== 'recruiter') {
    return (
      <div className="split-layout">
        <div className="master-list">
          {jobs.map((job) => (
            <button
              key={job.id}
              className={`master-item ${activeJob?.id === job.id ? 'active' : ''}`}
              onClick={() => setSelectedJobId(job.id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--accent-red)' }}>{job.carrier}</span>
                <span style={{ fontSize: 11, color: '#d47373' }}>{job.matchScore}% match</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{job.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{job.pay}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
                ★ {job.carrierRating} • {job.avgDwellScore}
              </div>
            </button>
          ))}
        </div>

        {activeJob && (
          <div className="detail-pane" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                  <span className="badge badge-red">{activeJob.carrier}</span>
                  {activeJob.pilotPartner && <span className="badge badge-blue">Pilot Partner</span>}
                  <span className="badge badge-green">★ {activeJob.carrierRating} Carrier Rating</span>
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 700 }}>{activeJob.title}</h2>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Posted {activeJob.postedAgo}</div>
              </div>

              {activeJob.applied ? (
                <button className="btn-secondary" disabled style={{ color: '#d47373', borderColor: '#5c1414' }}>
                  <CheckCircle2 size={15} /> Applied in 1-Tap
                </button>
              ) : (
                <button className="btn-primary" onClick={() => handleOneTapApply(activeJob.id)}>
                  1-Tap Smart Apply
                </button>
              )}
            </div>

            <div className="grid-2" style={{ background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 14, fontSize: 13 }}>
              <div><strong>Pay:</strong> {activeJob.pay}</div>
              <div><strong>Home Time:</strong> {activeJob.homeTime}</div>
              <div><strong>Equipment:</strong> {activeJob.equipment}</div>
              <div><strong>Lanes:</strong> {activeJob.lanes}</div>
            </div>

            <div style={{ background: '#000000', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 14, fontSize: 13 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#d47373', marginBottom: 4 }}>VERIFIED TRUST DATA</div>
              <div>{activeJob.avgDwellScore} • {activeJob.payPractice}</div>
            </div>

            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              <strong>Why your CDL profile matches ({activeJob.matchScore}%):</strong> {activeJob.matchReasons.join(' • ')}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {recruiterTab === 'inbox' && (
        <div className="split-layout">
          <div className="master-list">
            {inbox.map((app) => (
              <button
                key={app.id}
                className={`master-item ${activeApp?.id === app.id ? 'active' : ''}`}
                onClick={() => setSelectedAppId(app.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#d47373' }}>{app.matchScore}% match</span>
                  <span style={{ fontSize: 11, color: '#d47373' }}>{app.responseTimerMinutes}m / {app.slaTargetMinutes}m</span>
                </div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{app.driverName}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{app.location} • {app.experience}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>{app.status}</div>
              </button>
            ))}
          </div>

          {activeApp && (
            <div className="detail-pane" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <h2 style={{ fontSize: 19, fontWeight: 700 }}>{activeApp.driverName}</h2>
                  {activeApp.verifiedCDL && <span className="badge badge-green"><ShieldCheck size={12} /> CDL Verified</span>}
                </div>
                <span className="badge badge-amber">
                  <Clock size={12} /> {activeApp.responseTimerMinutes}m / {activeApp.slaTargetMinutes}m SLA
                </span>
              </div>

              <div style={{ fontSize: 12, color: 'var(--text-secondary)', background: '#000000', padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
                <strong>Hiring rule:</strong> AI never rejects an applicant. It ranks and summarizes; recruiters decide, and every suggestion is logged.
              </div>

              <div style={{ background: '#000000', padding: 12, borderRadius: 8, border: '1px solid var(--border-subtle)', fontSize: 13 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--accent-red)', marginBottom: 4 }}>MATCH SUMMARY</div>
                {activeApp.aiSummary}
              </div>

              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>
                  DRAFTED FIRST REPLY (EDIT BEFORE SENDING)
                </div>
                <textarea className="input-field" rows={3} defaultValue={activeApp.aiDraftReply} style={{ marginBottom: 10 }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Status: {activeApp.status}</span>
                  <button className="btn-primary" onClick={() => handleSendDraft(activeApp.id)}>
                    <Send size={14} /> Send & Log Reply
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {recruiterTab === 'builder' && (
        <div className="grid-2">
          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>Job Posting in Minutes (Free for verified carriers)</h3>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
              Paste an old posting. The builder extracts pay, home time, equipment, and lanes, and flags missing details drivers always ask about.
            </p>
            <textarea className="input-field" rows={5} value={rawPost} onChange={(e) => setRawPost(e.target.value)} />
            <button className="btn-primary" style={{ marginTop: 12 }} onClick={handleBuildPost}>
              Structure Posting
            </button>
          </div>

          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 10 }}>Structured Output</h3>
            {structuredPost ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
                <div><strong>Title:</strong> {structuredPost.title}</div>
                <div><strong>Pay:</strong> {structuredPost.pay}</div>
                <div><strong>Home Time:</strong> {structuredPost.homeTime}</div>
                <div><strong>Equipment:</strong> {structuredPost.equipment}</div>
                <div><strong>Lanes:</strong> {structuredPost.lanes}</div>
                <div style={{ marginTop: 8, padding: 10, background: '#000000', border: '1px solid var(--border-strong)', borderRadius: 8 }}>
                  <div style={{ fontWeight: 600, color: '#d47373', fontSize: 12, marginBottom: 4 }}>
                    <AlertTriangle size={13} style={{ display: 'inline', marginRight: 5 }} /> Flagged Missing Details
                  </div>
                  {structuredPost.aiFlags.map((f) => (
                    <div key={f} style={{ fontSize: 12, color: 'var(--text-secondary)' }}>• {f}</div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Click "Structure Posting" to preview.</div>
            )}
          </div>
        </div>
      )}

      {recruiterTab === 'retention' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', background: '#111114', border: '1px solid var(--border-subtle)', padding: '10px 14px', borderRadius: 8 }}>
            <strong>Privacy rule:</strong> Individual check-in answers go to a carrier only with the driver's consent; otherwise carriers see grouped cohort results.
          </div>
          {RETENTION_CHECKINS.map((c) => (
            <div key={c.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <strong style={{ fontSize: 15 }}>{c.driver}</strong>
                  <span className="badge badge-outline">{c.hireDay}</span>
                  <span className={`badge ${c.consentShared ? 'badge-blue' : 'badge-outline'}`}>
                    {c.consentShared ? 'Driver Consented' : 'Grouped Cohort'}
                  </span>
                </div>
                <span className={`badge ${c.riskLevel === 'High' ? 'badge-red' : c.riskLevel === 'Medium' ? 'badge-amber' : 'badge-green'}`}>
                  {c.riskLevel} Risk
                </span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>
                {c.flags.map((f) => <div key={f}>• {f}</div>)}
              </div>
              <div style={{ fontSize: 12, background: '#000000', padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
                <strong>Suggested next step:</strong> {c.aiNextStep}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
