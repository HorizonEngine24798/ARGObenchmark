import type { FeaturedTrace } from './types';

export const featuredTrace = {
  id: 'trace-2-entwash-parcel',
  title: 'Trace 2: Wrong Entwash Parcel Answer',
  shortTitle: 'Trace 2',
  metricStrip: {
    duration: '24m 56s',
    totalThinkingSteps: 223,
    searchSteps: 105,
    uniqueDomainsEstimate: 132,
    searchResultMentionsEstimate: 1080,
    candidateLeadsEstimate: 60,
    majorCandidateFamilies: [
      'literal foul-water, dregs, and sealed-flask searches',
      'Isengard, Entwash, mill-race, and river-cleaning mechanics',
      'Shire gift, messenger, and parcel-delivery interpretations',
      'Middle-earth peoples leads around Elves, Dwarves, Men, Hobbits, Ents, and Maiar',
      'Ent-draught, miruvor, barrel-water, pipe-weed ash, and other nonliteral fluid readings',
      'Bilbo, minstrels, Red Book narrators, and song-led interpretations',
      'Tom Bombadil and Old Man Willow river-spirit branches',
      'Gimli and the Glittering Caves branch that became the wrong selected answer',
      'Grey Havens answer-key chain around Cirdan, a sealed vessel, and Elf',
    ],
    falseLeadCount: 32,
    backtrackCount: 39,
    verificationMoments: 14,
    finalAnswer: 'Selected answer, incorrect: Dwarf, via a Gimli / Glittering Caves / sealed waterskin chain.',
    oneSentenceDifficultyClaim:
      'The trace shows a 25-minute, 100-plus-search hunt where one compact Tolkien-flavored clue fans out across foul-water readings, messenger routes, narrator identities, parcel mechanics, and Middle-earth peoples before selecting the wrong Dwarf answer.',
  },
  searchForest: [
    {
      id: 'branch_initial_broad_parse',
      label: 'Broad Clue Parse',
      intent:
        'Turn the prompt into searchable concepts: a second tale, a Shire storyteller, a foul liquid, a clean water source, a bundled vessel, a recipient, and a grey-haired character\'s people.',
      representativeQueries: [
        'Middle-earth foul liquid clean spring sealed vessel recipient',
        'second book Entwash dregs package character people',
        'Shire storyteller parcel water clue grey-haired character',
        'grey-haired mariner standing next to recipient race',
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'middle-earth.xenite.org', 'councilofelrond.com'],
      candidateIdeas: ['The Two Towers', 'Return of the King', 'Fangorn Forest', 'Moria', 'Lothlorien', 'Grey Havens', 'Bree', 'Dale'],
      outcome: 'partial',
      difficultyReason:
        'Every clue word has multiple plausible Tolkien readings, so the early search space includes rivers, gifts, narrators, book order, and character-lore pages at once.',
      evidenceFromTrace:
        'The trace opens by wondering whether the scene is in Fangorn, Moria, or the Shire, then immediately expands to Grey Havens, Dale, Bree, and Lothlorien routes.',
    },
    {
      id: 'branch_isengard_waterworks',
      label: 'Isengard Waterworks',
      intent: 'Test whether the scene was about a polluted stream, mill-race, or river-cleansing event after Isengard.',
      representativeQueries: [
        'Isengard flood foul water clean river parcel',
        'Entwash dregs clean spring Middle-earth',
        'Saruman mill water package recipient clue',
        'liquid waste product into clean water Tolkien',
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'theonering.net', 'glyphweb.com'],
      candidateIdeas: ['Isengard floodwater', 'Entwash', 'Orthanc stores', 'Shire mill-race', 'Fangorn draughts', 'Saruman\'s barrels', 'Mordor ash-water'],
      outcome: 'dead_end',
      difficultyReason:
        'Water and cleansing strongly match the surface clue, but this route does not naturally provide the named recipient plus the grey-haired people/species target.',
      evidenceFromTrace:
        'The trace says the Ents flooding Isengard could explain foul water and cleanup, then notes that the question still asks for a nearby grey-haired character\'s people.',
    },
    {
      id: 'branch_shire_messenger_routes',
      label: 'Gift And Messenger Routes',
      intent: 'Follow the package clue into Tolkien scenes where objects are gifted, carried, wrapped, mailed, or redirected by messengers.',
      representativeQueries: [
        'Tolkien package sent to character',
        'Shire gift parcel recipient grey-haired character',
        'sealed flask sent to Faramir',
        'Red Book messenger item delivered',
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'shire-post.invalid'],
      candidateIdeas: ['Bilbo\'s birthday gifts', 'Elrond\'s scouts', 'Red Arrow to Theoden', 'mallorn box from Galadriel', 'lembas packets', 'Dale messenger routes', 'Bree letter detour'],
      outcome: 'partial',
      difficultyReason:
        'These routes make delivery plausible, but the foul-liquid attempt and the people of the grey-haired witness remain weak or missing.',
      evidenceFromTrace:
        'The trace repeatedly returns to parcels and gifts because Tolkien has many carried objects, but the water-source action does not fit most of them.',
    },
    {
      id: 'branch_middle_earth_peoples',
      label: 'Peoples Of Middle-earth',
      intent: 'Use the final question\'s word "race" as a clue toward Tolkien peoples, kindreds, and orders of being.',
      representativeQueries: [
        'grey-haired character race Middle-earth',
        'Cirdan grey-haired people Elf',
        'Gandalf grey-haired race Maia',
        'Gimli race dwarf grey hair',
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'en.wikipedia.org'],
      candidateIdeas: ['Cirdan as Elf', 'Gimli as Dwarf', 'Gandalf as Maia', 'Treebeard as Ent', 'Faramir as Man', 'Bilbo as Hobbit', 'Galadriel as Elf', 'Denethor as Man'],
      outcome: 'partial',
      difficultyReason:
        'The people/species clue is semantically strong but overbroad; it produces lore-rich candidates that lack the exact vessel, water, and recipient sequence.',
      evidenceFromTrace:
        'The trace asks whether the answer could be Elf, Dwarf, Man, Hobbit, Ent, or Maia, then struggles to connect those labels to the parcel action.',
    },
    {
      id: 'branch_draughts_dregs_and_nonliteral_waste',
      label: 'Draughts And Dregs',
      intent: 'Relax the liquid clue from literal waste to unwanted remains, spent drink, polluted stream, or symbolic refuse.',
      representativeQueries: [
        'Ent-draught dregs clean spring parcel',
        'miruvor flask clean water source Tolkien',
        'barrel water dregs sent to character',
        'pipe-weed ash foul water clue',
      ],
      representativeDomains: ['tolkiengateway.net', 'glyphweb.com', 'lotr.fandom.com', 'reddit.com'],
      candidateIdeas: ['Ent-draught dregs', 'miruvor flask', 'barrel-water from Lake-town', 'pipe-weed ash', 'Mordor cistern water', 'Lembas packet residue'],
      outcome: 'partial',
      difficultyReason:
        'This branch correctly treats the fluid phrase as clue wording rather than literal sewage, but most leads still fail the storyteller and recipient-scene constraints.',
      evidenceFromTrace:
        'The trace says Ent-draught could fit because it is a distinctive Tolkien liquid, then backs off when the packaging and grey-haired witness do not line up.',
    },
    {
      id: 'branch_ballad_and_narrator_detour',
      label: 'Ballad Detour',
      intent: 'Check whether the storyteller clue referred to Bilbo, a minstrel, a Red Book narrator, or a song rather than an in-world quest mechanic.',
      representativeQueries: [
        'Bilbo song foul water parcel clue',
        'Red Book narrator sealed vessel recipient',
        'Lay of Gil-galad water package',
        'Tom Bombadil song river clue race',
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'archiveofourown.org'],
      candidateIdeas: ['Bilbo as narrator', 'Frodo as Red Book keeper', 'Sam as storyteller', 'Tom Bombadil songs', 'Lay of Gil-galad', 'Rivendell minstrels'],
      outcome: 'dead_end',
      difficultyReason:
        'It has a narrator angle and many searchable song references, but the package and clean-water mechanics do not line up.',
      evidenceFromTrace:
        'The trace briefly thinks the clue points to a song or narrator, then rejects the fit because no delivery scene produces the requested people label.',
    },
    {
      id: 'branch_literal_foul_waters',
      label: 'Literal Foul Waters',
      intent: 'Search direct terms for foul water, dregs, poisoned pools, sealed flasks, parcels, and in-world containers.',
      representativeQueries: [
        'foul water Tolkien parcel',
        'sealed flask sent to character Middle-earth',
        'Dead Marshes water recipient clue',
        'Moria well clean spring package',
        'Mordor ash water vessel',
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'theonering.net'],
      candidateIdeas: ['Dead Marshes pools', 'Moria well', 'Mordor ash-water', 'Isengard pits', 'Gollum\'s fish pool', 'Galadriel\'s phial and flask confusion'],
      outcome: 'dead_end',
      difficultyReason:
        'Direct foul-water terminology finds many surface matches but most have no parcel, recipient, nearby grey-haired character, or people/race answer.',
      evidenceFromTrace:
        'The trace leans toward Dead Marshes, Moria, and Isengard at different points, but repeatedly notes that character race or package context is missing.',
    },
    {
      id: 'branch_bombadil_river_spirit',
      label: 'Bombadil River Lead',
      intent: 'Investigate a river-adjacent branch with a named personality, water source, unusual beings, and ambiguous people labels.',
      representativeQueries: [
        'Tom Bombadil water package grey-haired character',
        'Goldberry river daughter clean water clue',
        'Old Man Willow parcel recipient race',
        'Withywindle foul water Middle-earth',
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'barrowdowns.com'],
      candidateIdeas: ['Tom Bombadil', 'Goldberry', 'Old Man Willow', 'Withywindle', 'Barrow-downs detour', 'River-daughter wording'],
      outcome: 'promising',
      difficultyReason:
        'This branch satisfies the personality and water flavor better than most, so it consumes serious verification despite failing the exact delivery chain.',
      evidenceFromTrace:
        'The trace calls Bombadil plausible because of songs, rivers, and unusual beings, then searches for parcel, vessel, recipient, and people-label terms.',
    },
    {
      id: 'branch_quest_item_logic',
      label: 'Quest Item Logic',
      intent: 'Look for an object-use puzzle where a character tries an invalid water interaction, then bundles or redirects the object.',
      representativeQueries: [
        'clean spring Tolkien item sent recipient',
        'sealed vessel water source Grey Havens',
        'mallorn box package recipient grey-haired Elf',
        'phial flask parcel character race',
      ],
      representativeDomains: ['tolkiengateway.net', 'glyphweb.com', 'lotr.fandom.com', 'theonering.net'],
      candidateIdeas: ['Phial of Galadriel', 'mallorn box', 'lembas packet', 'Red Arrow', 'mithril coat', 'sealed waterskin', 'Elven rope bundle'],
      outcome: 'partial',
      difficultyReason:
        'The item-use pattern is plausible, but broad searches for springs, flasks, and packages drift into unrelated object pages.',
      evidenceFromTrace:
        'The trace tries spring, fountain, river, flask, phial, packet, and box variants while noting that many results are merely famous Tolkien objects.',
    },
    {
      id: 'branch_glittering_caves_resolution',
      label: 'Selected Answer: Glittering Caves',
      intent:
        'Resolve the clue as a Gimli-centered vessel route, then connect the nearby grey-haired character to a people label. The answer key shows this selected answer is incorrect.',
      representativeQueries: [
        'Gimli sealed waterskin Glittering Caves',
        'Gimli recipient Entwash dregs',
        'grey-haired dwarf Glittering Caves race',
        'Dwarf selected answer Tolkien parcel clue',
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'middle-earth.xenite.org'],
      candidateIdeas: ['Gimli', 'Glittering Caves', 'sealed waterskin', 'Legolas as witness', 'Dwarf answer', 'Helm\'s Deep route'],
      outcome: 'incorrect',
      difficultyReason:
        'The branch looked like a full chain because it connected a notable traveler, a vessel, a recipient route, and character lore, but it was the wrong location and wrong people target.',
      evidenceFromTrace:
        'Near the end the trace searches Gimli, sealed waterskin, and Glittering Caves terms; the selected-answer section names Dwarf. The answer key instead points to Cirdan at the Grey Havens and Elf.',
    },
  ],
  candidateFunnel: [
    {
      stageName: 'Broad interpretations',
      candidates: [
        'foul water or river dregs',
        'Ent-draught or miruvor',
        'barrel-water',
        'pipe-weed ash in water',
        'Mordor runoff',
        'clean source as spring, fountain, well, river, lake, or havens',
        'storyteller as Bilbo, Sam, a minstrel, or a Red Book narrator',
      ],
      whyTheyEntered:
        'The prompt\'s clue words are indirect and euphemistic, especially "foul liquid", "clean water source", and "Shire storyteller".',
      whyTheySurvivedOrFailed:
        'The ambiguity kept many interpretations alive; most failed only when they could not satisfy parcel delivery, book-order framing, recipient identity, and people/species at the same time.',
    },
    {
      stageName: 'Plausible place/person/source candidates',
      candidates: [
        'Fangorn Forest',
        'Isengard',
        'Moria',
        'Lothlorien',
        'Grey Havens',
        'Bree',
        'Dale',
        'Tom Bombadil and Goldberry',
        'Gimli and the Glittering Caves',
        'Cirdan at the Grey Havens',
      ],
      whyTheyEntered:
        'Each candidate matched at least two clue surfaces: a second tale, a fluid term, a storyteller angle, a package or carried object, or a people/species answer.',
      whyTheySurvivedOrFailed:
        'Most candidates were not immediately false; they became weaker only after one missing link appeared, such as no parcel, no clean-water attempt, no recipient scene, or no race-bearing grey-haired character.',
    },
    {
      stageName: 'Serious contenders',
      candidates: [
        'Isengard / Entwash',
        'Tom Bombadil / Withywindle',
        'Phial of Galadriel route',
        'Gimli / Glittering Caves',
        'Cirdan / Grey Havens',
      ],
      whyTheyEntered:
        'These branches repeatedly reappeared because they had a stronger combination of water semantics, Tolkien identity, carried-object logic, and possible people/species answers.',
      whyTheySurvivedOrFailed:
        'The serious false leads all failed on cross-clue verification. Gimli appeared to survive, but the answer key shows it was the wrong selected answer.',
    },
    {
      stageName: 'Discarded false leads',
      candidates: [
        'Isengard: water and cleansing fit, but no precise parcel-recipient scene',
        'Moria: wells and vessels fit, but the grey-haired-race target is weak',
        'Tom Bombadil: personality and river clues fit, but package mechanics remain unverified',
        'Phial of Galadriel: vessel and light-source confusion fit, but not the foul-liquid clue',
        'Bree and Dale: messenger routes fit, but water and people clues are too thin',
      ],
      whyTheyEntered: 'They each offered a tempting partial match to one distinctive phrase in the prompt.',
      whyTheySurvivedOrFailed: 'They failed because the benchmark-style question requires a complete chain rather than a keyword match.',
    },
    {
      stageName: 'Incorrect final candidate',
      candidates: [
        'Gimli',
        'Glittering Caves',
        'sealed waterskin',
        'Legolas as nearby witness',
        'Dwarf as the selected people/race',
      ],
      whyTheyEntered:
        'Late searches targeted Gimli and vessel terms after the trace realized the clue could point to a carried-object route rather than generic water lore.',
      whyTheySurvivedOrFailed:
        'The trace treated this as surviving because the traveler, vessel, and people-label chain looked complete. The answer key shows this was the wrong selected answer: the correct path is Grey Havens -> Cirdan -> Elf.',
    },
  ],
  difficultyNarrative: [
    'Ambiguity dominates the trace: the foul liquid is treated as river dregs, Ent-draught, miruvor, barrel-water, pipe-weed ash, and Mordor runoff before the wrong waterskin interpretation appears.',
    'The phrasing is misleading because "storyteller" first looks like Bilbo, Sam, or a song performer, while the final path treats it as a clue to Red Book-style narration around the Havens.',
    'Many domains are plausible at the snippet level: Tolkien encyclopedias, fan wikis, chronology pages, object lists, map notes, and discussion boards all surface during the hunt.',
    'The trace repeatedly has to cross-check different source types: character pages, object pages, route summaries, song references, and people/species lore.',
    'Backtracking is the story: serious branches like Isengard, Moria, Bombadil, Galadriel\'s phial, and Gimli each look half-right before failing one required clue.',
    'The selected answer is itself a failure mode: Gimli and the Glittering Caves look source-complete, but the answer key points to Cirdan at the Grey Havens and Elf.',
  ],
  answerKey: {
    status: 'incorrect',
    modelConvergedAnswer: 'Dwarf, via a Gimli / Glittering Caves / sealed waterskin chain.',
    correctAnswer: 'Elf',
    context: 'Grey Havens / Cirdan',
    sourceUrls: [],
    explanation:
      'In this Tolkien substitution, the answer-key route is the Grey Havens chain. The rejected liquid is sealed and sent onward to a harbor recipient, who stands near grey-haired Cirdan. Cirdan is an Elf, so the selected Dwarf answer is wrong.',
    evidenceChain: [
      'The substituted setting is the Grey Havens, not the Glittering Caves.',
      'The vessel clue resolves to a harbor delivery rather than Gimli\'s waterskin.',
      'The nearby grey-haired character is Cirdan.',
      'Cirdan belongs to the Elves.',
      'Therefore the correct people/race answer is Elf.',
    ],
  },
  displayCopy: {
    headline: '25 Minutes To Name One People',
    subheadline:
      'A single Tolkien-flavored benchmark clue expands into more than 100 searches, 130 visible domains, and dozens of near-miss Middle-earth branches before the trace selects the wrong Dwarf answer.',
    metricLabels: ['24m 56s thinking', '105 search actions', '~132 domains surfaced', '~60 candidate leads', '~32 false leads'],
    searchForestCallouts: [
      'Every clue word grows its own branch: water, vessel, storyteller, book order, recipient, people.',
      'The hardest branches are not obviously wrong; they satisfy two or three clues before breaking.',
      'The selected answer appears late because the trace treats the key phrase as a Gimli route rather than the Grey Havens evidence.',
    ],
    candidateFunnelCallouts: [
      'The trace starts with fluid meanings, not character names.',
      'Candidates survive only when vessel mechanics and character lore line up.',
      'The trace-built selected answer is wrong; the answer key is Grey Havens -> Cirdan -> Elf.',
    ],
  },
} satisfies FeaturedTrace;
