// Hand-built SVG illustrations, used wherever a real photo isn't provided.
const C = {
  deep: '#0e3b3a',
  teal: '#1f6b66',
  sage: '#cfe0d6',
  mist: '#e8f0eb',
  coral: '#f26b4f',
  sun: '#f6c454',
  paper: '#ffffff',
  shadow: 'rgba(14,59,58,.14)',
};

function Tree({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="2" rx="26" ry="6" fill={C.shadow} />
      <rect x="-3" y="-30" width="6" height="32" rx="3" fill={C.deep} />
      <circle cx="0" cy="-52" r="28" fill={C.teal} />
      <circle cx="-10" cy="-60" r="14" fill="#2e8077" />
    </g>
  );
}

export function Campus() {
  const windows = [0, 1, 2, 3, 4, 5];
  return (
    <svg viewBox="0 0 600 460" role="img" aria-label="Illustration of the Emans school campus" className="illo">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dbe9e1" />
          <stop offset="1" stopColor="#f3f7f4" />
        </linearGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#eef3f0" />
        </linearGradient>
      </defs>
      <rect width="600" height="460" rx="28" fill="url(#sky)" />
      <circle cx="470" cy="110" r="46" fill={C.sun} opacity=".9" />
      <circle cx="470" cy="110" r="70" fill={C.sun} opacity=".15" className="pulse" />
      <path d="M0 330 Q150 270 300 315 T600 300 V460 H0Z" fill="#bcd5c7" />
      <path d="M0 360 Q180 320 330 352 T600 345 V460 H0Z" fill={C.sage} />

      {/* main building */}
      <g>
        <ellipse cx="300" cy="372" rx="200" ry="14" fill={C.shadow} />
        <rect x="120" y="210" width="360" height="160" rx="6" fill="url(#wall)" />
        <rect x="120" y="210" width="360" height="14" fill={C.deep} />
        <path d="M230 210 L300 150 L370 210Z" fill={C.deep} />
        <circle cx="300" cy="188" r="13" fill={C.paper} />
        <path d="M300 180v8l5 4" stroke={C.deep} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        {windows.map((i) => (
          <g key={i}>
            <rect x={142 + i * 54 + (i > 2 ? 18 : 0)} y="246" width="30" height="38" rx="4" fill="#b8d3c8" />
            <rect x={142 + i * 54 + (i > 2 ? 18 : 0)} y="300" width="30" height="38" rx="4" fill="#b8d3c8" />
            <rect x={142 + i * 54 + (i > 2 ? 18 : 0)} y="246" width="30" height="8" rx="2" fill="#fff" opacity=".6" />
          </g>
        ))}
        <path d="M278 322 a22 22 0 0 1 44 0 V370 H278Z" fill={C.deep} />
        <rect x="298" y="318" width="4" height="52" fill="#2a5a57" />
        <rect x="250" y="232" width="100" height="16" rx="3" fill={C.coral} />
        <text x="300" y="244" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" fill="#fff" letterSpacing="1">EMANS</text>
      </g>

      {/* flag */}
      <rect x="440" y="120" width="3" height="92" fill={C.deep} />
      <path d="M443 122 h34 l-8 11 l8 11 h-34Z" fill={C.coral} className="flag" />

      {/* path */}
      <path d="M284 370 L316 370 L360 460 L240 460Z" fill="#f7faf8" />

      <Tree x={88} y={372} s={1.05} />
      <Tree x={520} y={378} s={0.95} />
      <Tree x={40} y={398} s={0.7} />
      <Tree x={566} y={406} s={0.65} />

      {/* students */}
      {[[200, 410, C.coral], [222, 412, C.deep], [398, 414, C.teal]].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="22" rx="9" ry="3" fill={C.shadow} />
          <circle cx="0" cy="-6" r="6" fill="#8a5a44" />
          <rect x="-7" y="1" width="14" height="20" rx="6" fill={c} />
        </g>
      ))}
      <g fill="#fff" opacity=".9">
        <ellipse cx="130" cy="96" rx="34" ry="10" />
        <ellipse cx="152" cy="88" rx="20" ry="10" />
        <ellipse cx="330" cy="66" rx="28" ry="8" />
      </g>
    </svg>
  );
}

const small = {
  science: (
    <>
      <rect x="40" y="220" width="320" height="10" rx="5" fill={C.deep} />
      <path d="M170 90h40v50l50 80H120l50-80Z" fill={C.paper} stroke={C.deep} strokeWidth="5" strokeLinejoin="round" />
      <path d="M143 185h114l22 35H121Z" fill={C.coral} />
      <rect x="164" y="80" width="52" height="12" rx="6" fill={C.deep} />
      <circle cx="180" cy="200" r="7" fill="#fff" opacity=".7" />
      <circle cx="210" cy="60" r="8" fill={C.teal} className="float" />
      <circle cx="235" cy="35" r="5" fill={C.teal} className="float d2" />
      <rect x="275" y="140" width="22" height="80" rx="11" fill={C.paper} stroke={C.deep} strokeWidth="5" />
      <rect x="280" y="180" width="12" height="36" rx="6" fill={C.sun} />
      <rect x="90" y="150" width="20" height="70" rx="10" fill={C.paper} stroke={C.deep} strokeWidth="5" />
      <rect x="95" y="185" width="10" height="31" rx="5" fill={C.teal} />
    </>
  ),
  library: (
    <>
      {[0, 1].map((r) => (
        <g key={r}>
          <rect x="50" y={138 + r * 80} width="300" height="8" rx="4" fill={C.deep} />
          {[C.coral, C.teal, C.sun, C.deep, C.coral, C.teal, '#9cc3b4', C.sun, C.deep, C.teal].map((c, i) => (
            <rect key={i} x={62 + i * 28} y={(r ? 158 : 78) + (i % 3) * 6} width="22" height={60 - (i % 3) * 6} rx="3" fill={c} transform={i === 6 ? `rotate(-12 ${62 + i * 28} ${r ? 218 : 138})` : undefined} />
          ))}
        </g>
      ))}
      <rect x="50" y="232" width="300" height="10" rx="5" fill={C.deep} />
    </>
  ),
  sports: (
    <>
      <path d="M0 210 Q200 150 400 210 V300 H0Z" fill="#9cc3b4" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M0 ${232 + i * 22} Q200 ${172 + i * 22} 400 ${232 + i * 22}`} stroke="#fff" strokeWidth="3" fill="none" opacity=".8" />
      ))}
      <circle cx="200" cy="110" r="44" fill={C.paper} stroke={C.deep} strokeWidth="5" className="bounce" />
      <path d="M200 66 v88 M156 110 h88 M170 78 q30 32 0 64 M230 78 q-30 32 0 64" stroke={C.coral} strokeWidth="4" fill="none" className="bounce" />
      <rect x="320" y="70" width="4" height="110" fill={C.deep} />
      <path d="M324 72 h36 l-8 12 l8 12 h-36Z" fill={C.sun} />
    </>
  ),
  art: (
    <>
      <path d="M150 260 L200 60 L250 260" stroke={C.deep} strokeWidth="7" fill="none" strokeLinecap="round" />
      <rect x="120" y="80" width="160" height="120" rx="6" fill={C.paper} stroke={C.deep} strokeWidth="5" />
      <circle cx="170" cy="130" r="22" fill={C.sun} />
      <path d="M128 192 L180 150 L215 175 L245 150 L272 192Z" fill={C.teal} />
      <path d="M260 230c40-30 100-10 96 20-3 22-30 10-40 26-10 18-70 10-70-14 0-12 4-24 14-32z" fill={C.paper} stroke={C.deep} strokeWidth="5" />
      <circle cx="292" cy="238" r="7" fill={C.coral} />
      <circle cx="316" cy="232" r="7" fill={C.sun} />
      <circle cx="336" cy="246" r="7" fill={C.teal} />
    </>
  ),
  assembly: (
    <>
      <rect x="190" y="40" width="5" height="140" fill={C.deep} />
      <rect x="195" y="44" width="70" height="46" fill={C.teal} className="flag" />
      <rect x="195" y="44" width="18" height="46" fill="#fff" className="flag" />
      <circle cx="238" cy="66" r="10" fill="#fff" />
      <circle cx="242" cy="63" r="9" fill={C.teal} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4, 5, 6].map((i) => (
          <g key={`${r}${i}`} transform={`translate(${70 + i * 44 + (r % 2) * 22} ${200 + r * 26})`}>
            <circle cx="0" cy="-10" r="7" fill="#8a5a44" />
            <rect x="-8" y="-2" width="16" height="18" rx="6" fill={[C.deep, C.teal, C.coral][(i + r) % 3]} />
          </g>
        ))
      )}
    </>
  ),
  garden: (
    <>
      <rect x="40" y="230" width="320" height="40" rx="10" fill="#8a6a50" />
      {[80, 150, 220, 290].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 232 V${150 - (i % 2) * 30}`} stroke={C.deep} strokeWidth="5" />
          <ellipse cx={x - 18} cy={190 - (i % 2) * 20} rx="20" ry="9" fill={C.teal} transform={`rotate(-30 ${x - 18} ${190 - (i % 2) * 20})`} />
          <ellipse cx={x + 18} cy={170 - (i % 2) * 20} rx="20" ry="9" fill="#2e8077" transform={`rotate(30 ${x + 18} ${170 - (i % 2) * 20})`} />
          <circle cx={x} cy={140 - (i % 2) * 30} r="14" fill={[C.coral, C.sun][i % 2]} />
          <circle cx={x} cy={140 - (i % 2) * 30} r="5" fill="#fff" />
        </g>
      ))}
      <circle cx="330" cy="70" r="26" fill={C.sun} />
    </>
  ),
  early: (
    <>
      <rect x="90" y="170" width="80" height="80" rx="10" fill={C.coral} />
      <rect x="180" y="170" width="80" height="80" rx="10" fill={C.teal} />
      <rect x="135" y="82" width="80" height="80" rx="10" fill={C.sun} transform="rotate(-6 175 122)" />
      <text x="130" y="228" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="48" fill="#fff">A</text>
      <text x="220" y="228" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="48" fill="#fff">B</text>
      <text x="175" y="140" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="48" fill={C.deep} transform="rotate(-6 175 122)">C</text>
      <circle cx="310" cy="220" r="30" fill={C.deep} />
      <circle cx="310" cy="220" r="12" fill={C.sun} />
    </>
  ),
  primary: (
    <>
      <path d="M80 110 Q200 80 200 110 V250 Q200 220 80 240Z" fill={C.paper} stroke={C.deep} strokeWidth="5" strokeLinejoin="round" />
      <path d="M320 110 Q200 80 200 110 V250 Q200 220 320 240Z" fill={C.paper} stroke={C.deep} strokeWidth="5" strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path d={`M100 ${140 + i * 22} q40 -8 80 -4`} stroke="#9cc3b4" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d={`M220 ${136 + i * 22} q40 -4 80 4`} stroke="#9cc3b4" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <g transform="rotate(40 300 90)">
        <rect x="285" y="20" width="26" height="130" rx="4" fill={C.sun} />
        <path d="M285 150 l13 26 l13 -26Z" fill="#f2dcb3" />
        <rect x="285" y="20" width="26" height="16" rx="4" fill={C.coral} />
      </g>
    </>
  ),
  middle: (
    <>
      <rect x="90" y="80" width="220" height="140" rx="12" fill={C.deep} />
      <rect x="104" y="94" width="192" height="112" rx="6" fill="#123f3e" />
      <path d="M60 222 h280 l-16 22 H76Z" fill={C.teal} />
      <text x="120" y="130" fontFamily="ui-monospace, monospace" fontSize="15" fill={C.sun}>print("hello")</text>
      <rect x="120" y="146" width="90" height="8" rx="4" fill="#5fa79c" />
      <rect x="120" y="164" width="130" height="8" rx="4" fill="#5fa79c" opacity=".6" />
      <rect x="120" y="182" width="60" height="8" rx="4" fill={C.coral} />
      <circle cx="330" cy="80" r="26" fill="none" stroke={C.coral} strokeWidth="4" />
      <ellipse cx="330" cy="80" rx="40" ry="14" fill="none" stroke={C.coral} strokeWidth="3" transform="rotate(30 330 80)" className="spin" />
    </>
  ),
  secondary: (
    <>
      <path d="M200 60 L340 120 L200 180 L60 120Z" fill={C.deep} />
      <path d="M120 146 v50 q80 40 160 0 v-50 l-80 34Z" fill={C.teal} />
      <path d="M330 124 v70" stroke={C.sun} strokeWidth="5" />
      <circle cx="330" cy="200" r="9" fill={C.sun} />
      <rect x="110" y="232" width="180" height="34" rx="17" fill={C.paper} stroke={C.deep} strokeWidth="4" />
      <circle cx="270" cy="249" r="10" fill={C.coral} />
    </>
  ),
};

export default function Illustration({ name, label }) {
  if (name === 'campus') return <Campus />;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label || name} className="illo">
      <rect width="400" height="300" fill={C.mist} />
      <circle cx="330" cy="60" r="90" fill={C.sage} opacity=".55" />
      {small[name]}
    </svg>
  );
}
