import React from 'react';

export function MugIllustration() {
  return (
    <svg viewBox="0 0 240 120" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="120" rx="8" fill="#000000" />
      <circle cx="120" cy="60" r="44" fill="#16161b" />
      {/* Travel Mug Body */}
      <path d="M96 42H142L137 92C136.5 95 134 97 131 97H107C104 97 101.5 95 101 92L96 42Z" fill="#232329" stroke="#3f3f46" strokeWidth="2" />
      {/* Lid */}
      <rect x="93" y="34" width="52" height="8" rx="3" fill="#9e1b1b" />
      <rect x="104" y="29" width="30" height="5" rx="2" fill="#27272e" />
      {/* Handle */}
      <path d="M141 50H151C154 50 156 52 156 55V72C156 75 154 77 151 77H139" stroke="#52525b" strokeWidth="3.5" strokeLinecap="round" />
      {/* 12V Heat Indicator */}
      <rect x="109" y="56" width="20" height="4" rx="2" fill="#9e1b1b" />
      <path d="M113 18C113 18 116 22 113 25M121 16C121 16 124 20 121 24M129 18C129 18 132 22 129 25" stroke="#9e1b1b" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

export function HeadsetIllustration() {
  return (
    <svg viewBox="0 0 240 120" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="120" rx="8" fill="#000000" />
      <circle cx="120" cy="60" r="44" fill="#16161b" />
      {/* Headband */}
      <path d="M84 62C84 40 100 26 120 26C140 26 156 40 156 62" stroke="#d4d4d8" strokeWidth="5" strokeLinecap="round" />
      {/* Left Earcup */}
      <rect x="76" y="54" width="16" height="28" rx="7" fill="#232329" stroke="#9e1b1b" strokeWidth="2.5" />
      {/* Right Pad */}
      <rect x="150" y="56" width="10" height="22" rx="4" fill="#27272e" stroke="#52525b" strokeWidth="2" />
      {/* Boom Mic */}
      <path d="M84 78C86 90 98 94 114 92" stroke="#a1a1aa" strokeWidth="3" strokeLinecap="round" />
      <rect x="112" y="89" width="10" height="6" rx="3" fill="#9e1b1b" />
    </svg>
  );
}

export function FuelCreditIllustration() {
  return (
    <svg viewBox="0 0 240 120" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="120" rx="8" fill="#000000" />
      <circle cx="120" cy="60" r="44" fill="#16161b" />
      {/* Fuel Card */}
      <rect x="72" y="34" width="96" height="54" rx="8" fill="#1f1f25" stroke="#3f3f46" strokeWidth="2" />
      <rect x="72" y="45" width="96" height="10" fill="#9e1b1b" />
      {/* Chip & Value */}
      <rect x="82" y="64" width="14" height="10" rx="2" fill="#d47373" opacity="0.85" />
      <text x="158" y="74" textAnchor="end" fill="#f4f4f5" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">$50</text>
    </svg>
  );
}

export function RouteRigIllustration() {
  return (
    <svg viewBox="0 0 280 96" width="100%" height="84" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="280" height="96" rx="8" fill="#000000" />
      {/* Highway line */}
      <path d="M20 74H260" stroke="#27272e" strokeWidth="2" />
      <path d="M26 74H44M62 74H80M98 74H116M196 74H214M232 74H250" stroke="#3f3f46" strokeWidth="2" strokeLinecap="round" />
      {/* Route Pin Arc */}
      <path d="M46 42C80 18 190 18 232 42" stroke="#9e1b1b" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.65" />
      <circle cx="46" cy="42" r="4" fill="#9e1b1b" />
      <circle cx="232" cy="42" r="4" fill="#9e1b1b" />
      {/* Semi Truck */}
      <rect x="108" y="40" width="52" height="24" rx="3" fill="#1f1f25" stroke="#52525b" strokeWidth="1.8" />
      <path d="M160 46H176L184 53V64H160V46Z" fill="#27272e" stroke="#e4e4e7" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="122" cy="66" r="5" fill="#000000" stroke="#9e1b1b" strokeWidth="2.2" />
      <circle cx="146" cy="66" r="5" fill="#000000" stroke="#9e1b1b" strokeWidth="2.2" />
      <circle cx="174" cy="66" r="5" fill="#000000" stroke="#9e1b1b" strokeWidth="2.2" />
    </svg>
  );
}

export function DriverAvatar() {
  return (
    <svg viewBox="0 0 80 80" width="68" height="68" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="80" height="80" rx="40" fill="#18181c" stroke="#2c2c34" strokeWidth="2" />
      {/* Shoulders */}
      <path d="M18 72C18 58 27 52 40 52C53 52 62 58 62 72" fill="#27272e" />
      {/* Neck & Head */}
      <circle cx="40" cy="34" r="13" fill="#d4d4d8" />
      {/* Trucker Cap */}
      <path d="M26 30C26 21 32 17 40 17C48 17 54 21 54 30H26Z" fill="#9e1b1b" />
      <path d="M25 30H58" stroke="#5c1414" strokeWidth="3" strokeLinecap="round" />
      {/* Verified dot */}
      <circle cx="64" cy="64" r="8" fill="#000000" />
      <circle cx="64" cy="64" r="5" fill="#9e1b1b" />
    </svg>
  );
}
