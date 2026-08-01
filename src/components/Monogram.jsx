export default function Monogram({ a = "N", b = "E", size = "md" }) {
  const dims = { sm: 56, md: 88, lg: 128 }[size] || 88;
  return (
    <div className="monogram" style={{ width: dims, height: dims }}>
      <svg viewBox="0 0 120 120" width={dims} height={dims}>
        <defs>
          <linearGradient id="oliveGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8a9a5b" />
            <stop offset="100%" stopColor="#5c6b3a" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="116" height="116" rx="28" fill="#FBF9F3" />
        <rect x="2" y="2" width="116" height="116" rx="28" fill="none" stroke="#c9b8e0" strokeWidth="1.5" />
        <circle cx="94" cy="26" r="5" fill="#e8d93e" />
        <text
          x="58"
          y="74"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', serif"
          fontWeight="600"
          fontSize="52"
          fill="url(#oliveGrad)"
        >
          {a}
          <tspan fontSize="28" dx="-6" fill="#9b83c4">
            &amp;
          </tspan>
          {b}
        </text>
      </svg>
    </div>
  );
}
