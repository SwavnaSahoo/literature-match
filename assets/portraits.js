// The Reading Room — writer portraits
// Each portrait hand-drawn in flat SVG, inspired by a real photograph or known
// likeness of the writer. Same palette and approach as the Hopper rooms:
// flat shapes, no gradients in the figure, period-appropriate dress and hair.
// All portraits use a 200x260 viewBox, neutral warm background.

const PORTRAITS = {

  // Virginia Woolf — long oval face, dark hair pulled back, sharp profile-like gaze
  woolf: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#3a2820"/>
    <!-- shoulders/dress (dark, soft collar) -->
    <path d="M 30 260 L 50 200 Q 100 185 150 200 L 170 260 Z" fill="#2a1818"/>
    <path d="M 70 200 Q 100 195 130 200 L 125 215 Q 100 210 75 215 Z" fill="#5e3838"/>
    <!-- neck -->
    <rect x="88" y="175" width="24" height="30" fill="#d8a888"/>
    <!-- face, long oval -->
    <ellipse cx="100" cy="130" rx="38" ry="52" fill="#e8b89a"/>
    <!-- hair, pulled back, low bun shape, parted in middle -->
    <path d="M 62 130 Q 58 80 100 70 Q 142 80 138 130 L 138 100 Q 130 75 100 73 Q 70 75 62 100 Z" fill="#2e1a10"/>
    <!-- center part hint -->
    <line x1="100" y1="73" x2="100" y2="90" stroke="#4a2818" stroke-width="1.5"/>
    <!-- bun behind -->
    <ellipse cx="100" cy="155" rx="42" ry="18" fill="#2e1a10" opacity="0.4"/>
    <!-- brow shadow -->
    <path d="M 75 108 Q 100 102 125 108" stroke="#9e7858" stroke-width="1.5" fill="none"/>
    <!-- eyes, deep-set -->
    <ellipse cx="84" cy="122" rx="4" ry="2.5" fill="#2a1810"/>
    <ellipse cx="116" cy="122" rx="4" ry="2.5" fill="#2a1810"/>
    <!-- nose, long -->
    <path d="M 100 122 L 97 148 Q 100 152 103 148 Z" fill="#c89878"/>
    <!-- mouth, thin, slightly downturned -->
    <path d="M 92 162 Q 100 164 108 162" stroke="#8a4838" stroke-width="2" fill="none"/>
    <!-- jaw shadow -->
    <path d="M 70 155 Q 100 178 130 155" stroke="#b8987a" stroke-width="1" fill="none" opacity="0.5"/>
  </svg>`,

  // Marcel Proust — mustache, dark eyes, pale face, the famous bedridden photo look
  proust: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#3e2820"/>
    <!-- shoulders, dark coat -->
    <path d="M 25 260 L 45 195 Q 100 180 155 195 L 175 260 Z" fill="#1e1410"/>
    <!-- white collar -->
    <path d="M 78 195 L 100 215 L 122 195 L 118 205 L 100 220 L 82 205 Z" fill="#e8d8b8"/>
    <!-- bow tie / cravat -->
    <ellipse cx="100" cy="208" rx="14" ry="5" fill="#4a2818"/>
    <!-- neck -->
    <rect x="90" y="175" width="20" height="25" fill="#d4b098"/>
    <!-- face -->
    <ellipse cx="100" cy="128" rx="42" ry="50" fill="#e8c8a8"/>
    <!-- hair, dark, parted, slightly slicked back -->
    <path d="M 58 130 Q 55 75 100 65 Q 145 75 142 130 L 142 95 Q 138 75 100 72 Q 62 75 58 95 Z" fill="#1e1008"/>
    <!-- center part -->
    <line x1="100" y1="72" x2="100" y2="92" stroke="#3a1808" stroke-width="1.5"/>
    <!-- heavy brows -->
    <path d="M 75 107 Q 86 102 95 108" stroke="#2a1408" stroke-width="3" fill="none"/>
    <path d="M 105 108 Q 114 102 125 107" stroke="#2a1408" stroke-width="3" fill="none"/>
    <!-- eyes, dark, large -->
    <ellipse cx="84" cy="120" rx="5" ry="3.5" fill="#1a0e08"/>
    <ellipse cx="116" cy="120" rx="5" ry="3.5" fill="#1a0e08"/>
    <!-- nose -->
    <path d="M 100 122 L 96 152 Q 100 157 104 152 Z" fill="#c8a888"/>
    <!-- famous mustache -->
    <path d="M 78 167 Q 100 160 122 167 Q 115 175 100 172 Q 85 175 78 167 Z" fill="#1e1008"/>
    <!-- mouth under -->
    <path d="M 92 178 Q 100 180 108 178" stroke="#7a3828" stroke-width="1.5" fill="none"/>
  </svg>`,

  // Anton Chekhov — round wire glasses, neat beard, gentle face
  chekhov: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#384230"/>
    <!-- dark suit jacket -->
    <path d="M 25 260 L 45 195 Q 100 180 155 195 L 175 260 Z" fill="#1e1810"/>
    <!-- vest -->
    <path d="M 75 195 L 80 215 L 100 230 L 120 215 L 125 195 Z" fill="#2a2218"/>
    <!-- white shirt + tie -->
    <polygon points="92,195 100,225 108,195" fill="#e8dcb8"/>
    <rect x="96" y="205" width="8" height="20" fill="#4a3828"/>
    <!-- neck -->
    <rect x="90" y="175" width="20" height="25" fill="#d4a888"/>
    <!-- face -->
    <ellipse cx="100" cy="128" rx="42" ry="50" fill="#e8b898"/>
    <!-- hair, dark brown, parted, thinning at temples -->
    <path d="M 60 128 Q 58 80 100 72 Q 142 80 140 128 L 140 105 Q 132 80 100 78 Q 68 80 60 105 Z" fill="#3a2418"/>
    <!-- temple thinning -->
    <ellipse cx="68" cy="100" rx="8" ry="6" fill="#e8b898"/>
    <ellipse cx="132" cy="100" rx="8" ry="6" fill="#e8b898"/>
    <!-- round glasses -->
    <circle cx="84" cy="125" r="11" fill="none" stroke="#1e1408" stroke-width="1.8"/>
    <circle cx="116" cy="125" r="11" fill="none" stroke="#1e1408" stroke-width="1.8"/>
    <line x1="95" y1="125" x2="105" y2="125" stroke="#1e1408" stroke-width="1.5"/>
    <!-- eyes behind glasses -->
    <ellipse cx="84" cy="125" rx="3" ry="2" fill="#2a1810"/>
    <ellipse cx="116" cy="125" rx="3" ry="2" fill="#2a1810"/>
    <!-- nose -->
    <path d="M 100 130 L 97 155 Q 100 159 103 155 Z" fill="#c89878"/>
    <!-- mustache -->
    <path d="M 80 167 Q 100 162 120 167" stroke="#2e1808" stroke-width="3" fill="none"/>
    <!-- short beard -->
    <path d="M 78 172 Q 80 195 100 200 Q 120 195 122 172 Q 110 180 100 180 Q 90 180 78 172 Z" fill="#2e1808"/>
  </svg>`,

  // W. G. Sebald — silver hair, mustache, kind tired eyes
  sebald: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#384038"/>
    <!-- jacket -->
    <path d="M 25 260 L 45 195 Q 100 180 155 195 L 175 260 Z" fill="#2a2820"/>
    <!-- shirt -->
    <polygon points="78,195 100,215 122,195 118,210 100,225 82,210" fill="#d8cab0"/>
    <!-- neck -->
    <rect x="90" y="175" width="20" height="25" fill="#d4a888"/>
    <!-- face -->
    <ellipse cx="100" cy="128" rx="42" ry="50" fill="#e8b898"/>
    <!-- silver/grey hair, full, parted -->
    <path d="M 58 128 Q 55 78 100 68 Q 145 78 142 128 L 142 100 Q 135 75 100 73 Q 65 75 58 100 Z" fill="#a89888"/>
    <line x1="100" y1="73" x2="100" y2="92" stroke="#7a6858" stroke-width="1.5"/>
    <!-- grey brows -->
    <path d="M 73 108 Q 86 104 96 109" stroke="#7a6858" stroke-width="2.5" fill="none"/>
    <path d="M 104 109 Q 114 104 127 108" stroke="#7a6858" stroke-width="2.5" fill="none"/>
    <!-- eyes, slightly downturned -->
    <ellipse cx="84" cy="122" rx="4" ry="2.5" fill="#2a1810"/>
    <ellipse cx="116" cy="122" rx="4" ry="2.5" fill="#2a1810"/>
    <!-- bags under eyes -->
    <path d="M 78 130 Q 84 132 90 130" stroke="#b89880" stroke-width="1" fill="none"/>
    <path d="M 110 130 Q 116 132 122 130" stroke="#b89880" stroke-width="1" fill="none"/>
    <!-- nose -->
    <path d="M 100 125 L 96 155 Q 100 160 104 155 Z" fill="#c89878"/>
    <!-- thick grey mustache -->
    <path d="M 75 168 Q 100 162 125 168 Q 118 178 100 175 Q 82 178 75 168 Z" fill="#a89888"/>
    <!-- mouth under -->
    <path d="M 92 182 Q 100 184 108 182" stroke="#7a3828" stroke-width="1.5" fill="none"/>
  </svg>`,

  // Fyodor Dostoevsky — long beard, intense eyes, gaunt
  dostoevsky: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#3a2818"/>
    <!-- dark coat -->
    <path d="M 25 260 L 45 200 Q 100 185 155 200 L 175 260 Z" fill="#1a1408"/>
    <!-- collar -->
    <path d="M 78 200 L 100 215 L 122 200 L 118 208 L 100 220 L 82 208 Z" fill="#d8c8a8"/>
    <!-- neck (mostly covered by beard) -->
    <rect x="90" y="175" width="20" height="25" fill="#d4a888"/>
    <!-- face, gaunt -->
    <ellipse cx="100" cy="125" rx="40" ry="52" fill="#e8b898"/>
    <!-- hair, dark, swept back, slightly thinning -->
    <path d="M 60 125 Q 58 70 100 65 Q 142 70 140 125 L 140 90 Q 130 70 100 68 Q 70 70 60 90 Z" fill="#3e2818"/>
    <line x1="100" y1="68" x2="100" y2="85" stroke="#5e3828" stroke-width="1.5"/>
    <!-- intense brows -->
    <path d="M 72 105 Q 86 100 96 106" stroke="#2a1808" stroke-width="3" fill="none"/>
    <path d="M 104 106 Q 114 100 128 105" stroke="#2a1808" stroke-width="3" fill="none"/>
    <!-- deep-set intense eyes -->
    <ellipse cx="84" cy="118" rx="4.5" ry="3" fill="#1a0e08"/>
    <ellipse cx="116" cy="118" rx="4.5" ry="3" fill="#1a0e08"/>
    <!-- hollow cheeks -->
    <path d="M 70 138 Q 75 158 85 168" stroke="#c89878" stroke-width="2" fill="none" opacity="0.6"/>
    <path d="M 130 138 Q 125 158 115 168" stroke="#c89878" stroke-width="2" fill="none" opacity="0.6"/>
    <!-- nose -->
    <path d="M 100 120 L 96 152 Q 100 157 104 152 Z" fill="#c89878"/>
    <!-- mustache merging into beard -->
    <path d="M 78 162 Q 100 158 122 162" stroke="#2e1808" stroke-width="2" fill="none"/>
    <!-- long beard -->
    <path d="M 68 165 Q 70 200 85 215 Q 100 222 115 215 Q 130 200 132 165 Q 120 180 100 182 Q 80 180 68 165 Z" fill="#2e1808"/>
    <!-- darker streaks in beard -->
    <path d="M 85 185 Q 90 205 95 215" stroke="#1a0a04" stroke-width="2" fill="none"/>
    <path d="M 115 185 Q 110 205 105 215" stroke="#1a0a04" stroke-width="2" fill="none"/>
  </svg>`,

  // Gabriel García Márquez — gray hair, mustache, warm look
  marquez: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#4a3828"/>
    <!-- light suit -->
    <path d="M 25 260 L 45 195 Q 100 180 155 195 L 175 260 Z" fill="#a88858"/>
    <!-- shirt -->
    <polygon points="78,195 100,220 122,195 118,208 100,228 82,208" fill="#e8d8b8"/>
    <!-- neck -->
    <rect x="90" y="175" width="20" height="25" fill="#b88858"/>
    <!-- face, warm brown -->
    <ellipse cx="100" cy="128" rx="42" ry="50" fill="#c89870"/>
    <!-- curly grey hair -->
    <path d="M 58 128 Q 55 80 100 68 Q 145 80 142 128 L 142 95 Q 135 78 100 75 Q 65 78 58 95 Z" fill="#a89888"/>
    <!-- curl hints -->
    <circle cx="68" cy="88" r="6" fill="#988878"/>
    <circle cx="80" cy="78" r="6" fill="#988878"/>
    <circle cx="100" cy="74" r="6" fill="#a89888"/>
    <circle cx="120" cy="78" r="6" fill="#988878"/>
    <circle cx="132" cy="88" r="6" fill="#988878"/>
    <!-- brows -->
    <path d="M 75 108 Q 86 105 96 109" stroke="#5e4838" stroke-width="2.5" fill="none"/>
    <path d="M 104 109 Q 114 105 125 108" stroke="#5e4838" stroke-width="2.5" fill="none"/>
    <!-- eyes -->
    <ellipse cx="84" cy="122" rx="4" ry="2.5" fill="#2a1810"/>
    <ellipse cx="116" cy="122" rx="4" ry="2.5" fill="#2a1810"/>
    <!-- nose, broader -->
    <path d="M 100 125 L 95 152 Q 100 158 105 152 Z" fill="#a87858"/>
    <!-- grey/dark mustache -->
    <path d="M 76 168 Q 100 162 124 168 Q 118 177 100 174 Q 82 177 76 168 Z" fill="#7a6858"/>
    <!-- slight smile -->
    <path d="M 88 184 Q 100 188 112 184" stroke="#5e3828" stroke-width="2" fill="none"/>
  </svg>`,

  // Toni Morrison — silver locs, warm dark face, sharp eyes
  morrison: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#3a2828"/>
    <!-- garment, dark with warm undertone -->
    <path d="M 25 260 L 45 200 Q 100 185 155 200 L 175 260 Z" fill="#3a1818"/>
    <!-- collar suggestion -->
    <path d="M 75 200 Q 100 210 125 200 L 122 215 Q 100 222 78 215 Z" fill="#1e0808"/>
    <!-- neck -->
    <rect x="88" y="178" width="24" height="22" fill="#6e4830"/>
    <!-- face -->
    <ellipse cx="100" cy="128" rx="42" ry="50" fill="#7a4e30"/>
    <!-- silver locs framing face — multiple thin shapes -->
    <path d="M 55 100 Q 50 60 70 50 L 60 130 Q 56 140 55 130 Z" fill="#c8b8a8"/>
    <path d="M 65 90 Q 62 50 82 45 L 75 135 Q 68 142 65 130 Z" fill="#a89888"/>
    <path d="M 78 80 Q 78 42 100 40 L 95 75 Q 90 65 82 75 Z" fill="#c8b8a8"/>
    <path d="M 100 40 Q 122 42 122 80 L 118 75 Q 110 65 105 75 Z" fill="#a89888"/>
    <path d="M 118 45 Q 138 50 135 90 L 125 135 Q 132 142 135 130 Z" fill="#c8b8a8"/>
    <path d="M 130 50 Q 150 60 145 100 L 140 130 Q 144 140 145 130 Z" fill="#a89888"/>
    <!-- shoulder locs -->
    <path d="M 45 180 Q 48 220 55 250" stroke="#a89888" stroke-width="5" fill="none"/>
    <path d="M 55 175 Q 60 215 68 245" stroke="#c8b8a8" stroke-width="4" fill="none"/>
    <path d="M 145 175 Q 140 215 132 245" stroke="#c8b8a8" stroke-width="4" fill="none"/>
    <path d="M 155 180 Q 152 220 145 250" stroke="#a89888" stroke-width="5" fill="none"/>
    <!-- brows -->
    <path d="M 73 110 Q 86 106 96 110" stroke="#1e0a04" stroke-width="2.5" fill="none"/>
    <path d="M 104 110 Q 114 106 127 110" stroke="#1e0a04" stroke-width="2.5" fill="none"/>
    <!-- eyes, intelligent -->
    <ellipse cx="84" cy="124" rx="4.5" ry="3" fill="#1a0a04"/>
    <ellipse cx="116" cy="124" rx="4.5" ry="3" fill="#1a0a04"/>
    <!-- nose -->
    <path d="M 100 127 L 96 155 Q 100 160 104 155 Z" fill="#5e3a20"/>
    <!-- mouth, generous, slight smile -->
    <path d="M 86 172 Q 100 178 114 172 Q 110 180 100 180 Q 90 180 86 172 Z" fill="#4a2818"/>
  </svg>`,

  // Jane Austen — bonnet, ringlets, the famous sketch by her sister
  austen: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#587058"/>
    <!-- dress, blue-grey -->
    <path d="M 20 260 L 40 200 Q 100 180 160 200 L 180 260 Z" fill="#8a98a8"/>
    <!-- collar/chemisette -->
    <path d="M 70 200 Q 100 215 130 200 L 125 215 Q 100 225 75 215 Z" fill="#f4ecd8"/>
    <!-- ribbon at neck -->
    <rect x="92" y="200" width="16" height="6" fill="#a83838"/>
    <!-- neck -->
    <rect x="90" y="178" width="20" height="22" fill="#e8c8a8"/>
    <!-- face, oval -->
    <ellipse cx="100" cy="128" rx="38" ry="48" fill="#f4cca8"/>
    <!-- bonnet/cap (white, regency style covering hair) -->
    <path d="M 55 130 Q 50 65 100 55 Q 150 65 145 130 L 145 115 Q 140 60 100 58 Q 60 60 55 115 Z" fill="#f4ecd8"/>
    <!-- bonnet ribbon -->
    <path d="M 60 105 Q 50 100 45 90" stroke="#e8d8b8" stroke-width="3" fill="none"/>
    <path d="M 140 105 Q 150 100 155 90" stroke="#e8d8b8" stroke-width="3" fill="none"/>
    <!-- ringlets/curls escaping bonnet at temples -->
    <circle cx="68" cy="120" r="6" fill="#7a4828"/>
    <circle cx="72" cy="132" r="5" fill="#7a4828"/>
    <circle cx="132" cy="120" r="6" fill="#7a4828"/>
    <circle cx="128" cy="132" r="5" fill="#7a4828"/>
    <!-- hair peeking at center -->
    <path d="M 88 100 Q 100 95 112 100 Q 108 110 100 108 Q 92 110 88 100 Z" fill="#7a4828"/>
    <!-- brows, fine -->
    <path d="M 78 116 Q 86 113 94 116" stroke="#5e3a20" stroke-width="1.5" fill="none"/>
    <path d="M 106 116 Q 114 113 122 116" stroke="#5e3a20" stroke-width="1.5" fill="none"/>
    <!-- eyes, alert -->
    <ellipse cx="86" cy="128" rx="3.5" ry="2.5" fill="#2a1810"/>
    <ellipse cx="114" cy="128" rx="3.5" ry="2.5" fill="#2a1810"/>
    <!-- nose, small straight -->
    <path d="M 100 132 L 97 154 Q 100 158 103 154 Z" fill="#d4a888"/>
    <!-- small wry mouth -->
    <path d="M 92 168 Q 100 172 108 168" stroke="#a85838" stroke-width="1.5" fill="none"/>
    <!-- slight cheek blush -->
    <ellipse cx="78" cy="148" rx="6" ry="4" fill="#e8a888" opacity="0.4"/>
    <ellipse cx="122" cy="148" rx="6" ry="4" fill="#e8a888" opacity="0.4"/>
  </svg>`,

  // Herman Melville — full beard, fierce gaze, sea-captain look
  melville: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#2a3848"/>
    <!-- dark coat -->
    <path d="M 25 260 L 45 200 Q 100 185 155 200 L 175 260 Z" fill="#1a1a1a"/>
    <!-- collar -->
    <path d="M 78 200 L 100 215 L 122 200 L 118 208 L 100 220 L 82 208 Z" fill="#d8c8a8"/>
    <!-- neck (covered by beard) -->
    <rect x="90" y="175" width="20" height="25" fill="#d4a888"/>
    <!-- face -->
    <ellipse cx="100" cy="125" rx="42" ry="50" fill="#e8b89a"/>
    <!-- hair, dark, slightly wavy -->
    <path d="M 58 125 Q 55 75 100 65 Q 145 75 142 125 L 142 95 Q 135 75 100 72 Q 65 75 58 95 Z" fill="#3a2418"/>
    <!-- wave hints -->
    <path d="M 65 85 Q 75 80 85 85" stroke="#2a1408" stroke-width="2" fill="none"/>
    <path d="M 115 85 Q 125 80 135 85" stroke="#2a1408" stroke-width="2" fill="none"/>
    <!-- heavy brows -->
    <path d="M 72 108 Q 86 103 96 109" stroke="#2a1408" stroke-width="3.5" fill="none"/>
    <path d="M 104 109 Q 114 103 128 108" stroke="#2a1408" stroke-width="3.5" fill="none"/>
    <!-- fierce eyes -->
    <ellipse cx="84" cy="122" rx="4.5" ry="3" fill="#1a0e08"/>
    <ellipse cx="116" cy="122" rx="4.5" ry="3" fill="#1a0e08"/>
    <!-- nose, strong -->
    <path d="M 100 125 L 95 155 Q 100 160 105 155 Z" fill="#c89878"/>
    <!-- mustache merging into full beard -->
    <path d="M 76 165 Q 100 160 124 165" stroke="#3a2418" stroke-width="2" fill="none"/>
    <!-- huge full beard -->
    <path d="M 60 168 Q 60 215 80 230 Q 100 240 120 230 Q 140 215 140 168 Q 125 185 100 187 Q 75 185 60 168 Z" fill="#3a2418"/>
    <!-- beard texture lines -->
    <path d="M 75 195 Q 78 215 82 230" stroke="#2a1408" stroke-width="1.5" fill="none"/>
    <path d="M 100 200 Q 100 220 100 235" stroke="#2a1408" stroke-width="1.5" fill="none"/>
    <path d="M 125 195 Q 122 215 118 230" stroke="#2a1408" stroke-width="1.5" fill="none"/>
  </svg>`,

  // Italo Calvino — sharp face, slight smile, intellectual
  calvino: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#4a4858"/>
    <!-- jacket -->
    <path d="M 25 260 L 45 195 Q 100 180 155 195 L 175 260 Z" fill="#2a2828"/>
    <!-- shirt + tie -->
    <polygon points="80,195 100,225 120,195 118,205 100,215 82,205" fill="#e8e0c8"/>
    <rect x="96" y="208" width="8" height="18" fill="#5e3038"/>
    <!-- neck -->
    <rect x="90" y="175" width="20" height="25" fill="#d4a888"/>
    <!-- face, somewhat narrow -->
    <ellipse cx="100" cy="128" rx="40" ry="50" fill="#e8b898"/>
    <!-- hair, dark, swept back, high forehead -->
    <path d="M 60 128 Q 58 88 100 80 Q 142 88 140 128 L 140 105 Q 130 88 100 86 Q 70 88 60 105 Z" fill="#3a2418"/>
    <!-- receding temples -->
    <ellipse cx="68" cy="105" rx="9" ry="8" fill="#e8b898"/>
    <ellipse cx="132" cy="105" rx="9" ry="8" fill="#e8b898"/>
    <!-- thoughtful brows -->
    <path d="M 75 113 Q 86 108 96 113" stroke="#3a2418" stroke-width="2.5" fill="none"/>
    <path d="M 104 113 Q 114 108 125 113" stroke="#3a2418" stroke-width="2.5" fill="none"/>
    <!-- eyes -->
    <ellipse cx="84" cy="125" rx="4" ry="2.5" fill="#2a1810"/>
    <ellipse cx="116" cy="125" rx="4" ry="2.5" fill="#2a1810"/>
    <!-- nose, sharp -->
    <path d="M 100 128 L 96 158 Q 100 163 104 158 Z" fill="#c89878"/>
    <!-- slight smile -->
    <path d="M 88 178 Q 100 184 112 178" stroke="#7a3828" stroke-width="2" fill="none"/>
    <!-- chin definition -->
    <path d="M 80 190 Q 100 200 120 190" stroke="#b89880" stroke-width="1" fill="none" opacity="0.4"/>
  </svg>`,

  // Mark Twain — white mane, white mustache, white suit
  twain: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#684838"/>
    <!-- famous white suit -->
    <path d="M 25 260 L 45 200 Q 100 185 155 200 L 175 260 Z" fill="#e8dcc4"/>
    <!-- shadow on white suit -->
    <path d="M 100 195 L 90 240 L 100 260 L 110 240 Z" fill="#c8b898"/>
    <!-- shirt + bowtie -->
    <polygon points="80,200 100,220 120,200" fill="#f4ecd8"/>
    <ellipse cx="100" cy="208" rx="14" ry="5" fill="#1a1408"/>
    <!-- neck -->
    <rect x="90" y="175" width="20" height="25" fill="#d4a888"/>
    <!-- face -->
    <ellipse cx="100" cy="128" rx="42" ry="50" fill="#e8b898"/>
    <!-- famous white wild hair -->
    <path d="M 50 130 Q 45 70 100 60 Q 155 70 150 130 L 150 100 Q 140 70 100 68 Q 60 70 50 100 Z" fill="#e8dcc4"/>
    <!-- wild hair tufts -->
    <ellipse cx="55" cy="85" rx="10" ry="14" fill="#e8dcc4"/>
    <ellipse cx="145" cy="85" rx="10" ry="14" fill="#e8dcc4"/>
    <ellipse cx="70" cy="65" rx="8" ry="10" fill="#e8dcc4"/>
    <ellipse cx="130" cy="65" rx="8" ry="10" fill="#e8dcc4"/>
    <!-- bushy white brows -->
    <path d="M 72 108 Q 86 100 96 108" stroke="#d8c8a8" stroke-width="4" fill="none"/>
    <path d="M 104 108 Q 114 100 128 108" stroke="#d8c8a8" stroke-width="4" fill="none"/>
    <!-- eyes, twinkle -->
    <ellipse cx="84" cy="122" rx="4" ry="2.5" fill="#2a1810"/>
    <ellipse cx="116" cy="122" rx="4" ry="2.5" fill="#2a1810"/>
    <!-- crow's feet -->
    <line x1="68" y1="125" x2="74" y2="128" stroke="#b89880" stroke-width="1"/>
    <line x1="68" y1="121" x2="74" y2="120" stroke="#b89880" stroke-width="1"/>
    <line x1="126" y1="120" x2="132" y2="121" stroke="#b89880" stroke-width="1"/>
    <line x1="126" y1="128" x2="132" y2="125" stroke="#b89880" stroke-width="1"/>
    <!-- nose -->
    <path d="M 100 125 L 95 155 Q 100 160 105 155 Z" fill="#c89878"/>
    <!-- famous huge white mustache, drooping -->
    <path d="M 65 165 Q 100 158 135 165 Q 130 185 100 180 Q 70 185 65 165 Z" fill="#e8dcc4"/>
    <path d="M 65 165 Q 60 180 65 195" stroke="#d8c8a8" stroke-width="6" fill="none"/>
    <path d="M 135 165 Q 140 180 135 195" stroke="#d8c8a8" stroke-width="6" fill="none"/>
  </svg>`,

  // Jorge Luis Borges — older, sightless gaze, gentle smile
  borges: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#383428"/>
    <!-- dark suit -->
    <path d="M 25 260 L 45 200 Q 100 185 155 200 L 175 260 Z" fill="#1a1810"/>
    <!-- shirt + tie -->
    <polygon points="80,200 100,225 120,200 118,210 100,222 82,210" fill="#d8c8a8"/>
    <rect x="96" y="210" width="8" height="18" fill="#3e2818"/>
    <!-- neck -->
    <rect x="90" y="175" width="20" height="25" fill="#d4b098"/>
    <!-- face, older, broader -->
    <ellipse cx="100" cy="128" rx="44" ry="48" fill="#e8c8a8"/>
    <!-- white hair, neat, parted -->
    <path d="M 56 130 Q 56 85 100 78 Q 144 85 144 130 L 144 105 Q 138 82 100 80 Q 62 82 56 105 Z" fill="#d8c8b0"/>
    <line x1="100" y1="80" x2="100" y2="98" stroke="#a89888" stroke-width="1.5"/>
    <!-- thin white brows -->
    <path d="M 76 113 Q 86 110 95 113" stroke="#a89888" stroke-width="2" fill="none"/>
    <path d="M 105 113 Q 114 110 124 113" stroke="#a89888" stroke-width="2" fill="none"/>
    <!-- eyes, sightless — softer, vague -->
    <ellipse cx="84" cy="125" rx="4.5" ry="2.5" fill="#c8b8a8"/>
    <ellipse cx="116" cy="125" rx="4.5" ry="2.5" fill="#c8b8a8"/>
    <ellipse cx="84" cy="125" rx="2" ry="1.5" fill="#7a6858"/>
    <ellipse cx="116" cy="125" rx="2" ry="1.5" fill="#7a6858"/>
    <!-- bags under eyes — older man -->
    <path d="M 76 133 Q 86 137 95 133" stroke="#b89880" stroke-width="1.2" fill="none"/>
    <path d="M 105 133 Q 116 137 125 133" stroke="#b89880" stroke-width="1.2" fill="none"/>
    <!-- nose, prominent -->
    <path d="M 100 128 L 95 158 Q 100 163 105 158 Z" fill="#c8a888"/>
    <!-- gentle smile -->
    <path d="M 86 178 Q 100 184 114 178" stroke="#7a3828" stroke-width="2" fill="none"/>
    <!-- jowls -->
    <path d="M 65 168 Q 75 195 95 200" stroke="#c8a888" stroke-width="1.5" fill="none" opacity="0.5"/>
    <path d="M 135 168 Q 125 195 105 200" stroke="#c8a888" stroke-width="1.5" fill="none" opacity="0.5"/>
  </svg>`,

  // Rabindranath Tagore — flowing white beard and hair, robe, serene
  tagore: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#3a3030"/>
    <!-- white robe / shawl -->
    <path d="M 15 260 L 35 195 Q 100 180 165 195 L 185 260 Z" fill="#e8dcc4"/>
    <!-- folds -->
    <path d="M 60 220 L 70 260" stroke="#c8bca4" stroke-width="2" fill="none"/>
    <path d="M 130 220 L 140 260" stroke="#c8bca4" stroke-width="2" fill="none"/>
    <!-- neck -->
    <rect x="90" y="175" width="20" height="25" fill="#b88858"/>
    <!-- face, warm brown -->
    <ellipse cx="100" cy="125" rx="40" ry="48" fill="#a87848"/>
    <!-- long white flowing hair -->
    <path d="M 50 130 Q 40 60 100 50 Q 160 60 150 130 L 145 100 Q 140 65 100 60 Q 60 65 55 100 Z" fill="#e8dcc4"/>
    <!-- hair on shoulders/back -->
    <path d="M 45 130 Q 35 180 45 230" stroke="#e8dcc4" stroke-width="8" fill="none"/>
    <path d="M 155 130 Q 165 180 155 230" stroke="#e8dcc4" stroke-width="8" fill="none"/>
    <!-- white brows -->
    <path d="M 73 110 Q 86 106 96 110" stroke="#c8b8a4" stroke-width="3" fill="none"/>
    <path d="M 104 110 Q 114 106 127 110" stroke="#c8b8a4" stroke-width="3" fill="none"/>
    <!-- contemplative deep eyes -->
    <ellipse cx="84" cy="123" rx="4" ry="2.5" fill="#1e0a04"/>
    <ellipse cx="116" cy="123" rx="4" ry="2.5" fill="#1e0a04"/>
    <!-- nose -->
    <path d="M 100 125 L 96 152 Q 100 157 104 152 Z" fill="#8a5838"/>
    <!-- mustache flowing into beard -->
    <path d="M 75 165 Q 100 158 125 165" stroke="#d8c8b4" stroke-width="3" fill="none"/>
    <!-- long flowing beard -->
    <path d="M 55 168 Q 45 220 60 250 Q 100 260 140 250 Q 155 220 145 168 Q 125 190 100 192 Q 75 190 55 168 Z" fill="#e8dcc4"/>
    <!-- beard texture -->
    <path d="M 80 200 Q 82 230 88 250" stroke="#c8bca4" stroke-width="1.5" fill="none"/>
    <path d="M 100 205 Q 100 235 100 255" stroke="#c8bca4" stroke-width="1.5" fill="none"/>
    <path d="M 120 200 Q 118 230 112 250" stroke="#c8bca4" stroke-width="1.5" fill="none"/>
  </svg>`,

  // Haruki Murakami — round face, short hair, slight smile, glasses-less, contemporary
  murakami: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#2e3848"/>
    <!-- casual dark shirt/jacket -->
    <path d="M 25 260 L 45 200 Q 100 185 155 200 L 175 260 Z" fill="#1a2030"/>
    <!-- T-shirt collar suggestion -->
    <path d="M 80 200 Q 100 210 120 200 L 118 215 Q 100 220 82 215 Z" fill="#2a3848"/>
    <!-- neck -->
    <rect x="90" y="175" width="20" height="25" fill="#e8b898"/>
    <!-- face, rounder, friendly -->
    <ellipse cx="100" cy="128" rx="42" ry="48" fill="#e8b898"/>
    <!-- short greying hair, neat -->
    <path d="M 60 128 Q 58 88 100 80 Q 142 88 140 128 L 140 102 Q 132 84 100 82 Q 68 84 60 102 Z" fill="#5e4838"/>
    <!-- grey streaks at temples -->
    <path d="M 60 100 Q 65 95 72 102" stroke="#a89888" stroke-width="2" fill="none"/>
    <path d="M 128 102 Q 135 95 140 100" stroke="#a89888" stroke-width="2" fill="none"/>
    <!-- brows -->
    <path d="M 75 113 Q 86 110 96 114" stroke="#3a2818" stroke-width="2" fill="none"/>
    <path d="M 104 114 Q 114 110 125 113" stroke="#3a2818" stroke-width="2" fill="none"/>
    <!-- eyes, slightly hooded, kind -->
    <ellipse cx="84" cy="125" rx="4" ry="2.5" fill="#1a0e08"/>
    <ellipse cx="116" cy="125" rx="4" ry="2.5" fill="#1a0e08"/>
    <!-- crow's feet — middle aged -->
    <line x1="68" y1="122" x2="74" y2="124" stroke="#b89880" stroke-width="1"/>
    <line x1="68" y1="128" x2="74" y2="128" stroke="#b89880" stroke-width="1"/>
    <line x1="126" y1="124" x2="132" y2="122" stroke="#b89880" stroke-width="1"/>
    <line x1="126" y1="128" x2="132" y2="128" stroke="#b89880" stroke-width="1"/>
    <!-- nose -->
    <path d="M 100 128 L 96 155 Q 100 159 104 155 Z" fill="#c89878"/>
    <!-- slight smile -->
    <path d="M 88 175 Q 100 180 112 175" stroke="#5e3828" stroke-width="2" fill="none"/>
    <!-- friendly chin -->
    <path d="M 78 188 Q 100 198 122 188" stroke="#c8a888" stroke-width="1" fill="none" opacity="0.4"/>
  </svg>`,

  // Chinua Achebe — gentle face, glasses, distinguished
  achebe: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#384830"/>
    <!-- patterned shirt/jacket suggestion -->
    <path d="M 25 260 L 45 200 Q 100 185 155 200 L 175 260 Z" fill="#2a2418"/>
    <!-- collar -->
    <path d="M 75 200 Q 100 215 125 200 L 122 215 Q 100 222 78 215 Z" fill="#d8c8a8"/>
    <!-- neck -->
    <rect x="88" y="178" width="24" height="22" fill="#6e4830"/>
    <!-- face -->
    <ellipse cx="100" cy="128" rx="42" ry="50" fill="#7a4e30"/>
    <!-- short greying hair, close-cropped -->
    <path d="M 62 128 Q 60 92 100 86 Q 140 92 138 128 L 138 110 Q 130 90 100 88 Q 70 90 62 110 Z" fill="#3e2820"/>
    <!-- grey hint -->
    <path d="M 65 105 Q 75 100 80 108" stroke="#7a6858" stroke-width="1.5" fill="none"/>
    <path d="M 120 108 Q 125 100 135 105" stroke="#7a6858" stroke-width="1.5" fill="none"/>
    <!-- brows -->
    <path d="M 72 116 Q 86 112 96 116" stroke="#1e0a04" stroke-width="2.5" fill="none"/>
    <path d="M 104 116 Q 114 112 128 116" stroke="#1e0a04" stroke-width="2.5" fill="none"/>
    <!-- thick glasses, larger frames -->
    <rect x="68" y="118" width="28" height="20" fill="none" stroke="#1e1408" stroke-width="2" rx="3"/>
    <rect x="104" y="118" width="28" height="20" fill="none" stroke="#1e1408" stroke-width="2" rx="3"/>
    <line x1="96" y1="128" x2="104" y2="128" stroke="#1e1408" stroke-width="1.5"/>
    <!-- eyes behind glasses -->
    <ellipse cx="82" cy="128" rx="3" ry="2" fill="#1a0a04"/>
    <ellipse cx="118" cy="128" rx="3" ry="2" fill="#1a0a04"/>
    <!-- nose, broader -->
    <path d="M 100 132 L 95 158 Q 100 162 105 158 Z" fill="#5e3a20"/>
    <!-- mustache -->
    <path d="M 80 170 Q 100 165 120 170" stroke="#2e1808" stroke-width="3" fill="none"/>
    <!-- small smile -->
    <path d="M 88 184 Q 100 188 112 184" stroke="#3a1408" stroke-width="2" fill="none"/>
    <!-- short trimmed beard hint -->
    <path d="M 75 178 Q 80 195 100 198 Q 120 195 125 178" stroke="#2e1808" stroke-width="2" fill="none"/>
  </svg>`,

  // Murasaki Shikibu — Heian noblewoman, twelve-layered robes, hair flowing
  murasaki: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#3a2838"/>
    <!-- Junihitoe (twelve-layered robe) — visible layers -->
    <path d="M 5 260 L 15 200 Q 100 175 185 200 L 195 260 Z" fill="#a83a48"/>
    <path d="M 15 260 L 25 215 Q 100 195 175 215 L 185 260 Z" fill="#c8587a"/>
    <path d="M 25 260 L 35 225 Q 100 210 165 225 L 175 260 Z" fill="#d88898"/>
    <!-- inner collar / white silk -->
    <path d="M 78 200 Q 100 215 122 200 L 118 222 Q 100 230 82 222 Z" fill="#f4ecd8"/>
    <!-- neck -->
    <rect x="90" y="178" width="20" height="22" fill="#f4d8b8"/>
    <!-- face, pale (Heian beauty ideal) -->
    <ellipse cx="100" cy="128" rx="40" ry="50" fill="#f8e8d0"/>
    <!-- long flowing black hair — frames face and falls behind -->
    <path d="M 60 130 Q 55 75 100 70 Q 145 75 140 130 L 140 100 Q 135 73 100 72 Q 65 73 60 100 Z" fill="#1a0a08"/>
    <!-- hair flowing down beside and behind (the famous Heian long hair) -->
    <path d="M 55 130 Q 30 200 35 260" fill="#1a0a08"/>
    <path d="M 145 130 Q 170 200 165 260" fill="#1a0a08"/>
    <path d="M 50 145 Q 25 220 28 260" stroke="#1a0a08" stroke-width="14" fill="none"/>
    <path d="M 150 145 Q 175 220 172 260" stroke="#1a0a08" stroke-width="14" fill="none"/>
    <!-- center part -->
    <line x1="100" y1="72" x2="100" y2="92" stroke="#0a0404" stroke-width="2"/>
    <!-- delicate thin brows (Heian style — painted high) -->
    <ellipse cx="82" cy="108" rx="6" ry="1.5" fill="#1a0a08"/>
    <ellipse cx="118" cy="108" rx="6" ry="1.5" fill="#1a0a08"/>
    <!-- small dark eyes, slightly downcast -->
    <path d="M 78 122 Q 85 124 90 122" stroke="#1a0a08" stroke-width="2" fill="none"/>
    <path d="M 110 122 Q 116 124 122 122" stroke="#1a0a08" stroke-width="2" fill="none"/>
    <!-- small nose -->
    <path d="M 100 128 L 98 148 Q 100 151 102 148 Z" fill="#e8c8a8"/>
    <!-- small red painted mouth (Heian style) -->
    <ellipse cx="100" cy="162" rx="5" ry="3" fill="#a83838"/>
    <!-- subtle pale rouge -->
    <ellipse cx="74" cy="142" rx="6" ry="4" fill="#e8a888" opacity="0.3"/>
    <ellipse cx="126" cy="142" rx="6" ry="4" fill="#e8a888" opacity="0.3"/>
  </svg>`,

  // Du Fu — Tang scholar, simple robe, weathered face, beard, sad eyes
  dufu: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#384830"/>
    <!-- scholar's robe, brown/grey -->
    <path d="M 25 260 L 45 200 Q 100 180 155 200 L 175 260 Z" fill="#6e5838"/>
    <!-- inner robe collar (crossed) -->
    <path d="M 70 200 L 100 220 L 130 200 L 125 220 L 100 235 L 75 220 Z" fill="#e8d8b0"/>
    <path d="M 100 200 L 100 230" stroke="#3e2818" stroke-width="2"/>
    <!-- neck -->
    <rect x="90" y="178" width="20" height="22" fill="#d4a878"/>
    <!-- face, weathered -->
    <ellipse cx="100" cy="125" rx="40" ry="50" fill="#d4a878"/>
    <!-- Tang scholar's cap (futou) — black, simple -->
    <path d="M 55 95 Q 50 70 100 65 Q 150 70 145 95 Q 140 85 100 82 Q 60 85 55 95 Z" fill="#1a0a04"/>
    <path d="M 50 85 Q 100 60 150 85" stroke="#1a0a04" stroke-width="8" fill="none"/>
    <!-- thin brows -->
    <path d="M 76 110 Q 86 107 95 111" stroke="#3a2418" stroke-width="2" fill="none"/>
    <path d="M 105 111 Q 114 107 124 110" stroke="#3a2418" stroke-width="2" fill="none"/>
    <!-- sad, downturned eyes -->
    <path d="M 78 122 L 90 125" stroke="#2a1408" stroke-width="2.5" fill="none"/>
    <path d="M 110 125 L 122 122" stroke="#2a1408" stroke-width="2.5" fill="none"/>
    <ellipse cx="84" cy="123" rx="3" ry="2" fill="#1a0a04"/>
    <ellipse cx="116" cy="123" rx="3" ry="2" fill="#1a0a04"/>
    <!-- hollow cheeks (the poet was thin in his last years) -->
    <path d="M 70 140 Q 72 160 82 170" stroke="#a87848" stroke-width="2" fill="none" opacity="0.6"/>
    <path d="M 130 140 Q 128 160 118 170" stroke="#a87848" stroke-width="2" fill="none" opacity="0.6"/>
    <!-- nose -->
    <path d="M 100 128 L 97 152 Q 100 156 103 152 Z" fill="#a87848"/>
    <!-- thin mustache -->
    <path d="M 80 165 Q 100 160 120 165" stroke="#3a2418" stroke-width="2.5" fill="none"/>
    <!-- long thin scholar's beard -->
    <path d="M 80 168 Q 80 215 95 240 Q 100 245 105 240 Q 120 215 120 168 Q 110 178 100 178 Q 90 178 80 168 Z" fill="#3a2418"/>
    <!-- darker streaks -->
    <path d="M 90 190 Q 95 220 98 240" stroke="#1a0a04" stroke-width="1.5" fill="none"/>
    <path d="M 110 190 Q 105 220 102 240" stroke="#1a0a04" stroke-width="1.5" fill="none"/>
  </svg>`,

  // Leo Tolstoy — long white beard, peasant shirt, intense eyes
  tolstoy: `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="260" fill="#3a2818"/>
    <!-- white peasant shirt (rubakha) — famously what late-Tolstoy wore -->
    <path d="M 25 260 L 45 200 Q 100 185 155 200 L 175 260 Z" fill="#d8c8a8"/>
    <!-- collar embroidery (Russian style) -->
    <path d="M 80 200 L 120 200" stroke="#3a1808" stroke-width="2"/>
    <rect x="95" y="200" width="10" height="20" fill="none" stroke="#5e3828" stroke-width="1"/>
    <line x1="100" y1="200" x2="100" y2="225" stroke="#5e3828" stroke-width="1"/>
    <!-- belt at waist -->
    <rect x="35" y="240" width="130" height="6" fill="#3e2818"/>
    <!-- neck -->
    <rect x="90" y="175" width="20" height="25" fill="#d4a888"/>
    <!-- face -->
    <ellipse cx="100" cy="125" rx="42" ry="50" fill="#e8b898"/>
    <!-- balding/receding white hair on sides -->
    <path d="M 58 130 Q 56 90 100 90 Q 144 90 142 130 L 142 110 Q 130 92 100 92 Q 70 92 58 110 Z" fill="#e8dcc4"/>
    <!-- bare top of head -->
    <ellipse cx="100" cy="95" rx="35" ry="12" fill="#e8b898"/>
    <!-- bushy white brows -->
    <path d="M 70 110 Q 86 102 96 110" stroke="#d8c8a8" stroke-width="4" fill="none"/>
    <path d="M 104 110 Q 114 102 130 110" stroke="#d8c8a8" stroke-width="4" fill="none"/>
    <!-- intense, piercing eyes -->
    <ellipse cx="84" cy="122" rx="5" ry="3" fill="#1a0e08"/>
    <ellipse cx="116" cy="122" rx="5" ry="3" fill="#1a0e08"/>
    <!-- deep wrinkles around eyes -->
    <line x1="65" y1="120" x2="73" y2="122" stroke="#a87858" stroke-width="1.5"/>
    <line x1="65" y1="126" x2="73" y2="126" stroke="#a87858" stroke-width="1.5"/>
    <line x1="127" y1="122" x2="135" y2="120" stroke="#a87858" stroke-width="1.5"/>
    <line x1="127" y1="126" x2="135" y2="126" stroke="#a87858" stroke-width="1.5"/>
    <!-- nose, strong -->
    <path d="M 100 125 L 95 155 Q 100 160 105 155 Z" fill="#c89878"/>
    <!-- massive white mustache -->
    <path d="M 65 165 Q 100 158 135 165 Q 128 180 100 178 Q 72 180 65 165 Z" fill="#e8dcc4"/>
    <!-- huge prophetic white beard -->
    <path d="M 55 168 Q 45 230 70 250 Q 100 260 130 250 Q 155 230 145 168 Q 125 188 100 190 Q 75 188 55 168 Z" fill="#e8dcc4"/>
    <!-- beard texture lines -->
    <path d="M 75 200 Q 78 230 82 250" stroke="#c8bca4" stroke-width="1.5" fill="none"/>
    <path d="M 100 210 Q 100 235 100 255" stroke="#c8bca4" stroke-width="1.5" fill="none"/>
    <path d="M 125 200 Q 122 230 118 250" stroke="#c8bca4" stroke-width="1.5" fill="none"/>
  </svg>`,
};

if (typeof window !== 'undefined') {
  window.PORTRAITS = PORTRAITS;
}
