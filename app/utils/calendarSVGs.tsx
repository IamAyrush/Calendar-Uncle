'use client';

// Calendar SVG Generators for all 12 months
// Each function receives (monthName, year, currentTime) and returns JSX.Element
import React, { JSX } from 'react';

export const getJanuarySVG = (monthName: string, year: number, currentTime: string): JSX.Element => (
  <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="winterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#1e3a8a" stopOpacity="1" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#winterGrad)" />
    <polygon points="0,240 60,120 120,160 200,100 280,140 360,110 400,240" fill="#334155" opacity="0.8" />
    <polygon points="0,240 80,130 160,170 240,110 320,150 400,240" fill="#1e293b" opacity="0.9" />
    <circle cx="350" cy="50" r="20" fill="#60a5fa" opacity="0.6" />
    <circle cx="80" cy="80" r="3" fill="#93c5fd" opacity="0.7" />
    <circle cx="150" cy="60" r="2.5" fill="#93c5fd" opacity="0.6" />
    <circle cx="250" cy="90" r="3.5" fill="#93c5fd" opacity="0.65" />
    <text x="200" y="50" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="1">{monthName}</text>
    <text x="200" y="85" fontSize="20" fill="white" textAnchor="middle" opacity="0.9">{year}</text>
    <text x="200" y="215" fontSize="14" fill="white" textAnchor="middle" opacity="0.8" fontWeight="600">{currentTime}</text>
  </svg>
);

export const getFebruarySVG = (monthName: string, year: number, currentTime: string): JSX.Element => (
  <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="valentineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#4c0519" stopOpacity="1" />
        <stop offset="100%" stopColor="#1f0310" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#valentineGrad)" />
    <polygon points="0,240 80,110 160,150 240,85 320,140 400,240" fill="#831843" opacity="0.6" />
    <polygon points="0,240 120,130 200,160 280,105 400,240" fill="#500724" opacity="0.7" />
    <path d="M200 80 Q190 65 180 75 Q175 85 185 95 Q200 105 215 95 Q225 85 220 75 Q210 65 200 80 Z" fill="#f87171" opacity="0.8" />
    <path d="M120 120 Q115 110 108 115 Q105 125 112 132 Q120 138 128 132 Q135 125 132 115 Q125 110 120 120 Z" fill="#f87171" opacity="0.6" />
    <text x="200" y="50" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="1">{monthName}</text>
    <text x="200" y="85" fontSize="20" fill="white" textAnchor="middle" opacity="0.9">{year}</text>
    <text x="200" y="215" fontSize="14" fill="white" textAnchor="middle" opacity="0.8" fontWeight="600">{currentTime}</text>
  </svg>
);

export const getMarchSVG = (monthName: string, year: number, currentTime: string): JSX.Element => (
  <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="springGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#14532d" stopOpacity="1" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#springGrad)" />
    <polygon points="0,240 70,140 150,170 230,110 310,160 400,240" fill="#166534" opacity="0.7" />
    <polygon points="0,240 110,150 200,175 290,120 400,240" fill="#0d3b1c" opacity="0.8" />
    <circle cx="100" cy="100" r="15" fill="#86efac" opacity="0.7" />
    <ellipse cx="150" cy="120" rx="5" ry="20" fill="#4ade80" opacity="0.6" />
    <ellipse cx="145" cy="115" rx="3" ry="8" fill="#86efac" opacity="0.7" />
    <text x="200" y="50" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="1">{monthName}</text>
    <text x="200" y="85" fontSize="20" fill="white" textAnchor="middle" opacity="0.9">{year}</text>
    <text x="200" y="215" fontSize="14" fill="white" textAnchor="middle" opacity="0.8" fontWeight="600">{currentTime}</text>
  </svg>
);

export const getAprilSVG = (monthName: string, year: number, currentTime: string): JSX.Element => (
  <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="rainGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#0c4a6e" stopOpacity="1" />
        <stop offset="100%" stopColor="#082f49" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#rainGrad)" />
    <polygon points="0,240 80,130 160,160 240,110 320,150 400,240" fill="#164e63" opacity="0.6" />
    <line x1="50" y1="70" x2="40" y2="90" stroke="#38bdf8" strokeWidth="2" opacity="0.6" />
    <line x1="150" y1="80" x2="140" y2="100" stroke="#38bdf8" strokeWidth="2" opacity="0.6" />
    <line x1="300" y1="65" x2="290" y2="85" stroke="#38bdf8" strokeWidth="2" opacity="0.6" />
    <text x="200" y="50" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="1">{monthName}</text>
    <text x="200" y="85" fontSize="20" fill="white" textAnchor="middle" opacity="0.9">{year}</text>
    <text x="200" y="215" fontSize="14" fill="white" textAnchor="middle" opacity="0.8" fontWeight="600">{currentTime}</text>
  </svg>
);

export const getMaySVG = (monthName: string, year: number, currentTime: string): JSX.Element => (
  <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="flowerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#1e3f8a" stopOpacity="1" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#flowerGrad)" />
    <polygon points="0,240 90,120 170,160 250,100 330,150 400,240" fill="#0d6b4e" opacity="0.6" />
    <polygon points="0,240 120,140 200,170 280,115 400,240" fill="#053c35" opacity="0.7" />
    <circle cx="80" cy="130" r="12" fill="#f472b6" />
    <circle cx="70" cy="120" r="10" fill="#ec4899" />
    <circle cx="90" cy="120" r="10" fill="#ec4899" />
    <circle cx="80" cy="115" r="8" fill="#fbbf24" />
    <text x="200" y="50" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="1">{monthName}</text>
    <text x="200" y="85" fontSize="20" fill="white" textAnchor="middle" opacity="0.9">{year}</text>
    <text x="200" y="215" fontSize="14" fill="white" textAnchor="middle" opacity="0.8" fontWeight="600">{currentTime}</text>
  </svg>
);

export const getJuneSVG = (monthName: string, year: number, currentTime: string): JSX.Element => (
  <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="summerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#3f0f1f" stopOpacity="1" />
        <stop offset="100%" stopColor="#1f0f0a" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#summerGrad)" />
    <polygon points="0,240 80,140 170,170 260,110 340,160 400,240" fill="#78350f" opacity="0.5" />
    <polygon points="0,240 120,150 200,180 280,120 400,240" fill="#451a03" opacity="0.6" />
    <circle cx="350" cy="50" r="30" fill="#fbbf24" opacity="0.8" />
    <line x1="350" y1="25" x2="350" y2="20" stroke="#fbbf24" strokeWidth="3" />
    <line x1="375" y1="50" x2="382" y2="50" stroke="#fbbf24" strokeWidth="3" />
    <text x="200" y="50" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="1">{monthName}</text>
    <text x="200" y="85" fontSize="20" fill="white" textAnchor="middle" opacity="0.9">{year}</text>
    <text x="200" y="215" fontSize="14" fill="white" textAnchor="middle" opacity="0.8" fontWeight="600">{currentTime}</text>
  </svg>
);

export const getJulySVG = (monthName: string, year: number, currentTime: string): JSX.Element => (
  <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#032e6a" stopOpacity="1" />
        <stop offset="100%" stopColor="#0a1428" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#oceanGrad)" />
    <polygon points="0,150 100,140 200,135 300,145 400,150" fill="#0369a1" />
    <polygon points="0,150 100,145 200,140 300,148 400,150" fill="#164e63" />
    <polygon points="0,240 100,155 200,150 300,158 400,240" fill="#0c2540" opacity="0.9" />
    <circle cx="350" cy="60" r="25" fill="#fbbf24" opacity="0.8" />
    <text x="200" y="50" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="1">{monthName}</text>
    <text x="200" y="85" fontSize="20" fill="white" textAnchor="middle" opacity="0.9">{year}</text>
    <text x="200" y="215" fontSize="14" fill="white" textAnchor="middle" opacity="0.8" fontWeight="600">{currentTime}</text>
  </svg>
);

export const getAugustSVG = (monthName: string, year: number, currentTime: string): JSX.Element => (
  <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sunsetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#7c3aed" stopOpacity="1" />
        <stop offset="50%" stopColor="#f97316" stopOpacity="1" />
        <stop offset="100%" stopColor="#fbbf24" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#sunsetGrad)" />
    <polygon points="0,240 80,140 170,160 260,110 340,150 400,240" fill="#1f2937" opacity="0.4" />
    <circle cx="200" cy="120" r="35" fill="#fbbf24" opacity="0.85" />
    <text x="200" y="50" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="1">{monthName}</text>
    <text x="200" y="85" fontSize="20" fill="white" textAnchor="middle" opacity="0.9">{year}</text>
    <text x="200" y="215" fontSize="14" fill="white" textAnchor="middle" opacity="0.8" fontWeight="600">{currentTime}</text>
  </svg>
);

export const getSeptemberSVG = (monthName: string, year: number, currentTime: string): JSX.Element => (
  <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#4c0f1f" stopOpacity="1" />
        <stop offset="100%" stopColor="#1f0905" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#fallGrad)" />
    <polygon points="0,240 90,130 180,160 270,105 350,150 400,240" fill="#7c2d12" opacity="0.7" />
    <polygon points="0,240 120,140 200,170 280,115 400,240" fill="#44290f" opacity="0.8" />
    <circle cx="80" cy="90" r="15" fill="#f97316" opacity="0.8" />
    <polygon points="100,110 108,90 115,110 Z" fill="#fb923c" opacity="0.7" />
    <text x="200" y="50" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="1">{monthName}</text>
    <text x="200" y="85" fontSize="20" fill="white" textAnchor="middle" opacity="0.9">{year}</text>
    <text x="200" y="215" fontSize="14" fill="white" textAnchor="middle" opacity="0.8" fontWeight="600">{currentTime}</text>
  </svg>
);

export const getOctoberSVG = (monthName: string, year: number, currentTime: string): JSX.Element => (
  <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="240" fill="#1a1a1a" />
    <polygon points="0,240 80,120 170,150 260,100 340,140 400,240" fill="#2d2d2d" opacity="0.9" />
    <circle cx="100" cy="100" r="20" fill="#fbbf24" opacity="0.8" />
    <circle cx="95" cy="95" r="3" fill="#1a1a1a" opacity="0.9" />
    <circle cx="105" cy="95" r="3" fill="#1a1a1a" opacity="0.9" />
    <path d="M100 105 Q95 110 100 115 Q105 110 100 105 Z" fill="#1a1a1a" opacity="0.9" />
    <text x="200" y="50" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="1">{monthName}</text>
    <text x="200" y="85" fontSize="20" fill="white" textAnchor="middle" opacity="0.9">{year}</text>
    <text x="200" y="215" fontSize="14" fill="white" textAnchor="middle" opacity="0.8" fontWeight="600">{currentTime}</text>
  </svg>
);

export const getNovemberSVG = (monthName: string, year: number, currentTime: string): JSX.Element => (
  <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="thanksGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#341e3f" stopOpacity="1" />
        <stop offset="100%" stopColor="#1a0f2e" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#thanksGrad)" />
    <polygon points="0,240 80,130 170,160 260,110 340,150 400,240" fill="#6b21a8" opacity="0.6" />
    <polygon points="0,240 120,145 200,170 280,120 400,240" fill="#3f0f5e" opacity="0.7" />
    <circle cx="200" cy="100" r="12" fill="#f59e0b" opacity="0.9" />
    <ellipse cx="185" cy="105" rx="8" ry="12" fill="#dc2626" opacity="0.8" />
    <ellipse cx="215" cy="105" rx="8" ry="12" fill="#dc2626" opacity="0.8" />
    <text x="200" y="50" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="1">{monthName}</text>
    <text x="200" y="85" fontSize="20" fill="white" textAnchor="middle" opacity="0.9">{year}</text>
    <text x="200" y="215" fontSize="14" fill="white" textAnchor="middle" opacity="0.8" fontWeight="600">{currentTime}</text>
  </svg>
);

export const getDecemberSVG = (monthName: string, year: number, currentTime: string): JSX.Element => (
  <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="xmasGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#0f2844" stopOpacity="1" />
        <stop offset="100%" stopColor="#051014" stopOpacity="1" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill="url(#xmasGrad)" />
    <polygon points="200,30 180,80 160,80 180,100 160,120 200,100 240,120 220,100 240,80 220,80 Z" fill="#ef4444" opacity="0.8" />
    <polygon points="0,240 80,130 170,160 260,110 340,150 400,240" fill="#1e3a5f" opacity="0.6" />
    <circle cx="60" cy="140" r="8" fill="#fbbf24" opacity="0.7" />
    <circle cx="320" cy="130" r="8" fill="#fbbf24" opacity="0.7" />
    <text x="200" y="50" fontSize="28" fontWeight="bold" fill="white" textAnchor="middle" letterSpacing="1">{monthName}</text>
    <text x="200" y="85" fontSize="20" fill="white" textAnchor="middle" opacity="0.9">{year}</text>
    <text x="200" y="215" fontSize="14" fill="white" textAnchor="middle" opacity="0.8" fontWeight="600">{currentTime}</text>
  </svg>
);
