import React from 'react';

export default function BackgroundDetails() {
  return (
    <div className="bg-decor" aria-hidden="true">
      {/* Тонкая текстура тёплой бумаги / льна */}
      <div className="bg-grain" />

      {/* Мягкие тёплые световые пятна (эффект утреннего солнца на стене) */}
      <div className="bg-glow bg-glow--top" />
      <div className="bg-glow bg-glow--mid" />
      <div className="bg-glow bg-glow--bottom" />

      {/* Деликатные архитектурные вертикальные направляющие (как чертёжный лист мастера) */}
      <div className="bg-grid-lines">
        <span />
        <span />
        <span />
        <span />
      </div>

      {/* Органические древесные контуры и архитектурные дуги */}
      <svg
        className="bg-rings bg-rings--top-right"
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="260" cy="160" r="190" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="260" cy="160" r="152" stroke="currentColor" strokeWidth="0.7" strokeDasharray="4 7" />
        <circle cx="260" cy="160" r="112" stroke="currentColor" strokeWidth="0.8" />
        <path d="M60 160 H390" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 6" />
        <path d="M260 10 V350" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 6" />
      </svg>

      <svg
        className="bg-rings bg-rings--mid-left"
        viewBox="0 0 360 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M-40 60 C 120 80, 210 180, 180 310 C 155 415, 55 470, -30 490"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M-60 100 C 85 118, 165 205, 140 310 C 120 392, 42 438, -40 452"
          stroke="currentColor"
          strokeWidth="0.7"
        />
        <path
          d="M-80 142 C 50 158, 120 225, 100 310 C 85 370, 25 405, -50 416"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="3 6"
        />
      </svg>

      <svg
        className="bg-rings bg-rings--bottom-right"
        viewBox="0 0 380 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="70"
          y="70"
          width="240"
          height="240"
          rx="120"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <rect
          x="105"
          y="105"
          width="170"
          height="170"
          rx="85"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="5 6"
        />
        <path d="M40 190 H340" stroke="currentColor" strokeWidth="0.6" />
      </svg>
    </div>
  );
}
