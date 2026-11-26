import React from 'react';
import { LogOut } from 'lucide-react';
import { ROLE_CONFIG } from '../config/roles';

export default function Sidebar({
  activeTab,
  setActiveTab,
  role,
  pointsBalance,
  pendingQueueCount,
  onLogout,
  mobileOpen,
  onCloseMobile,
}) {
  const config = ROLE_CONFIG[role];

  const getBadge = (id) => {
    if (id === 'points') return `${pointsBalance} pts`;
    if (id === 'queue' && pendingQueueCount > 0) return `${pendingQueueCount}`;
    if (id === 'inbox') return '2';
    return null;
  };

  return (
    <>
      {mobileOpen && <div className="sidebar-backdrop" onClick={onCloseMobile} />}
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div>
        <div className="sidebar-logo">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <svg width="64" height="28" viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 34H8V14H66V34H58" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M66 18H86L98 26V34H90" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M72 22H84L91 27H72V22Z" stroke="#9ca3af" strokeWidth="2" />
              <circle cx="24" cy="35" r="5" fill="#111114" stroke="#9e1b1b" strokeWidth="3" />
              <circle cx="50" cy="35" r="5" fill="#111114" stroke="#9e1b1b" strokeWidth="3" />
              <circle cx="82" cy="35" r="5" fill="#111114" stroke="#9e1b1b" strokeWidth="3" />
              <path d="M2 20H18M6 26H16" stroke="#9e1b1b" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <div style={{ fontWeight: 800, fontSize: 13, letterSpacing: '0.12em', color: '#9e1b1b', lineHeight: 1 }}>
              TRUCKER
            </div>
            <div style={{ fontWeight: 600, fontSize: 9, letterSpacing: '0.32em', color: '#9ca3af', lineHeight: 1.2 }}>
              {config.portalTitle.toUpperCase()}
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {config.navSections.map((section) => (
            <div key={section.label}>
              <div className="nav-section-label">{section.label}</div>
              {section.items.map((item) => {
                const Icon = item.icon;
                const badge = getBadge(item.id);
                return (
                  <button
                    key={item.id}
                    className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                    onClick={() => {
                      setActiveTab(item.id);
                      if (onCloseMobile) onCloseMobile();
                    }}
                  >
                    <Icon size={17} strokeWidth={2} />
                    <span>{item.label}</span>
                    {badge && <span className="nav-badge">{badge}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      <div className="sidebar-footer">
        <button
          className="nav-item"
          style={{ color: '#9e1b1b', padding: '8px 0' }}
          onClick={() => {
            if (onCloseMobile) onCloseMobile();
            onLogout();
          }}
        >
          <LogOut size={17} />
          <span>Switch Role / Logout</span>
        </button>
      </div>
    </aside>
    </>
  );
}
