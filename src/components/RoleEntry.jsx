import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { ROLE_CONFIG } from '../config/roles';

export default function RoleEntry({ onSelectRole, onStartTutorial }) {
  const roles = Object.values(ROLE_CONFIG);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-main)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 20px',
      }}
    >
      <div style={{ maxWidth: 920, width: '100%', display: 'flex', flexDirection: 'column', gap: 28 }}>
        {/* Logo + Header */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <svg width="72" height="32" viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 34H8V14H66V34H58" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M66 18H86L98 26V34H90" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M72 22H84L91 27H72V22Z" stroke="#9ca3af" strokeWidth="2" />
            <circle cx="24" cy="35" r="5" fill="#000000" stroke="#9e1b1b" strokeWidth="3" />
            <circle cx="50" cy="35" r="5" fill="#000000" stroke="#9e1b1b" strokeWidth="3" />
            <circle cx="82" cy="35" r="5" fill="#000000" stroke="#9e1b1b" strokeWidth="3" />
            <path d="M2 20H18M6 26H16" stroke="#9e1b1b" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: '0.14em', color: '#9e1b1b' }}>
            TRUCKER SOCIAL
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginTop: 6 }}>Who is using TruckerSocial today?</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', maxWidth: 480 }}>
            Pick your role below to open a clean workspace built just for what you need to do.
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid-3">
          {roles.map((r) => {
            const Icon = r.icon;
            return (
              <button
                key={r.id}
                onClick={() => onSelectRole(r.id)}
                className="card card-hover"
                style={{
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 18,
                  padding: 22,
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        background: '#000000',
                        border: '1px solid var(--border-strong)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={20} color="#9e1b1b" />
                    </div>
                    <span className="badge badge-outline">{r.portalTitle}</span>
                  </div>

                  <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 4 }}>{r.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#9e1b1b', display: 'inline-block' }} />
                    {r.identity}
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{r.summary}</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--accent-red)' }}>
                  Enter {r.label} Portal <ArrowRight size={15} />
                </div>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button className="btn-secondary" onClick={onStartTutorial} style={{ padding: '10px 18px' }}>
            <Compass size={15} color="#9e1b1b" /> Start Interactive Tutorial (Driver → Recruiter → Admin)
          </button>
        </div>
      </div>
    </div>
  );
}
