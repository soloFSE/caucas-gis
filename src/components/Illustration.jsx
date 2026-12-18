import { useId } from 'react';

// Hand-drawn vector covers for each heritage item (viewBox 400×260, scales crisply to any size).

const range = (n) => Array.from({ length: n }, (_, i) => i);

// Ram-horn motif — the most common element of Chechen ornament.
function RamHorns({ x, y, s = 1, color }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 14 L0 2 M0 2 C-4 -10 -18 -12 -20 -2 C-22 6 -12 9 -10 2 C-9 -2 -14 -3 -14 0 M0 2 C4 -10 18 -12 20 -2 C22 6 12 9 10 2 C9 -2 14 -3 14 0"
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Diamond({ x, y, r, fill, stroke }) {
  return <path d={`M${x} ${y - r} L${x + r} ${y} L${x} ${y + r} L${x - r} ${y} Z`} fill={fill} stroke={stroke} strokeWidth="2" />;
}

function Istang({ u }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c2410c" />
          <stop offset="1" stopColor="#7c2d12" />
        </linearGradient>
        <pattern id={`${u}dots`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1.2" fill="#fff" opacity=".12" />
        </pattern>
      </defs>
      <rect width="400" height="260" fill={`url(#${u}bg)`} />
      <rect width="400" height="260" fill={`url(#${u}dots)`} />
      {/* tassels */}
      {range(22).map((i) => (
        <g key={i} stroke="#fde68a" strokeWidth="2" strokeLinecap="round">
          <line x1={72 + i * 12} y1="222" x2={72 + i * 12} y2="236" />
          <line x1={72 + i * 12} y1="38" x2={72 + i * 12} y2="24" />
        </g>
      ))}
      {/* carpet */}
      <rect x="62" y="36" width="276" height="188" rx="6" fill="#1e293b" />
      <rect x="70" y="44" width="260" height="172" rx="3" fill="#fef3c7" />
      {/* zig-zag border */}
      <path
        d={`M70 56 ${range(26).map((i) => `L${75 + i * 10} ${i % 2 ? 56 : 48}`).join(' ')} L330 56 M70 204 ${range(26)
          .map((i) => `L${75 + i * 10} ${i % 2 ? 204 : 212}`)
          .join(' ')} L330 204`}
        fill="none"
        stroke="#c2410c"
        strokeWidth="3"
      />
      <rect x="86" y="64" width="228" height="132" rx="2" fill="#ea580c" />
      {/* central mosaic: positive / negative halves */}
      <Diamond x={200} y={130} r={56} fill="#fef3c7" stroke="#1e293b" />
      <Diamond x={200} y={130} r={34} fill="#065f46" stroke="#1e293b" />
      <Diamond x={200} y={130} r={12} fill="#fbbf24" stroke="#1e293b" />
      <RamHorns x={200} y={88} s={0.9} color="#1e293b" />
      <g transform="rotate(180 200 130)">
        <RamHorns x={200} y={88} s={0.9} color="#1e293b" />
      </g>
      {[
        [118, 92],
        [282, 92],
        [118, 168],
        [282, 168],
      ].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <Diamond x={x} y={y} r={18} fill="#065f46" stroke="#fef3c7" />
          <RamHorns x={x} y={y - 4} s={0.5} color="#fef3c7" />
        </g>
      ))}
    </>
  );
}

function Galanchozh({ u }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f2f2a" />
          <stop offset=".55" stopColor="#3f6b4f" />
          <stop offset="1" stopColor="#fbbf24" />
        </linearGradient>
        <linearGradient id={`${u}lake`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#134e4a" />
          <stop offset="1" stopColor="#042f2e" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${u}sky)`} />
      <circle cx="300" cy="62" r="20" fill="#fef3c7" />
      <circle cx="300" cy="62" r="34" fill="#fef3c7" opacity=".15" />
      {range(14).map((i) => (
        <circle key={i} cx={(i * 73) % 400} cy={12 + ((i * 37) % 70)} r={i % 3 ? 1 : 1.6} fill="#fff" opacity=".7" />
      ))}
      <path d="M0 150 L60 108 L110 132 L170 92 L240 138 L300 104 L360 128 L400 112 L400 190 L0 190 Z" fill="#1f4d3f" />
      <path d="M0 175 L50 150 L120 168 L180 146 L250 170 L330 150 L400 166 L400 200 L0 200 Z" fill="#064e3b" />
      {range(26).map((i) => {
        const x = i * 16 + (i % 2) * 5;
        const y = 168 + ((i * 7) % 12);
        return <path key={i} d={`M${x} ${y} L${x + 7} ${y - 22} L${x + 14} ${y} Z`} fill="#022c22" />;
      })}
      <ellipse cx="200" cy="218" rx="190" ry="40" fill={`url(#${u}lake)`} />
      <ellipse cx="300" cy="206" rx="14" ry="3" fill="#fef3c7" opacity=".7" />
      {range(5).map((i) => (
        <line key={i} x1={278 + i * 3} y1={214 + i * 6} x2={322 - i * 3} y2={214 + i * 6} stroke="#fef3c7" strokeWidth="1.5" opacity={0.45 - i * 0.07} />
      ))}
      <path d="M60 228 Q100 222 140 228 M200 240 Q240 234 280 240" stroke="#5eead4" strokeWidth="1.2" fill="none" opacity=".35" />
    </>
  );
}

function Khingalsh({ u }) {
  return (
    <>
      <defs>
        <radialGradient id={`${u}bg`} cx=".5" cy=".55" r=".7">
          <stop offset="0" stopColor="#fcd34d" />
          <stop offset="1" stopColor="#b45309" />
        </radialGradient>
        <linearGradient id={`${u}bread`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${u}bg)`} />
      {/* steam */}
      {[170, 200, 230].map((x, i) => (
        <path key={x} d={`M${x} 70 C${x - 10} 58 ${x + 10} 48 ${x} 34 C${x - 8} 24 ${x + 6} 16 ${x} 8`} stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity={0.55 - i * 0.1} />
      ))}
      {/* plate */}
      <ellipse cx="200" cy="168" rx="168" ry="74" fill="#78350f" opacity=".35" />
      <ellipse cx="200" cy="160" rx="160" ry="70" fill="#fff7ed" />
      <ellipse cx="200" cy="160" rx="140" ry="58" fill="none" stroke="#c2410c" strokeWidth="2" strokeDasharray="6 6" />
      {/* stacked chepalgash */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <ellipse cx="200" cy={150 - i * 9} rx="92" ry="36" fill="#d97706" />
          <ellipse cx="200" cy={146 - i * 9} rx="92" ry="36" fill={`url(#${u}bread)`} />
        </g>
      ))}
      {range(8).map((i) => {
        const a = (i * Math.PI) / 4;
        return <line key={i} x1="200" y1="119" x2={200 + Math.cos(a) * 90} y2={119 + Math.sin(a) * 34} stroke="#b45309" strokeWidth="1.6" opacity=".7" />;
      })}
      <ellipse cx="200" cy="119" rx="22" ry="8" fill="#fffbeb" opacity=".9" />
      {range(9).map((i) => (
        <circle key={i} cx={150 + i * 12} cy={100 + ((i * 13) % 30)} r="2" fill="#92400e" opacity=".55" />
      ))}
      {/* khingalsh half-moons */}
      {[
        [64, 196, -12],
        [336, 196, 12],
      ].map(([x, y, r]) => (
        <g key={x} transform={`rotate(${r} ${x} ${y})`}>
          <path d={`M${x - 40} ${y} A40 26 0 0 1 ${x + 40} ${y} Z`} fill={`url(#${u}bread)`} stroke="#b45309" strokeWidth="2" />
          {range(9).map((i) => {
            const a = Math.PI + (i * Math.PI) / 8;
            return <circle key={i} cx={x + Math.cos(a) * 36} cy={y + Math.sin(a) * 22} r="2" fill="#b45309" />;
          })}
          <path d={`M${x - 18} ${y - 8} Q${x} ${y - 16} ${x + 18} ${y - 8}`} stroke="#fff7ed" strokeWidth="2.5" fill="none" opacity=".7" />
        </g>
      ))}
    </>
  );
}

function Tower({ x, base, h, w, roof = true, fill = '#a8a29e', shade = '#78716c' }) {
  const top = base - h;
  const inset = w * 0.12;
  const steps = range(5);
  return (
    <g>
      <path d={`M${x - w / 2} ${base} L${x - w / 2 + inset} ${top} L${x + w / 2 - inset} ${top} L${x + w / 2} ${base} Z`} fill={fill} />
      <path d={`M${x} ${base} L${x} ${top} L${x + w / 2 - inset} ${top} L${x + w / 2} ${base} Z`} fill={shade} opacity=".55" />
      {range(Math.floor(h / 18)).map((i) => (
        <line key={i} x1={x - w / 2 + inset * (i / (h / 18))} y1={base - i * 18} x2={x + w / 2 - inset * (i / (h / 18))} y2={base - i * 18} stroke="#57534e" strokeWidth=".8" opacity=".5" />
      ))}
      {range(3).map((i) => (
        <rect key={i} x={x - 3} y={top + 18 + i * (h / 3.4)} width="6" height="10" rx="1" fill="#292524" />
      ))}
      {roof ? (
        <>
          {steps.map((i) => {
            const sw = (w - inset * 2) * (1 - i * 0.18);
            return <rect key={i} x={x - sw / 2} y={top - (i + 1) * 6} width={sw} height="6" fill={i % 2 ? fill : shade} />;
          })}
          <path d={`M${x - 4} ${top - 30} L${x} ${top - 46} L${x + 4} ${top - 30} Z`} fill="#57534e" />
        </>
      ) : (
        <rect x={x - w / 2 + inset - 3} y={top - 5} width={w - inset * 2 + 6} height="5" fill={shade} />
      )}
    </g>
  );
}

function Nikaroy({ u }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#fb923c" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${u}sky)`} />
      <circle cx="90" cy="70" r="26" fill="#fff7ed" opacity=".85" />
      <path d="M0 140 L70 70 L120 110 L190 40 L260 100 L320 55 L400 118 L400 260 L0 260 Z" fill="#94a3b8" />
      <path d="M170 60 L190 40 L210 60 L200 56 L190 64 L180 56 Z M305 70 L320 55 L336 70 L326 67 L318 73 Z" fill="#fff" />
      <path d="M0 180 L80 120 L150 160 L230 118 L310 165 L400 130 L400 260 L0 260 Z" fill="#57534e" />
      <path d="M0 230 L60 200 L140 214 L220 196 L300 214 L400 196 L400 260 L0 260 Z" fill="#292524" />
      <Tower x={150} base={212} h={70} w={46} roof={false} />
      <Tower x={215} base={206} h={128} w={38} />
      <Tower x={282} base={212} h={96} w={32} />
      <path d="M0 260 L0 236 Q200 218 400 238 L400 260 Z" fill="#1c1917" />
    </>
  );
}

function Blades({ u }) {
  return (
    <>
      <defs>
        <radialGradient id={`${u}glow`} cx=".5" cy="1" r=".9">
          <stop offset="0" stopColor="#f97316" />
          <stop offset=".45" stopColor="#7c2d12" />
          <stop offset="1" stopColor="#1c1917" />
        </radialGradient>
        <linearGradient id={`${u}steel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8fafc" />
          <stop offset=".5" stopColor="#cbd5e1" />
          <stop offset="1" stopColor="#64748b" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${u}glow)`} />
      {/* anvil */}
      <path d="M110 214 L290 214 Q300 214 296 222 L270 226 L262 244 L282 260 L118 260 L138 244 L130 226 L90 222 Q70 214 110 214 Z" fill="#0c0a09" />
      {/* sparks */}
      {range(18).map((i) => {
        const a = -Math.PI * (0.15 + (i / 18) * 0.7);
        const r1 = 20 + (i % 4) * 8;
        const r2 = r1 + 14 + (i % 3) * 8;
        return (
          <line key={i} x1={200 + Math.cos(a) * r1} y1={206 + Math.sin(a) * r1} x2={200 + Math.cos(a) * r2} y2={206 + Math.sin(a) * r2} stroke={i % 2 ? '#fbbf24' : '#fdba74'} strokeWidth="2" strokeLinecap="round" />
        );
      })}
      {/* kinzhal */}
      <g transform="rotate(-24 200 120)">
        <path d="M120 120 L300 110 L330 120 L300 130 Z" fill={`url(#${u}steel)`} stroke="#334155" strokeWidth="1" />
        <line x1="128" y1="118" x2="296" y2="116" stroke="#64748b" strokeWidth="1.5" />
        <line x1="128" y1="122" x2="296" y2="124" stroke="#64748b" strokeWidth="1.5" />
        <rect x="108" y="106" width="14" height="28" rx="3" fill="#e2e8f0" stroke="#475569" />
        <path d="M60 112 L108 110 L108 130 L60 128 Q50 120 60 112 Z" fill="#1e293b" />
        {[70, 82, 94].map((x) => (
          <rect key={x} x={x} y="109" width="5" height="22" rx="1" fill="#e2e8f0" />
        ))}
        <circle cx="54" cy="120" r="11" fill="#e2e8f0" stroke="#475569" />
        <circle cx="54" cy="120" r="4" fill="#1e293b" />
      </g>
    </>
  );
}

function Pondar({ u }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#065f46" />
          <stop offset="1" stopColor="#022c22" />
        </linearGradient>
        <linearGradient id={`${u}wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d97706" />
          <stop offset="1" stopColor="#78350f" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${u}bg)`} />
      {range(6).map((i) => (
        <RamHorns key={i} x={30 + i * 68} y={232} s={0.7} color="#10b981" />
      ))}
      <path d="M0 200 L60 160 L110 186 L180 140 L250 184 L320 150 L400 180 L400 214 L0 214 Z" fill="#064e3b" />
      <g transform="rotate(-28 200 130)">
        <rect x="190" y="18" width="20" height="132" rx="3" fill={`url(#${u}wood)`} />
        <path d="M186 18 L214 18 L210 2 L190 2 Z" fill="#78350f" />
        {[
          [184, 8],
          [216, 8],
          [216, 16],
        ].map(([cx, cy]) => (
          <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="3" fill="#fde68a" />
        ))}
        <path d="M200 140 C150 140 140 200 160 232 Q200 252 240 232 C260 200 250 140 200 140 Z" fill={`url(#${u}wood)`} stroke="#451a03" strokeWidth="2" />
        <path d="M200 150 C164 150 160 198 172 222 Q200 236 228 222 C240 198 236 150 200 150 Z" fill="#fbbf24" opacity=".25" />
        <circle cx="185" cy="176" r="4" fill="#451a03" />
        <circle cx="215" cy="176" r="4" fill="#451a03" />
        <rect x="180" y="214" width="40" height="5" rx="2" fill="#451a03" />
        {[194, 200, 206].map((x) => (
          <line key={x} x1={x} y1="8" x2={x} y2="216" stroke="#fef3c7" strokeWidth="1" />
        ))}
      </g>
      {[
        [80, 70, 1],
        [310, 50, 0.8],
        [330, 120, 1.1],
        [60, 140, 0.7],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#fbbf24">
          <ellipse cx="0" cy="20" rx="8" ry="6" transform="rotate(-20 0 20)" />
          <rect x="6" y="-8" width="3" height="28" />
          {i % 2 === 0 && <path d="M6 -8 Q22 -4 20 10 Q18 0 9 -2 Z" />}
        </g>
      ))}
    </>
  );
}

function Kezenoy({ u }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7dd3fc" />
          <stop offset="1" stopColor="#e0f2fe" />
        </linearGradient>
        <linearGradient id={`${u}lake`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2dd4bf" />
          <stop offset="1" stopColor="#0e7490" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${u}sky)`} />
      {[
        [80, 46],
        [290, 34],
      ].map(([x, y]) => (
        <g key={x} fill="#fff" opacity=".9">
          <ellipse cx={x} cy={y} rx="30" ry="9" />
          <ellipse cx={x + 16} cy={y - 6} rx="18" ry="9" />
        </g>
      ))}
      <path d="M0 150 L50 90 L100 120 L160 60 L220 112 L280 70 L340 104 L400 80 L400 170 L0 170 Z" fill="#64748b" />
      <path d="M145 74 L160 60 L176 76 L166 72 L158 80 Z M266 82 L280 70 L294 82 L286 79 L280 86 Z M38 104 L50 90 L62 104 L54 101 Z" fill="#fff" />
      <path d="M0 170 L70 128 L130 160 L200 130 L270 158 L340 126 L400 150 L400 190 L0 190 Z" fill="#3f6212" />
      <path d="M0 182 Q200 158 400 182 L400 260 L0 260 Z" fill={`url(#${u}lake)`} />
      <path d="M0 182 Q200 158 400 182" stroke="#ecfeff" strokeWidth="2" fill="none" opacity=".6" />
      {range(7).map((i) => (
        <line key={i} x1={40 + i * 50} y1={200 + (i % 3) * 16} x2={70 + i * 50} y2={200 + (i % 3) * 16} stroke="#ecfeff" strokeWidth="1.5" strokeLinecap="round" opacity=".5" />
      ))}
      <path d="M0 260 L0 236 Q60 226 110 260 Z M400 260 L400 228 Q330 230 300 260 Z" fill="#365314" />
    </>
  );
}

function Silver({ u }) {
  return (
    <>
      <defs>
        <radialGradient id={`${u}bg`} cx=".5" cy=".4" r=".8">
          <stop offset="0" stopColor="#334155" />
          <stop offset="1" stopColor="#0f172a" />
        </radialGradient>
        <linearGradient id={`${u}ag`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8fafc" />
          <stop offset=".55" stopColor="#cbd5e1" />
          <stop offset="1" stopColor="#64748b" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${u}bg)`} />
      <path d="M-10 150 Q200 110 410 150 L410 170 Q200 130 -10 170 Z" fill="#7c2d12" />
      {[60, 120, 280, 340].map((x) => {
        const y = 150 - Math.sin((x / 400) * Math.PI) * 26;
        return (
          <g key={x}>
            <rect x={x - 20} y={y - 18} width="40" height="36" rx="6" fill={`url(#${u}ag)`} stroke="#475569" />
            <circle cx={x} cy={y} r="9" fill="none" stroke="#334155" strokeWidth="1.5" />
            <circle cx={x} cy={y} r="3" fill="#1e293b" />
            {range(6).map((i) => (
              <circle key={i} cx={x + Math.cos((i * Math.PI) / 3) * 13} cy={y + Math.sin((i * Math.PI) / 3) * 13} r="1.6" fill="#e2e8f0" stroke="#475569" strokeWidth=".5" />
            ))}
          </g>
        );
      })}
      {/* buckle */}
      <path d="M140 128 Q200 94 260 128 L252 164 Q200 182 148 164 Z" fill={`url(#${u}ag)`} stroke="#334155" strokeWidth="2" />
      <path d="M160 134 Q200 110 240 134 L234 156 Q200 168 166 156 Z" fill="#1e293b" />
      <RamHorns x={200} y={138} s={1.2} color="#e2e8f0" />
      <path d="M172 150 Q186 142 200 150 Q214 158 228 150" stroke="#e2e8f0" strokeWidth="1.5" fill="none" />
      {[
        [80, 60],
        [330, 70],
        [200, 220],
        [40, 210],
        [360, 200],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 8} L${x + 2} ${y - 2} L${x + 8} ${y} L${x + 2} ${y + 2} L${x} ${y + 8} L${x - 2} ${y + 2} L${x - 8} ${y} L${x - 2} ${y - 2} Z`} fill="#f1f5f9" opacity=".8" />
      ))}
    </>
  );
}

const SCENES = {
  istang: Istang,
  galanchozh: Galanchozh,
  khingalsh: Khingalsh,
  nikaroy: Nikaroy,
  blades: Blades,
  'dechig-pondar': Pondar,
  kezenoy: Kezenoy,
  silver: Silver,
};

export const hasIllustration = (id) => id in SCENES;

export default function Illustration({ id, title, className = '' }) {
  const u = useId().replace(/:/g, '');
  const Scene = SCENES[id];
  if (!Scene) return null;
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label={title} className={className}>
      <Scene u={u} />
    </svg>
  );
}
