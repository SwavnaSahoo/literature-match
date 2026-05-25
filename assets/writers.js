// The Reading Room — writers + recommendation engine
//
// VIBE VECTOR APPROACH
// Every writer scores on six dimensions. Every quiz answer adds a small vector
// onto a running tally. The closest writer to the user's total is the match.
// This means every possible combination of answers produces a real recommendation
// — not a fallback. Run it with random answers; you'll see every writer come up.
//
// The six dimensions:
//   interiority  — how deep into the mind they go (high = Woolf, Proust; low = Twain, Marquez)
//   warmth       — companionable, humane, generous (high = Marquez, Chekhov; low = Borges, Sebald)
//   density      — language and ideas thick on the page (high = Melville, Dostoevsky; low = Chekhov, Austen)
//   melancholy   — the prevailing weather (high = Sebald, Morrison; low = Twain, Austen)
//   strangeness  — how much they bend reality (high = Borges, Calvino, Marquez; low = Austen, Twain)
//   moralWeight  — how much the book argues about how to live (high = Dostoevsky, Morrison; low = Calvino, Borges)
//
// Scores from 0 to 1.

const WRITERS = {
  woolf: {
    name: 'Virginia Woolf', book: 'To the Lighthouse', painting: 'morningSun', slug: 'woolf',
    vibe: { interiority: 1.00, warmth: 0.45, density: 0.50, melancholy: 0.65, strangeness: 0.45, moralWeight: 0.40 },
  },
  proust: {
    name: 'Marcel Proust', book: "Swann's Way", painting: 'roomInBrooklyn', slug: 'proust',
    vibe: { interiority: 1.00, warmth: 0.50, density: 0.95, melancholy: 0.80, strangeness: 0.25, moralWeight: 0.45 },
  },
  chekhov: {
    name: 'Anton Chekhov', book: 'The Lady with the Dog', painting: 'compartmentC', slug: 'chekhov',
    vibe: { interiority: 0.50, warmth: 0.90, density: 0.20, melancholy: 0.65, strangeness: 0.05, moralWeight: 0.55 },
  },
  sebald: {
    name: 'W. G. Sebald', book: 'The Rings of Saturn', painting: 'roomsByTheSea', slug: 'sebald',
    vibe: { interiority: 0.70, warmth: 0.15, density: 0.85, melancholy: 1.00, strangeness: 0.70, moralWeight: 0.75 },
  },
  dostoevsky: {
    name: 'Fyodor Dostoevsky', book: 'Notes from Underground', painting: 'hotelRoom', slug: 'dostoevsky',
    vibe: { interiority: 0.85, warmth: 0.25, density: 0.90, melancholy: 0.85, strangeness: 0.35, moralWeight: 1.00 },
  },
  marquez: {
    name: 'Gabriel García Márquez', book: 'One Hundred Years of Solitude', painting: 'summerInTheCity', slug: 'marquez',
    vibe: { interiority: 0.30, warmth: 0.90, density: 0.70, melancholy: 0.55, strangeness: 1.00, moralWeight: 0.55 },
  },
  morrison: {
    name: 'Toni Morrison', book: 'Beloved', painting: 'capeCodEvening', slug: 'morrison',
    vibe: { interiority: 0.75, warmth: 0.55, density: 0.85, melancholy: 0.95, strangeness: 0.70, moralWeight: 1.00 },
  },
  austen: {
    name: 'Jane Austen', book: 'Pride and Prejudice', painting: 'sunlightCafeteria', slug: 'austen',
    vibe: { interiority: 0.50, warmth: 0.70, density: 0.30, melancholy: 0.20, strangeness: 0.00, moralWeight: 0.85 },
  },
  melville: {
    name: 'Herman Melville', book: 'Moby-Dick', painting: 'capeCodEvening', slug: 'melville',
    vibe: { interiority: 0.55, warmth: 0.30, density: 1.00, melancholy: 0.60, strangeness: 0.70, moralWeight: 0.90 },
  },
  calvino: {
    name: 'Italo Calvino', book: 'Invisible Cities', painting: 'roomsByTheSea', slug: 'calvino',
    vibe: { interiority: 0.35, warmth: 0.55, density: 0.35, melancholy: 0.40, strangeness: 1.00, moralWeight: 0.20 },
  },
  twain: {
    name: 'Mark Twain', book: 'The Adventures of Huckleberry Finn', painting: 'summerInTheCity', slug: 'twain',
    vibe: { interiority: 0.20, warmth: 0.95, density: 0.25, melancholy: 0.35, strangeness: 0.15, moralWeight: 0.80 },
  },
  borges: {
    name: 'Jorge Luis Borges', book: 'Ficciones', painting: 'automat', slug: 'borges',
    vibe: { interiority: 0.60, warmth: 0.10, density: 0.80, melancholy: 0.40, strangeness: 1.00, moralWeight: 0.30 },
  },
  tagore: {
    name: 'Rabindranath Tagore', book: 'Gitanjali', painting: 'morningSun', slug: 'tagore',
    vibe: { interiority: 0.80, warmth: 1.00, density: 0.40, melancholy: 0.45, strangeness: 0.65, moralWeight: 0.95 },
  },
  murakami: {
    name: 'Haruki Murakami', book: 'Norwegian Wood', painting: 'automat', slug: 'murakami',
    vibe: { interiority: 0.55, warmth: 0.40, density: 0.35, melancholy: 0.90, strangeness: 0.80, moralWeight: 0.15 },
  },
  achebe: {
    name: 'Chinua Achebe', book: 'Things Fall Apart', painting: 'sunlightCafeteria', slug: 'achebe',
    vibe: { interiority: 0.35, warmth: 0.75, density: 0.60, melancholy: 0.55, strangeness: 0.30, moralWeight: 1.00 },
  },
  murasaki: {
    name: 'Murasaki Shikibu', book: 'The Tale of Genji', painting: 'roomInBrooklyn', slug: 'murasaki',
    vibe: { interiority: 0.90, warmth: 0.65, density: 0.95, melancholy: 0.90, strangeness: 0.55, moralWeight: 0.35 },
  },
  dufu: {
    name: 'Du Fu', book: 'Selected Poems', painting: 'capeCodEvening', slug: 'dufu',
    vibe: { interiority: 0.65, warmth: 0.75, density: 0.30, melancholy: 1.00, strangeness: 0.20, moralWeight: 0.65 },
  },
  tolstoy: {
    name: 'Leo Tolstoy', book: 'Anna Karenina', painting: 'summerInTheCity', slug: 'tolstoy',
    vibe: { interiority: 0.75, warmth: 0.65, density: 0.85, melancholy: 0.55, strangeness: 0.05, moralWeight: 1.00 },
  },
};

// ============================================================
// Answer vectors — every quiz answer is a partial vector contribution.
// Sum across all 9 answers, normalize, then find nearest writer.
// ============================================================

const ANSWER_VECTORS = {
  feeling: {
    excitement:    { warmth: 0.8, strangeness: 0.6 },
    comfort:       { warmth: 1.0, melancholy: 0.4 },
    companionship: { warmth: 1.0, moralWeight: 0.7 },
    awe:           { strangeness: 0.9, density: 0.7, moralWeight: 0.7 },
    longing:       { interiority: 1.0, melancholy: 1.0 },
    mischief:      { warmth: 0.7, strangeness: 0.8 },
  },
  childhood: {
    friends:    { warmth: 1.0 },
    hobby:      { interiority: 0.9, density: 0.5 },
    family:     { warmth: 0.9, moralWeight: 0.8 },
    reading:    { interiority: 1.0, strangeness: 0.5 },
    adventures: { warmth: 0.6, strangeness: 0.8, density: 0.4 },
    observing:  { interiority: 0.8, moralWeight: 0.9, melancholy: 0.5 },
  },
  scene: {
    soup:    { warmth: 1.0, melancholy: 0.5 },
    pizza:   { warmth: 1.0 },
    fire:    { strangeness: 0.6, melancholy: 0.9, density: 0.6 },
    library: { interiority: 0.7, density: 1.0, strangeness: 0.6 },
    market:  { warmth: 0.8, strangeness: 0.9 },
    porch:   { warmth: 1.0, melancholy: 0.5 },
  },
  learning: {
    school:      { moralWeight: 0.9, warmth: 0.5 },
    mentor:      { warmth: 0.8, moralWeight: 1.0 },
    alone:       { interiority: 1.0, density: 0.8 },
    doing:       { warmth: 0.5, strangeness: 0.6, moralWeight: 0.6 },
    overhearing: { interiority: 0.7, melancholy: 0.7, strangeness: 0.4 },
  },
  group_chat: {
    planner:    { warmth: 0.7, moralWeight: 1.0 },
    ponderer:   { interiority: 1.0, density: 0.8, melancholy: 0.7 },
    jester:     { warmth: 1.0, strangeness: 0.5 },
    lurker:     { interiority: 0.7, strangeness: 0.8, density: 0.7 },
    confidant:  { warmth: 0.9, moralWeight: 0.9, melancholy: 0.6 },
    instigator: { density: 0.9, moralWeight: 1.0 },
  },
  pace: {
    slow:     { interiority: 1.0, melancholy: 0.8 },
    steady:   { warmth: 0.7, moralWeight: 0.8 },
    restless: { strangeness: 1.0, density: 0.6 },
    urgent:   { density: 0.8, moralWeight: 1.0, melancholy: 0.6 },
  },
  evening: {
    people:        { warmth: 1.0 },
    project:       { interiority: 0.9, density: 0.8 },
    wandering:     { interiority: 0.6, strangeness: 0.9, melancholy: 0.8 },
    absorbing:     { interiority: 0.9, density: 0.7 },
    doing_nothing: { interiority: 0.7, melancholy: 0.7, strangeness: 0.5 },
  },
  weather: {
    storm: { density: 1.0, moralWeight: 1.0 },
    snow:  { interiority: 0.7, melancholy: 1.0 },
    sun:   { warmth: 1.0 },
    fog:   { interiority: 0.6, strangeness: 1.0, melancholy: 0.7 },
    dusk:  { melancholy: 1.0, interiority: 0.6 },
  },
  company: {
    dreamers:  { strangeness: 1.0, interiority: 0.5 },
    thinkers:  { density: 1.0, moralWeight: 1.0 },
    families:  { warmth: 1.0, moralWeight: 0.8 },
    strangers: { strangeness: 0.7, warmth: 0.5 },
    ghosts:    { melancholy: 1.0, strangeness: 0.7, moralWeight: 0.8 },
  },
};

const DIMENSIONS = ['interiority', 'warmth', 'density', 'melancholy', 'strangeness', 'moralWeight'];

function buildUserVector(answers) {
  const v = Object.fromEntries(DIMENSIONS.map(d => [d, 0]));
  const count = Object.keys(answers).length || 1;
  for (const [questionId, answerValue] of Object.entries(answers)) {
    const contribution = ANSWER_VECTORS[questionId]?.[answerValue];
    if (!contribution) continue;
    for (const dim of DIMENSIONS) {
      v[dim] += contribution[dim] || 0;
    }
  }
  // First: average across questions answered. This gives the user's vibe *profile*
  // (their tendency on each axis) instead of their cumulative tally, so dimensions
  // that appear in many answers don't snowball into dominance.
  for (const dim of DIMENSIONS) v[dim] = v[dim] / count;
  // Then: rescale so the user's strongest dimension lands at ~0.95 — matching the
  // top end of the writer vectors. This preserves the user's relative shape while
  // putting them in the same space as the writers, so distances are meaningful.
  const peak = Math.max(...Object.values(v), 0.01);
  const target = 0.95;
  const scale = target / peak;
  for (const dim of DIMENSIONS) v[dim] = v[dim] * scale;
  return v;
}

function distance(a, b) {
  return Math.sqrt(DIMENSIONS.reduce((sum, d) => {
    const diff = (a[d] || 0) - (b[d] || 0);
    return sum + diff * diff;
  }, 0));
}

function recommendWriter(answers) {
  const userVector = buildUserVector(answers);
  let best = null;
  let bestDist = Infinity;
  for (const writer of Object.values(WRITERS)) {
    const d = distance(userVector, writer.vibe);
    if (d < bestDist) {
      bestDist = d;
      best = writer;
    }
  }
  return best || WRITERS.woolf;
}

// Expose internals so you can debug in the browser console
if (typeof window !== 'undefined') {
  window.WRITERS = WRITERS;
  window.ANSWER_VECTORS = ANSWER_VECTORS;
  window.recommendWriter = recommendWriter;
  window.buildUserVector = buildUserVector;
}
