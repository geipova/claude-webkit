export function PixarCat({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Body */}
      <ellipse cx="100" cy="170" rx="52" ry="45" fill="#F5A623" />
      {/* Belly */}
      <ellipse cx="100" cy="178" rx="30" ry="28" fill="#FDDEA0" />
      {/* Head */}
      <circle cx="100" cy="100" r="58" fill="#F5A623" />
      {/* Ears */}
      <polygon points="48,55 35,18 70,42" fill="#F5A623" />
      <polygon points="152,55 165,18 130,42" fill="#F5A623" />
      {/* Inner ears */}
      <polygon points="50,52 40,25 67,44" fill="#F9C0B0" />
      <polygon points="150,52 160,25 133,44" fill="#F9C0B0" />
      {/* Face white patch */}
      <ellipse cx="100" cy="108" rx="38" ry="32" fill="#FDDEA0" />
      {/* Left eye */}
      <ellipse cx="80" cy="92" rx="14" ry="16" fill="white" />
      <circle cx="80" cy="94" r="9" fill="#16A34A" />
      <circle cx="80" cy="94" r="5" fill="#0a2e14" />
      <circle cx="84" cy="90" r="3" fill="white" />
      {/* Right eye */}
      <ellipse cx="120" cy="92" rx="14" ry="16" fill="white" />
      <circle cx="120" cy="94" r="9" fill="#0EA5E9" />
      <circle cx="120" cy="94" r="5" fill="#0a1a2e" />
      <circle cx="124" cy="90" r="3" fill="white" />
      {/* Nose */}
      <ellipse cx="100" cy="112" rx="6" ry="4" fill="#F06292" />
      {/* Mouth */}
      <path d="M94 118 Q100 124 106 118" stroke="#c2185b" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Whiskers left */}
      <line x1="38" y1="112" x2="88" y2="114" stroke="#9E9E9E" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="38" y1="120" x2="88" y2="118" stroke="#9E9E9E" strokeWidth="1.5" strokeLinecap="round" />
      {/* Whiskers right */}
      <line x1="162" y1="112" x2="112" y2="114" stroke="#9E9E9E" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="162" y1="120" x2="112" y2="118" stroke="#9E9E9E" strokeWidth="1.5" strokeLinecap="round" />
      {/* Tail */}
      <path d="M148 190 Q185 165 170 140 Q160 122 148 145" stroke="#F5A623" strokeWidth="18" fill="none" strokeLinecap="round" />
      {/* Paws */}
      <ellipse cx="72" cy="210" rx="18" ry="10" fill="#F5A623" />
      <ellipse cx="128" cy="210" rx="18" ry="10" fill="#F5A623" />
      {/* Collar */}
      <path d="M58 148 Q100 158 142 148" stroke="#0EA5E9" strokeWidth="8" fill="none" strokeLinecap="round" />
      <circle cx="100" cy="156" r="6" fill="#16A34A" />
    </svg>
  );
}

export function PixarDog({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Body */}
      <ellipse cx="100" cy="172" rx="55" ry="48" fill="#C8A96E" />
      {/* Belly */}
      <ellipse cx="100" cy="182" rx="32" ry="30" fill="#EDD9A3" />
      {/* Head */}
      <circle cx="100" cy="98" r="60" fill="#C8A96E" />
      {/* Floppy ears */}
      <ellipse cx="45" cy="102" rx="22" ry="36" fill="#A0784A" transform="rotate(-15 45 102)" />
      <ellipse cx="155" cy="102" rx="22" ry="36" fill="#A0784A" transform="rotate(15 155 102)" />
      {/* Muzzle */}
      <ellipse cx="100" cy="114" rx="34" ry="26" fill="#EDD9A3" />
      {/* Left eye */}
      <ellipse cx="78" cy="88" rx="15" ry="17" fill="white" />
      <circle cx="78" cy="90" r="10" fill="#5D4037" />
      <circle cx="78" cy="90" r="5.5" fill="#1a0a00" />
      <circle cx="82" cy="86" r="3.5" fill="white" />
      {/* Right eye */}
      <ellipse cx="122" cy="88" rx="15" ry="17" fill="white" />
      <circle cx="122" cy="90" r="10" fill="#16A34A" />
      <circle cx="122" cy="90" r="5.5" fill="#0a2000" />
      <circle cx="126" cy="86" r="3.5" fill="white" />
      {/* Nose */}
      <ellipse cx="100" cy="108" rx="10" ry="7" fill="#4a2800" />
      <ellipse cx="98" cy="106" rx="3" ry="2" fill="#6d3a00" />
      {/* Mouth & tongue */}
      <path d="M90 118 Q100 126 110 118" stroke="#a0522d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="100" cy="126" rx="10" ry="8" fill="#F06292" />
      <path d="M100 118 L100 128" stroke="#c2185b" strokeWidth="1.5" fill="none" />
      {/* Tail */}
      <path d="M150 195 Q192 175 178 145 Q168 124 152 148" stroke="#C8A96E" strokeWidth="16" fill="none" strokeLinecap="round" />
      {/* Front paws */}
      <ellipse cx="70" cy="218" rx="20" ry="11" fill="#C8A96E" />
      <ellipse cx="130" cy="218" rx="20" ry="11" fill="#C8A96E" />
      {/* Collar */}
      <path d="M56 148 Q100 160 144 148" stroke="#16A34A" strokeWidth="9" fill="none" strokeLinecap="round" />
      <circle cx="100" cy="157" r="7" fill="#0EA5E9" />
      {/* Eyebrows */}
      <path d="M66 76 Q78 70 90 76" stroke="#7a5230" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M110 76 Q122 70 134 76" stroke="#7a5230" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
