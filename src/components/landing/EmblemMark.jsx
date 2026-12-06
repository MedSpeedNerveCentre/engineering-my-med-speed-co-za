import React from "react";

export default function EmblemMark({ className = "h-9 w-9" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="emblem-cross" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7BE6FF" />
          <stop offset="1" stopColor="#1E6BFF" />
        </linearGradient>
        <filter id="emblem-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="64" height="64" rx="15" fill="#071424" />
      <rect width="64" height="64" rx="15" fill="none" stroke="#7BE6FF" strokeOpacity="0.22" />
      <g filter="url(#emblem-glow)" fill="url(#emblem-cross)">
        <rect x="25" y="11" width="14" height="42" rx="5" />
        <rect x="11" y="25" width="42" height="14" rx="5" />
      </g>
      <path
        d="M13 32h7l3-7 4 14 3-9 4 2h8"
        fill="none"
        stroke="#F2FCFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}