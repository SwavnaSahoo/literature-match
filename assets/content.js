// Long-form content for each writer page
// Each writer has: name, dates, country, painting, lede, sections, reading order, references

const WRITER_CONTENT = {

  woolf: {
    name: 'Virginia Woolf',
    dates: '1882 — 1941',
    country: 'England',
    painting: 'morningSun',
    lede: 'Consciousness as weather. Thoughts drift, time bends, ordinary moments turn luminous.',
    sections: [
      { title: 'A life',
        body: `<p>She was English, born in Bloomsbury in 1882, the daughter of a famous Victorian literary critic, raised in a house full of writers and ideas and unspoken griefs. She lost her mother at thirteen, her half-sister soon after, her father at twenty-two, her brother at twenty-four — and that scaffolding of early loss shapes everything she ever wrote.</p>
        <p>She was at the center of the Bloomsbury Group, a circle of writers and artists in early-20th-century London who took ideas, art, and unconventional lives seriously. She married Leonard Woolf in 1912; together they ran the Hogarth Press out of their house, hand-setting type for books that would shape the century — including the first English edition of Freud.</p>
        <p>She struggled with mental illness her whole life. In March 1941, at fifty-nine, she walked into the River Ouse with stones in her coat pockets and drowned herself. She left a letter for Leonard: <em>"I don't think two people could have been happier than we have been."</em></p>` },
      { title: 'What her writing actually does',
        body: `<p>Most fiction before Woolf treated thought as something a character <em>had</em> — a clear opinion, a decision, a feeling identified and named. Woolf treated thought as something that <strong>flowed</strong>. A character would notice the clock, remember a child, feel a draft, half-think about dinner, recall a face — all in one sentence, all at once, the way minds actually work.</p>
        <p>This is what people mean when they call her a modernist. It's not difficulty for its own sake. It's an attempt to put on the page what it actually feels like to be alive inside your own head for one ordinary afternoon.</p>
        <blockquote>"Life is not a series of gig lamps symmetrically arranged; life is a luminous halo, a semi-transparent envelope surrounding us from the beginning of consciousness to the end."</blockquote>
        <p>Her sentences are long and curl back on themselves. Her time is elastic — a single moment can take a chapter, a decade can pass in a paragraph. She is interested in what we don't say to each other at dinner.</p>` },
      { title: 'Why <em>To the Lighthouse</em>',
        body: `<p>It is the most personal of her novels and the most beautiful. A family is at a summer house in Scotland. The mother promises her son they will sail to the lighthouse tomorrow. They do not. Years pass. The war happens. The house empties and fills again. Finally, someone makes the trip.</p>
        <p>That is the whole plot. Inside that almost-nothing, Woolf accomplishes one of the great feats in English fiction: she shows you a marriage from the inside, a parent's love that contains everything including resentment, the way a house holds the memory of the people who lived in it, the slow physics of grief, and the strange small triumph of finally finishing the thing you set out to do, even if it takes ten years and the original reason for doing it is long gone.</p>
        <p>It will reward slow reading. Don't fight the drift; that <em>is</em> the book.</p>` },
    ],
    reading_order: [
      { title: 'To the Lighthouse', note: 'Start here. The doorway in.' },
      { title: 'Mrs Dalloway', note: 'A single day in London; her purest novel.' },
      { title: 'A Room of One\'s Own', note: 'Her essay; required for anyone who writes.' },
      { title: 'Orlando', note: 'Her playful, time-bending love letter to Vita Sackville-West.' },
      { title: 'The Waves', note: 'The hardest, the strangest, the deepest.' },
    ],
    references: [
      { source: 'Poetry Foundation', title: 'Virginia Woolf — life and works', url: 'https://www.poetryfoundation.org/poets/virginia-woolf' },
      { source: 'The Paris Review', title: 'On Mrs Dalloway and the moment', url: 'https://www.theparisreview.org/authors/4612/virginia-woolf' },
      { source: 'The British Library', title: 'Discovering Literature: Virginia Woolf', url: 'https://www.bl.uk/people/virginia-woolf' },
    ],
  },

  proust: {
    name: 'Marcel Proust',
    dates: '1871 — 1922',
    country: 'France',
    painting: 'roomInBrooklyn',
    lede: 'A long, slow unspooling of memory. A single taste opening into thousands of pages.',
    sections: [
      { title: 'A life',
        body: `<p>He was French, born outside Paris in 1871, the son of a celebrated doctor and a Jewish mother whom he loved with a complexity that would shape his entire work. He was sickly from childhood — chronic, severe asthma — and he never quite outgrew the role of the precocious, watchful, fragile boy.</p>
        <p>In his twenties and thirties he was a social butterfly, charming his way through Parisian salons, taking notes the whole time without anyone realizing. When his mother died in 1905, something broke and something opened. He withdrew almost entirely from society into a cork-lined bedroom on the Boulevard Haussmann to write the one enormous book he had been preparing for his entire life.</p>
        <p>He worked at night, slept by day, wrote on small bits of paper that he pinned and glued and pasted into the manuscript. He revised obsessively, even on the galley proofs, even after parts of the book were published. He was still revising when he died of pneumonia in 1922 at fifty-one. The last three volumes were published posthumously.</p>` },
      { title: 'What his writing actually does',
        body: `<p>Proust wrote one book, called <em>In Search of Lost Time</em>, in seven volumes, roughly 4,000 pages and 1.5 million words long. It is the longest novel commonly read for pleasure. It does not have a plot in any normal sense.</p>
        <p>What it has instead is a narrator — sometimes called Marcel, sometimes not — who is trying to understand his own life by remembering it. The famous beginning: he dips a small cake called a madeleine into tea, tastes it, and is suddenly returned to a childhood Sunday morning in the village of Combray. The taste releases the memory. The memory releases another memory. By the end of the book, the narrator has recovered nearly his entire life by following these threads, and realizes that the recovery itself is the meaning.</p>
        <blockquote>"The real voyage of discovery consists not in seeking new landscapes, but in having new eyes."</blockquote>
        <p>His sentences are famously long — sometimes a single sentence runs more than a page — but they are not chaotic. They are precisely shaped, each clause modifying the one before it, the whole sentence working like a Bach fugue: introducing a theme, developing it, returning to it changed.</p>` },
      { title: 'Why <em>Swann\'s Way</em>',
        body: `<p>It is the first volume and the one most readers can finish in a month. It contains the most famous passages — the madeleine, the goodnight kiss the boy waits for from his mother, the long account of Charles Swann's love affair with a courtesan named Odette — and it gives you the full taste of Proust without committing you to all seven volumes.</p>
        <p>Many people stop after <em>Swann's Way</em>, having gotten what they came for. Some keep going for years. Both are valid.</p>
        <p>One practical note: choose your translation carefully. The Lydia Davis translation of <em>Swann's Way</em> is the most faithful and most readable for contemporary English speakers. The older Moncrieff translation is more lyrical but takes liberties.</p>` },
    ],
    reading_order: [
      { title: "Swann's Way", note: 'Volume I. Begin here.' },
      { title: 'In the Shadow of Young Girls in Flower', note: 'Volume II. Adolescence and the seaside.' },
      { title: 'The Guermantes Way', note: 'Volume III. Society, aristocracy, illness.' },
      { title: 'Sodom and Gomorrah', note: 'Volume IV. The secret lives the salons hide.' },
      { title: 'The remaining three', note: 'For when you cannot stop.' },
    ],
    references: [
      { source: 'The Paris Review', title: 'How Proust Can Change Your Life', url: 'https://www.theparisreview.org/blog/2018/07/10/how-proust-can-change-your-life/' },
      { source: 'The New Yorker', title: 'Proust\'s Way', url: 'https://www.newyorker.com/magazine/2003/01/13/the-other-life' },
      { source: 'Lit Hub', title: 'On translating Proust — a Lydia Davis essay', url: 'https://lithub.com/lydia-davis-on-the-pleasures-of-translating-proust/' },
    ],
  },

  chekhov: {
    name: 'Anton Chekhov',
    dates: '1860 — 1904',
    country: 'Russia',
    painting: 'compartmentC',
    lede: 'Quiet, humane, unresolved. Nothing big happens; everything important does.',
    sections: [
      { title: 'A life',
        body: `<p>He was Russian, born in 1860 in Taganrog, a port town on the Sea of Azov, to a grocer father who beat him and a gentle mother who told him stories. The grocer went bankrupt and the family fled to Moscow; Chekhov, sixteen, stayed behind to finish school, supporting himself by tutoring.</p>
        <p>He put himself through medical school by writing comic sketches for newspapers — hundreds of them, fast and witty and forgettable. Then, slowly, he began to write differently. He kept practicing medicine his whole life. He treated peasants for free. He once said, <em>"Medicine is my lawful wife, literature my mistress."</em></p>
        <p>He had tuberculosis, almost certainly contracted from his patients, and he hid it from his family for years. He traveled to the penal colony on Sakhalin Island and wrote a long, devastating book about what he saw. He married an actress, Olga Knipper, late in his short life. He died at forty-four in a hotel in the Black Forest. His last words were reportedly <em>"It's been a long time since I drank champagne."</em> He drank a glass and died.</p>` },
      { title: 'What his writing actually does',
        body: `<p>Chekhov is the writer who taught the modern short story how to end. Before him, stories tended to have a moral — a clear lesson, a tidy resolution, a punchline. Chekhov stopped doing that. His stories end the way real situations end: ambiguously, with something just barely understood by the people in them, with the reader sitting up and realizing the whole story has been doing something it never announced.</p>
        <p>He is also the great writer of small humiliations and small graces. A man waits all day for a woman who does not come. A teacher realizes her students will never love her. A widower understands, too late, what his marriage was. The events are small. The recognitions are everything.</p>
        <blockquote>"Any idiot can face a crisis; it's day-to-day living that wears you out."</blockquote>
        <p>His plays — <em>The Seagull</em>, <em>Uncle Vanya</em>, <em>Three Sisters</em>, <em>The Cherry Orchard</em> — work the same way. People sit around a country house and almost talk about what is actually happening. Time passes. The orchard is sold. Somebody picks up a gun.</p>` },
      { title: 'Why <em>The Lady with the Dog</em>',
        body: `<p>It is his most perfect story, and it is twenty pages long. A married man meets a married woman at a seaside resort. They begin an affair. They expect it to end when they return home to their respective cities. Instead, they cannot stop. The story is about what they slowly understand about themselves, about each other, about the lives they will continue to lead while still meeting in hotel rooms.</p>
        <p>What Chekhov does in twenty pages would take most novelists three hundred. Nothing dramatic happens. Two adults love each other and cannot do anything sensible about it. The ending does not resolve. They are still figuring it out as the story closes — and so are you.</p>
        <p>Start with the Constance Garnett or Richard Pevear translations. Both work.</p>` },
    ],
    reading_order: [
      { title: 'The Lady with the Dog', note: 'The story. Twenty pages.' },
      { title: 'Selected Stories (Pevear/Volokhonsky)', note: 'A best-of collection; any of them are gold.' },
      { title: 'Uncle Vanya', note: 'The play to start with. Read it aloud if you can.' },
      { title: 'The Cherry Orchard', note: 'His last play. Comedy or tragedy — Chekhov never decided.' },
      { title: 'Sakhalin Island', note: 'For when you want to see his other face.' },
    ],
    references: [
      { source: 'The New Yorker', title: 'Chekhov\'s Compassionate Eye', url: 'https://www.newyorker.com/magazine/2013/06/03/the-real-chekhov' },
      { source: 'The Paris Review', title: 'On reading Chekhov — by George Saunders', url: 'https://www.theparisreview.org/blog/2014/08/27/the-grand-question-of-literature/' },
      { source: 'NYRB Classics', title: 'The Chekhov backlist', url: 'https://www.nyrb.com/products/peasants-and-other-stories' },
    ],
  },

  sebald: {
    name: 'W. G. Sebald',
    dates: '1944 — 2001',
    country: 'Germany / England',
    painting: 'roomsByTheSea',
    lede: 'Walking, remembering, drifting between history and dream.',
    sections: [
      { title: 'A life',
        body: `<p>He was German, born in 1944 in a Bavarian village called Wertach im Allgäu, in the last year of the war. He grew up in a country that did not speak about what it had just done. His father had served in the Wehrmacht; the silence was domestic before it was national.</p>
        <p>He left Germany in his twenties, partly to escape that silence, and settled in England. He taught German literature at the University of East Anglia for the rest of his life, writing in his native language, publishing his strange and beautiful books almost in secret. He began publishing his major prose books in his late forties.</p>
        <p>He died in December 2001 in a car accident in Norfolk. He was fifty-seven. He had just begun to be widely recognized as one of the greatest writers of his generation; some thought he was a Nobel Prize away. The accident took it.</p>` },
      { title: 'What his writing actually does',
        body: `<p>Sebald's books are unlike anything else. They are not novels exactly. They are not memoirs. They are not history. They are a walking narrator describing a landscape — usually East Anglia, sometimes Belgium, sometimes Corsica — and as he walks, the landscape calls up memory after memory, story after story, photograph after photograph (he embedded real and pseudo-real black-and-white photographs into the books, without captions). The walks become histories. The histories become hauntings.</p>
        <p>What is haunting them is the twentieth century. Sebald could not stop thinking about the Holocaust, the firebombing of German cities, the slow extinctions of species and languages and small lives. He never names these things directly. He approaches them sideways, through silkworms, through Sir Thomas Browne, through a fishing village whose herring industry collapsed. The reader is left to do the connecting.</p>
        <blockquote>"It does not seem to me that we understand the laws governing the return of the past."</blockquote>
        <p>His sentences are long and German in their architecture even in English translation. They unfold slowly. They demand a reader who is not in a hurry.</p>` },
      { title: 'Why <em>The Rings of Saturn</em>',
        body: `<p>It is the easiest entry to his work and also the most representative. The narrator walks the coast of Suffolk on the eastern edge of England, and what begins as a travel essay becomes a meditation on silk, on the Belgian Congo, on Joseph Conrad, on a vanished town swallowed by the sea, on the herring trade, on a hermit, on a Chinese empress, on the death of a friend. Nothing connects, and everything connects.</p>
        <p>You will close the book without being able to summarize it, and you will think about it for years.</p>` },
    ],
    reading_order: [
      { title: 'The Rings of Saturn', note: 'Start here.' },
      { title: 'Austerlitz', note: 'His final book; the most novel-like; about the Holocaust.' },
      { title: 'The Emigrants', note: 'Four lives, four exiles, four ways of disappearing.' },
      { title: 'Vertigo', note: 'His first; the hardest; the most personal.' },
    ],
    references: [
      { source: 'The Paris Review', title: 'W. G. Sebald, The Art of Fiction No. 207', url: 'https://www.theparisreview.org/interviews/6320/the-art-of-fiction-no-207-w-g-sebald' },
      { source: 'The New Yorker', title: 'Why You Should Read W.G. Sebald', url: 'https://www.newyorker.com/books/page-turner/why-you-should-read-w-g-sebald' },
      { source: 'The Guardian', title: 'The accidental novelist — on Sebald', url: 'https://www.theguardian.com/books/2011/jan/22/wg-sebald-austerlitz-rereading' },
    ],
  },

  dostoevsky: {
    name: 'Fyodor Dostoevsky',
    dates: '1821 — 1881',
    country: 'Russia',
    painting: 'hotelRoom',
    lede: 'Fevered, claustrophobic, arguing with God at 3 a.m.',
    sections: [
      { title: 'A life',
        body: `<p>He was Russian, born in 1821 in a Moscow charity hospital where his father worked as a doctor. His father was murdered, possibly by his own serfs, when Fyodor was seventeen. His mother had died two years earlier of tuberculosis. He was an anxious, intense young man, drawn to radical politics.</p>
        <p>In 1849, at twenty-seven, he was arrested for belonging to a literary discussion group that read banned books. He was sentenced to death. He was marched to a public square in St. Petersburg, made to stand in front of a firing squad, and at the last moment told the Tsar had spared him. The whole thing was a piece of theatre staged by the government to terrify the prisoners. He never recovered from it.</p>
        <p>He spent four years in a Siberian labor camp, four more in forced military service, and returned to St. Petersburg a different man — religious, suspicious of revolution, addicted to gambling, in love with women who could not love him back. He wrote his major novels in conditions of constant debt, dictating to a young stenographer named Anna Snitkina, who became his wife and saved his life. He had epilepsy his whole life. He died in 1881 at fifty-nine.</p>` },
      { title: 'What his writing actually does',
        body: `<p>Dostoevsky's books are arguments. They are arguments between people, but they are also arguments inside the heads of single people — characters who hold three contradictory ideas at once and cannot stop interrogating themselves. He is the great novelist of <strong>the divided self</strong>. His characters are not consistent; they are at war with themselves on every page.</p>
        <p>He is also unembarrassed about big questions. Does God exist? Is murder ever justified? Can love save you? Is suffering meaningful? Most modern novelists won't go near these. Dostoevsky goes at them with a hammer.</p>
        <blockquote>"Above all, do not lie to yourself. The man who lies to himself and listens to his own lie comes to a point that he cannot distinguish the truth within him, or around him, and so loses all respect for himself and for others."</blockquote>
        <p>His books are messy. They contain rants, fevered confessions, sudden tonal shifts from comedy to horror. They are not elegant. But they are alive in a way few books are.</p>` },
      { title: 'Why <em>Notes from Underground</em>',
        body: `<p>It is his shortest major work — under 200 pages — and it contains the seed of everything else. A bitter, unnamed civil servant rants from his basement apartment about why he is the way he is. He is paralyzed, resentful, brilliant, ridiculous. He picks a fight with a soldier who does not notice him. He humiliates a young prostitute and then begs her forgiveness. He despises himself and refuses to change.</p>
        <p>Reading him is like being trapped in a small room with a person who will not stop talking, and slowly realizing that the person is, in some ways, you. It is the first existentialist novel and one of the most uncomfortable books ever written.</p>
        <p>For translations: Pevear & Volokhonsky for the modern feel, Garnett for the older, more literary one.</p>` },
    ],
    reading_order: [
      { title: 'Notes from Underground', note: 'The shortest way in.' },
      { title: 'Crime and Punishment', note: 'The murder novel. The one most people read first.' },
      { title: 'The Brothers Karamazov', note: 'His last and greatest. A whole world.' },
      { title: 'The Idiot', note: 'About a man too good for the world.' },
      { title: 'Demons', note: 'The political novel; the prophecy.' },
    ],
    references: [
      { source: 'The Paris Review', title: 'The Mock Execution of Dostoevsky', url: 'https://www.theparisreview.org/blog/2016/12/22/the-mock-execution-of-dostoevsky/' },
      { source: 'The New York Review of Books', title: 'Dostoevsky — by Joseph Frank', url: 'https://www.nybooks.com/contributors/joseph-frank/' },
      { source: 'The Guardian', title: 'How Dostoevsky predicted our world', url: 'https://www.theguardian.com/books/2021/nov/11/fyodor-dostoevsky-200-years-prescient' },
    ],
  },

  marquez: {
    name: 'Gabriel García Márquez',
    dates: '1927 — 2014',
    country: 'Colombia',
    painting: 'summerInTheCity',
    lede: 'Ghosts at the dinner table, rain that lasts four years, all treated as completely normal.',
    sections: [
      { title: 'A life',
        body: `<p>He was Colombian, born in 1927 in the small banana town of Aracataca, where he was raised by his grandparents in a house full of ghosts, superstitions, and family stories. His grandfather had killed a man in a duel and could not stop telling him about it. His grandmother told him stories of dead relatives walking through the rooms as if they were guests. He believed all of it. He wrote his whole life trying to put that house back on the page.</p>
        <p>He worked as a journalist for years, in Colombia, Venezuela, Cuba, Paris, Mexico City. He was poor for most of his early life. In 1965, driving to a beach with his family, he suddenly understood how to write the novel he had been failing to write for fifteen years. He turned the car around, went home, and wrote <em>One Hundred Years of Solitude</em> in eighteen months while his wife pawned the household appliances to keep them in food.</p>
        <p>The book made him world-famous. He won the Nobel Prize in 1982. He lived most of his later life in Mexico City. He was a close friend of Fidel Castro, a fact that cost him some of his admirers. He died in 2014, at eighty-seven, of pneumonia. Colombia declared three days of national mourning.</p>` },
      { title: 'What his writing actually does',
        body: `<p>García Márquez is the most famous practitioner of what is called <strong>magical realism</strong> — a way of telling stories in which impossible things happen and the narrator treats them as completely ordinary. A character ascends bodily into the sky while folding laundry, and the next sentence is about what the neighbors thought. It rains for four years and eleven months. A young woman is so beautiful that men who see her die of love. These are not metaphors. They are events.</p>
        <p>The point is not to be whimsical. The point is that in the Caribbean, in Colombia, in the towns he came from, the line between the ordinary and the impossible is genuinely thin. The ghosts are real because everyone in the village agrees they are real. The miracle is real because everyone remembers it. He is writing how people actually live in places where myth has not been disenchanted.</p>
        <blockquote>"It's enough for me to be sure that you and I exist at this moment."</blockquote>
        <p>His sentences are warm and abundant. His paragraphs are long. He is one of the most pleasurable major writers to read, even when the events he describes are devastating.</p>` },
      { title: 'Why <em>One Hundred Years of Solitude</em>',
        body: `<p>It is the great Latin American novel of the twentieth century, and possibly the great novel period. It tells the story of seven generations of the Buendía family in a fictional town called Macondo, founded by the family's patriarch in the middle of a jungle and slowly absorbed into the larger Colombian history of civil war, banana plantations, and forgetting.</p>
        <p>Read it without trying to keep all the names straight. Almost everyone is named some variation of José Arcadio or Aureliano. This is intentional — the book is about how families repeat themselves, generation after generation, the same mistakes and the same loves, until the cycle finally exhausts itself.</p>
        <p>The Gregory Rabassa translation is the canonical one in English. García Márquez once said it was better than his original.</p>` },
    ],
    reading_order: [
      { title: 'One Hundred Years of Solitude', note: 'The book. Begin here.' },
      { title: 'Chronicle of a Death Foretold', note: 'Short, perfect, devastating. A murder everyone knows about and nobody stops.' },
      { title: 'Love in the Time of Cholera', note: 'A love affair across fifty years.' },
      { title: 'No One Writes to the Colonel', note: 'A novella; quiet; about waiting.' },
      { title: 'Living to Tell the Tale', note: 'His memoir.' },
    ],
    references: [
      { source: 'The Paris Review', title: 'García Márquez, The Art of Fiction No. 69', url: 'https://www.theparisreview.org/interviews/3196/the-art-of-fiction-no-69-gabriel-garcia-marquez' },
      { source: 'The Nobel Prize', title: 'Banquet speech, Stockholm 1982', url: 'https://www.nobelprize.org/prizes/literature/1982/marquez/speech/' },
      { source: 'The New Yorker', title: 'The Solitude of Gabriel García Márquez', url: 'https://www.newyorker.com/magazine/1999/09/27/the-master-of-magical-realism' },
    ],
  },

  morrison: {
    name: 'Toni Morrison',
    dates: '1931 — 2019',
    country: 'United States',
    painting: 'capeCodEvening',
    lede: 'Lyrical and haunted. History as a living wound; prose like scripture and blues.',
    sections: [
      { title: 'A life',
        body: `<p>She was American, born Chloe Anthony Wofford in 1931 in Lorain, Ohio, a small steel town on the lake. Her parents were Southerners who had moved north for work and safety. Her father held three jobs at once for seventeen years. Her mother sang in the church choir. They told their children stories — ghost stories, family stories, stories of the South — and Morrison would say her whole life that those stories were the source of everything she wrote.</p>
        <p>She studied at Howard and Cornell, taught at Howard, married, had two sons, divorced. She raised the boys alone while working as an editor at Random House, where she championed Black writers — Toni Cade Bambara, Angela Davis, Gayl Jones, Muhammad Ali — before she was widely known as a writer herself. She wrote her first novel, <em>The Bluest Eye</em>, at home, at night, after the boys were in bed.</p>
        <p>She won the Pulitzer for <em>Beloved</em> in 1988 and the Nobel Prize in 1993 — the first African American woman to do so. She kept writing into her eighties. She died in 2019. President Obama, in her eulogy, called her "a national treasure."</p>` },
      { title: 'What her writing actually does',
        body: `<p>Morrison wrote about Black American life with a depth and seriousness that the American novel had not previously extended to it. She refused to write for the white reader looking over her shoulder. <em>"I stood at the border, stood at the edge, and claimed it as central. Claimed it as central, and let the rest of the world move over to where I was."</em></p>
        <p>Her sentences are sound. She wanted her novels to be read aloud, the way the sermons and stories of her childhood were spoken aloud, and her prose has the rhythms of the King James Bible, of the blues, of an aunt telling you something important in a kitchen. Read her with your mouth open. Read her slow.</p>
        <p>She is also a novelist of <strong>haunting</strong>, in the literal and historical sense. Her books are full of ghosts — actual ghosts, returned dead, lost children, ancestors who refuse to be forgotten — and the haunting is always in service of memory: what America wants to forget, what individual people want to forget, and the cost of the forgetting.</p>
        <blockquote>"You are your best thing."</blockquote>` },
      { title: 'Why <em>Beloved</em>',
        body: `<p>It is the most powerful American novel of the second half of the twentieth century, and it is the novel Morrison was put on earth to write. A formerly enslaved woman named Sethe lives in a house in Cincinnati after the Civil War with her surviving daughter. The house is haunted. The ghost is a young woman who, it slowly emerges, is the daughter Sethe killed years before to keep her from being taken back into slavery.</p>
        <p>The book is based on the historical case of Margaret Garner. It does not flinch from anything. It is also one of the most beautifully written books in English. The opening sentence is famous: <em>"124 was spiteful. Full of a baby's venom."</em> Read those eight words slowly. They contain the whole novel.</p>
        <p>Take it slowly. It rewards rereading. The first read may bewilder you; the second will open it up.</p>` },
    ],
    reading_order: [
      { title: 'Beloved', note: 'The masterpiece. Start here if you are ready.' },
      { title: 'Song of Solomon', note: 'A man finds his family\'s history; some say the better entry point.' },
      { title: 'Sula', note: 'A friendship between two Black women across thirty years.' },
      { title: 'The Bluest Eye', note: 'Her first novel; about a girl who prays for blue eyes.' },
      { title: 'Jazz', note: 'Harlem, 1926. Read it like a record.' },
    ],
    references: [
      { source: 'The Paris Review', title: 'Toni Morrison, The Art of Fiction No. 134', url: 'https://www.theparisreview.org/interviews/1888/the-art-of-fiction-no-134-toni-morrison' },
      { source: 'The Nobel Prize', title: 'Nobel Lecture, 1993', url: 'https://www.nobelprize.org/prizes/literature/1993/morrison/lecture/' },
      { source: 'The New Yorker', title: 'Ghosts in the House — Hilton Als on Morrison', url: 'https://www.newyorker.com/magazine/2003/10/27/ghosts-in-the-house' },
    ],
  },

  austen: {
    name: 'Jane Austen',
    dates: '1775 — 1817',
    country: 'England',
    painting: 'sunlightCafeteria',
    lede: 'Sharp, witty, with a steel spine. Manners as moral battleground.',
    sections: [
      { title: 'A life',
        body: `<p>She was English, born in 1775 in the village of Steventon in Hampshire, the seventh of eight children of a country clergyman. She was educated mostly at home, in a family that read voraciously and acted in private theatricals and exchanged comic stories. She began writing as a teenager — her teenage notebooks survive and are funnier than most published novels.</p>
        <p>She never married. She accepted a proposal once and changed her mind by morning. She lived her whole life with her mother and beloved older sister Cassandra, moving between Hampshire and Bath as the family's fortunes shifted. She wrote in the family sitting room, hiding the manuscript pages under the blotter when visitors came in. Her novels were published anonymously, attributed only to <em>"A Lady."</em></p>
        <p>She died at forty-one of an illness now thought to have been Addison's disease or a lymphoma. She was buried in Winchester Cathedral. The inscription on her grave praises her piety and her domestic virtues. It does not mention that she was a novelist.</p>` },
      { title: 'What her writing actually does',
        body: `<p>Austen is the great novelist of social comedy with moral seriousness. Her plots are about marriage — six young women, six matches, six novels — and on the surface this looks frivolous. Underneath it is one of the most rigorous moral examinations in English fiction. To choose a husband in Regency England was to choose the rest of your life. Austen takes that choice seriously, and she watches her heroines learn what they actually want, what they will accept, and what they refuse.</p>
        <p>Her great invention is <strong>free indirect style</strong> — sliding the narrator's voice into the heroine's mind without warning, so we read her thoughts as if they were facts, then discover she was wrong. This is how every modern novel works now. She invented it.</p>
        <blockquote>"It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife."</blockquote>
        <p>That sentence — the opening of <em>Pride and Prejudice</em> — looks like a statement of fact. By the end of the novel you understand it is a joke, a satire, and a true observation, all at once. Austen does this on every page. She is funnier than she gets credit for. She is sharper than she gets credit for.</p>` },
      { title: 'Why <em>Pride and Prejudice</em>',
        body: `<p>It is the novel everyone knows the plot of without having read. Elizabeth Bennet, the second of five daughters in a family with no sons and no money, meets a wealthy, arrogant man named Darcy. They dislike each other. They fall in love.</p>
        <p>What gets lost in the cultural memory of this novel is how much of it is about <strong>thinking</strong>. Elizabeth's whole story is the story of her changing her mind — about Darcy, about her family, about herself. Watching her think is the pleasure of the book. She is one of the great comic heroines in English literature because she is wrong about almost everything, knows it, and grows up.</p>
        <p>Read it for the dialogue. Austen's dialogue is the best in English fiction.</p>` },
    ],
    reading_order: [
      { title: 'Pride and Prejudice', note: 'The easiest, the most loved, the right beginning.' },
      { title: 'Persuasion', note: 'Her last; her saddest; her best.' },
      { title: 'Emma', note: 'A heroine you may not like; that\'s the point.' },
      { title: 'Sense and Sensibility', note: 'Two sisters, two ways of being in the world.' },
      { title: 'Mansfield Park', note: 'The strange, difficult one. For after you love the others.' },
    ],
    references: [
      { source: 'The Jane Austen Society', title: 'Life, letters, and the houses', url: 'https://jasna.org/austen/' },
      { source: 'The British Library', title: 'Discovering Literature: Jane Austen', url: 'https://www.bl.uk/people/jane-austen' },
      { source: 'The New Yorker', title: 'What Jane Austen knew about gossip', url: 'https://www.newyorker.com/magazine/2020/01/27/what-jane-austen-doesnt-tell-us' },
    ],
  },

  melville: {
    name: 'Herman Melville',
    dates: '1819 — 1891',
    country: 'United States',
    painting: 'capeCodEvening',
    lede: 'Obsessive, encyclopedic, half philosophy treatise, half sea adventure.',
    sections: [
      { title: 'A life',
        body: `<p>He was American, born in New York in 1819 into a prosperous family that promptly went bankrupt. His father died of mental collapse when Herman was twelve. He left school at fifteen and worked as a clerk, a teacher, a farmhand, and finally, at twenty-one, signed on as a sailor on a whaling ship out of New Bedford. He spent the next four years at sea, including a stretch living among indigenous Marquesans after jumping ship.</p>
        <p>He came home and wrote about it. His early sea adventures — <em>Typee</em>, <em>Omoo</em> — were popular. Then he wrote <em>Moby-Dick</em> in 1851, a book so strange that almost no one understood it. It sold catastrophically. His next novel, <em>Pierre</em>, was worse received. By forty he was washed up. He spent the last decades of his life as a customs inspector on the New York docks, writing poetry that no one read.</p>
        <p>He died in 1891. His <em>New York Times</em> obituary misspelled his name and got most of the facts wrong. He was rediscovered in the 1920s. We are still catching up to him.</p>` },
      { title: 'What his writing actually does',
        body: `<p><em>Moby-Dick</em> is a book about a whaling voyage and it is not a book about a whaling voyage. It is also a treatise on cetology, a play, a sermon, a Shakespearean tragedy, a comic vaudeville, a meditation on God, on America, on race, on obsession, on knowledge, on whiteness, on the impossibility of ever really seeing anything as it truly is. Melville pours everything he knows into it.</p>
        <p>This means it is not a tightly constructed novel. Whole chapters are essays on the whale. One chapter is a play with stage directions. The narrative will stop dead for forty pages to discuss the color white. If you are looking for a propulsive plot, you will hate it. If you let it sprawl, it is the greatest American novel.</p>
        <blockquote>"Call me Ishmael."</blockquote>
        <p>Three words — possibly the most famous opening in American literature — and the whole book is in them. A man you do not know is asking you to call him by a name that may not be his.</p>` },
      { title: 'Why <em>Moby-Dick</em>',
        body: `<p>Because it is one of the maybe ten books that contain a whole worldview. You cannot really understand the American imagination without it. Captain Ahab — the one-legged whaler who has dedicated his life to killing the white whale that maimed him — is one of literature's great monomaniacs, and he is also a portrait of a particular American madness that has never gone out of style.</p>
        <p>Read it slowly. Let yourself skim the cetology chapters if you must; come back to them later. There is no shame in this. Even Melville's editor wanted them cut.</p>` },
    ],
    reading_order: [
      { title: 'Moby-Dick', note: 'The book. Plan a few months. It is worth it.' },
      { title: 'Bartleby, the Scrivener', note: 'A short story. About a clerk who would prefer not to. Perfect.' },
      { title: 'Benito Cereno', note: 'A novella; a ship; a slow horror. Brilliant.' },
      { title: 'Billy Budd', note: 'Short, posthumous, devastating.' },
    ],
    references: [
      { source: 'The New Yorker', title: 'What Made Moby-Dick So Great', url: 'https://www.newyorker.com/books/page-turner/what-made-moby-dick-so-great' },
      { source: 'The Paris Review', title: 'Moby-Dick: a re-reading', url: 'https://www.theparisreview.org/blog/2019/08/01/calling-on-ishmael/' },
      { source: 'The Atlantic', title: 'The lost art of reading Moby-Dick', url: 'https://www.theatlantic.com/magazine/archive/2018/10/melville/568159/' },
    ],
  },

  calvino: {
    name: 'Italo Calvino',
    dates: '1923 — 1985',
    country: 'Italy',
    painting: 'roomsByTheSea',
    lede: 'Short, dreamlike, a traveler describing places that may not exist.',
    sections: [
      { title: 'A life',
        body: `<p>He was Italian, born in 1923 in Cuba (his parents were botanists working there) and raised in San Remo on the Italian Riviera. As a young man he fought in the Italian partisan resistance against the Fascists in the mountains of Liguria, and that experience — secretive, improvised, idealistic — shaped him for life.</p>
        <p>After the war he joined the Communist Party, worked as an editor at the Turin publishing house Einaudi, and began writing fiction. He left the Party in 1957 over the Soviet invasion of Hungary. He moved to Paris in the 1960s and fell in with the OuLiPo group — writers who used mathematical constraints to generate fiction — and his work became more experimental, more playful, more interested in stories about stories.</p>
        <p>He died in 1985 in Siena at sixty-one, of a stroke. He was about to deliver the Norton Lectures at Harvard. The notes for those lectures, <em>Six Memos for the Next Millennium</em>, were published posthumously and are one of the best books on what literature should be.</p>` },
      { title: 'What his writing actually does',
        body: `<p>Calvino is the great writer of <strong>play</strong> — and not play as in light entertainment, but play as in the serious investigation of a form. Each of his books does something new with the idea of what a book can be. One is a novel that interrupts itself ten times to start another novel. One is a series of postcards from cities that may be one city or none. One is a folktale retold by Marco Polo to Kublai Khan.</p>
        <p>He is a writer for people who like the architecture of stories as much as the stories themselves. His prose is clear, light, precise — the opposite of dense modernist density. He could explain anything to a child, and often did; he was also a great editor of Italian folktales.</p>
        <blockquote>"The inferno of the living is not something that will be; if there is one, it is what is already here, the inferno where we live every day, that we form by being together. There are two ways to escape suffering it. The first is easy for many: accept the inferno and become such a part of it that you can no longer see it. The second is risky and demands constant vigilance and apprehension: seek and learn to recognize who and what, in the midst of the inferno, are not inferno, then make them endure, give them space."</blockquote>` },
      { title: 'Why <em>Invisible Cities</em>',
        body: `<p>It is his most beautiful book and the most distilled. Marco Polo, the Venetian traveler, sits at the court of the Mongol emperor Kublai Khan and describes the cities he has visited. There are fifty-five cities. Each description is a page or two long. None of them, perhaps, are real. By the end you realize that all the cities are descriptions of Venice, or perhaps of any city, or perhaps of the human imagination itself.</p>
        <p>You can read it in an evening. You can read it for a lifetime. People keep it on their bedside tables and open it at random when they cannot sleep.</p>` },
    ],
    reading_order: [
      { title: 'Invisible Cities', note: 'Start here.' },
      { title: 'If on a winter\'s night a traveler', note: 'A novel about reading novels.' },
      { title: 'Cosmicomics', note: 'Short stories told by an immortal being who was present at the Big Bang.' },
      { title: 'The Baron in the Trees', note: 'A boy climbs a tree at twelve and never comes down.' },
      { title: 'Six Memos for the Next Millennium', note: 'On lightness, quickness, exactitude, visibility, multiplicity.' },
    ],
    references: [
      { source: 'The Paris Review', title: 'Italo Calvino, The Art of Fiction No. 130', url: 'https://www.theparisreview.org/interviews/2027/the-art-of-fiction-no-130-italo-calvino' },
      { source: 'The New York Review of Books', title: 'Calvino on Calvino', url: 'https://www.nybooks.com/articles/1985/11/21/the-written-and-the-unwritten-word/' },
      { source: 'Lit Hub', title: 'Why we still need Italo Calvino', url: 'https://lithub.com/why-we-still-need-italo-calvino/' },
    ],
  },

  twain: {
    name: 'Mark Twain',
    dates: '1835 — 1910',
    country: 'United States',
    painting: 'summerInTheCity',
    lede: 'Vernacular, funny, sneakily devastating about race and freedom in America.',
    sections: [
      { title: 'A life',
        body: `<p>He was American, born Samuel Langhorne Clemens in 1835 in Florida, Missouri, and raised in the river town of Hannibal — the model for the Mississippi towns in his great novels. His father died when Sam was eleven; he became a printer's apprentice at twelve. He worked his way down the Mississippi as a steamboat pilot, where he picked up the pen name "Mark Twain" — a boatman's call meaning "two fathoms deep, safe water."</p>
        <p>He went west during the Civil War, prospected unsuccessfully for silver in Nevada, and became a newspaper humorist in San Francisco. He married well, lived in a mansion in Hartford, lost a fortune investing in a doomed typesetting machine, went on the lecture circuit to pay his debts, and became the most famous American in the world. He saw three of his four children die before him. He grew dark in his later years; his last writings are some of the angriest in American literature.</p>
        <p>He died in 1910 at seventy-four, having predicted his own death by linking it to Halley's Comet, which had appeared at his birth.</p>` },
      { title: 'What his writing actually does',
        body: `<p>Hemingway said: <em>"All modern American literature comes from one book by Mark Twain called <em>Huckleberry Finn</em>."</em> He was right. Before Twain, American novelists tried to sound like English novelists — formal, lofty, polished. Twain wrote how Americans actually talked. He put dialect on the page. He made vernacular speech the engine of serious fiction. Every American novelist since — Hemingway, Faulkner, Morrison, Cormac McCarthy, George Saunders — owes him for this.</p>
        <p>He is also the great American humorist who turned dark. <em>Tom Sawyer</em> is a sunny boy's adventure book. <em>Huckleberry Finn</em>, written nine years later with the same characters, is a savage indictment of American slavery and of the lies America tells about itself. He could not stop being funny, but the funny became a knife.</p>
        <blockquote>"All right, then, I'll go to hell."</blockquote>
        <p>That sentence, spoken by Huck when he decides not to turn in his friend Jim to the authorities who own him, is the moral center of American literature.</p>` },
      { title: 'Why <em>The Adventures of Huckleberry Finn</em>',
        body: `<p>Because it is the great American novel about freedom — what it costs, who is denied it, who has to lie to claim it. A white boy and an enslaved Black man light out together on a raft down the Mississippi, away from the "civilization" that wants to own both of them. They are fugitives from different things; they end up brothers.</p>
        <p>It is also a book whose use of racial slurs and dialect makes some contemporary readers uncomfortable. There are good reasons for that discomfort, and good reasons to keep reading. The book itself is one of the most powerful anti-racist statements in American fiction, written in a country that did not want to hear it then and still struggles to hear it now.</p>` },
    ],
    reading_order: [
      { title: 'The Adventures of Huckleberry Finn', note: 'The book.' },
      { title: 'The Adventures of Tom Sawyer', note: 'The sunny prequel. Read after.' },
      { title: 'Life on the Mississippi', note: 'His memoir of riverboat days; pure pleasure.' },
      { title: 'A Connecticut Yankee in King Arthur\'s Court', note: 'A 19th-century American gets sent to Camelot. Funny, dark.' },
      { title: 'The Mysterious Stranger', note: 'His final, posthumous novella. About the devil. He had stopped pretending to be cheerful.' },
    ],
    references: [
      { source: 'The Mark Twain Project', title: 'Complete letters, manuscripts, and biography', url: 'https://www.marktwainproject.org/' },
      { source: 'The New Yorker', title: 'Mark Twain\'s late, dark turn', url: 'https://www.newyorker.com/magazine/2010/12/06/man-of-letters' },
      { source: 'The Atlantic', title: 'Why Huck Finn endures', url: 'https://www.theatlantic.com/magazine/archive/1996/01/say-it-aint-so-huck/376520/' },
    ],
  },

  borges: {
    name: 'Jorge Luis Borges',
    dates: '1899 — 1986',
    country: 'Argentina',
    painting: 'automat',
    lede: 'Cool, cerebral, labyrinthine. Short fictions that feel like philosophical puzzles or dreams of libraries.',
    sections: [
      { title: 'A life',
        body: `<p>He was Argentine, born in Buenos Aires in 1899 into a bilingual house full of books. His father was a lawyer with literary ambitions and a slowly failing eyesight that Borges would inherit. He grew up reading the English classics in his father's library — Stevenson, Chesterton, Kipling, Wells — as much as the Spanish ones. He spoke English before he could read Spanish properly.</p>
        <p>He lived in Europe with his family during World War I and discovered the avant-garde. He returned to Buenos Aires in 1921 and spent the next two decades as a poet and essayist and minor literary figure. In 1938 he hit his head on an open window, developed septicemia, and almost died; when he recovered, he began writing the strange short fictions for which he would become world-famous.</p>
        <p>He was made director of the National Library of Argentina at fifty-five — just as he was going blind. He once said: <em>"I speak of God's splendid irony in granting me at the same time 800,000 books and the darkness."</em> He never won the Nobel Prize, in what is widely considered the committee's worst oversight of the twentieth century. He died in Geneva in 1986, at eighty-six. He had returned to Switzerland, where he had spent the happiest years of his youth, to die.</p>` },
      { title: 'What his writing actually does',
        body: `<p>Borges did not write novels. He thought they were padded. He wrote short fictions — usually under fifteen pages — that read like book reviews of books that do not exist, or encyclopedia entries about imaginary countries, or detective stories that turn out to be about the nature of time. They are puzzles, but they are also serious metaphysical inquiries disguised as puzzles.</p>
        <p>His subjects are: <strong>infinity, mirrors, labyrinths, libraries, doubles, the impossibility of writing, the impossibility of reading.</strong> A library that contains every possible book. A man who has perfect memory and is destroyed by it. A pierre menard who rewrites <em>Don Quixote</em> word for word in the twentieth century and produces a different book. A garden in which time forks at every decision.</p>
        <blockquote>"I have always imagined that Paradise will be a kind of library."</blockquote>
        <p>His prose is cool and precise. He never raises his voice. He drops a single sentence near the end of each story that detonates the whole thing in retrospect. Reading him will change how you think about what stories are.</p>` },
      { title: 'Why <em>Ficciones</em>',
        body: `<p>Because it contains his greatest stories in a single short volume. <em>The Library of Babel</em>, <em>The Garden of Forking Paths</em>, <em>Funes the Memorious</em>, <em>Pierre Menard, Author of the Quixote</em>, <em>Tlön, Uqbar, Orbis Tertius</em> — every one of them has shaped the imagination of contemporary fiction. Whole subgenres exist because of single stories in this book.</p>
        <p>Read one a night. Stop and think. Re-read the last paragraph. He rewards slowness even though he is so short.</p>
        <p>The Andrew Hurley translation in <em>Collected Fictions</em> is the standard. Older translations by Anthony Kerrigan and James Irby are also excellent.</p>` },
    ],
    reading_order: [
      { title: 'Ficciones', note: 'Start here.' },
      { title: 'The Aleph', note: 'His other major collection of stories.' },
      { title: 'Labyrinths', note: 'The classic English compilation. Stories + essays.' },
      { title: 'Seven Nights', note: 'His Buenos Aires lectures: on Dante, on nightmares, on Buddhism.' },
      { title: 'Selected Poems', note: 'He was a poet first; many think the best.' },
    ],
    references: [
      { source: 'The Paris Review', title: 'Jorge Luis Borges, The Art of Fiction No. 39', url: 'https://www.theparisreview.org/interviews/4331/the-art-of-fiction-no-39-jorge-luis-borges' },
      { source: 'The New Yorker', title: 'The Borges Memorial Library', url: 'https://www.newyorker.com/magazine/2018/12/03/jorge-luis-borges-and-the-anxiety-of-influence' },
      { source: 'The New York Review of Books', title: 'Borges and the foreseeable future', url: 'https://www.nybooks.com/articles/1999/10/21/the-foreseeable-future/' },
    ],
  },

  // =============== NEW WRITERS ===============

  tagore: {
    name: 'Rabindranath Tagore',
    dates: '1861 — 1941',
    country: 'India (Bengal)',
    painting: 'morningSun',
    lede: 'Devotional warmth. The sacred glimpsed through a window — rain, a river, a song.',
    sections: [
      { title: 'A life',
        body: `<p>He was Bengali, born in 1861 in Calcutta into one of the most extraordinary families of nineteenth-century India — the Tagores of Jorasanko, a clan of social reformers, scholars, painters, musicians, and mystics who were at the center of the Bengal Renaissance. His father, Debendranath, was a religious reformer; his older brothers included a celebrated philosopher and a major novelist. Rabindranath was the fourteenth and youngest child. He hated school and largely refused it.</p>
        <p>He began writing poetry at eight, published his first poems at sixteen, and never stopped. Across his long life he wrote more than fifty volumes of poetry, dozens of novels and plays, hundreds of short stories — he was the first practitioner of the form in Bengali — and over two thousand songs. The national anthems of both India and Bangladesh are his.</p>
        <p>In 1913 he became the first non-European to win the Nobel Prize in Literature, for his English translation of <em>Gitanjali</em>. He was knighted by George V in 1915 and renounced the knighthood in 1919 in protest of the Amritsar Massacre, in which British troops killed hundreds of unarmed Indian civilians. He founded a school at Santiniketan that became a university where East and West were taught together. He painted seriously only in his last decade and his paintings are now in major museums. He died in 1941, at eighty, in the same Calcutta house he was born in.</p>` },
      { title: 'What his writing actually does',
        body: `<p>Tagore's great move was to bring devotional poetry — the kind that had been written for a thousand years in Bengali, Sanskrit, and Hindi — into modernity without losing its sacredness. His poems address a "you" who might be God, might be a lover, might be the soul, might be the morning. The ambiguity is the point. He is interested in the moment when intimacy and the infinite become indistinguishable.</p>
        <p>He is also a poet of <strong>the natural world</strong> in a way few Western poets are. Rivers, rain, monsoon, mango trees, evening lamps, riverside ghats, the sound of a flute carried over water. These are not metaphors for spiritual states. They <em>are</em> spiritual states. The world is shot through with the divine; the poet's job is to keep noticing.</p>
        <blockquote>"Where the mind is without fear and the head is held high; / Where knowledge is free; / Where the world has not been broken up into fragments by narrow domestic walls..."</blockquote>
        <p>His prose fiction is quieter and more political — novels about widows, caste, the partition of Bengal, the cost of nationalism. He was a fierce critic of European empire and of Indian nationalism alike, when each demanded loyalty over truth.</p>` },
      { title: 'Why <em>Gitanjali</em>',
        body: `<p>It is the book that introduced Tagore to the world, and the book in which his devotional voice is most distilled. A hundred and three short prose-poems, addressed to a Beloved who is also God who is also the self. W. B. Yeats, reading the manuscript in 1912, wrote that he had "carried about with me for days, reading it in railway trains, or on the top of omnibuses and in restaurants, and I had often to close it lest some stranger would see how much it moved me."</p>
        <p>Read them slowly, a few at a time. They are short enough that you can read one and live with it for an hour. They are the kind of poetry that gives more on the second reading than the first.</p>
        <p>For other directions: <em>The Home and the World</em> if you want a great political novel; <em>Selected Short Stories</em> if you want the more grounded Tagore. William Radice's translations are the standard.</p>` },
    ],
    reading_order: [
      { title: 'Gitanjali (Song Offerings)', note: 'The Nobel book. Begin here.' },
      { title: 'The Home and the World', note: 'A novel about nationalism, marriage, and conscience.' },
      { title: 'Selected Short Stories (Radice)', note: 'Where his prose lives.' },
      { title: 'The Post Office', note: 'A short play; the one Yeats loved.' },
      { title: 'Selected Poems (Radice or Stewart)', note: 'For the longer arc of his poetry.' },
    ],
    references: [
      { source: 'Poetry Foundation', title: 'Rabindranath Tagore', url: 'https://www.poetryfoundation.org/poets/rabindranath-tagore' },
      { source: 'The Nobel Prize', title: 'Tagore — biographical and lecture', url: 'https://www.nobelprize.org/prizes/literature/1913/tagore/biographical/' },
      { source: 'The New York Review of Books', title: 'Tagore and His India — by Amartya Sen', url: 'https://www.nybooks.com/articles/1997/06/26/tagore-and-his-india/' },
    ],
  },

  murakami: {
    name: 'Haruki Murakami',
    dates: 'b. 1949',
    country: 'Japan',
    painting: 'automat',
    lede: 'A phone rings in an empty apartment. The cat is missing. Somewhere a record is playing.',
    sections: [
      { title: 'A life',
        body: `<p>He was Japanese, born in 1949 in Kyoto, raised in the port city of Kobe. His parents both taught Japanese literature, which he largely rejected as a young man — he wanted American jazz, American novels, American movies. He studied drama at Waseda University in Tokyo, met his wife Yoko there, and rather than going into a normal career he opened a small jazz bar called Peter Cat, which he ran for seven years.</p>
        <p>In 1978, at twenty-nine, watching a baseball game at Jingu Stadium, he saw a player hit a clean double and was struck by a sudden and complete conviction that he could write a novel. He went home that night, sat at the kitchen table, and began. Ten months later he had a book. He sent it to a publisher, won a prize, and was a writer. He sold the bar and never looked back.</p>
        <p>He is now arguably the most translated living author in the world — his books have appeared in more than fifty languages, and his readings outside Japan often sell out stadiums. He runs marathons; he writes about running. He lived in Princeton, in Boston, in Hawaii, in Tokyo. He is perennially mentioned for the Nobel Prize and so far has not won it.</p>` },
      { title: 'What his writing actually does',
        body: `<p>Murakami's books are about <strong>quiet, lonely men and the strange things that happen to them</strong>. A man cooks spaghetti, the phone rings, a woman he does not know asks him for ten minutes of his time. A man's cat disappears, and looking for the cat opens a passageway into the bottom of a dry well, and the well opens into a parallel Tokyo where wars are being fought. His protagonist is almost always the same person: thirty-something, divorced or alone, listens to a lot of jazz and classical, drinks beer, eats simple food carefully described, and is gradually pulled out of his ordinary life by something he cannot name.</p>
        <p>The strangeness in his books is <em>quiet</em>. It is not the maximalist magical realism of García Márquez. It feels more like a half-remembered dream that has begun to seep into the day. A girl with a perfect ear. A sheep with a star on its back. A man who can talk to cats. The books accept these things as casually as their protagonists do.</p>
        <blockquote>"And once the storm is over, you won't remember how you made it through, how you managed to survive. You won't even be sure, whether the storm is really over. But one thing is certain. When you come out of the storm, you won't be the same person who walked in."</blockquote>
        <p>His prose, in English translation (Jay Rubin and Philip Gabriel are the main translators), is plain, precise, and slightly cool. He is a writer who can describe making a sandwich and make it feel mysterious. Many readers fall in love with him in their twenties and stay.</p>` },
      { title: 'Why <em>Norwegian Wood</em>',
        body: `<p>It is the easiest entry to Murakami and the one that made him a household name in Japan in 1987. It is also the least Murakami-like of his major novels — almost no magical strangeness, almost no parallel worlds. A man in his late thirties hears a Beatles song on a plane landing in Hamburg and is suddenly returned to his college years in Tokyo in the late 1960s, to two women he loved and to one of the women he could not save. It is melancholy, sweet, and devastating in a quiet way.</p>
        <p>Read this one if you want to know what Murakami feels like on his most accessible setting. Read <em>Kafka on the Shore</em> or <em>The Wind-Up Bird Chronicle</em> if you want the full strangeness. Read <em>Hard-Boiled Wonderland and the End of the World</em> if you want the most experimental.</p>` },
    ],
    reading_order: [
      { title: 'Norwegian Wood', note: 'The most accessible entry. Begin here.' },
      { title: 'Kafka on the Shore', note: 'The full Murakami: cats, parallel worlds, Oedipus.' },
      { title: 'The Wind-Up Bird Chronicle', note: 'His epic. A missing cat, a missing wife, a dry well.' },
      { title: 'Hard-Boiled Wonderland and the End of the World', note: 'Two stories braided. The most experimental.' },
      { title: 'What I Talk About When I Talk About Running', note: 'His memoir of writing and running.' },
    ],
    references: [
      { source: 'The Paris Review', title: 'Murakami, The Art of Fiction No. 182', url: 'https://www.theparisreview.org/interviews/2/the-art-of-fiction-no-182-haruki-murakami' },
      { source: 'The New Yorker', title: 'Becoming a writer — Murakami in his own words', url: 'https://www.newyorker.com/books/page-turner/the-moment-i-became-a-novelist' },
      { source: 'The Guardian', title: 'Haruki Murakami: I took a gamble and survived', url: 'https://www.theguardian.com/books/2014/sep/14/haruki-murakami-interview-colorless-tsukuru-tazaki-and-his-years-of-pilgrimage' },
    ],
  },

  achebe: {
    name: 'Chinua Achebe',
    dates: '1930 — 2013',
    country: 'Nigeria',
    painting: 'sunlightCafeteria',
    lede: 'The story of the hunt, told finally by the lion. The novel of a continent rewriting itself.',
    sections: [
      { title: 'A life',
        body: `<p>He was Nigerian, born Albert Chinụalụmọgụ Achebe in 1930 in the Igbo town of Ogidi in eastern Nigeria. His parents were among the first Christian converts in their region — his father taught at a missionary school — and he grew up bilingual in Igbo and English, caught between the world of his ancestors and the world of the colonizers. He was educated at the University of Ibadan, among the first generation of Africans to be taught in the European university tradition on African soil.</p>
        <p>He worked as a radio broadcaster for the Nigerian Broadcasting Service. In his late twenties he wrote his first novel, <em>Things Fall Apart</em>, in longhand. He sent his only copy to a London typing agency, which lost it for months — he later said that if it had been lost permanently, he would have followed his protagonist Okonkwo's example and hanged himself. The publisher Heinemann took it. The reader's report was seven words: <em>"The best first novel since the war."</em></p>
        <p>The Biafran War of 1967–70, in which the Igbo region attempted to secede from Nigeria, broke him in many ways. He served as an ambassador for Biafra; the war's collapse and the famine that killed perhaps a million Igbo people scarred him. He moved with his family to the United States in 1990 after a car accident in Nigeria left him paralyzed from the waist down. He taught at Bard, then at Brown, until his death in Boston in 2013, at eighty-two.</p>` },
      { title: 'What his writing actually does',
        body: `<p>Before Achebe, African characters in fiction were almost always written by Europeans, and they appeared as background or as exotic flora — see Conrad's <em>Heart of Darkness</em>, which Achebe famously attacked as a racist text. After Achebe, African characters were people. He wrote about Igbo village life with the precision of an insider, made the rituals and conversations and clan politics legible without exoticizing them, and built a literary tradition that an entire generation of African writers — Adichie, Okri, NoViolet Bulawayo — has built on.</p>
        <p>His prose is deceptively plain. He uses short sentences, proverbs, the rhythms of oral storytelling. <em>"Among the Ibo the art of conversation is regarded very highly, and proverbs are the palm-oil with which words are eaten."</em> He drops these proverbs into his English the way an Igbo speaker would, and the language stretches to receive them. Reading him you understand, almost without being told, that English is being made to do something it had not done before.</p>
        <blockquote>"Until the lions have their own historians, the history of the hunt will always glorify the hunter."</blockquote>
        <p>His later novels are sharper and angrier. <em>A Man of the People</em> ends with a military coup that exactly predicted the actual coup that occurred in Nigeria a week after publication. <em>Anthills of the Savannah</em> is about the corruption of post-independence African leadership. He never let either side — colonial or nationalist — off the hook.</p>` },
      { title: 'Why <em>Things Fall Apart</em>',
        body: `<p>It is the novel that began modern African literature, and it remains one of the most-taught novels in the world. The story of Okonkwo, a respected leader in a pre-colonial Igbo village, whose fierce pride and refusal to bend make him impossible to live with and impossible to forget — and the slow, then sudden arrival of British missionaries and administrators who pull his world apart.</p>
        <p>The book is about colonialism, but its real subject is the dignity and complexity of a society Europeans had insisted was simple, savage, and waiting to be saved. Achebe shows you the texture of Umuofia's life — the weddings, the wrestling matches, the council of elders, the gods, the songs — with enough specificity that you understand, by the time the missionaries arrive, exactly what is being lost.</p>
        <p>It is short, around 200 pages, and accessible to any adult reader. Begin here.</p>` },
    ],
    reading_order: [
      { title: 'Things Fall Apart', note: 'The founding novel. Begin here.' },
      { title: 'No Longer at Ease', note: 'The sequel; Okonkwo\'s grandson, in 1960s Lagos.' },
      { title: 'Arrow of God', note: 'The third book of the African trilogy; some say his best.' },
      { title: 'Anthills of the Savannah', note: 'His mature political novel.' },
      { title: 'There Was a Country', note: 'His memoir of Biafra.' },
    ],
    references: [
      { source: 'The Paris Review', title: 'Achebe, The Art of Fiction No. 139', url: 'https://www.theparisreview.org/interviews/1720/the-art-of-fiction-no-139-chinua-achebe' },
      { source: 'The New Yorker', title: 'After Empire — on Achebe', url: 'https://www.newyorker.com/magazine/2010/05/24/after-empire' },
      { source: 'The Massachusetts Review', title: 'An Image of Africa — his Conrad essay', url: 'https://www.jstor.org/stable/25088813' },
    ],
  },

  murasaki: {
    name: 'Murasaki Shikibu',
    dates: 'c. 973 — c. 1014',
    country: 'Japan (Heian)',
    painting: 'roomInBrooklyn',
    lede: 'The first novel ever written. A thousand-year-old portrait of a world of silk, scent, and longing.',
    sections: [
      { title: 'A life',
        body: `<p>She was Japanese, born around 973 in Heian-kyō — the city we now call Kyoto — into a minor branch of the powerful Fujiwara clan, which dominated imperial politics by marrying its daughters to emperors. Her real name is unknown; <em>Murasaki Shikibu</em> is a nickname. <em>Shikibu</em> refers to her father's position at the imperial Bureau of Ceremonial Rites. <em>Murasaki</em> is the name of the heroine of her own novel — given to her, possibly, by her readers.</p>
        <p>She received an unusual education for a woman of her time. Her father, hearing her recite passages of Chinese that her brother could not master, is said to have sighed: <em>"What a shame she was not born a man."</em> Chinese was the language of male scholarship; women were supposed to write in the native Japanese syllabary called <em>kana</em>. Murasaki learned both. She married a much older cousin around 998 and bore a daughter, but he died after only two years of marriage. She entered service as a lady-in-waiting at the imperial court around 1005, attending Empress Shōshi, and it was during this period that she wrote <em>The Tale of Genji</em>. She also kept a diary that survives, a sharp and sometimes brittle account of court politics and the women around her.</p>
        <p>We do not know when she died. The records simply stop. Likely around 1014, when she was about forty. She left behind the longest, most psychologically subtle, and arguably the first novel in human history.</p>` },
      { title: 'What her writing actually does',
        body: `<p><em>The Tale of Genji</em> is a thousand-year-old book, and reading it is the strangest experience in world literature: you are watching a fully modern psychological novel being invented from scratch, by a woman, in a court where electricity, paper books, and the European novel were all hundreds of years away. Her characters have inner lives. They love and resent each other and themselves in ways that are not simple. They are described by their clothing, by what poems they exchange, by the scent they leave on a sleeve. A whole vocabulary of emotion exists in this book that has no exact European equivalent — <em>mono no aware</em>, the gentle sadness of things passing.</p>
        <p>The novel follows Prince Genji — radiant, irresistible, son of the emperor — across his many love affairs, through his political rise and fall, and then beyond his death, when the focus turns to his descendants. There are over four hundred named characters. There are fifty-four chapters and the prose is famously elliptical: the speakers in dialogue are often not named, and you must work out from context which woman behind which screen is whispering which poem.</p>
        <blockquote>"He was looking at the moon, and she at the same moon."</blockquote>
        <p>The book contains around eight hundred poems woven into the prose. Court communication in Heian Japan was largely in poems — a 31-syllable form called <em>tanka</em> — and Murasaki's characters speak to each other this way. The translation you pick matters enormously. Edward Seidensticker, Royall Tyler, and Dennis Washburn each handle this differently; Tyler's is the fullest, Washburn's the most readable.</p>` },
      { title: 'Why <em>The Tale of Genji</em>',
        body: `<p>Because it is the first novel, and because once you give it time, it does not feel a thousand years old. It feels like a long, gentle dream in which you slowly come to understand a hundred people you have never met. It is also a portrait of a vanished aristocratic culture — Heian court life, with its rituals of scent, its calligraphy duels, its costumed processions, its formalized longing — rendered with the affection and the slight irony of someone who lived inside it.</p>
        <p>You will not read it quickly. Read a chapter a week. Carry it with you for a year. There is no other book like it.</p>` },
    ],
    reading_order: [
      { title: 'The Tale of Genji (Tyler trans.)', note: 'The fullest. Begin here if you have patience.' },
      { title: 'The Tale of Genji (Washburn trans.)', note: 'The most readable for first-time readers.' },
      { title: 'The Diary of Lady Murasaki', note: 'Her court journal. A sharp counterweight.' },
      { title: 'The Pillow Book (Sei Shōnagon)', note: 'Her contemporary rival; lighter; equally great.' },
    ],
    references: [
      { source: 'The Metropolitan Museum', title: 'The Tale of Genji: A Japanese Classic Illuminated', url: 'https://www.metmuseum.org/exhibitions/listings/2019/tale-of-genji' },
      { source: 'The New Yorker', title: 'The Genji Read', url: 'https://www.newyorker.com/magazine/2015/07/27/the-pursuit-of-perfection' },
      { source: 'The New York Review of Books', title: 'A Thousand Years of Genji', url: 'https://www.nybooks.com/articles/2002/01/17/a-thousand-years-of-genji/' },
    ],
  },

  dufu: {
    name: 'Du Fu',
    dates: '712 — 770',
    country: 'Tang China',
    painting: 'capeCodEvening',
    lede: 'A poet walking the ruins of empire. Small griefs, ancient mountains, the moon over a war.',
    sections: [
      { title: 'A life',
        body: `<p>He was Chinese, born in 712 during the height of the Tang Dynasty, into a family of minor officials. He spent his twenties travelling and studying. He failed the imperial examinations more than once — these were how one entered the civil service, and his failure shaped his entire life. He scraped by on patronage and minor posts.</p>
        <p>In 755, the An Lushan Rebellion broke out and the Tang state nearly collapsed. The capital fell. The emperor fled. Millions died of war and famine. Du Fu, with his family, walked across China as a refugee, lost a child to starvation, was captured by rebels and escaped, finally settled in a thatched cottage on the outskirts of Chengdu where he wrote some of the greatest poems in any language. He died on a riverboat in 770, sick and impoverished, at fifty-eight.</p>
        <p>In his lifetime he was largely unknown. After his death his reputation grew slowly, and by the Song Dynasty (a hundred and fifty years later) he was being called what Chinese readers still call him today: <em>Shi Sheng</em>, the Poet-Sage. Within the Chinese tradition his stature is roughly equivalent to Shakespeare's in English — the central figure, the one against whom all others are measured.</p>` },
      { title: 'What his writing actually does',
        body: `<p>Du Fu wrote about everything: war, refugees, his own poverty, his wife and children, government corruption, mountains, illness, drinking with friends, autumn evenings, the smell of incense, the taste of a peach. His range is the widest of any classical Chinese poet. What unifies the work is a tone — call it grave compassion. He is the great poet of ordinary suffering elevated into universal language.</p>
        <p>He is also the supreme technician of classical Chinese verse. The major forms — <em>shi</em>, <em>ci</em>, <em>jueju</em>, regulated verse with its strict tonal and parallel structures — are at their highest pitch in his hands. Lines balance against each other in pairs; verbs answer verbs, mountains answer rivers, present answers past. None of this translates fully into English. What survives the translation is the warmth and the eye.</p>
        <blockquote>"The state is broken, but the mountains and rivers remain. / In the city in spring, the grass and trees grow deep."</blockquote>
        <p>Those two lines, the opening of his most famous poem, <em>Spring View</em>, were written when he was a captive in occupied Chang'an. The whole heartbreak of empire is in them. Get a translator you trust — David Hinton, Burton Watson, Stephen Owen — and read him a few poems at a time. He gives more on the third reading than the first.</p>` },
      { title: 'Why Du Fu',
        body: `<p>Because he is the writer who shows you that grief and beauty are not opposites. Because thirteen hundred years later he still feels like a contemporary. Because the experience of reading him — slow, attentive, willing to sit with sadness without being consumed by it — is itself a kind of practice.</p>
        <p>If you have never read Tang poetry, Du Fu and his friend Li Bai (the wilder, drunken counterpart) are the two essential names. Du Fu is the deeper. Start with David Hinton's <em>The Selected Poems of Tu Fu</em> or Burton Watson's <em>The Selected Poems of Du Fu</em>. Stephen Owen's six-volume <em>complete</em> translation, published in 2016, is one of the great scholarly achievements of recent decades.</p>` },
    ],
    reading_order: [
      { title: 'The Selected Poems of Tu Fu (Hinton)', note: 'The most poetic English translation. Begin here.' },
      { title: 'The Selected Poems of Du Fu (Watson)', note: 'The most accessible.' },
      { title: 'The Poetry of Du Fu (Owen)', note: 'The complete works, six volumes. For deep readers.' },
      { title: 'Li Bai (any selected)', note: 'His friend and counterpart. Wilder, drunker, equally great.' },
    ],
    references: [
      { source: 'The New Yorker', title: 'China\'s Greatest Poet', url: 'https://www.newyorker.com/magazine/2019/04/15/du-fu-chinas-greatest-poet' },
      { source: 'BBC', title: 'Du Fu: China\'s greatest poet (documentary)', url: 'https://www.bbc.co.uk/programmes/m000gx3l' },
      { source: 'Poetry Foundation', title: 'Du Fu — life and selected poems', url: 'https://www.poetryfoundation.org/poets/du-fu' },
    ],
  },

  tolstoy: {
    name: 'Leo Tolstoy',
    dates: '1828 — 1910',
    country: 'Russia',
    painting: 'summerInTheCity',
    lede: 'The whole world held in his hand — generals, peasants, dogs, dinner parties, the soul.',
    sections: [
      { title: 'A life',
        body: `<p>He was Russian, born in 1828 at Yasnaya Polyana, his family's vast estate south of Moscow, into the high aristocracy. He lost his mother at two and his father at nine. He was raised by aunts. He went to university and dropped out; he ran the family estate badly; he gambled disastrously; he served in the army during the Crimean War and wrote some of the first realistic war reportage in literature. He returned home, married Sofya Behrs in 1862, and over the next fifteen years wrote <em>War and Peace</em> and <em>Anna Karenina</em>. Sofya copied <em>War and Peace</em> by hand, in its entirety, seven times.</p>
        <p>In his fifties he had a religious and moral crisis that he described in <em>A Confession</em>. He concluded that his life of privilege was a lie. He renounced his copyrights, gave away his property, tried to live as a peasant, dressed in homespun, made his own shoes, refused meat, refused alcohol, refused sex (which Sofya did not always honor). His ideas about non-violence directly influenced Gandhi, who corresponded with him; through Gandhi they influenced Martin Luther King.</p>
        <p>His last decades were a long marital war with Sofya, whose entire life had been built on the aristocratic order he was now trying to dismantle. In October 1910, at eighty-two, he fled his home in the middle of the night with his doctor. He caught pneumonia on the train and died ten days later in the stationmaster's house at Astapovo. His death was a worldwide news event. His funeral was the largest public gathering Russia had yet seen.</p>` },
      { title: 'What his writing actually does',
        body: `<p>Tolstoy is the great novelist of <strong>everything at once</strong>. His novels contain hundreds of characters; entire battles; whole years of seasons; the inner thoughts of a horse; the conversation at a dinner party; the precise feeling of a child realizing a parent is unhappy. He moves the camera fluidly from one consciousness to another the way only film would later do. He treats a peasant and a prince with the same seriousness. He pays equal attention to the way the snow falls and the way a man dies.</p>
        <p>He is also the great novelist of <strong>self-deception</strong>. His characters lie to themselves constantly. Anna Karenina believes she is happy with Vronsky until she is not. Pierre Bezukhov believes he has found the meaning of life six times in <em>War and Peace</em> and is wrong every time except possibly the last. Watching them figure out what they actually want is one of the great pleasures in fiction.</p>
        <blockquote>"All happy families are alike; each unhappy family is unhappy in its own way."</blockquote>
        <p>His prose is plain. He is not interested in beautiful sentences. He is interested in beautiful <em>seeing</em>. Read him slowly and he gives you the texture of the world.</p>` },
      { title: 'Why <em>Anna Karenina</em>',
        body: `<p>Because it is the most perfect novel ever written, and because it is the easier entry to Tolstoy than <em>War and Peace</em>. Anna, the beautiful wife of a senior Russian official, falls in love with a cavalry officer named Vronsky. She leaves her husband and son for him. Society does not forgive her. Meanwhile, in a parallel storyline that takes up half the book, a landowner named Levin (Tolstoy's stand-in) tries to figure out how to live a meaningful life on his country estate.</p>
        <p>The novel is about love, marriage, social hypocrisy, agriculture, faith, motherhood, and what we owe the people we have hurt. It contains one of the most famous tragic endings in literature — and one of the quietest, hardest-won moments of grace.</p>
        <p>Read it in the Pevear & Volokhonsky translation, or the Constance Garnett if you want something more classical. Then graduate to <em>War and Peace</em> if you have a winter free.</p>` },
    ],
    reading_order: [
      { title: 'Anna Karenina', note: 'Begin here. The most perfect novel.' },
      { title: 'The Death of Ivan Ilyich', note: 'A novella. The greatest book about dying.' },
      { title: 'War and Peace', note: 'The big one. Plan a season.' },
      { title: 'Hadji Murat', note: 'A late, short, perfect novella about the Caucasus.' },
      { title: 'A Confession', note: 'His memoir of crisis. The hinge of his life.' },
    ],
    references: [
      { source: 'The New Yorker', title: 'How Tolstoy Saw the World', url: 'https://www.newyorker.com/magazine/2014/11/24/long-way-home' },
      { source: 'The New York Review of Books', title: 'Tolstoy at home — Henry Troyat\'s biography', url: 'https://www.nybooks.com/articles/2010/10/14/tolstoys-real-hero/' },
      { source: 'The Paris Review', title: 'Anna Karenina, sentence by sentence', url: 'https://www.theparisreview.org/blog/2014/06/13/anna-karenina-a-novel-in-installments/' },
    ],
  },

};

if (typeof window !== 'undefined') {
  window.WRITER_CONTENT = WRITER_CONTENT;
}
