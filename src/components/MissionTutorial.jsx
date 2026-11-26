import React from 'react';
import { Compass, ArrowRight, CheckCircle2, X } from 'lucide-react';

export const MISSIONS = [
  {
    id: 1,
    act: 'Act 1 · Driver',
    title: 'Check the warehouse & tap "I Arrived"',
    instruction: 'You are hauling into Sysco North Texas. Go to Step 2 ("At the dock") and tap I Arrived to start your dock timer.',
    role: 'driver',
    tab: 'home',
  },
  {
    id: 2,
    act: 'Act 1 · Driver',
    title: 'Tap "I Left" & earn +18 points',
    instruction: 'Tap I Left — Rate Visit, answer the 3 quick questions, and submit your verified report.',
    role: 'driver',
    tab: 'home',
  },
  {
    id: 3,
    act: 'Act 1 · Driver',
    title: 'Apply to Gemstar Express in 1 tap',
    instruction: 'Open Find Jobs, review the carrier dwell score and pay practices, and click 1-Tap Smart Apply.',
    role: 'driver',
    tab: 'jobs',
  },
  {
    id: 4,
    act: 'Act 2 · Recruiter',
    title: 'Reply to the applicant before SLA',
    instruction: 'Now you are the Recruiter at Gemstar Express. Review the driver match summary and click Send & Log Reply.',
    role: 'recruiter',
    tab: 'inbox',
  },
  {
    id: 5,
    act: 'Act 2 · Recruiter',
    title: 'Spot early turnover risk',
    instruction: 'Check New Hire Check-Ins to see Day 7/30/60/90 flags (respecting driver consent) and suggested next steps.',
    role: 'recruiter',
    tab: 'retention',
  },
  {
    id: 6,
    act: 'Act 3 · Shipper / Receiver',
    title: 'Benchmark wait times & reply to reviews',
    instruction: 'Now you are the Facility Manager at Sysco North Texas. Compare your dock wait against DFW peers, then check Driver Reviews.',
    role: 'facility',
    tab: 'facility_overview',
  },
  {
    id: 7,
    act: 'Act 4 · Admin',
    title: 'Make the final call on a flagged post',
    instruction: 'Now you are the Admin. Inspect the pre-screened evidence and click Approve, Ask to Edit, or Reject to log the audit.',
    role: 'admin',
    tab: 'queue',
  },
  {
    id: 8,
    act: 'Act 4 · Admin',
    title: 'Ask the data in plain English',
    instruction: 'Click any preset question to see average Fort Worth dock wait times and Day-7 return rates.',
    role: 'admin',
    tab: 'bigquery',
  },
];

export default function MissionTutorial({
  missionIndex,
  onNext,
  onPrev,
  onExit,
  onJumpMission,
}) {
  if (missionIndex === null || missionIndex === undefined) return null;

  const isComplete = missionIndex >= MISSIONS.length;
  const mission = MISSIONS[missionIndex];
  const progressPct = isComplete
    ? 100
    : Math.round(((missionIndex + 1) / MISSIONS.length) * 100);

  return (
    <div
      className="mission-hud"
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        width: 370,
        maxWidth: 'calc(100vw - 32px)',
        background: '#111114',
        border: '1px solid #2c2c34',
        borderRadius: 12,
        overflow: 'hidden',
        zIndex: 50,
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65)',
      }}
    >
      {/* Progress Bar */}
      <div style={{ height: 3, background: '#1e1e23', width: '100%' }}>
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            background: '#9e1b1b',
            transition: 'width 0.25s ease',
          }}
        />
      </div>

      <div style={{ padding: '16px 18px' }}>
        {isComplete ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#d47373' }}>
                <CheckCircle2 size={16} /> Tutorial Complete
              </span>
              <button onClick={onExit} style={{ color: 'var(--text-muted)' }} aria-label="Close tutorial">
                <X size={16} />
              </button>
            </div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>
              You've walked through the full Driver, Recruiter, and Admin loop.
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              You can now explore any portal freely or restart the tutorial anytime from the top bar.
            </p>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button className="btn-secondary" onClick={() => onJumpMission(0)}>
                Restart
              </button>
              <button className="btn-primary" onClick={onExit}>
                Done
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-red" style={{ fontSize: 11 }}>
                <Compass size={12} /> {mission.act} · {missionIndex + 1}/{MISSIONS.length}
              </span>
              <button onClick={onExit} style={{ color: 'var(--text-muted)' }} aria-label="Close tutorial">
                <X size={16} />
              </button>
            </div>

            <div style={{ fontSize: 15, fontWeight: 600 }}>{mission.title}</div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {mission.instruction}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
              <button
                className="btn-secondary"
                style={{ padding: '6px 10px', fontSize: 12 }}
                disabled={missionIndex === 0}
                onClick={onPrev}
              >
                Back
              </button>
              <button
                className="btn-primary"
                style={{ padding: '7px 13px', fontSize: 12.5 }}
                onClick={onNext}
              >
                {missionIndex === MISSIONS.length - 1 ? 'Finish Mission' : 'Next Step'} <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
