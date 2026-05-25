// The Reading Room — paintings (after Edward Hopper)
// Each composition is hand-coded SVG, inspired by a specific Hopper work.

const PAINTINGS = {
  morningSun: {
    title: 'Morning Sun, 1952',
    svg: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="700" fill="#8a6a52"/>
      <polygon points="180,80 460,80 460,500 180,500" fill="#d49c70"/>
      <polygon points="180,500 460,500 460,700 0,700 0,580" fill="#6e4836"/>
      <polygon points="460,500 600,500 600,700 460,700" fill="#3e2820"/>
      <rect x="220" y="120" width="200" height="280" fill="#f4d49a"/>
      <line x1="320" y1="120" x2="320" y2="400" stroke="#8a6a52" stroke-width="3"/>
      <line x1="220" y1="260" x2="420" y2="260" stroke="#8a6a52" stroke-width="3"/>
      <rect x="223" y="123" width="94" height="134" fill="#c8d4d0"/>
      <rect x="323" y="123" width="94" height="134" fill="#c8d4d0"/>
      <rect x="223" y="263" width="94" height="134" fill="#a8b8b4"/>
      <rect x="323" y="263" width="94" height="134" fill="#a8b8b4"/>
      <rect x="40" y="500" width="380" height="120" fill="#d8b890"/>
      <rect x="40" y="600" width="380" height="20" fill="#8a6a52"/>
      <path d="M 130 500 L 145 420 L 175 410 L 210 415 L 245 430 L 260 460 L 280 500 Z" fill="#e8a888"/>
      <ellipse cx="155" cy="395" rx="22" ry="26" fill="#e8a888"/>
      <path d="M 135 380 Q 130 360 145 360 Q 165 358 175 375 Q 178 395 165 410 L 145 410 Q 132 405 135 380 Z" fill="#5e3828"/>
      <path d="M 175 410 L 210 415 L 245 430 L 240 450 L 200 445 L 175 440 Z" fill="#c89878"/>
    </svg>`
  },
  capeCodEvening: {
    title: 'Cape Cod Evening, 1939',
    svg: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="ccsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d4a878"/><stop offset="50%" stop-color="#a88058"/><stop offset="100%" stop-color="#5e4838"/></linearGradient></defs>
      <rect x="0" y="0" width="600" height="400" fill="url(#ccsky)"/>
      <path d="M 0 380 L 80 340 L 160 360 L 240 320 L 340 350 L 440 310 L 540 340 L 600 320 L 600 410 L 0 410 Z" fill="#3a3220"/>
      <rect x="0" y="400" width="600" height="300" fill="#7a6838"/>
      <path d="M 0 480 Q 100 470 200 478 T 400 475 T 600 480 L 600 700 L 0 700 Z" fill="#5e5028"/>
      <polygon points="200,260 440,260 440,440 200,440" fill="#c8a070"/>
      <polygon points="440,260 480,280 480,460 440,440" fill="#6e4836"/>
      <polygon points="190,260 450,260 470,220 210,220" fill="#5e3828"/>
      <polygon points="450,260 480,280 500,240 470,220" fill="#3e2820"/>
      <rect x="240" y="300" width="55" height="70" fill="#f4d878"/>
      <line x1="267" y1="300" x2="267" y2="370" stroke="#3a2820" stroke-width="2"/>
      <line x1="240" y1="335" x2="295" y2="335" stroke="#3a2820" stroke-width="2"/>
      <rect x="340" y="300" width="55" height="70" fill="#f4d878"/>
      <line x1="367" y1="300" x2="367" y2="370" stroke="#3a2820" stroke-width="2"/>
      <line x1="340" y1="335" x2="395" y2="335" stroke="#3a2820" stroke-width="2"/>
      <rect x="300" y="380" width="40" height="60" fill="#3a2820"/>
    </svg>`
  },
  automat: {
    title: 'Automat, 1927',
    svg: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="700" fill="#1a1408"/>
      <ellipse cx="120" cy="100" rx="35" ry="18" fill="#d49c50" opacity="0.8"/>
      <ellipse cx="300" cy="100" rx="35" ry="18" fill="#d49c50" opacity="0.8"/>
      <ellipse cx="480" cy="100" rx="35" ry="18" fill="#d49c50" opacity="0.8"/>
      <ellipse cx="200" cy="180" rx="28" ry="14" fill="#a87830" opacity="0.6"/>
      <ellipse cx="380" cy="180" rx="28" ry="14" fill="#a87830" opacity="0.6"/>
      <polygon points="0,400 600,400 600,700 0,700" fill="#8a6840"/>
      <ellipse cx="300" cy="540" rx="180" ry="40" fill="#3a2818"/>
      <ellipse cx="300" cy="530" rx="180" ry="40" fill="#5e4028"/>
      <ellipse cx="260" cy="510" rx="22" ry="8" fill="#1a1208"/>
      <rect x="238" y="490" width="44" height="22" fill="#e8d4b0"/>
      <ellipse cx="260" cy="490" rx="22" ry="6" fill="#3a2008"/>
      <path d="M 240 460 L 220 380 L 230 350 L 260 340 L 295 340 L 320 350 L 330 380 L 315 460 Z" fill="#3e3028"/>
      <path d="M 260 360 L 295 360 L 300 380 L 290 400 L 265 400 L 255 380 Z" fill="#7a5040"/>
      <ellipse cx="278" cy="340" rx="22" ry="26" fill="#e8b89a"/>
      <path d="M 254 320 Q 250 295 278 290 Q 306 295 302 320 Q 302 335 290 340 L 266 340 Q 254 335 254 320 Z" fill="#5e3828"/>
      <ellipse cx="278" cy="325" rx="26" ry="6" fill="#3e1808"/>
    </svg>`
  },
  roomInBrooklyn: {
    title: 'Room in Brooklyn, 1932',
    svg: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="700" fill="#d49c70"/>
      <polygon points="0,0 120,0 120,700 0,700" fill="#8a6438"/>
      <rect x="180" y="140" width="80" height="320" fill="#c8b890"/>
      <rect x="280" y="140" width="80" height="320" fill="#c8b890"/>
      <rect x="380" y="140" width="80" height="320" fill="#c8b890"/>
      <polygon points="183,260 257,260 257,300 183,300" fill="#a89070"/>
      <polygon points="283,240 357,240 357,310 283,310" fill="#988060"/>
      <polygon points="383,250 457,250 457,300 383,300" fill="#a89070"/>
      <polygon points="183,300 257,300 257,360 183,360" fill="#7a6850"/>
      <polygon points="283,310 357,310 357,360 283,360" fill="#6e5c44"/>
      <polygon points="383,300 457,300 457,360 383,360" fill="#7a6850"/>
      <line x1="220" y1="140" x2="220" y2="460" stroke="#5e4028" stroke-width="3"/>
      <line x1="320" y1="140" x2="320" y2="460" stroke="#5e4028" stroke-width="3"/>
      <line x1="420" y1="140" x2="420" y2="460" stroke="#5e4028" stroke-width="3"/>
      <line x1="180" y1="300" x2="460" y2="300" stroke="#5e4028" stroke-width="3"/>
      <polygon points="0,520 600,520 600,700 0,700" fill="#6e4836"/>
      <ellipse cx="300" cy="560" rx="120" ry="22" fill="#3e2820"/>
      <ellipse cx="300" cy="552" rx="120" ry="22" fill="#5e3828"/>
      <ellipse cx="160" cy="380" rx="50" ry="80" fill="#3e1820"/>
      <ellipse cx="160" cy="305" rx="22" ry="26" fill="#d8a888"/>
      <path d="M 140 290 Q 138 270 158 268 Q 180 270 182 290 Q 184 310 175 318 L 145 318 Q 138 310 140 290 Z" fill="#3e2820"/>
    </svg>`
  },
  nighthawks: {
    title: 'Nighthawks, 1942',
    svg: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="700" fill="#1a2030"/>
      <rect x="0" y="0" width="600" height="180" fill="#2e2820"/>
      <polygon points="0,520 600,520 600,560 0,560" fill="#3e3028"/>
      <polygon points="0,560 600,560 600,700 0,700" fill="#1e1820"/>
      <polygon points="80,200 520,200 520,520 80,520" fill="#3a4a3a"/>
      <polygon points="100,220 500,220 500,500 100,500" fill="#d4b048"/>
      <polygon points="100,440 500,440 500,500 100,500" fill="#6e4828"/>
      <polygon points="100,220 500,220 500,300 100,300" fill="#e8c468"/>
      <rect x="220" y="320" width="30" height="60" fill="#a87838"/>
      <rect x="265" y="320" width="30" height="60" fill="#a87838"/>
      <ellipse cx="380" cy="365" rx="14" ry="16" fill="#e8c89c"/>
      <rect x="365" y="378" width="30" height="50" fill="#f8f4e8"/>
      <ellipse cx="280" cy="370" rx="13" ry="15" fill="#d8a888"/>
      <rect x="266" y="383" width="28" height="50" fill="#a83828"/>
      <ellipse cx="245" cy="370" rx="13" ry="15" fill="#d8a888"/>
      <rect x="231" y="383" width="28" height="50" fill="#3a3028"/>
      <ellipse cx="160" cy="375" rx="13" ry="15" fill="#3e2818"/>
      <rect x="146" y="388" width="28" height="50" fill="#2e2418"/>
      <line x1="300" y1="220" x2="300" y2="500" stroke="#2a2018" stroke-width="3"/>
    </svg>`
  },
  roomsByTheSea: {
    title: 'Rooms by the Sea, 1951',
    svg: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="700" fill="#e8c890"/>
      <polygon points="450,0 600,0 600,700 450,700" fill="#a88058"/>
      <polygon points="0,460 450,460 350,700 0,700" fill="#d4a868"/>
      <polygon points="350,700 450,460 600,460 600,700" fill="#6e4836"/>
      <rect x="180" y="180" width="220" height="320" fill="#3a3028"/>
      <rect x="195" y="195" width="190" height="120" fill="#9ab4b8"/>
      <rect x="195" y="315" width="190" height="170" fill="#3a5868"/>
      <line x1="195" y1="315" x2="385" y2="315" stroke="#2a3848" stroke-width="2"/>
      <rect x="180" y="180" width="220" height="8" fill="#5e3828"/>
      <rect x="180" y="180" width="8" height="320" fill="#5e3828"/>
      <rect x="392" y="180" width="8" height="320" fill="#5e3828"/>
      <polygon points="200,500 380,500 320,640 140,640" fill="#f4d878" opacity="0.5"/>
    </svg>`
  },
  hotelRoom: {
    title: 'Hotel Room, 1931',
    svg: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="700" fill="#5e3848"/>
      <polygon points="380,0 600,0 600,700 380,700" fill="#3e2030"/>
      <polygon points="0,520 600,520 600,700 0,700" fill="#2a1818"/>
      <polygon points="0,620 600,620 600,700 0,700" fill="#3e2818"/>
      <polygon points="120,440 320,440 360,640 80,640" fill="#e8c89c"/>
      <polygon points="80,640 360,640 360,660 80,660" fill="#1e1008"/>
      <path d="M 180 480 L 240 480 L 250 600 L 195 605 Z" fill="#d4a878"/>
      <path d="M 180 380 L 245 380 L 260 440 L 235 470 L 180 470 Z" fill="#a83838"/>
      <ellipse cx="215" cy="365" rx="22" ry="24" fill="#e8b898"/>
      <path d="M 195 350 Q 192 332 215 328 Q 240 332 238 350 Q 240 370 228 378 L 200 378 Q 192 370 195 350 Z" fill="#3e1808"/>
      <rect x="195" y="455" width="50" height="30" fill="#f4ecd8"/>
    </svg>`
  },
  sunlightCafeteria: {
    title: 'Sunlight in a Cafeteria, 1958',
    svg: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="700" fill="#c8a878"/>
      <polygon points="0,0 200,0 200,700 0,700" fill="#7a5838"/>
      <polygon points="200,420 480,420 600,700 100,700" fill="#f4d878"/>
      <polygon points="480,420 600,420 600,700" fill="#a87848"/>
      <rect x="380" y="80" width="220" height="340" fill="#d4c498"/>
      <polygon points="395,260 470,260 470,400 395,400" fill="#a88858"/>
      <polygon points="475,240 555,240 555,400 475,400" fill="#988050"/>
      <line x1="490" y1="80" x2="490" y2="420" stroke="#3a2818" stroke-width="3"/>
      <line x1="380" y1="240" x2="600" y2="240" stroke="#3a2818" stroke-width="3"/>
      <ellipse cx="280" cy="530" rx="80" ry="14" fill="#3a2818"/>
      <ellipse cx="280" cy="524" rx="80" ry="14" fill="#5e3828"/>
      <ellipse cx="200" cy="430" rx="14" ry="17" fill="#d8a888"/>
      <rect x="186" y="445" width="30" height="80" fill="#3a2820"/>
      <ellipse cx="350" cy="430" rx="14" ry="17" fill="#e8b89a"/>
      <rect x="336" y="445" width="30" height="80" fill="#d4a868"/>
    </svg>`
  },
  womanInSun: {
    title: 'A Woman in the Sun, 1961',
    svg: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="700" fill="#6e4836"/>
      <polygon points="0,440 600,440 600,700 0,700" fill="#3e2818"/>
      <polygon points="100,80 360,80 360,440 100,440" fill="#e8c878"/>
      <polygon points="100,440 360,440 280,700 20,700" fill="#d4a858"/>
      <rect x="160" y="120" width="140" height="180" fill="#c8b890"/>
      <line x1="230" y1="120" x2="230" y2="300" stroke="#5e4028" stroke-width="2"/>
      <line x1="160" y1="210" x2="300" y2="210" stroke="#5e4028" stroke-width="2"/>
      <rect x="380" y="430" width="220" height="80" fill="#8a6848"/>
      <rect x="380" y="500" width="220" height="20" fill="#3e2818"/>
      <rect x="200" y="310" width="36" height="130" fill="#e8b898"/>
      <rect x="195" y="240" width="46" height="80" fill="#e8b898"/>
      <ellipse cx="210" cy="220" rx="20" ry="24" fill="#e8b898"/>
      <path d="M 198 205 Q 195 188 215 185 Q 235 188 235 205 Q 238 225 225 233 L 205 233 Q 195 225 198 205 Z" fill="#5e3020"/>
    </svg>`
  },
  compartmentC: {
    title: 'Compartment C, Car 293, 1938',
    svg: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="700" fill="#3a4838"/>
      <rect x="0" y="0" width="600" height="120" fill="#2a3028"/>
      <rect x="40" y="120" width="520" height="80" fill="#5e6848"/>
      <rect x="60" y="220" width="220" height="180" fill="#8aa0a8"/>
      <line x1="60" y1="310" x2="280" y2="310" stroke="#5e7068" stroke-width="2"/>
      <rect x="60" y="310" width="220" height="90" fill="#5e5838"/>
      <rect x="60" y="220" width="220" height="90" fill="#a8b8c0"/>
      <rect x="60" y="220" width="220" height="8" fill="#3a2818"/>
      <rect x="60" y="392" width="220" height="8" fill="#3a2818"/>
      <rect x="60" y="220" width="8" height="180" fill="#3a2818"/>
      <rect x="272" y="220" width="8" height="180" fill="#3a2818"/>
      <rect x="0" y="440" width="600" height="180" fill="#7a3838"/>
      <rect x="0" y="600" width="600" height="20" fill="#4e1818"/>
      <rect x="380" y="500" width="60" height="120" fill="#5e3838"/>
      <path d="M 360 410 L 460 410 L 470 500 L 360 500 Z" fill="#a83838"/>
      <ellipse cx="410" cy="395" rx="20" ry="24" fill="#e8b89a"/>
      <path d="M 390 380 Q 388 360 410 358 Q 432 360 432 380 Q 434 400 422 408 L 398 408 Q 388 400 390 380 Z" fill="#3a1808"/>
      <polygon points="370,470 450,470 460,500 360,500" fill="#f4ecd8"/>
      <line x1="410" y1="470" x2="410" y2="500" stroke="#a88068" stroke-width="2"/>
    </svg>`
  },
  summerInTheCity: {
    title: 'Summer in the City, 1949',
    svg: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="600" height="700" fill="#d8b890"/>
      <polygon points="0,0 180,0 180,700 0,700" fill="#8a6448"/>
      <polygon points="0,520 600,520 600,700 0,700" fill="#5e3828"/>
      <polygon points="180,520 600,520 500,700 100,700" fill="#a87848"/>
      <rect x="420" y="60" width="160" height="380" fill="#c8c0a0"/>
      <rect x="435" y="240" width="60" height="200" fill="#988058"/>
      <rect x="505" y="220" width="60" height="220" fill="#a88860"/>
      <line x1="500" y1="60" x2="500" y2="440" stroke="#3a2818" stroke-width="3"/>
      <line x1="420" y1="250" x2="580" y2="250" stroke="#3a2818" stroke-width="3"/>
      <rect x="60" y="380" width="320" height="100" fill="#e8d4a8"/>
      <rect x="60" y="460" width="320" height="20" fill="#5e3828"/>
      <ellipse cx="170" cy="370" rx="14" ry="16" fill="#d4a888"/>
      <path d="M 152 380 L 198 380 L 210 460 L 142 460 Z" fill="#3e2818"/>
      <ellipse cx="320" cy="300" rx="12" ry="14" fill="#e8b89a"/>
      <rect x="306" y="310" width="28" height="80" fill="#d4a868"/>
    </svg>`
  },
};

// Helper to render a painting into a room
function setPainting(key) {
  const painting = PAINTINGS[key];
  if (!painting) return;
  const target = document.querySelector('.room__painting');
  const caption = document.querySelector('.room__caption');
  if (target) target.innerHTML = painting.svg;
  if (caption) caption.textContent = `${painting.title} · After Edward Hopper`;
}

// Grain SVG (shared, injected once)
function injectGrain() {
  const target = document.querySelector('.room__grain');
  if (!target) return;
  target.innerHTML = `<svg width="100%" height="100%"><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#grain)"/></svg>`;
}

if (typeof window !== 'undefined') {
  window.PAINTINGS = PAINTINGS;
  window.setPainting = setPainting;
  window.injectGrain = injectGrain;
}
