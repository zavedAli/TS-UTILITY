import React from 'react';
import { ArrowRight } from 'lucide-react';

export function PageExplainer({ what, how }) {
  return (
    <div
      style={{
        paddingBottom: 14,
        marginBottom: 20,
        borderBottom: '1px solid var(--border-subtle)',
        fontSize: 13,
        color: 'var(--text-secondary)',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: '4px 18px',
      }}
    >
      <span>{what}</span>
      <span style={{ color: 'var(--text-muted)' }}>{how}</span>
    </div>
  );
}

export default function GuideView({ onJumpTo, onSwitchRole }) {
  const workflows = [
    {
      title: '1. Dock check-in & broker load log',
      who: 'Driver',
      role: 'driver',
      tab: 'home',
      desc: 'Tap "Arrived" when you pull into a shipper or receiver, then "Left" when you depart. Wait times are recorded from real timestamps, followed by a 3-question poll.',
      cta: 'Open Utility Hub',
    },
    {
      title: '2. Shipper, receiver & broker profiles',
      who: 'Driver',
      role: 'driver',
      tab: 'ratings',
      desc: 'Check average dock wait times, restroom/parking availability, FMCSA authority, and days-to-pay before booking a load. Profiles hide averages until 3 reports exist.',
      cta: 'Browse Ratings',
    },
    {
      title: '3. Job board, recruiter inbox & retention',
      who: 'Driver / Recruiter',
      role: 'recruiter',
      tab: 'jobs',
      desc: 'Drivers apply in one tap using their CDL profile. Recruiters paste old job ads to structure them, reply to applicants with drafts, and monitor 7/30/60/90-day check-ins.',
      cta: 'Open Recruiter View',
    },
    {
      title: '4. Assistant & load profit math',
      who: 'Driver / Carrier',
      role: 'driver',
      tab: 'assistant',
      desc: 'Calculate fuel cost, all-in CPM, and net profit for a load, or ask questions grounded in FMCSA records and verified driver reports.',
      cta: 'Open Assistant',
    },
    {
      title: '5. Moderation queue & BigQuery analytics',
      who: 'Admin',
      role: 'admin',
      tab: 'admin',
      desc: 'Review flagged posts with pre-screen notes (human admins make every final call) and query curated BigQuery views in plain English.',
      cta: 'Open Admin View',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="card">
        <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>TruckerSocial Utility — Overview</h2>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', maxWidth: 760, lineHeight: 1.6 }}>
          This prototype turns the TruckerSocial roadmap into a working dark-mode app. Use the{' '}
          <strong style={{ color: 'var(--text-primary)' }}>Driver / Recruiter / Admin</strong> toggle in the top right to switch perspectives, or jump directly into any section below.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {workflows.map((w) => (
          <div
            key={w.title}
            className="card card-hover"
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}
          >
            <div style={{ flex: '1 1 460px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 15, fontWeight: 600 }}>{w.title}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>({w.who})</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{w.desc}</p>
            </div>

            <button
              className="btn-secondary"
              onClick={() => {
                onSwitchRole(w.role);
                onJumpTo(w.tab);
              }}
            >
              {w.cta} <ArrowRight size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
