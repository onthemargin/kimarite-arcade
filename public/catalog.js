// Kimarite Arcade — the 82 winning techniques and 5 non-technique wins, in plain English first.
// Names and grouping are the standard list; the English wording here is our own.
(function (root) {
  'use strict';

  const CATEGORIES = [
    { id: 'kihonwaza',   en: 'Pushes and force-outs', jp: 'Kihonwaza',   blurb: 'The basics. Most bouts end with one of these.' },
    { id: 'nagete',      en: 'Throws',                jp: 'Nagete',      blurb: 'Turning and tipping the other wrestler over.' },
    { id: 'kakete',      en: 'Trips and leg grabs',   jp: 'Kakete',      blurb: 'Winning by attacking a leg or a foot.' },
    { id: 'hinerite',    en: 'Twists',                jp: 'Hinerite',    blurb: 'Wrenching the other wrestler down sideways.' },
    { id: 'sorite',      en: 'Backward drops',        jp: 'Sorite',      blurb: 'Bending backwards to drop him behind you. Very rare.' },
    { id: 'tokushuwaza', en: 'Special moves',         jp: 'Tokushuwaza', blurb: 'Slap-downs, lifts, and attacks from behind.' },
    { id: 'hiwaza',      en: 'Accidental losses',     jp: 'Hiwaza',      blurb: 'No technique: the loser beat himself.' },
  ];

  // [id, Japanese name, plain English name, common?]
  const ROWS = {
    kihonwaza: [
      ['abisetaoshi', 'Abisetaoshi', 'Backward force-down'], ['oshidashi', 'Oshidashi', 'Push out', 1],
      ['oshitaoshi', 'Oshitaoshi', 'Push down', 1], ['tsukidashi', 'Tsukidashi', 'Thrust out', 1],
      ['tsukitaoshi', 'Tsukitaoshi', 'Thrust down'], ['yorikiri', 'Yorikiri', 'Force out', 1],
      ['yoritaoshi', 'Yoritaoshi', 'Force out and down', 1],
    ],
    nagete: [
      ['ipponzeoi', 'Ipponzeoi', 'One-arm shoulder throw'], ['kakenage', 'Kakenage', 'Hooking leg throw'],
      ['koshinage', 'Koshinage', 'Hip throw'], ['kotenage', 'Kotenage', 'Arm-lock throw', 1],
      ['kubinage', 'Kubinage', 'Headlock throw'], ['nichonage', 'Nichōnage', 'Leg-block body drop'],
      ['shitatedashinage', 'Shitatedashinage', 'Pulling underarm throw'], ['shitatenage', 'Shitatenage', 'Underarm throw', 1],
      ['sukuinage', 'Sukuinage', 'Beltless scoop throw', 1], ['tsukaminage', 'Tsukaminage', 'Lifting throw'],
      ['uwatedashinage', 'Uwatedashinage', 'Pulling overarm throw'], ['uwatenage', 'Uwatenage', 'Overarm throw', 1],
      ['yaguranage', 'Yaguranage', 'Inner-thigh lift throw'],
    ],
    kakete: [
      ['ashitori', 'Ashitori', 'Leg pick'], ['chongake', 'Chongake', 'Heel hook pull'],
      ['kawazugake', 'Kawazugake', 'Tangled-leg back drop'], ['kekaeshi', 'Kekaeshi', 'Foot sweep'],
      ['ketaguri', 'Ketaguri', 'Ankle kick and pull'], ['kirikaeshi', 'Kirikaeshi', 'Backward knee trip'],
      ['komatasukui', 'Komatasukui', 'Thigh scoop'], ['kozumatori', 'Kozumatori', 'Ankle pick'],
      ['mitokorozeme', 'Mitokorozeme', 'Triple attack'], ['nimaigeri', 'Nimaigeri', 'Ankle kick twist'],
      ['omata', 'Ōmata', 'Far-thigh scoop'], ['sotogake', 'Sotogake', 'Outside leg trip'],
      ['sotokomata', 'Sotokomata', 'Outer thigh scoop'], ['susoharai', 'Susoharai', 'Rear foot sweep'],
      ['susotori', 'Susotori', 'Ankle grab'], ['tsumatori', 'Tsumatori', 'Rear toe pick'],
      ['uchigake', 'Uchigake', 'Inside leg trip'], ['watashikomi', 'Watashikomi', 'Thigh grab push-down'],
    ],
    hinerite: [
      ['amiuchi', 'Amiuchi', "Fisherman's throw"], ['gasshohineri', 'Gasshōhineri', 'Clasped-hands twist'],
      ['harimanage', 'Harimanage', 'Backward belt throw'], ['kainahineri', 'Kainahineri', 'Two-hand arm twist'],
      ['katasukashi', 'Katasukashi', 'Under-shoulder swing', 1], ['kotehineri', 'Kotehineri', 'Arm-lock twist'],
      ['kubihineri', 'Kubihineri', 'Head twist'], ['makiotoshi', 'Makiotoshi', 'Beltless twist-down'],
      ['osakate', 'Ōsakate', 'Backward overarm twist'], ['sabaori', 'Sabaori', 'Forward bear-down'],
      ['sakatottari', 'Sakatottari', 'Arm-bar counter'], ['shitatehineri', 'Shitatehineri', 'Underarm twist'],
      ['sotomuso', 'Sotomusō', 'Outer-thigh prop twist'], ['tokkurinage', 'Tokkurinage', 'Two-hand head twist'],
      ['tottari', 'Tottari', 'Arm-bar throw'], ['tsukiotoshi', 'Tsukiotoshi', 'Thrust-down twist', 1],
      ['uchimuso', 'Uchimusō', 'Inner-thigh prop twist'], ['uwatehineri', 'Uwatehineri', 'Overarm twist'],
      ['zubuneri', 'Zubuneri', 'Head-pivot twist'],
    ],
    sorite: [
      ['izori', 'Izori', 'Backward body drop'], ['kakezori', 'Kakezori', 'Hooking backward drop'],
      ['shumokuzori', 'Shumokuzori', 'Shoulder-carry backward drop'], ['sototasukizori', 'Sototasukizori', 'Outer reverse backward drop'],
      ['tasukizori', 'Tasukizori', 'Reverse backward drop'], ['tsutaezori', 'Tsutaezori', 'Under-arm slip drop'],
    ],
    tokushuwaza: [
      ['hatakikomi', 'Hatakikomi', 'Slap down', 1], ['hikiotoshi', 'Hikiotoshi', 'Pull down', 1],
      ['hikkake', 'Hikkake', 'Arm-grab pull-past'], ['kimedashi', 'Kimedashi', 'Arm-clamp force-out'],
      ['kimetaoshi', 'Kimetaoshi', 'Arm-clamp force-down'], ['okuridashi', 'Okuridashi', 'Push out from behind', 1],
      ['okurigake', 'Okurigake', 'Trip from behind'], ['okurihikiotoshi', 'Okurihikiotoshi', 'Pull down from behind'],
      ['okurinage', 'Okurinage', 'Throw from behind'], ['okuritaoshi', 'Okuritaoshi', 'Push down from behind'],
      ['okuritsuridashi', 'Okuritsuridashi', 'Lift out from behind'], ['okuritsuriotoshi', 'Okuritsuriotoshi', 'Lift and slam from behind'],
      ['sokubiotoshi', 'Sokubiotoshi', 'Neck chop down'], ['tsuridashi', 'Tsuridashi', 'Lift out'],
      ['tsuriotoshi', 'Tsuriotoshi', 'Lift and slam'], ['ushiromotare', 'Ushiromotare', 'Backward lean-out'],
      ['utchari', 'Utchari', 'Last-second pivot throw'], ['waridashi', 'Waridashi', 'Upper-arm force-out'],
      ['yobimodoshi', 'Yobimodoshi', 'Pull-in and slam'],
    ],
    hiwaza: [
      ['fumidashi', 'Fumidashi', 'Accidental step back out'], ['isamiashi', 'Isamiashi', 'Overstep'],
      ['koshikudake', 'Koshikudake', 'Collapse'], ['tsukihiza', 'Tsukihiza', 'Knee touch'],
      ['tsukite', 'Tsukite', 'Hand touch'],
    ],
  };

  const MOVES = [];
  for (const c of CATEGORIES) for (const r of ROWS[c.id]) MOVES.push({ id: r[0], jp: r[1], en: r[2], cat: c.id, common: !!r[3] });

  // Moves whose cartoon video is finished. The rest have a move file but show as coming soon
  // until their video is added here.
  const READY = [
    'abisetaoshi', 'amiuchi', 'ashitori', 'chongake', 'fumidashi', 'gasshohineri', 'harimanage',
    'hatakikomi', 'hikiotoshi', 'hikkake', 'ipponzeoi', 'isamiashi', 'izori', 'kainahineri',
    'kakenage', 'kakezori', 'katasukashi', 'kawazugake', 'kekaeshi', 'ketaguri', 'kimedashi',
    'kimetaoshi', 'kirikaeshi', 'komatasukui', 'koshikudake', 'koshinage', 'kotehineri',
    'kotenage', 'kozumatori', 'kubihineri', 'kubinage', 'makiotoshi', 'mitokorozeme', 'nichonage',
    'nimaigeri', 'okuridashi', 'okurigake', 'okurihikiotoshi', 'okurinage', 'okuritaoshi',
    'okuritsuridashi', 'okuritsuriotoshi', 'omata', 'osakate', 'oshidashi', 'oshitaoshi',
    'sabaori', 'sakatottari', 'shitatedashinage', 'shitatehineri', 'shitatenage', 'shumokuzori',
    'sokubiotoshi', 'sotogake', 'sotokomata', 'sotomuso', 'sototasukizori', 'sukuinage',
    'susoharai', 'susotori', 'tasukizori', 'tokkurinage', 'tottari', 'tsukaminage', 'tsukidashi',
    'tsukihiza', 'tsukiotoshi', 'tsukitaoshi', 'tsukite', 'tsumatori', 'tsuridashi', 'tsuriotoshi',
    'tsutaezori', 'uchigake', 'uchimuso', 'ushiromotare', 'utchari', 'uwatedashinage',
    'uwatehineri', 'uwatenage', 'waridashi', 'watashikomi', 'yaguranage', 'yobimodoshi',
    'yorikiri', 'yoritaoshi', 'zubuneri',
  ];

  const isReady = id => READY.indexOf(id) !== -1;

  // The move to show: the one asked for if it can be watched, otherwise the move seen most
  // often in real bouts.
  const FIRST = 'yorikiri';
  const pick = id => (isReady(id) ? id : isReady(FIRST) ? FIRST : READY[0]);

  // Lower case, long-vowel marks dropped, so "omata" finds "Ōmata".
  const plain = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

  // The list, narrowed. cat: a category id, 'common', 'ready', or 'all'. q: part of a name.
  // Moves that can be watched come first; otherwise the order of the standard list is kept.
  function find(f) {
    const cat = (f && f.cat) || 'all', q = plain(f && f.q);
    const hit = MOVES.filter(m =>
      (cat === 'all' || (cat === 'common' ? m.common : cat === 'ready' ? isReady(m.id) : m.cat === cat)) &&
      (!q || plain(m.en).includes(q) || plain(m.jp).includes(q) || m.id.includes(q)));
    return hit.filter(m => isReady(m.id)).concat(hit.filter(m => !isReady(m.id)));
  }

  // The shelf: the list as categories that fold, so every choice fits beside the cartoon.
  // Browsing, every category is listed and one is open: the one the person opened
  // (open: a category id, or 'none'), else the one holding the move that is playing.
  // Searching (q) or asking for the common moves, only groups with a match are listed, all open.
  function shelf(f) {
    f = f || {};
    const narrowed = !!(f.common || plain(f.q || '').trim());
    const hits = find({ cat: f.common ? 'common' : 'all', q: f.q });
    const playing = MOVES.find(m => m.id === f.current);
    const open = f.open === 'none' || CATEGORIES.some(c => c.id === f.open) ? f.open : playing && playing.cat;
    return CATEGORIES
      .map(c => ({ cat: c, moves: hits.filter(m => m.cat === c.id), open: narrowed || c.id === open }))
      .filter(g => !narrowed || g.moves.length);
  }

  const api = { CATEGORIES: CATEGORIES, MOVES: MOVES, READY: READY, isReady: isReady, pick: pick, find: find, shelf: shelf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.KACatalog = api;
})(typeof window !== 'undefined' ? window : globalThis);
