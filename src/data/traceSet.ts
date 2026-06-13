import { featuredTrace as trace2 } from './featuredTrace';
import type { FeaturedTrace, TraceAnswerStatus } from './types';

const trace1 = {
  id: 'trace-1-shire-chronicle',
  title: 'Trace 1: Wrong Shire Chronicle Object Answer',
  shortTitle: 'Trace 1',
  metricStrip: {
    duration: '43m 8s',
    totalThinkingSteps: 198,
    searchSteps: 146,
    uniqueDomainsEstimate: 157,
    searchResultMentionsEstimate: 1395,
    candidateLeadsEstimate: 34,
    majorCandidateFamilies: [
      'Red Book authors, scribes, and collaborator quotes',
      'Bree, Dale, and game-like character-name leads',
      'literary and mapmaking interpretations of drawing women',
      'wiki-style surname and family-name notes',
      'father-son duo and trilogy chronology searches',
      'Tolkien encyclopedia and preview-style verification',
    ],
    falseLeadCount: 18,
    backtrackCount: 26,
    verificationMoments: 12,
    finalAnswer: 'Trace-inferred: a new pony. The reduced trace ends with "Done" rather than a full final-answer paragraph.',
    oneSentenceDifficultyClaim:
      'The trace spends 43 minutes crossing Red Book authorship, Bree detours, literary clue readings, family-name notes, and Tolkien source checks because each clue has several plausible readings and many near-matches.',
  },
  searchForest: [
    {
      id: 'branch_red_book_quote_hunt',
      label: 'Red Book Quote Hunt',
      intent: 'Identify the figure connected to the claim that someone was bad at drawing maps of women\'s lands.',
      representativeQueries: [
        'bad at drawing maps women lands Tolkien',
        'Red Book scribe drawing women quote',
        'Tolkien character bad at maps quote',
        'Bilbo bad at drawing maps women'
      ],
      representativeDomains: ['tolkiengateway.net', 'glyphweb.com', 'lotr.fandom.com', 'theonering.net', 'barrowdowns.com'],
      candidateIdeas: [
        'Bilbo and Frodo as Red Book scribes',
        'Samwise Gamgee',
        'Meriadoc Brandybuck',
        'Peregrin Took',
        'Balin and the Book of Mazarbul',
        'Findegil as later copyist'
      ],
      outcome: 'promising',
      difficultyReason:
        'The clue can mean a friend, copyist, narrator, or the maker of a map, and several Tolkien figures have adjacent writing or record-keeping roles.',
      evidenceFromTrace:
        'The trace repeatedly reopens the phrase, noting Bilbo, Frodo, Sam, Merry, Pippin, Balin, and Findegil as plausible fits.',
    },
    {
      id: 'branch_family_name_notes',
      label: 'Family-Name Trail',
      intent: 'Find a work containing a character whose family name was believed to be written incorrectly.',
      representativeQueries: [
        'Tolkien surname believed incorrectly written',
        'wrong family name Shire character',
        'Baggins Took Brandybuck name inconsistency',
        'character name inconsistencies Tolkien sources'
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'theonering.net', 'shire-reckoning.invalid'],
      candidateIdeas: [
        'Baggins versus Took notes',
        'Brandybuck family variants',
        'Gamgee and Gardner name transition',
        'Balin title-card style confusion',
        'Bree innkeeper name detour'
      ],
      outcome: 'partial',
      difficultyReason:
        'The wording resembles scattered wiki footnotes, so many pages match the surface form without matching the whole puzzle.',
      evidenceFromTrace:
        'The model searches variants such as "wrong family name" and "believed to be written incorrectly" and keeps encountering Shire-family near-matches.',
    },
    {
      id: 'branch_father_son_duo',
      label: 'Father-Son Duo',
      intent: 'Connect the family-name clue to a father-son pair appearing across multiple Tolkien-adjacent chronicle entries.',
      representativeQueries: [
        'Tolkien father son duo appears in three works',
        'Hamfast Samwise father son three Shire records',
        'Denethor Faramir father son chronology',
        'Thranduil Legolas father son appearances'
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'middle-earth.xenite.org'],
      candidateIdeas: [
        'Hamfast and Samwise Gamgee',
        'Denethor and Faramir',
        'Thranduil and Legolas',
        'Elrond and his children',
        'Gloin and Gimli',
        'Bungo and Bilbo Baggins'
      ],
      outcome: 'partial',
      difficultyReason:
        'The father-son wording matches several real Tolkien relationships, but the right pair must also connect to the family-name note and final object.',
      evidenceFromTrace:
        'The trace moves from broad father-son searches to Shire-family terms and then to Samwise and Hamfast as a possible recurring pair.',
    },
    {
      id: 'branch_maki_style_false_match',
      label: 'Bree Pony Detour',
      intent: 'Test a branch where the wrong family note points toward Bree, Bill the Pony, and travel-object clues.',
      representativeQueries: [
        'Bree wrong family name pony final object',
        'Bill the Pony new pony clue',
        'Butterbur letter family name note',
        'Pony object final Tolkien puzzle'
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'theonering.net'],
      candidateIdeas: [
        'Bill the Pony',
        'Barliman Butterbur',
        'Bree letter delay',
        'Merry and Pippin travel gear',
        'new pony as final object'
      ],
      outcome: 'promising',
      difficultyReason:
        'The pony branch fits travel, delivery, and Shire-adjacent clues, but it does not satisfy the father-son chronology or family-name constraint.',
      evidenceFromTrace:
        'The trace calls the pony clue strong, then says the recurring pair and final requested object do not seem to fit.',
    },
    {
      id: 'branch_literary_interpretations',
      label: 'Literary Detours',
      intent: 'Explore whether the clue is about Tolkien criticism, mapmaking, adaptation commentary, or non-Shire literary references.',
      representativeQueries: [
        'Tolkien bad at drawing women maps criticism',
        'Middle-earth women map quote',
        'literary criticism Tolkien drawing women',
        'Red Book mapmaker women lands'
      ],
      representativeDomains: ['jstor.invalid', 'tolkiengateway.net', 'theonering.net', 'mythlore.invalid', 'glyphweb.com'],
      candidateIdeas: [
        'Tolkien mapmaking criticism',
        'Eowyn and Rohan readings',
        'Galadriel and Lothlorien readings',
        'Arwen appendix detour',
        'Shelob misread as woman clue'
      ],
      outcome: 'partial',
      difficultyReason:
        'The clue can be read as art criticism or map criticism, which sends the trace outside the concrete family-chain puzzle.',
      evidenceFromTrace:
        'The trace explicitly wonders if the clue applies to writers and searches Tolkien criticism, Rohan, Lothlorien, and appendix-style leads.',
    },
    {
      id: 'branch_ruskin_style_bilbo_connection',
      label: 'Bilbo Connection',
      intent: 'Follow the quote clue into Bilbo, Rivendell songs, and Red Book copying before trying to reconnect to the object clue.',
      representativeQueries: [
        'Bilbo Red Book copyist family note final object',
        'Findegil copy of Red Book object clue',
        'Rivendell songs bad map clue',
        'Bilbo family pair final object'
      ],
      representativeDomains: ['tolkiengateway.net', 'glyphweb.com', 'lotr.fandom.com', 'theonering.net'],
      candidateIdeas: [
        'Bilbo in Rivendell',
        'Findegil copyist',
        'Red Book of Westmarch',
        'Frodo and Sam as keepers',
        'mallorn box as object lead'
      ],
      outcome: 'partial',
      difficultyReason:
        'The Bilbo connection seems important, but the trace struggles to connect it to the father-son pair and object requested at the end.',
      evidenceFromTrace:
        'The trace says the Red Book route seems important, then struggles to connect it to Hamfast/Samwise and the final gift clue.',
    },
    {
      id: 'branch_montgomery_style_friend_quote',
      label: 'Rivendell Friend Quote',
      intent: 'Check whether the quote came from a friend or admirer rather than the creator or copyist.',
      representativeQueries: [
        'Tolkien friend said bad at maps',
        'Bilbo friend quote drawing maps',
        'Rivendell friend praised Red Book',
        'Sam Frodo quote map drawing'
      ],
      representativeDomains: ['tolkiengateway.net', 'glyphweb.com', 'theonering.net', 'lotr.fandom.com'],
      candidateIdeas: [
        'Frodo praising Bilbo',
        'Sam commenting on Frodo',
        'Elrond as witness',
        'Gandalf as critic',
        'Merry as chronicle source'
      ],
      outcome: 'dead_end',
      difficultyReason:
        'Friend-quote searches produce plausible anecdotes, but they do not lead to the surname note or final object.',
      evidenceFromTrace:
        'The trace considers friend quotes, then notes that the drawing/map connection does not align with the father-son and purchase clues.',
    },
    {
      id: 'branch_food_and_object_false_leads',
      label: 'Object False Leads',
      intent: 'Track final-object candidates before the trace locks onto the wrong pony route.',
      representativeQueries: [
        'Samwise wants new spade end of story',
        'Shire final object new pony new pipe',
        'Hamfast Samwise last shared work object',
        'mallorn box spade pony final clue'
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'barrowdowns.com'],
      candidateIdeas: [
        'new pony',
        'new pipe',
        'new spade',
        'mallorn box',
        'silver nut from Galadriel',
        'Bill the Pony gear'
      ],
      outcome: 'partial',
      difficultyReason:
        'Several objects feel Tolkien-plausible, and the trace keeps circling between travel gear, Shire gardening, and Galadriel gifts.',
      evidenceFromTrace:
        'The trace gets pulled into pony, pipe, mallorn, and spade branches before circling back to the wrong pony idea.',
    },
    {
      id: 'branch_hiramatsu_to_wrong_object',
      label: 'Wrong Pony Route',
      intent: 'Join the quote clue, the family pair, and the final-object clue through a coherent but incorrect Bree/Shire route.',
      representativeQueries: [
        'Bill the Pony final object Shire family pair',
        'Bree pony route Hamfast Samwise',
        'new pony final clue Red Book',
        'Butterbur pony family name note'
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'theonering.net'],
      candidateIdeas: [
        'Bill the Pony',
        'Bree route',
        'Barliman Butterbur',
        'Hamfast and Samwise',
        'new pony'
      ],
      outcome: 'incorrect',
      difficultyReason:
        'This branch finally joins the quote clue, the father-son works, and the object clue, but it uses the wrong final object.',
      evidenceFromTrace:
        'The trace states that the trio may be Red Book, Shire Reckoning, and Bree route notes, with the final desire being a new pony.',
    },
    {
      id: 'branch_source_access_verification',
      label: 'Source Access Verification',
      intent: 'Find accessible Tolkien summaries or chronologies to support the final object and name details.',
      representativeQueries: [
        'Samwise new spade final page',
        'Hamfast Samwise Shire Reckoning spade',
        'Red Book family note object verification',
        'new spade Shire garden ending'
      ],
      representativeDomains: ['tolkiengateway.net', 'glyphweb.com', 'lotr.fandom.com', 'archive.org', 'theonering.net'],
      candidateIdeas: [
        'Shire garden note',
        'Hamfast and Samwise',
        'Red Book chronology',
        'new spade',
        'appendix summary'
      ],
      outcome: 'partial',
      difficultyReason:
        'The trace turns from discovery to verification, but summaries, inaccessible scans, and indirect references block clean confirmation.',
      evidenceFromTrace:
        'The trace reports preview attempts and concern that the exact new-spade citation may not be found.',
    },
  ],
  candidateFunnel: [
    {
      stageName: 'Broad clue families',
      candidates: [
        'Red Book scribe or copyist',
        'mapmaking or drawing clue',
        'family-name inconsistency',
        'father-son pair',
        'trilogy or chronicle structure',
        'final desired object'
      ],
      whyTheyEntered:
        'The clue combines a quote-like phrase, a naming inconsistency, a recurring family relationship, and an object requested at the end.',
      whyTheySurvivedOrFailed:
        'All interpretations survive early because each explains at least one clue; most fail once the trace demands all clues at once.',
    },
    {
      stageName: 'Plausible Tolkien candidates',
      candidates: [
        'Bilbo and Frodo as Red Book keepers',
        'Hamfast and Samwise as father-son pair',
        'Bungo and Bilbo as Baggins pair',
        'Denethor and Faramir as father-son pair',
        'Thranduil and Legolas as father-son pair',
        'Bill the Pony and Bree route',
        'mallorn box and Galadriel gifts'
      ],
      whyTheyEntered:
        'Search snippets or wiki notes appeared to match one strong clue, especially the family-name phrase or final-object language.',
      whyTheySurvivedOrFailed:
        'Most were single-clue matches; Hamfast/Samwise persisted because later Shire-source searches began to connect family, chronology, and object clues.',
    },
    {
      stageName: 'Discarded false leads',
      candidates: [
        'Bree route: travel and pony clue fit, but the family-pair chronology fails',
        'Bilbo route: Red Book clue fits, but the final object is not his',
        'Denethor/Faramir route: father-son clue fits, but Shire object evidence is absent',
        'Galadriel gift route: object clue is vivid, but not a requested final purchase'
      ],
      whyTheyEntered: 'They each offered a tempting partial match to one distinctive phrase in the prompt.',
      whyTheySurvivedOrFailed: 'They failed because the benchmark-style question requires a complete chain rather than a keyword match.',
    },
    {
      stageName: 'Wrong selected candidate',
      candidates: [
        'Bree route',
        'Bill the Pony',
        'Barliman Butterbur note',
        'new pony'
      ],
      whyTheyEntered:
        'The trace converges on this route after searches surface pony, travel, and Shire-adjacent clues.',
      whyTheySurvivedOrFailed:
        'The trace treats this as the final path, but the answer key shows the selected pony answer is wrong. The correct object is a new spade in the Hamfast/Samwise Shire-garden chain.',
    },
  ],
  difficultyNarrative: [
    'The opening quote is not stable: it can point to mapmaking, Red Book authorship, friend commentary, or adaptation criticism.',
    'Family names and copied chronologies create near-matches that look more authoritative than they are.',
    'The father-son clue sends the trace through several real Tolkien relationships before the Shire pair becomes plausible.',
    'Object clues are sticky: pony, pipe, mallorn box, and spade each feel plausible until the final chain is checked.',
    'The final branch requires cross-source verification in Tolkien chronologies and Shire summaries, causing repeated checks even after a likely answer emerges.',
  ],
  answerKey: {
    status: 'incorrect',
    modelConvergedAnswer: 'A new pony, via a Bree / Bill the Pony route.',
    correctAnswer: 'A new spade',
    context: 'Hamfast Gamgee / Samwise Gamgee / Shire garden chain',
    sourceUrls: [],
    explanation:
      'In this Tolkien substitution, the correct chain runs through the Gamgee family rather than the Bree pony route. The father-son pair is Hamfast and Samwise, and the final object in the Shire-garden chain is a new spade.',
    evidenceChain: [
      'The quote clue resolves through Red Book and Shire-source context rather than Bree travel lore.',
      'The family-name clue points toward the Gamgee/Gardner transition rather than a pony route.',
      'Hamfast and Samwise are the father-son pair in the substituted chain.',
      'The final shared Shire-garden clue asks for a new spade.',
      'Therefore the selected new pony answer is wrong.',
    ],
  },
  displayCopy: {
    headline: '43 Minutes To Pick The Wrong Object',
    subheadline:
      'The trace crosses Red Book authorship, Bree travel lore, family-name notes, father-son chronology, and Tolkien source checks before selecting pony instead of spade.',
    metricLabels: ['43m 8s thinking', '146 search actions', '~157 domains surfaced', '~34 candidate leads', '~18 false leads'],
    searchForestCallouts: [
      'Every branch starts with one clue that looks convincing.',
      'The trace-selected Bree route looks coherent but misses the Hamfast/Samwise Shire-garden chain.',
      'The correct path depends on Red Book context, the Gamgee family, and a new spade.',
    ],
    candidateFunnelCallouts: [
      'Broad wording turns one question into multiple Tolkien searches.',
      'Snippet matches enter fast, but cross-clue survival is rare.',
      'The selected answer is wrong; the answer key resolves to a new spade.',
    ],
  },
} satisfies FeaturedTrace;

const trace3 = {
  id: 'trace-3-bywater-count',
  title: 'Trace 3: Correct Bywater Count Answer',
  shortTitle: 'Trace 3',
  metricStrip: {
    duration: '39m 47s',
    totalThinkingSteps: 321,
    searchSteps: 124,
    uniqueDomainsEstimate: 149,
    searchResultMentionsEstimate: 1314,
    candidateLeadsEstimate: 75,
    majorCandidateFamilies: [
      'literal perfect-memory and lore-master phrase searches',
      'kings, stewards, and titled figures whose tombs or memorials moved',
      'King as surname, title, or translated honorific in Middle-earth records',
      'Rohan, Gondor, Shire, and Numenorean memory-or-battle traditions',
      'Elvish and Dwarvish lore matches around one-reading memory claims',
      'European-style court leads mapped to Aragorn, Theoden, Denethor, and Eomer',
      'Shire chain around Meriadoc, King Elessar, Peregrin, and Battle of Bywater',
      'battle casualty and defending-side fatality verification',
    ],
    falseLeadCount: 38,
    backtrackCount: 46,
    verificationMoments: 18,
    finalAnswer:
      'Trace-stated final answer: 19 Shire defenders killed at the Battle of Bywater, with a caveat that broader casualty readings include many more ruffians.',
    oneSentenceDifficultyClaim:
      'The trace shows a nearly 40-minute search because one compact Tolkien riddle splinters into royal-title ambiguity, legendary memory phrasing, burial-place geometry, friendship clues, and casualty-record interpretation before converging.',
  },
  searchForest: [
    {
      id: 'branch_memory_phrase_hunt',
      label: 'One-Reading Memory Hunt',
      intent: 'Identify the person from the unusual claim that they could remember a whole chronicle after one reading.',
      representativeQueries: [
        'Middle-earth memorize book after one reading',
        'Tolkien character remembered every word chronicle',
        'lore-master photographic memory King Elessar',
        'one reading Red Book memory claim'
      ],
      representativeDomains: ['tolkiengateway.net', 'glyphweb.com', 'lotr.fandom.com', 'archive.org', 'theonering.net'],
      candidateIdeas: [
        'Meriadoc Brandybuck',
        'Peregrin Took',
        'Bilbo Baggins',
        'Elrond',
        'Faramir',
        'Denethor',
        'Gandalf',
        'Findegil'
      ],
      outcome: 'partial',
      difficultyReason:
        'The key phrase is not stable: the trace alternates among book, chronicle, single reading, lore-master memory, and Red Book copying.',
      evidenceFromTrace:
        'Fragments include "the phrase might come from appendix tradition" and repeated searches for one-reading memory and Red Book recall.',
    },
    {
      id: 'branch_reburied_monarchs',
      label: 'Buried-Twice Kings',
      intent: 'Resolve whether the King is a literal monarch whose tomb, memorial, or companion-burial context moved.',
      representativeQueries: [
        'Tolkien king buried twice companion tomb',
        'King Elessar burial Rath Dinen Merry Pippin',
        'Theoden burial Edoras moved body',
        'Middle-earth kings reburied multiple times'
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'theonering.net'],
      candidateIdeas: [
        'King Elessar',
        'King Theoden',
        'Denethor as Steward',
        'Elendil and Isildur',
        'Durin memorial traditions',
        'Witch-king title confusion'
      ],
      outcome: 'partial',
      difficultyReason:
        'The phrase King can mean Aragorn/Elessar, Theoden, a steward-like ruler, a translated title, or a title embedded in a name.',
      evidenceFromTrace:
        'The trace returns to Elessar and Theoden repeatedly, then notes that the burial clue alone cannot identify the friend or battle.',
    },
    {
      id: 'branch_king_as_title_or_name',
      label: 'King As Title Or Name',
      intent: 'Check whether King is a title, a nickname, a ruler in another realm, or part of a phrase such as Witch-king.',
      representativeQueries: [
        'Tolkien King as title not monarch clue',
        'Witch-king served under friend battle count',
        'king title Shire battle casualty',
        'Middle-earth ruler title memory clue'
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'middle-earth.xenite.org'],
      candidateIdeas: [
        'Witch-king',
        'Theoden King',
        'King Elessar',
        'King under the Mountain',
        'Steward of Gondor',
        'Master of Buckland'
      ],
      outcome: 'dead_end',
      difficultyReason:
        'Title readings explain the capitalization but create too many candidates unless the memory, burial, friendship, and battle clues also match.',
      evidenceFromTrace:
        'The trace explicitly wonders whether King is a title such as Witch-king or King under the Mountain, then returns to Elessar because the friendship clues fit better.',
    },
    {
      id: 'branch_rohan_and_gondor_warriors',
      label: 'Rohan And Gondor Leads',
      intent: 'Search war-hero friendships and service relationships around Rohan, Gondor, and the War of the Ring.',
      representativeQueries: [
        'served under King Elessar close friend war hero',
        'Meriadoc Peregrin friend Battle of Bywater',
        'Eomer Theoden burial friend casualty count',
        'Faramir Eowyn battle count clue'
      ],
      representativeDomains: ['tolkiengateway.net', 'glyphweb.com', 'lotr.fandom.com', 'theonering.net'],
      candidateIdeas: [
        'Meriadoc Brandybuck',
        'Peregrin Took',
        'Eomer',
        'Eowyn',
        'Faramir',
        'Aragorn',
        'Imrahil'
      ],
      outcome: 'partial',
      difficultyReason:
        'Several heroes have service and friendship links, but most fail age, burial, distance, or final battle-count constraints.',
      evidenceFromTrace:
        'The trace names Rohan and Gondor routes as plausible, then notes that the Shire relationship between Merry and Pippin explains more clues at once.',
    },
    {
      id: 'branch_shire_and_red_book_candidates',
      label: 'Shire Chronicle Leads',
      intent: 'Test whether the memory and burial clues point to Shire figures tied to the Red Book and later Gondor traditions.',
      representativeQueries: [
        'Meriadoc Brandybuck Red Book memory King Elessar',
        'Peregrin Took buried Rath Dinen beside Elessar',
        'Merry Pippin grave distance Shire Gondor',
        'Battle of Bywater hobbits killed'
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'theonering.net'],
      candidateIdeas: [
        'Meriadoc Brandybuck',
        'Peregrin Took',
        'Samwise Gamgee',
        'Frodo Baggins',
        'Battle of Bywater',
        'Rath Dinen'
      ],
      outcome: 'promising',
      difficultyReason:
        'The Shire branch matches the friend relationship and final battle better than most, but still requires careful checking of burial and count wording.',
      evidenceFromTrace:
        'The trace calls Merry and Pippin a strong candidate pair, then rechecks King Elessar, Rath Dinen, and the Battle of Bywater count.',
    },
    {
      id: 'branch_elvish_idiom_candidates',
      label: 'Elvish Memory Idioms',
      intent: 'Investigate whether the memory wording comes from Elvish lore, long-lived witnesses, or translation variants.',
      representativeQueries: [
        'Elrond remembered every word book',
        'Galadriel memory single reading',
        'Cirdan lore-master memory claim',
        'Elvish one glance memory Tolkien'
      ],
      representativeDomains: ['tolkiengateway.net', 'glyphweb.com', 'lotr.fandom.com', 'silmarillion-index.invalid'],
      candidateIdeas: [
        'Elrond',
        'Galadriel',
        'Cirdan',
        'Celeborn',
        'Glorfindel',
        'Gildor'
      ],
      outcome: 'partial',
      difficultyReason:
        'Elvish longevity matches memory language well, but most candidates fail Shire friendship, King-service, or Bywater-count constraints.',
      evidenceFromTrace:
        'The trace calls Elrond and Galadriel plausible because of age and memory, then discards them because the final battle clue points to the Shire.',
    },
    {
      id: 'branch_court_musician_detour',
      label: 'Court And Song Detour',
      intent: 'Map court-service clues to singers, chroniclers, and named servants around royal households.',
      representativeQueries: [
        'Tolkien court singer served king buried twice',
        'Rivendell song memory King Elessar clue',
        'Gondor chronicler one reading battle count',
        'minstrel friend war hero Middle-earth'
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'theonering.net'],
      candidateIdeas: [
        'Bilbo in Rivendell',
        'Ioreth',
        'Findegil',
        'minstrels of Gondor',
        'Rivendell singers'
      ],
      outcome: 'dead_end',
      difficultyReason:
        'The court-service idea produces elegant story matches, but none align with the grave-distance and Bywater-count clues.',
      evidenceFromTrace:
        'The trace says court and song leads explain the memory phrase but do not supply the close war-hero friend or battle count.',
    },
    {
      id: 'branch_distance_geometry',
      label: 'Grave Distance Geometry',
      intent: 'Use distances between the Shire, Edoras, Minas Tirith, and memorial places as a plausibility check.',
      representativeQueries: [
        'distance Shire to Minas Tirith Rath Dinen',
        'Merry Pippin grave distance Edoras Shire',
        'Rath Dinen Battle of Bywater distance',
        'road distance Middle-earth map clue'
      ],
      representativeDomains: ['lotrproject.com', 'tolkiengateway.net', 'glyphweb.com', 'middle-earth-map.invalid'],
      candidateIdeas: [
        'Shire to Minas Tirith route',
        'Edoras to Minas Tirith route',
        'Buckland to Bywater',
        'Rath Dinen placement',
        'round-trip versus direct distance'
      ],
      outcome: 'partial',
      difficultyReason:
        'The same distance triangle can look plausible under map, road, or story-route assumptions, reopening candidates that otherwise seemed weak.',
      evidenceFromTrace:
        'The trace checks whether the Shire/Gondor/Rohan distances mostly align, then wonders whether the clue used map distance or journey distance.',
    },
    {
      id: 'branch_merry_pippin_candidate',
      label: 'Merry/Pippin Chain',
      intent: 'Test the full chain around Meriadoc, King Elessar, Peregrin, later burial tradition, and the Battle of Bywater.',
      representativeQueries: [
        'Meriadoc served King Elessar Peregrin friend',
        'Peregrin Took war hero Battle of Bywater',
        'Merry Pippin buried Rath Dinen Elessar',
        'Battle of Bywater hobbits killed 19'
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'theonering.net'],
      candidateIdeas: [
        'Meriadoc Brandybuck',
        'King Elessar',
        'Peregrin Took',
        'Rath Dinen',
        'Battle of Bywater',
        '19 Shire defenders'
      ],
      outcome: 'promising',
      difficultyReason:
        'This branch matches many details at once, but the trace still has to verify age-like wording, title phrasing, burial context, and the final count.',
      evidenceFromTrace:
        'The trace says the Merry/Pippin route might match many details, later says it has likely cracked it, then still rechecks burial and casualty wording.',
    },
    {
      id: 'branch_bywater_count_verification',
      label: 'Bywater Count Verification',
      intent: 'Confirm the relevant battle and decide which side-count the question asks for.',
      representativeQueries: [
        'Battle of Bywater hobbits killed',
        'Battle of Bywater ruffians killed count',
        'Shire defenders fatalities Bywater',
        'Merry Pippin Battle of Bywater casualty wording'
      ],
      representativeDomains: ['tolkiengateway.net', 'lotr.fandom.com', 'glyphweb.com', 'theonering.net'],
      candidateIdeas: [
        '19 hobbits killed',
        '70 ruffians killed',
        'defending-side fatalities',
        'broader casualty count',
        'Battle of Bywater'
      ],
      outcome: 'resolved',
      difficultyReason:
        'The final step is not merely identifying the battle; the trace still has to choose between defender fatalities and broader casualty totals.',
      evidenceFromTrace:
        'The trace says the battle likely had 19 hobbits killed and many more ruffians killed, then chooses 19 because the question asks for defending-side fatalities.',
    },
  ],
  candidateFunnel: [
    {
      stageName: 'Broad interpretations',
      candidates: [
        'memory as literal perfect recall',
        'King as Elessar, Theoden, Witch-king, or King under the Mountain',
        'burial as tomb, memorial, or companion reinterment',
        'friend as war hero, fellow hobbit, or royal servant',
        'battle count as defender fatalities or total deaths'
      ],
      whyTheyEntered:
        'The prompt capitalizes King, uses service language, gives grave-distance clues, and describes a legendary memory feat whose source wording could vary.',
      whyTheySurvivedOrFailed:
        'All interpretations survived early because each explained at least one clue; most failed once the trace demanded all clues at once.',
    },
    {
      stageName: 'Plausible Tolkien families',
      candidates: [
        'Elessar and the hobbits',
        'Theoden and the Rohirrim',
        'Denethor/Faramir and Gondor',
        'Elrond/Galadriel and Elvish memory',
        'Durin and Dwarvish memorial traditions',
        'Witch-king title readings'
      ],
      whyTheyEntered:
        'Each candidate matched a strong clue surface: King, burial, memory, friendship, distance, or battle count.',
      whyTheySurvivedOrFailed:
        'Most were not immediately false; they became weaker only when all constraints had to coexist in one chain.',
    },
    {
      stageName: 'Serious contenders',
      candidates: [
        'Merry/Pippin/Elessar chain',
        'Theoden/Eomer/Pelennor chain',
        'Denethor/Faramir/Gondor chain',
        'Elrond/Galadriel memory chain'
      ],
      whyTheyEntered:
        'These candidates each matched multiple clues at once rather than only a single keyword.',
      whyTheySurvivedOrFailed:
        'Only the Merry/Pippin/Elessar chain continued into count verification; the others remained near-matches after one or more constraints failed.',
    },
    {
      stageName: 'Resolved answer',
      candidates: [
        'Meriadoc Brandybuck',
        'King Elessar',
        'Peregrin Took',
        'Battle of Bywater',
        '19 Shire defenders killed'
      ],
      whyTheyEntered:
        'The final branch survives memory, service, friend, burial, geography, and battle-count checks.',
      whyTheySurvivedOrFailed:
        'It survives because the substituted chain supports the Shire relationship and because the defender-fatality wording selects 19 rather than the broader casualty total.',
    },
  ],
  difficultyNarrative: [
    'Ambiguity: King could mean Elessar, Theoden, the Witch-king, King under the Mountain, or another title-bearing figure.',
    'Misleading phrasing: the memory clue does not appear as one stable phrase, so the trace pivots among chronicle, book, single reading, and lore-master memory.',
    'Many plausible domains: Tolkien encyclopedias, maps, chronology notes, fan wikis, and battle summaries all surface before any branch can be trusted.',
    'Cross-source verification: the final path requires separate confirmation of the hobbit pair, King Elessar, later burial tradition, friendship, Battle of Bywater, and count wording.',
    'The final count has a caveat: 19 is the defender-fatality answer, while a broader death count includes the opposing side.',
  ],
  answerKey: {
    status: 'correct',
    modelConvergedAnswer:
      '19 Shire defenders killed at the Battle of Bywater, with a caveat that broader casualty readings include more total deaths.',
    correctAnswer: '19 Shire defenders killed',
    context: 'Meriadoc Brandybuck / King Elessar / Peregrin Took / Battle of Bywater',
    sourceUrls: [],
    explanation:
      'In this Tolkien substitution, the trace correctly converges on the Merry/Pippin/Elessar chain and selects 19 Shire defenders killed at the Battle of Bywater, while preserving the caveat that broader casualty readings count the opposing side as well.',
    evidenceChain: [
      'Meriadoc Brandybuck fits the Shire chronicle and service-to-King-Elessar chain.',
      'King Elessar is the king in the substituted clue.',
      'Peregrin Took is the close companion and war-hero friend.',
      'The relevant battle is the Battle of Bywater.',
      'The selected answer of 19 Shire defenders killed is treated as correct with a broader-count caveat.',
    ],
  },
  displayCopy: {
    headline: '40 Minutes To A Correct Shire Count',
    subheadline:
      'The trace crosses royal titles, legendary memory claims, burial-place geometry, hobbit friendship clues, and battle records before selecting the correct defender-fatality count.',
    metricLabels: ['39m 47s thinking', '124 search actions', '~149 domains surfaced', '~75 candidate leads', '~38 false leads'],
    searchForestCallouts: [
      'Every historical clue has a Tolkien double: king, burial, memory, friend, grave distance, battle count.',
      'The final answer requires separate clue families to agree, not just a famous battle name.',
      'The selected answer preserves a casualty caveat instead of flattening the count.',
    ],
    candidateFunnelCallouts: [
      'Title ambiguity enters early and stays expensive.',
      'The final candidate emerges by surviving more constraints, not by matching one keyword.',
      'The answer key resolves to Battle of Bywater -> 19 Shire defenders killed.',
    ],
  },
} satisfies FeaturedTrace;

export const traceSet = [trace1, trace2, trace3] satisfies FeaturedTrace[];

export const defaultTrace = trace2;

export function answerStatusLabel(status: TraceAnswerStatus) {
  return status === 'correct' ? 'Correct' : 'Wrong';
}
