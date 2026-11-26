import React, { useState } from 'react';
import { ArrowLeftRight, Compass, Menu } from 'lucide-react';
import { ROLE_CONFIG } from './config/roles';
import RoleEntry from './components/RoleEntry';
import MissionTutorial, { MISSIONS } from './components/MissionTutorial';
import Sidebar from './components/Sidebar';
import GuideView, { PageExplainer } from './components/GuideView';
import HomeHub from './components/HomeHub';
import RatingsView from './components/RatingsView';
import JobsRecruiterView from './components/JobsRecruiterView';
import AssistantView from './components/AssistantView';
import { AdminView, RoadmapView } from './components/AdminAndRoadmapView';
import { QAView, PointsView, ProfileView } from './components/CommunityAndProfileView';
import FacilityView from './components/FacilityView';
import { DRIVER_PROFILE, POINTS_LEDGER, ADMIN_REVIEW_QUEUE } from './data/mockData';

const TAB_TITLES = {
  guide: 'How to Use',
  home: 'Utility Hub',
  jobs: 'Job Board',
  inbox: 'Recruiter Inbox',
  builder: 'Job Posting Builder',
  retention: 'Retention Loop (7/30/60/90d)',
  facility_overview: 'My Facility & Wait Times',
  facility_loads: 'Facility Loads',
  facility_reviews: 'Driver Reviews & Disputes',
  facility_polls: 'Custom Visit Poll',
  ratings: 'Ratings & Verified Profiles',
  qa: 'Q&A Communities',
  assistant: 'AI Assistant & Profit Math',
  points: 'Points & Rewards',
  profile: 'Smart Driver Profile',
  queue: 'AI Review Queue',
  bigquery: 'BigQuery Analytics',
  roadmap: '12-Week Roadmap',
};

const PAGE_GUIDES = {
  home: {
    what: 'Your 4-step load journey: vet the load, check in at the dock, confirm the broker, and run load math.',
    how: 'Click through Steps 1 to 4 across the top rail.',
  },
  jobs: {
    what: 'Verified carrier jobs with real dock wait times and pay practices attached.',
    how: 'Select a job on the left to inspect trust data and apply in 1 tap.',
  },
  inbox: {
    what: 'Incoming driver applications with match summaries, SLA countdowns, and editable first-reply drafts.',
    how: 'Pick an applicant on the left, review the match summary, edit the reply, and send.',
  },
  builder: {
    what: 'Paste an old job ad or flyer to turn it into a structured listing with missing-detail flags.',
    how: 'Click "Structure Posting" to extract pay, home time, equipment, and lanes.',
  },
  retention: {
    what: 'Day 7, 30, 60, and 90 check-ins that flag early turnover risk while respecting driver consent.',
    how: 'Review risk flags and suggested next steps; unconsented drivers appear only as grouped cohorts.',
  },
  ratings: {
    what: 'Verified report cards for shippers, receivers, and FMCSA-checked brokers.',
    how: 'Select a facility or broker on the left to inspect wait times, amenities, polls, and company replies.',
  },
  qa: {
    what: 'Topic communities linked to facility and broker profiles.',
    how: 'Filter by topic, upvote helpful answers, or post a new question.',
  },
  assistant: {
    what: 'Driver & carrier assistant grounded in FMCSA records and verified report counts.',
    how: 'Click a preset question or adjust miles and rate to calculate true cost per mile.',
  },
  points: {
    what: 'Points earned for verified reports (never for rating direction) and redeemable gear.',
    how: 'Review your pending vs. approved ledger or redeem a prize from the catalog.',
  },
  profile: {
    what: 'One verified CDL profile reused across applications with strict opt-in privacy.',
    how: 'Toggle carrier searchability or hide your contact details until you agree to connect.',
  },
  queue: {
    what: 'AI pre-screened reviews, flags, and company claims awaiting a human admin decision.',
    how: 'Inspect the evidence and click Approve, Ask to Edit, or Reject to log the audit decision.',
  },
  bigquery: {
    what: 'Read-only curated BigQuery views queried in plain English (PII excluded).',
    how: 'Click a preset question or type your own to inspect the SQL and results.',
  },
  roadmap: {
    what: '12-week delivery plan with 14 workstreams and Week 4 / Week 8 review gates.',
    how: 'Track what ships in parallel and what is paused until Week 8.',
  },
};

export default function App() {
  const [role, setRole] = useState(null); // null = Role Entry screen
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [missionIndex, setMissionIndex] = useState(null);
  const [pointsBalance, setPointsBalance] = useState(DRIVER_PROFILE.pointsBalance);
  const [pendingPoints, setPendingPoints] = useState(DRIVER_PROFILE.pendingPoints);
  const [ledger, setLedger] = useState(POINTS_LEDGER);
  const [queue, setQueue] = useState(ADMIN_REVIEW_QUEUE);

  const jumpToMission = (idx) => {
    setMissionIndex(idx);
    if (idx >= 0 && idx < MISSIONS.length) {
      setRole(MISSIONS[idx].role);
      setActiveTab(MISSIONS[idx].tab);
    }
  };

  const handleSelectRole = (selectedRole) => {
    setRole(selectedRole);
    setActiveTab(ROLE_CONFIG[selectedRole].defaultTab);
  };

  const handleAwardPoints = (event, pts, reason) => {
    setPendingPoints((p) => p + pts);
    setLedger((prev) => [
      {
        id: `pt-${Date.now()}`,
        event,
        points: pts,
        status: 'Pending Hold (48h)',
        time: 'Just now',
        reason,
      },
      ...prev,
    ]);
  };

  const handleRedeem = (prize) => {
    if (pointsBalance < prize.points) return;
    setPointsBalance((p) => p - prize.points);
    setLedger((prev) => [
      {
        id: `pt-${Date.now()}`,
        event: `Redeemed: ${prize.name}`,
        points: -prize.points,
        status: 'Pending Admin Approval',
        time: 'Just now',
        reason: 'v1 Catalog Redemption',
      },
      ...prev,
    ]);
  };

  const handleDecideQueue = (id, decision) => {
    setQueue((prev) => prev.map((q) => (q.id === id ? { ...q, status: decision } : q)));
  };

  if (!role) {
    return (
      <RoleEntry
        onSelectRole={handleSelectRole}
        onStartTutorial={() => jumpToMission(0)}
      />
    );
  }

  const roleMeta = ROLE_CONFIG[role];
  const pendingQueueCount = queue.filter((q) => q.status === 'Pending Human').length;
  const explainer = PAGE_GUIDES[activeTab];

  return (
    <div className="app-shell">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        role={role}
        pointsBalance={pointsBalance}
        pendingQueueCount={pendingQueueCount}
        onLogout={() => setRole(null)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="main-area">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
            <div className="topbar-title">{TAB_TITLES[activeTab]}</div>
            <span className="badge badge-outline desktop-only">{roleMeta.portalTitle}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="desktop-only" style={{ fontSize: 12, color: 'var(--text-muted)' }}>{roleMeta.identity}</span>
            <button
              className="btn-secondary"
              style={{ padding: '6px 12px', fontSize: 12 }}
              onClick={() => jumpToMission(0)}
            >
              <Compass size={13} color="#9e1b1b" /> Tutorial
            </button>
            <button
              className="btn-secondary"
              style={{ padding: '6px 12px', fontSize: 12 }}
              onClick={() => {
                setMissionIndex(null);
                setRole(null);
              }}
            >
              <ArrowLeftRight size={13} color="#9e1b1b" /> Switch Role
            </button>
          </div>
        </header>

        <main className="content-wrap">
          {activeTab === 'guide' && (
            <GuideView onJumpTo={setActiveTab} onSwitchRole={handleSelectRole} />
          )}
          {activeTab === 'home' && (
            <HomeHub
              driver={DRIVER_PROFILE}
              pointsBalance={pointsBalance}
              pendingPoints={pendingPoints}
              onAwardPoints={handleAwardPoints}
              setActiveTab={setActiveTab}
            />
          )}
          {activeTab === 'jobs' && <JobsRecruiterView role="driver" />}
          {(activeTab === 'inbox' || activeTab === 'builder' || activeTab === 'retention') && (
            <JobsRecruiterView role="recruiter" section={activeTab} />
          )}
          {(activeTab === 'facility_overview' || activeTab === 'facility_loads' || activeTab === 'facility_reviews' || activeTab === 'facility_polls') && (
            <FacilityView section={activeTab} />
          )}
          {activeTab === 'ratings' && <RatingsView />}
          {activeTab === 'qa' && <QAView />}
          {activeTab === 'assistant' && <AssistantView />}
          {activeTab === 'points' && (
            <PointsView
              pointsBalance={pointsBalance}
              pendingPoints={pendingPoints}
              ledger={ledger}
              onRedeem={handleRedeem}
            />
          )}
          {activeTab === 'profile' && <ProfileView driver={DRIVER_PROFILE} />}
          {(activeTab === 'queue' || activeTab === 'bigquery') && (
            <AdminView queue={queue} onDecideQueue={handleDecideQueue} section={activeTab} />
          )}
          {activeTab === 'roadmap' && <RoadmapView />}
        </main>
      </div>

      <MissionTutorial
        missionIndex={missionIndex}
        onNext={() => jumpToMission(missionIndex + 1)}
        onPrev={() => jumpToMission(Math.max(0, missionIndex - 1))}
        onExit={() => setMissionIndex(null)}
        onJumpMission={jumpToMission}
      />
    </div>
  );
}
