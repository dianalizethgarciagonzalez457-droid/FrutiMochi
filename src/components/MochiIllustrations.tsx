interface IllustrationProps {
  className?: string;
}

export function MochiStrawberry({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Mochi body */}
      <ellipse cx="100" cy="110" rx="72" ry="68" fill="#ffc4cb" />
      <ellipse cx="100" cy="105" rx="68" ry="62" fill="#ffd9d9" />
      {/* Highlight */}
      <ellipse cx="78" cy="85" rx="22" ry="14" fill="#fff0f0" opacity="0.6" />
      {/* Strawberry on top */}
      <path d="M100 55 C82 55 72 70 72 88 C72 108 86 125 100 132 C114 125 128 108 128 88 C128 70 118 55 100 55 Z" fill="#ff5d7a" />
      <path d="M100 60 C86 60 78 73 78 88 C78 105 89 119 100 125 C111 119 122 105 122 88 C122 73 114 60 100 60 Z" fill="#ff7a93" />
      {/* Seeds */}
      <circle cx="90" cy="82" r="2.5" fill="#ffe8a0" />
      <circle cx="104" cy="78" r="2.5" fill="#ffe8a0" />
      <circle cx="112" cy="92" r="2.5" fill="#ffe8a0" />
      <circle cx="86" cy="98" r="2.5" fill="#ffe8a0" />
      <circle cx="102" cy="100" r="2.5" fill="#ffe8a0" />
      <circle cx="94" cy="110" r="2.5" fill="#ffe8a0" />
      <circle cx="114" cy="108" r="2.5" fill="#ffe8a0" />
      {/* Leaves */}
      <path d="M100 50 L88 40 L92 50 L80 44 L85 54 L76 54 L84 60 L92 56 L96 52 Z" fill="#7cc25a" />
      <path d="M100 50 L112 40 L108 50 L120 44 L115 54 L124 54 L116 60 L108 56 L104 52 Z" fill="#5aa83a" />
    </svg>
  );
}

export function MochiMango({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Mochi body */}
      <ellipse cx="100" cy="115" rx="72" ry="68" fill="#ffd98a" />
      <ellipse cx="100" cy="110" rx="68" ry="62" fill="#ffeccc" />
      {/* Highlight */}
      <ellipse cx="78" cy="90" rx="22" ry="14" fill="#fff8e0" opacity="0.6" />
      {/* Mango on top */}
      <ellipse cx="100" cy="75" rx="32" ry="28" fill="#ffa51f" />
      <ellipse cx="100" cy="73" rx="28" ry="24" fill="#ffb84d" />
      <ellipse cx="90" cy="68" rx="10" ry="6" fill="#ffd98a" opacity="0.6" />
      {/* Leaf */}
      <path d="M100 50 C100 50 95 38 100 34 C105 38 100 50 100 50 Z" fill="#5aa83a" />
      <path d="M100 50 C100 50 110 42 114 40 C112 48 104 52 100 50 Z" fill="#7cc25a" />
    </svg>
  );
}

export function MochiPeach({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Mochi body */}
      <ellipse cx="100" cy="115" rx="72" ry="68" fill="#ffcba8" />
      <ellipse cx="100" cy="110" rx="68" ry="62" fill="#ffe5d1" />
      {/* Highlight */}
      <ellipse cx="78" cy="90" rx="22" ry="14" fill="#fff5ea" opacity="0.6" />
      {/* Peach on top */}
      <ellipse cx="100" cy="78" rx="30" ry="26" fill="#ff8851" />
      <ellipse cx="100" cy="76" rx="26" ry="22" fill="#ffa478" />
      {/* Crease */}
      <path d="M100 55 C100 55 98 65 100 100" stroke="#f06d3a" strokeWidth="2" fill="none" opacity="0.4" />
      <ellipse cx="88" cy="70" rx="10" ry="6" fill="#ffcba8" opacity="0.6" />
      {/* Leaf */}
      <path d="M100 52 C100 52 92 42 96 36 C104 42 100 52 100 52 Z" fill="#5aa83a" />
      <path d="M100 52 C100 52 110 46 114 44 C110 52 104 54 100 52 Z" fill="#7cc25a" />
    </svg>
  );
}

export function MochiGrapes({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Mochi body */}
      <ellipse cx="100" cy="115" rx="72" ry="68" fill="#a8d98a" />
      <ellipse cx="100" cy="110" rx="68" ry="62" fill="#d7f0c8" />
      {/* Highlight */}
      <ellipse cx="78" cy="90" rx="22" ry="14" fill="#f0ffe0" opacity="0.6" />
      {/* Grapes on top */}
      <circle cx="100" cy="62" r="12" fill="#5aa83a" />
      <circle cx="88" cy="74" r="11" fill="#7cc25a" />
      <circle cx="112" cy="74" r="11" fill="#7cc25a" />
      <circle cx="82" cy="88" r="10" fill="#5aa83a" />
      <circle cx="100" cy="88" r="10" fill="#6db84a" />
      <circle cx="118" cy="88" r="10" fill="#5aa83a" />
      {/* Highlights on grapes */}
      <circle cx="96" cy="58" r="3" fill="#d7f0c8" opacity="0.6" />
      <circle cx="84" cy="70" r="3" fill="#d7f0c8" opacity="0.6" />
      <circle cx="108" cy="70" r="3" fill="#d7f0c8" opacity="0.6" />
      {/* Leaf */}
      <path d="M100 52 L94 40 L100 44 L106 38 L108 50 L100 52 Z" fill="#3d8a22" />
    </svg>
  );
}

const MOCHI_ILLUSTRATIONS = {
  fresa: MochiStrawberry,
  mango: MochiMango,
  durazno: MochiPeach,
  uvas: MochiGrapes,
} as const;

export function MochiIllustration({ flavor, className }: { flavor: string; className?: string }) {
  const Component = MOCHI_ILLUSTRATIONS[flavor as keyof typeof MOCHI_ILLUSTRATIONS] ?? MochiStrawberry;
  return <Component className={className} />;
}
