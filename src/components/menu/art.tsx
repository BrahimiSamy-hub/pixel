import type { ReactNode } from 'react'
import type { Localized } from '@/lib/menu-types'

/**
 * Drawn food, so a menu without photos still has something to look at. One flat-shaded style:
 * base, shade, light, a few details. 200 × 200, no ids, so a drawing can repeat on the page.
 */
export type ArtName =
  | 'burger' | 'pizza' | 'wrap' | 'skewer' | 'steak' | 'chicken' | 'fries' | 'salad' | 'pasta' | 'fish' | 'soup' | 'egg'
  | 'coffee' | 'tea' | 'drink' | 'croissant' | 'cake' | 'crepe' | 'waffle' | 'donut' | 'icecream' | 'sandwich' | 'sauce' | 'plate'

const C = { bun: '#e9a045', bunD: '#c9772a', bunL: '#f8c77e', cream: '#fff0d2', meat: '#6e3320', meatD: '#4b1f13', meatL: '#96502f', green: '#74b83e', greenD: '#4a8a2a', red: '#e23b2a', redD: '#b3261b', cheese: '#ffc62e', cheeseD: '#eda10f', white: '#fffaf0', shade: '#e4d6bf', choc: '#5a2d18', chocD: '#3c1a0c', chocL: '#8b4e2c' }

const seeds = (points: [number, number, number][]) => points.map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx="4.2" ry="2.6" fill={C.cream} transform={`rotate(${r} ${x} ${y})`} />)

/** The burger's layers, bottom to top: Braise drops them one by one. */
export const burgerLayers: ReactNode[] = [
  <g key="base">
    <path d="M30 150h140v10c0 14-12 22-28 22H58c-16 0-28-8-28-22z" fill={C.bun} />
    <path d="M30 160c0 14 12 22 28 22h84c16 0 28-8 28-22-6 7-16 10-28 10H58c-12 0-22-3-28-10z" fill={C.bunD} />
    <path d="M34 150h132v5H34z" fill={C.cream} />
  </g>,
  <g key="patty">
    <rect x="24" y="126" width="152" height="26" rx="13" fill={C.meat} />
    <path d="M24 139c0 8 6 13 13 13h126c7 0 13-5 13-13-4 4-8 5-13 5H37c-5 0-9-1-13-5z" fill={C.meatD} />
    <path d="M42 132h22M84 131h30M136 132h18" stroke={C.meatL} strokeWidth="5" strokeLinecap="round" />
  </g>,
  <g key="cheese">
    <path d="M24 116h152l-14 10-14 0-20 20-22-20H72l-12 10-14-10H34z" fill={C.cheese} />
    <path d="M128 146l20-20h-8l-14 14zM60 136l12-10h-6l-8 7z" fill={C.cheeseD} />
  </g>,
  <g key="tomato">
    <rect x="32" y="103" width="64" height="14" rx="7" fill={C.red} />
    <rect x="102" y="103" width="64" height="14" rx="7" fill={C.red} />
    <path d="M40 108h46M110 108h46" stroke="#ff8a6b" strokeWidth="4" strokeLinecap="round" />
  </g>,
  <g key="salad">
    <path d="M20 96c8-8 14 2 22-3s14-4 22 1 14-6 24-1 14 5 24 0 14-3 22 1 16-6 24 0 12-4 22 3c4 8-6 13-13 9-8 8-14 3-20 1-8 7-16 4-22 0-8 6-16 5-24 0-8 6-16 4-23 0-8 5-15 5-22-1-7 6-15 5-21-1-8 4-18-1-15-9z" fill={C.green} />
    <path d="M30 101c10 4 18-2 28 1s18 3 28 0 18 2 28 0 18 2 28-1 14 1 24-1" stroke={C.greenD} strokeWidth="4" fill="none" strokeLinecap="round" />
  </g>,
  <g key="top">
    <path d="M26 90c0-40 34-62 74-62s74 22 74 62c0 5-3 7-8 7H34c-5 0-8-2-8-7z" fill={C.bun} />
    <path d="M26 90c0 5 3 7 8 7h132c5 0 8-2 8-7 0-5 0-9-1-13-5 7-14 9-26 9H53c-12 0-21-2-26-9-1 4-1 8-1 13z" fill={C.bunD} />
    <path d="M46 62c8-14 24-22 44-24" stroke={C.bunL} strokeWidth="9" fill="none" strokeLinecap="round" />
    {seeds([[78, 52, 20], [104, 44, -10], [128, 54, 30], [94, 64, -30], [146, 70, 40], [116, 70, 5], [62, 72, -20]])}
  </g>,
]

const cup = (inside: ReactNode) => (
  <>
    <path d="M144 88h14c18 0 26 12 24 26-2 16-16 26-38 24" fill="none" stroke={C.shade} strokeWidth="12" />
    <ellipse cx="96" cy="172" rx="78" ry="12" fill={C.shade} />
    <ellipse cx="96" cy="168" rx="78" ry="12" fill={C.white} />
    <path d="M40 76h112c0 52-14 90-56 90S40 128 40 76z" fill={C.white} />
    <path d="M126 88c0 38-10 66-34 78 44 2 60-36 60-90h-26z" fill={C.shade} />
    <ellipse cx="96" cy="76" rx="56" ry="15" fill={C.white} />
    {inside}
  </>
)

const art: Record<ArtName, ReactNode> = {
  burger: burgerLayers,
  pizza: (
    <>
      <circle cx="100" cy="102" r="86" fill={C.bunD} />
      <circle cx="100" cy="98" r="86" fill={C.bun} />
      <circle cx="100" cy="98" r="72" fill={C.redD} />
      <circle cx="100" cy="98" r="68" fill={C.cheese} />
      <path d="M58 70c12-12 28 2 20 16s-32 0-20-16zM112 118c16-6 28 10 16 22s-34-14-16-22z" fill="#ffe08a" />
      {[[72, 66], [122, 58], [146, 100], [104, 98], [62, 112], [92, 142], [132, 136]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="12.5" fill={C.redD} />
          <circle cx={x! - 1} cy={y! - 1.5} r="11" fill={C.red} />
          <path d={`M${x! - 6} ${y! - 4}q3-4 7-4`} stroke="#ff9a80" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d="M96 66c8-10 18-4 16 6-8 4-14 2-16-6zM116 78c10-2 14 8 6 14-8-2-10-8-6-14zM76 90c-2-9 8-13 14-6-2 8-8 10-14 6zM110 156c2-9 13-9 16-1-6 6-12 6-16 1zM48 88c-3-8 6-13 12-7-2 7-7 10-12 7z" fill={C.greenD} />
      <path d="M100 98L100 12M100 98l74 43M100 98l-74 43M100 98l74-43M100 98l-74-43M100 98v86" stroke={C.bunD} strokeWidth="2.4" opacity=".55" />
      <path d="M32 62c10-22 28-36 52-42" stroke={C.bunL} strokeWidth="6" fill="none" strokeLinecap="round" />
    </>
  ),
  wrap: (
    <>
      <path d="M50 70c10-26 90-34 104-2l-22 106c-4 16-48 16-54 0z" fill="#f0cf94" />
      <path d="M126 52c14 2 24 8 28 16l-22 106c-2 7-11 11-22 12z" fill="#d6a862" />
      <ellipse cx="102" cy="66" rx="53" ry="23" fill="#f8e0b4" />
      <path d="M60 66c0-14 18-22 42-22s43 8 43 21-20 21-43 21-42-8-42-20z" fill={C.meatD} />
      <path d="M62 62c8-12 18 0 26-8s18 6 28-2 22 0 28 10c-6 10-18 2-28 8s-18-4-28 0-24 0-26-8z" fill={C.green} />
      <path d="M72 70l22-7 7 12-20 6zM108 60l24 2-3 12-22-3zM88 52l18-4 5 10-19 4z" fill={C.meatL} />
      <circle cx="80" cy="60" r="7" fill={C.red} /><circle cx="122" cy="74" r="7" fill={C.red} />
      <path d="M62 78l78 0" stroke={C.cheese} strokeWidth="6" strokeLinecap="round" strokeDasharray="14 12" />
      <path d="M62 112l74 10-8 38c-3 18-46 20-51 2z" fill={C.white} /><path d="M70 126l62 8M73 142l56 7" stroke={C.red} strokeWidth="5" />
      <path d="M72 98l10 8M92 100l10 8M112 102l10 8" stroke="#a9743a" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  skewer: (
    <g transform="rotate(-28 100 100)">
      {[74, 128].map((y) => (
        <g key={y}>
          <path d={`M-6 ${y}h212`} stroke="#d9b27a" strokeWidth="5" strokeLinecap="round" />
          <rect x="18" y={y - 18} width="34" height="36" rx="9" fill={C.meat} /><path d={`M24 ${y - 8}h20M24 ${y + 3}h20`} stroke={C.meatD} strokeWidth="4" strokeLinecap="round" />
          <rect x="54" y={y - 20} width="15" height="40" rx="6" fill={C.green} /><rect x="71" y={y - 17} width="17" height="34" rx="8" fill={C.red} />
          <rect x="90" y={y - 19} width="36" height="38" rx="9" fill={C.meat} /><path d={`M97 ${y - 8}h22M97 ${y + 3}h22`} stroke={C.meatD} strokeWidth="4" strokeLinecap="round" />
          <rect x="128" y={y - 18} width="13" height="36" rx="6" fill="#f7e8f0" /><rect x="143" y={y - 20} width="15" height="40" rx="6" fill={C.cheese} />
          <rect x="160" y={y - 17} width="30" height="35" rx="9" fill={C.meat} /><path d={`M24 ${y - 14}h18M97 ${y - 15}h18M166 ${y - 13}h14`} stroke={C.meatL} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
    </g>
  ),
  steak: (
    <>
      <path d="M26 102c-4-40 34-68 78-62 40 4 74 30 72 66s-34 44-64 46c-20 2-28 20-50 16-24-4-34-36-36-66z" fill={C.meatD} />
      <path d="M26 92c-4-40 34-68 78-62 40 4 74 30 72 66s-34 44-64 46c-20 2-28 20-50 16-24-4-34-36-36-66z" fill="#f3d3b4" />
      <path d="M36 92c-2-32 30-56 67-51 34 4 63 24 62 54s-30 35-55 37c-22 2-28 20-46 16-18-3-27-32-28-56z" fill={C.meat} />
      <path d="M58 66l66 66M84 52l64 64M46 94l38 44M118 50l40 40" stroke={C.meatD} strokeWidth="7" strokeLinecap="round" />
      <path d="M52 82c4-16 20-26 40-27" stroke={C.meatL} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M150 168c-24-6-46-2-64-20M136 164l10-16M122 160l4-17M108 156v-15M144 166l14-12" stroke={C.greenD} strokeWidth="5" fill="none" strokeLinecap="round" />
    </>
  ),
  chicken: (
    <>
      <path d="M132 126l34 34" stroke={C.shade} strokeWidth="17" strokeLinecap="round" /><path d="M130 122l34 34" stroke={C.white} strokeWidth="13" strokeLinecap="round" />
      <circle cx="172" cy="156" r="12" fill={C.white} /><circle cx="160" cy="169" r="12" fill={C.shade} />
      <path d="M36 44c34-30 88-18 104 20 14 34 6 62-6 72s-42 16-72 0C26 116 8 70 36 44z" fill="#b45a1c" />
      <path d="M38 40c34-28 84-16 98 20 12 32 6 56-6 66s-38 12-66-2C30 104 10 64 38 40z" fill="#dc8430" />
      <path d="M46 50c18-16 42-18 60-8" stroke="#f7b768" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M60 80l14 10M92 70l12 12M80 104l16 6M112 98l8 10M52 62l8 4" stroke="#a24c14" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  fries: (
    <>
      {[[54, 34, -9], [70, 20, -4], [86, 30, 2], [100, 14, 0], [114, 26, 4], [130, 18, 6], [144, 36, 10], [78, 44, -6], [122, 44, 5]].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x} 120)`}>
          <rect x={x! - 7} y={y} width="14" height="110" rx="2" fill={C.cheese} /><rect x={x! + 2} y={y} width="5" height="110" fill={C.cheeseD} />
        </g>
      ))}
      <path d="M36 86c20 20 108 20 128 0l-14 92c-1 6-4 8-10 8H60c-6 0-9-2-10-8z" fill={C.red} />
      <path d="M128 98c16-2 30-6 36-12l-14 92c-1 6-4 8-10 8h-18z" fill={C.redD} />
      <path d="M64 112l6 60M88 116l2 58M112 116l-2 58M134 112l-6 60" stroke={C.white} strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  salad: (
    <>
      <path d="M30 92c-14-26 12-42 24-30 0-24 34-30 42-10 10-20 44-12 40 10 20-10 44 8 32 30z" fill={C.greenD} />
      <path d="M40 94c-10-20 10-32 22-20 2-20 28-22 34-4 10-16 36-10 34 8 16-8 34 2 28 18z" fill={C.green} />
      <circle cx="70" cy="80" r="15" fill={C.red} /><path d="M61 76q4-7 11-7" stroke="#ff9a80" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="116" cy="76" rx="19" ry="16" fill={C.white} /><circle cx="117" cy="77" r="8.5" fill={C.cheese} />
      <circle cx="146" cy="84" r="12" fill={C.red} /><path d="M84 92c4-16 14-20 22-8M92 62c4 8 0 14-8 18" stroke="#c8e68a" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M18 92h164c0 48-34 80-82 80S18 140 18 92z" fill={C.white} /><path d="M146 92c0 40-20 68-56 79 58 6 92-28 92-79z" fill={C.shade} />
      <rect x="14" y="86" width="172" height="12" rx="6" fill={C.white} />
    </>
  ),
  pasta: (
    <>
      <ellipse cx="100" cy="124" rx="88" ry="48" fill={C.shade} /><ellipse cx="100" cy="118" rx="88" ry="48" fill={C.white} /><ellipse cx="100" cy="116" rx="62" ry="32" fill={C.shade} />
      <path d="M44 112c0-34 24-60 56-60s56 26 56 60c0 22-112 22-112 0z" fill="#f2bd4a" />
      <path d="M52 112c4-34 32-50 60-40s36 36 26 44M64 118c0-26 24-40 44-30s22 28 12 34M58 90c20-20 60-18 80 6M78 122c0-16 14-22 26-16M70 70c22-14 54-6 68 14" stroke="#d9942a" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M70 66c8-22 50-24 60 0 6 14-8 14-14 10s-10 10-20 4-30 6-26-14z" fill={C.red} /><circle cx="88" cy="60" r="8" fill={C.meat} /><circle cx="110" cy="58" r="9" fill={C.meat} />
      <path d="M98 46c4-16 22-16 24-4-8 10-18 10-24 4zM98 46c-14-10-24 0-20 8 8 4 16 0 20-8z" fill={C.greenD} />
    </>
  ),
  fish: (
    <>
      <ellipse cx="100" cy="116" rx="92" ry="54" fill={C.shade} /><ellipse cx="100" cy="110" rx="92" ry="54" fill={C.white} />
      <path d="M30 108c22-36 76-44 110-10l28-22c6 14 4 24-4 34 8 10 10 20 4 32l-28-20c-34 32-88 24-110-14z" fill="#8fb3bd" />
      <path d="M30 108c22-18 76-22 116-2l24 2c-2 6-4 8-6 10 6 8 8 16 4 24l-28-20c-34 32-88 24-110-14z" fill="#cfe0e2" />
      <circle cx="54" cy="103" r="5" fill="#22343a" /><path d="M74 90c6 12 6 24 0 36M92 88q8 18 0 40M110 90q7 16 0 34" stroke="#5f8792" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="146" cy="70" r="17" fill={C.cheese} /><circle cx="146" cy="70" r="12" fill="#ffe88f" /><path d="M146 58v24M134 70h24M138 62l16 16M154 62l-16 16" stroke={C.cheese} strokeWidth="2.5" />
    </>
  ),
  soup: (
    <>
      <path d="M72 46c-10-12 10-18 0-32M100 42c-10-12 10-18 0-32M128 46c-10-12 10-18 0-32" stroke={C.shade} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M18 88h164c0 50-34 84-82 84S18 138 18 88z" fill={C.red} /><path d="M144 88c0 40-20 72-56 83 58 8 94-28 94-83z" fill={C.redD} />
      <ellipse cx="100" cy="88" rx="82" ry="26" fill={C.white} /><ellipse cx="100" cy="90" rx="70" ry="19" fill="#ef9a32" />
      <path d="M62 90c12-12 34 8 50-2s22-4 30 2" stroke={C.cream} strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M92 82c2-9 14-10 18-3-4 7-12 8-18 3z" fill={C.greenD} />
    </>
  ),
  egg: (
    <>
      <path d="M170 96l26-10" stroke="#2c2a2b" strokeWidth="15" strokeLinecap="round" /><circle cx="94" cy="106" r="84" fill="#2c2a2b" /><circle cx="94" cy="102" r="74" fill="#454142" />
      <path d="M38 102c-8-30 16-42 34-38 14-22 50-14 54 8 26 0 34 30 16 46 2 26-32 36-50 24-22 14-52-8-54-40z" fill={C.white} />
      <path d="M44 112c6 24 30 38 48 26 16 10 44 4 48-16-10 8-24 6-34 2-20 8-46 4-62-12z" fill={C.shade} />
      <circle cx="78" cy="96" r="19" fill={C.cheeseD} /><circle cx="78" cy="94" r="18" fill={C.cheese} /><circle cx="114" cy="102" r="17" fill={C.cheeseD} /><circle cx="114" cy="100" r="16" fill={C.cheese} />
      <path d="M68 88q5-7 12-6M106 94q4-6 10-5" stroke="#ffeeae" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    </>
  ),
  coffee: (
    <>
      <path d="M76 50c-12-14 12-20 0-38M104 46c-12-14 12-20 0-36" stroke={C.shade} strokeWidth="7" fill="none" strokeLinecap="round" />
      {cup(<><ellipse cx="96" cy="77" rx="48" ry="11" fill={C.choc} /><path d="M96 86c-22-2-26-12-12-14 6 0 10 2 12 4 2-2 6-4 12-4 14 2 10 12-12 14z" fill="#e9c08d" /></>)}
    </>
  ),
  tea: (
    <>
      <path d="M100 30c-12-10 8-14 0-26" stroke={C.shade} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M56 42h88l-10 60c-1 8 14 28 12 44-2 18-12 26-46 26s-44-8-46-26c-2-16 13-36 12-44z" fill="#e8f0e6" opacity=".85" />
      <path d="M61 66h78l-6 36c-1 8 13 28 11 44-2 15-11 21-44 21s-42-6-44-21c-2-16 12-36 11-44z" fill="#c2611b" /><path d="M118 66h21l-6 36c-1 8 13 28 11 44-2 15-11 21-40 21 30-26 6-46 14-101z" fill="#96420c" />
      <ellipse cx="100" cy="66" rx="39" ry="7" fill="#e08a3c" /><path d="M94 66c-20-4-26-20-18-32 14 4 22 16 18 32zM98 66c2-20 16-28 32-22 0 16-14 26-32 22z" fill={C.green} /><path d="M94 64L80 42M100 64l24-16" stroke={C.greenD} strokeWidth="3" />
      <path d="M58 88h84M62 130c22 8 54 8 76 0" stroke="#f1c65a" strokeWidth="4" fill="none" /><path d="M66 76l3 22" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".7" />
    </>
  ),
  drink: (
    <>
      <path d="M112 74l18-66 24-4" stroke={C.red} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 48h108l-14 128c-1 8-6 12-14 12H74c-8 0-13-4-14-12z" fill="#eef6f3" opacity=".8" />
      <path d="M50 74h100l-11 100c-1 6-5 9-12 9H73c-7 0-11-3-12-9z" fill="#ff9d2e" /><path d="M122 74h28l-11 100c-1 6-5 9-12 9h-20z" fill="#ec6f1a" />
      <rect x="66" y="84" width="28" height="28" rx="5" fill="#ffd08a" transform="rotate(-14 80 98)" /><rect x="96" y="108" width="26" height="26" rx="5" fill="#ffc06a" transform="rotate(18 109 121)" /><rect x="72" y="134" width="24" height="24" rx="5" fill="#ffc06a" transform="rotate(8 84 146)" />
      <circle cx="152" cy="50" r="27" fill="#f58a1c" /><circle cx="152" cy="50" r="22" fill="#ffd98a" /><path d="M152 30v40M132 50h40M138 36l28 28M166 36l-28 28" stroke="#f58a1c" strokeWidth="3.5" />
      <path d="M84 74c-24-2-32-18-26-32 18 2 28 14 26 32zM86 74c0-20 10-30 26-30 4 16-8 30-26 30z" fill={C.green} /><path d="M60 88l7 70" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".65" />
    </>
  ),
  croissant: (
    <>
      <path d="M12 138c-4-54 32-98 88-98s92 44 88 98c-1 12-15 14-22 4-10-14-22-20-34-22-22-6-42-6-64 0-12 2-24 8-34 22-7 10-21 8-22-4z" fill={C.bunD} />
      <path d="M14 126c0-48 34-86 86-86s86 38 86 86c0 10-12 10-18 2-10-14-24-20-36-22-20-5-44-5-64 0-12 2-26 8-36 22-6 8-18 8-18-2z" fill={C.bun} />
      <path d="M46 62c-6 20 0 36 12 48M78 44c-6 22-4 42 6 60M122 44c6 22 4 42-6 60M154 62c6 20 0 36-12 48" stroke={C.bunD} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M30 92c4-12 8-18 14-24M60 60q8-7 16-10M92 50q10-2 20 0M134 54q8 4 12 8" stroke={C.bunL} strokeWidth="7" fill="none" strokeLinecap="round" />
    </>
  ),
  cake: (
    <>
      <ellipse cx="100" cy="166" rx="88" ry="18" fill={C.shade} /><ellipse cx="100" cy="161" rx="88" ry="18" fill={C.white} />
      <path d="M26 86l100-34 50 34v66H26z" fill={C.cream} /><path d="M26 86h150v66H26z" fill="#f6ddb0" /><path d="M26 98h150v13H26zM26 128h150v13H26z" fill={C.choc} />
      <path d="M26 86l98-42c26 4 48 20 52 42v8c-6 14-14 14-18 2-4 20-18 20-22 0-6 12-14 10-18-1-5 22-20 20-24 0-6 10-14 10-18 0-4 26-22 24-26 0-6 10-20 8-24-2z" fill={C.choc} />
      <path d="M44 82l80-32c16 3 30 11 38 22" stroke={C.chocL} strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="122" cy="42" r="15" fill={C.redD} /><circle cx="121" cy="40" r="14" fill={C.red} /><path d="M122 28c2-14 10-20 20-22" stroke={C.greenD} strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M112 36q3-6 9-6" stroke="#ff9a80" strokeWidth="4" fill="none" strokeLinecap="round" />
    </>
  ),
  crepe: (
    <>
      <path d="M100 184L18 60c40-34 124-34 164 0z" fill="#d6923c" /><path d="M100 172L22 56c40-32 116-32 156 0z" fill="#f2bc68" />
      <path d="M100 172L70 42M100 172l32-130" stroke="#d6923c" strokeWidth="5" /><path d="M34 60c10-8 22-12 34-14M80 42h36" stroke="#fbdda2" strokeWidth="7" strokeLinecap="round" />
      <path d="M36 74l118-26M50 96l98-24M64 118l72-20M78 140l44-14" stroke={C.choc} strokeWidth="8" strokeLinecap="round" />
      <path d="M118 44c-6-20 24-30 32-10 6 18-12 30-20 26-6-2-10-8-12-16z" fill={C.red} /><path d="M126 24c6-8 18-8 24 0-8 6-16 6-24 0z" fill={C.green} /><path d="M126 38v2M136 36v2M132 48v2M142 44v2" stroke={C.cream} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="64" cy="42" r="11" fill="#41588f" /><circle cx="82" cy="34" r="10" fill="#33467a" />
    </>
  ),
  waffle: (
    <>
      <rect x="20" y="28" width="160" height="152" rx="26" fill={C.bunD} /><rect x="20" y="20" width="160" height="152" rx="26" fill={C.bun} />
      {[36, 72, 108, 144].flatMap((x) => [36, 70, 104, 138].map((y) => <g key={`${x}-${y}`}><rect x={x - 4} y={y - 4} width="24" height="22" rx="5" fill={C.bunD} /><rect x={x - 1} y={y} width="21" height="18" rx="4" fill="#d98a36" /></g>))}
      <path d="M22 60c22-20 40 10 64-8s44-22 92 4v14c-10 20-20 6-26 18s-18 4-22-6-22-8-26 14-22 14-24-4-16-14-24-4-20 2-22-14-12-2-12-14z" fill={C.choc} /><path d="M40 58c16-4 28 8 48-6s40-10 60-2" stroke={C.chocL} strokeWidth="6" fill="none" strokeLinecap="round" />
    </>
  ),
  donut: (
    <>
      <circle cx="100" cy="106" r="84" fill={C.bunD} /><circle cx="100" cy="100" r="84" fill={C.bun} />
      <path d="M22 96c0-46 34-76 78-76s78 30 78 76c0 16-12 14-16 28s-18 8-24 20-20 4-30 14-20-4-32-2-14-14-26-18-8-16-18-22-10-10-10-20z" fill="#f46f9c" />
      <path d="M38 80c8-24 28-40 52-43" stroke="#ffb3cc" strokeWidth="9" fill="none" strokeLinecap="round" /><circle cx="100" cy="96" r="29" fill={C.bunD} /><circle cx="100" cy="101" r="25" fill="#7b4214" opacity=".55" />
      {[[56, 66, 30, C.cheese], [84, 50, -20, C.white], [124, 48, 40, C.green], [150, 76, -40, C.cheese], [152, 112, 20, C.white], [122, 138, -30, C.cheese], [86, 144, 30, C.white], [54, 122, -10, C.green], [46, 94, 60, C.white], [138, 94, 70, '#5ec3e0']].map(([x, y, r, f], i) => <rect key={i} x={(x as number) - 7} y={(y as number) - 2.5} width="14" height="5" rx="2.5" fill={f as string} transform={`rotate(${r} ${x} ${y})`} />)}
    </>
  ),
  icecream: (
    <>
      <path d="M58 104h84l-42 92z" fill="#dd9a48" /><path d="M66 120l52 34M82 104l42 38M134 120l-52 34M118 104l-42 38M100 104l24 24M100 104l-24 24" stroke="#b9742a" strokeWidth="4" />
      <circle cx="72" cy="78" r="34" fill="#f58fab" /><circle cx="128" cy="78" r="34" fill={C.chocL} /><circle cx="100" cy="44" r="36" fill={C.cream} />
      <path d="M44 96c10 16 22 6 28 12s16 2 28-2 22 8 30 0 18 0 26-10c4 14-6 18-14 16-10 10-20 4-28 6s-20 6-30-2-40 0-40-20z" fill={C.shade} />
      <path d="M78 36c4-10 12-14 22-14M50 72c3-9 8-13 16-15" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" /><circle cx="104" cy="8" r="10" fill={C.red} />
      <path d="M112 74h10M130 88h10M136 66h8" stroke={C.chocD} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  sandwich: (
    <g transform="rotate(-14 100 100)">
      <path d="M8 122c0 24 18 34 40 34h104c22 0 40-10 40-34z" fill={C.bunD} /><path d="M8 116h184c0 22-18 30-40 30H48c-22 0-40-8-40-30z" fill={C.bun} />
      <path d="M12 112h176v10H12z" fill={C.meat} /><path d="M10 106l24 0 12 14 14-14 40 0 12 12 12-12 66 0v-8H10z" fill={C.cheese} />
      <circle cx="50" cy="96" r="13" fill={C.red} /><circle cx="94" cy="96" r="13" fill={C.red} /><circle cx="142" cy="96" r="13" fill={C.red} />
      <path d="M6 94c10-12 18 2 28-4s18-6 30 0 18-6 30 0 18 4 30-2 18-2 28 2 26-8 42 4c0 12-12 10-20 8s-20 6-32 2-20 6-32 2-22 4-34 0-18 4-30 0-20 6-28 0-14 0-12-12z" fill={C.green} />
      <path d="M8 88c0-28 22-40 48-40h88c26 0 48 12 48 40z" fill={C.bun} /><path d="M8 88h184c0-6-1-10-3-14-10 6-20 6-34 6H45c-14 0-24 0-34-6-2 4-3 8-3 14z" fill={C.bunD} />
      <path d="M56 60l14 10M88 58l14 10M120 58l14 10M150 62l10 8" stroke={C.bunL} strokeWidth="7" strokeLinecap="round" />
    </g>
  ),
  sauce: (
    <>
      {[[62, 118, C.red, '#ff8a6b'], [140, 118, C.cheese, '#ffeeae'], [101, 70, C.white, '#ffffff']].map(([x, y, f, l], i) => (
        <g key={i}><path d={`M${(x as number) - 42} ${y}h84c0 34-12 50-42 50s-42-16-42-50z`} fill={C.shade} /><ellipse cx={x as number} cy={y as number} rx="42" ry="15" fill={C.white} /><ellipse cx={x as number} cy={y as number} rx="34" ry="10" fill={f as string} stroke={i === 2 ? C.shade : undefined} /><path d={`M${(x as number) - 20} ${(y as number) - 2}q14-8 26 0t12 2`} stroke={l as string} strokeWidth="4" fill="none" strokeLinecap="round" /></g>
      ))}
    </>
  ),
  plate: (
    <>
      <ellipse cx="100" cy="164" rx="94" ry="14" fill={C.shade} /><ellipse cx="100" cy="158" rx="94" ry="14" fill={C.white} />
      <path d="M22 150c0-52 34-86 78-86s78 34 78 86z" fill="#d9dcdf" /><path d="M118 66c36 8 60 40 60 84h-34c0-38-6-66-26-84z" fill="#aeb4b9" />
      <path d="M42 126c6-24 20-40 40-46" stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" /><circle cx="100" cy="56" r="11" fill="#c9ced2" /><path d="M18 148h164" stroke="#8f979d" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
}

export function Art({ name, className }: { name: ArtName; className?: string }) {
  return (
    <svg viewBox="-6 -6 212 212" className={className} aria-hidden focusable="false" data-art={name}>
      {art[name]}
    </svg>
  )
}

// First match wins: precise dishes before general words. French, English and Arabic.
const words: [ArtName, RegExp][] = [
  ['burger', /burger|برغر|برجر|همبرغر/],
  ['pizza', /pizza|margh|calzone|بيتزا/],
  ['icecream', /glace|ice.?cream|sundae|sorbet|frapp|milk.?shake|cascada|مثلج|بوظة/],
  ['donut', /donut|beignet|دونات/],
  ['waffle', /gau?f+re|waffle|وافل/],
  ['crepe', /cr[eê]pe|pancake|baghrir|m.?semen|كريب|بغرير|مسمن/],
  ['croissant', /croissant|viennois|petit.?d[eé]j|breakfast|boulang|bradj|كرواسون|فطور/],
  ['wrap', /taco|wrap|fajita|chawarma|shawarma|burrito|kebab roul|طاكوس|تاكو|شاورما/],
  ['skewer', /brochette|skewer|chiche|kebab|taouk|grillade|أسياخ|سيخ|كباب|مشوي/],
  ['fries', /frite|fries|poutine|snack|box|بطاطا|بوكس/],
  ['pasta', /p[aâ]tes|pasta|spagh|penne|tagliat|carbonara|bologn|lasagne|معكرونة|باستا/],
  ['fish', /poisson|fish|saumon|dorade|crevette|fruits? de mer|sushi|سمك|حوت/],
  ['chicken', /poulet|chicken|escalope|crousty|tender|strips|volaille|viande blanche|دجاج/],
  ['sandwich', /sandwich|panini|toast|croque|سندويش|توست/],
  ['steak', /viande|steak|b[oœ]e?uf|agneau|entrec|merguez|lham|لحم|لحوم|ستيك/],
  ['salad', /salade|salad|entr[eé]e|starter|l[eé]gume|سلطة|مقبلات/],
  ['soup', /soupe|soup|chorba|harira|gratin|bowl|حساء|شوربة/],
  ['egg', /œuf|oeuf|egg|omelette|ojja|brunch|assiette|بيض|عجة/],
  ['tea', /th[eé]s?\b|\btea|infusion|tisane|verveine|menthe|شاي|أعشاب/],
  ['coffee', /caf[eé]|coffee|cappu|latte|expresso|espresso|chaud|hot drink|قهوة|ساخن/],
  ['drink', /boisson|drink|jus|juice|mojito|cocktail|mocktail|smoothie|soda|froid|limonade|مشروب|عصير/],
  ['cake', /cake|g[aâ]teau|dessert|p[aâ]tiss|tiramisu|sucr|sweet|brownie|fondant|flan|حلوي|كعك|تحلية/],
  ['sauce', /sauce|suppl|extra|topping|en plus|صلصة|إضافات/],
]

/** The drawing for a dish or a category, from its names in any language. */
export function artFor(...names: (Localized | null | undefined)[]): ArtName | null {
  // French first: the drawing must not change with the languages a dish is written in.
  for (const lang of ['fr', 'ar', 'en'] as const) {
    const text = names.map((name) => name?.[lang] ?? '').join(' ').toLowerCase()
    const found = words.find(([, pattern]) => pattern.test(text))
    if (found) return found[0]
  }
  return null
}
