// The 2D cafe counter. Every piece is inline SVG so it can be swapped for
// custom art later: replace the <svg> inside any hotspot with an <img>.

type Bag = {
  href: string;
  short: string;
  tag: string;
  left: string;
  body: string;
  top: string;
  matcha?: boolean;
  rim?: string;
};

const bags: Bag[] = [
  { href: "#projects", short: "PROJECTS", tag: "House blend · Projects", left: "30%", body: "#C79A6B", top: "#A97C50" },
  { href: "#experience", short: "EXPERIENCE", tag: "Dark roast · Experience", left: "42%", body: "#3A2A22", top: "#1E1713", rim: "#8A6E5A" },
  { href: "#about", short: "ABOUT", tag: "Single origin · About", left: "54%", body: "#D9C6A4", top: "#BFA77E" },
  { href: "#skills", short: "SKILLS", tag: "Ceremonial matcha · Skills", left: "66%", body: "#7E9B5A", top: "#627D44", matcha: true },
];

function BagArt({ bag }: { bag: Bag }) {
  return (
    <svg viewBox="0 0 100 140" aria-hidden="true">
      <path d="M14 22 L86 22 L90 134 Q90 140 84 140 L16 140 Q10 140 10 134 Z" fill={bag.body} stroke={bag.rim} strokeWidth={bag.rim ? 2 : 0} />
      <path d="M18 4 L82 4 L86 24 L14 24 Z" fill={bag.top} stroke={bag.rim} strokeWidth={bag.rim ? 2 : 0} />
      <path d="M18 4 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5" stroke={bag.body} strokeWidth="2" fill="none" />
      <rect x="22" y="48" width="56" height="66" rx="5" fill="#F6EEDF" />
      {bag.matcha ? (
        <>
          <path d="M50 60 Q64 72 50 88 Q36 72 50 60 Z" fill="#7E9B5A" />
          <path d="M50 64 L50 86" stroke="#F6EEDF" strokeWidth="1.5" />
        </>
      ) : (
        <>
          <ellipse cx="50" cy="74" rx="10" ry="13" fill="#3A2A22" />
          <path d="M50 62 Q43 74 50 86" stroke="#F6EEDF" strokeWidth="2" fill="none" />
        </>
      )}
      <text x="50" y="104" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="500" fill="#2F241E" letterSpacing="0.5">
        {bag.short}
      </text>
    </svg>
  );
}

export default function CafeScene() {
  return (
    <nav className="scene" aria-label="Cafe counter: pick something to explore">
      <div className="band" aria-hidden="true" />
      <div className="sign" aria-hidden="true">HOVER THE COUNTER · CLICK TO ORDER</div>

      <a className="hot" href="#photos" aria-label="Photo and video wall" style={{ left: "3%", top: "2%", width: "20%" }}>
        <span className="tag below" aria-hidden="true">Photo &amp; video wall</span>
        <svg viewBox="0 0 200 140" aria-hidden="true">
          <path d="M0 12 Q100 44 200 12" stroke="#8A5A3B" strokeWidth="2" fill="none" />
          <g className="sway">
            <g transform="rotate(-6 43 20)">
              <rect x="18" y="20" width="50" height="60" rx="2" fill="#FFFDF8" />
              <rect x="22" y="24" width="42" height="40" fill="#2F3B4A" />
              <path d="M30 60 L44 34 L58 60 Z" fill="#E9C46A" opacity="0.8" />
            </g>
            <rect x="38" y="14" width="8" height="14" rx="2" fill="#C79A6B" />
          </g>
          <g className="sway" style={{ animationDelay: "-1.6s" }}>
            <rect x="76" y="32" width="50" height="60" rx="2" fill="#FFFDF8" />
            <rect x="80" y="36" width="42" height="40" fill="#7E9B5A" />
            <path d="M80 76 L96 54 L106 66 L114 58 L122 76 Z" fill="#4E6637" />
            <rect x="97" y="26" width="8" height="14" rx="2" fill="#C79A6B" />
          </g>
          <g className="sway" style={{ animationDelay: "-3.1s" }}>
            <g transform="rotate(5 159 22)">
              <rect x="134" y="22" width="50" height="60" rx="2" fill="#FFFDF8" />
              <rect x="138" y="26" width="42" height="40" fill="#A4553A" />
              <circle cx="159" cy="46" r="10" fill="#F6EEDF" opacity="0.85" />
            </g>
            <rect x="155" y="16" width="8" height="14" rx="2" fill="#C79A6B" />
          </g>
        </svg>
      </a>

      <div className="shelf" aria-hidden="true" />

      {bags.map((bag) => (
        <a key={bag.href} className="hot" href={bag.href} aria-label={bag.tag} style={{ left: bag.left, bottom: "50%", width: "9.5%" }}>
          <span className="tag" aria-hidden="true">{bag.tag}</span>
          <BagArt bag={bag} />
        </a>
      ))}

      <a className="hot" href="#music" aria-label="On the speakers: my playlists" style={{ left: "81%", bottom: "50%", width: "13%" }}>
        <span className="tag" aria-hidden="true">On the speakers</span>
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <path d="M42 24 Q80 2 118 24" stroke="#5A3B28" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="8" y="22" width="144" height="84" rx="16" fill="#A4553A" />
          <circle cx="50" cy="64" r="28" fill="#3A2A22" />
          <circle cx="50" cy="64" r="18" fill="none" stroke="#5A3B28" strokeWidth="3" />
          <circle cx="50" cy="64" r="7" fill="#5A3B28" />
          <rect x="92" y="36" width="48" height="24" rx="4" fill="#F6EEDF" />
          {[97, 105, 113, 121, 129].map((x, i) => (
            <rect key={x} className="eq" x={x} y="42" width="5" height="14" fill="#A4553A" style={{ animationDelay: `${-0.17 * i}s` }} />
          ))}
          <circle cx="104" cy="82" r="8" fill="#F6EEDF" />
          <circle cx="128" cy="82" r="8" fill="#F6EEDF" />
        </svg>
      </a>

      <div className="counter" aria-hidden="true" />
      <div className="counter-top" aria-hidden="true" />

      <a className="hot" href="#brewing" aria-label="Now brewing: noj cafe" style={{ left: "5%", bottom: "30%", width: "25%" }}>
        <span className="tag" aria-hidden="true">Now brewing</span>
        <svg viewBox="0 0 240 190" aria-hidden="true">
          <path className="steam" d="M110 26 q-7 -8 0 -15 q7 -7 0 -14" stroke="#FFFDF8" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path className="steam" d="M124 26 q-7 -8 0 -15 q7 -7 0 -14" stroke="#FFFDF8" strokeWidth="3" fill="none" strokeLinecap="round" style={{ animationDelay: "-1.4s" }} />
          <rect x="102" y="28" width="30" height="20" rx="5" fill="#F6EEDF" />
          <rect x="20" y="46" width="200" height="12" rx="4" fill="#8E8579" />
          <rect x="10" y="56" width="220" height="118" rx="14" fill="#C9C1B4" />
          <rect x="24" y="68" width="192" height="40" rx="8" fill="#2F241E" />
          <circle cx="62" cy="88" r="12" fill="#F6EEDF" />
          <path d="M62 88 L70 82" stroke="#A4553A" strokeWidth="2.5" />
          <circle cx="178" cy="88" r="12" fill="#F6EEDF" />
          <path d="M178 88 L172 80" stroke="#A4553A" strokeWidth="2.5" />
          <text x="120" y="93" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#E9C9A0" letterSpacing="2">ANDY&apos;S</text>
          <rect x="52" y="112" width="36" height="14" rx="3" fill="#6B6358" />
          <rect x="86" y="116" width="32" height="6" rx="3" fill="#2F241E" />
          <rect x="152" y="112" width="36" height="14" rx="3" fill="#6B6358" />
          <rect x="186" y="116" width="32" height="6" rx="3" fill="#2F241E" />
          <rect x="58" y="138" width="24" height="20" rx="4" fill="#F6EEDF" />
          <rect x="158" y="138" width="24" height="20" rx="4" fill="#F6EEDF" />
          <rect x="20" y="158" width="200" height="12" rx="4" fill="#6B6358" />
          <rect x="26" y="174" width="22" height="10" rx="2" fill="#5A4E44" />
          <rect x="192" y="174" width="22" height="10" rx="2" fill="#5A4E44" />
        </svg>
      </a>

      <a className="hot" href="#contact" aria-label="Matcha station: say hi" style={{ right: "7%", bottom: "30%", width: "22%" }}>
        <span className="tag" aria-hidden="true">Say hi over matcha</span>
        <svg viewBox="0 0 220 120" aria-hidden="true">
          <rect x="0" y="106" width="220" height="10" rx="3" fill="#C9B48A" />
          <path d="M18 70 Q18 106 66 106 Q114 106 114 70 Z" fill="#3B4A36" />
          <ellipse cx="66" cy="70" rx="48" ry="9" fill="#8FB86A" />
          <ellipse cx="60" cy="69" rx="22" ry="4" fill="#B9D59A" />
          <g className="whisk">
            <rect x="129" y="38" width="10" height="38" rx="3" fill="#D9C08F" />
            <path d="M122 76 L146 76 L152 106 L116 106 Z" fill="#E8D5A8" />
            <path d="M126 78 L122 104 M132 78 L131 104 M138 78 L140 104 M143 78 L148 104" stroke="#C9B48A" strokeWidth="1.5" />
          </g>
          <rect x="158" y="44" width="44" height="10" rx="3" fill="#627D44" />
          <rect x="160" y="52" width="40" height="54" rx="6" fill="#7E9B5A" />
          <circle cx="180" cy="78" r="10" fill="#F6EEDF" />
          <path d="M180 71 Q186 78 180 85 Q174 78 180 71 Z" fill="#7E9B5A" />
        </svg>
      </a>

      <p className="est" aria-hidden="true">ANDY&apos;S · EST. SAN DIEGO</p>
    </nav>
  );
}
