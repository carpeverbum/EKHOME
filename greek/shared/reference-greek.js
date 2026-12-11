/* =====================================================================
   REFERENCE (Greek): the tables to show at each level and a short
   explanation of every grammar point, for the reference page
   (greek/reference/, see shared/reference-page.js).

   The forms themselves come from the Word Lookup, so they always match
   the games. Here we only choose which tables each level shows.
   from / to: level ids of greek-core.js (l1, l2, gcse).
   notes:     one per grammar point in greek-core.js (LC.TOPICS), in a
              sentence or two for pupils; Greek in <i>.
   see:       the tables that go with each grammar point.
   ===================================================================== */
(function (root) {
'use strict';
const N = 'Nouns and the article', A = 'Adjectives', PR = 'Pronouns and numbers', PP = 'Prepositions', V = 'Verbs';
const ACT = 'Indicative active';

const TABLES = [
  /* ---------- nouns ---------- */
  { id: 'art', group: N, from: 'l1', kind: 'adj', word: 'ὁ', title: 'The article: ὁ, ἡ, τό (the)', short: 'ὁ, ἡ, τό',
    note: 'Learn this table first: the article tells you the gender, number and case of its noun.' },
  { id: 'n1f', group: N, from: 'l1', kind: 'nouns', title: '1st declension feminine', short: '1st declension feminine', words: ['νίκη', 'χώρα', 'θάλασσα'],
    note: 'After <i>ε</i>, <i>ι</i> or <i>ρ</i> the <i>α</i> stays all through the singular (<i>χώρα</i>); otherwise the genitive and dative singular have <i>η</i> (<i>θαλάσσης</i>).' },
  { id: 'n1m', group: N, from: 'l1', kind: 'nouns', title: '1st declension masculine', short: '1st declension masculine', words: ['ναύτης', 'νεανίας'] },
  { id: 'n2', group: N, from: 'l1', kind: 'nouns', title: '2nd declension', words: ['λόγος', 'δῶρον'],
    note: 'A few <i>-ος</i> nouns are feminine but go just like <i>λόγος</i>: <i>ἡ ὁδός</i> (road), <i>ἡ νῆσος</i> (island).' },
  { id: 'n3', group: N, from: 'l2', kind: 'nouns', title: '3rd declension', words: ['φύλαξ', 'γέρων', 'σῶμα'],
    note: 'Find the stem from the genitive: <i>φύλακος</i> → <i>φύλακ-</i>. Before <i>-σι</i> the stem can change: <i>φύλαξι</i>, <i>γέρουσι</i>, <i>σώμασι</i>.' },
  { id: 'n3irr', group: N, from: 'l2', kind: 'nouns', title: 'Irregular 3rd declension nouns', short: 'Irregular 3rd declension', words: ['ἀνήρ', 'πατήρ', 'γυνή', 'πόλις', 'βασιλεύς', 'ναῦς'] },
  /* ---------- adjectives ---------- */
  { id: 'sophos', group: A, from: 'l1', kind: 'adj', word: 'σοφός', title: 'σοφός, σοφή, σοφόν (wise)', short: 'σοφός, -ή, -όν',
    note: 'Masculine like <i>λόγος</i>, feminine like <i>νίκη</i>, neuter like <i>δῶρον</i>.' },
  { id: 'mikros', group: A, from: 'l1', kind: 'adj', word: 'μικρός', title: 'μικρός, μικρά, μικρόν (small)', short: 'μικρός, -ά, -όν',
    note: 'After <i>ε</i>, <i>ι</i> or <i>ρ</i> the feminine has <i>α</i>, like <i>χώρα</i>.' },
  { id: 'comp', group: A, from: 'l2', kind: 'compare', title: 'Comparatives and superlatives', short: 'Comparison', words: ['σοφός', 'δεινός', 'χαλεπός', 'μικρός', 'μακρός', 'δίκαιος', 'ἀνδρεῖος'],
    note: 'Add <i>-ότερος</i> and <i>-ότατος</i>; if the syllable before is short, the <i>ο</i> becomes <i>ω</i> (<i>σοφώτερος</i>). The comparative goes like <i>μικρός</i> and the superlative like <i>σοφός</i>.' },
  /* ---------- pronouns and numbers ---------- */
  { id: 'pers', group: PR, from: 'l2', kind: 'pron', title: 'ἐγώ and σύ (I, you)', short: 'ἐγώ, σύ', cols: [['1st person: I, we', ['ἐγώ']], ['2nd person: you', ['σύ']]],
    note: 'The shorter forms without an accent (<i>με, μου, μοι</i>) are used when the word is not emphasised.' },
  { id: 'autos', group: PR, from: 'l2', kind: 'adj', word: 'αὐτός', title: 'αὐτός, αὐτή, αὐτό (self; him, her, it)', short: 'αὐτός' },
  { id: 'tis', group: PR, from: 'l2', kind: 'adj', word: 'τίς;', title: 'τίς; τί; (who? what?)', short: 'τίς;',
    note: '<i>τις, τι</i> (someone, something) has the same endings, but no accent on its first syllable.' },
  { id: 'heis', group: PR, from: 'l2', kind: 'adj', word: 'εἷς', title: 'εἷς, μία, ἕν (one)', short: 'εἷς' },
  { id: 'oudeis', group: PR, from: 'l2', kind: 'adj', word: 'οὐδείς', title: 'οὐδείς, οὐδεμία, οὐδέν (no one, nothing)', short: 'οὐδείς' },
  { id: 'duo', group: PR, from: 'l2', kind: 'adj', word: 'δύο', title: 'δύο (two)', short: 'δύο' },
  { id: 'treis', group: PR, from: 'l2', kind: 'adj', word: 'τρεῖς', title: 'τρεῖς, τρία (three)', short: 'τρεῖς' },
  /* ---------- prepositions ---------- */
  { id: 'preps', group: PP, from: 'l1', kind: 'preps', title: 'Prepositions and their cases', short: 'Prepositions',
    note: 'Some prepositions take more than one case, and the meaning changes with the case.' },
  /* ---------- verbs ---------- */
  { id: 'luo', group: V, from: 'l1', kind: 'tenses', word: 'λύω', sec: ACT, title: 'λύω (I free): every tense', short: 'λύω',
    cols: [['Present', 'l1'], ['Imperfect', 'l1'], ['Future', 'l1'], ['Aorist', 'l2']],
    note: 'The imperfect and aorist put the augment <i>ἐ-</i> in front; the future and aorist add <i>σ</i> to the stem.' },
  { id: 'eimi', group: V, from: 'l1', kind: 'tenses', word: 'εἰμί', sec: 'Indicative', title: 'εἰμί (I am)', short: 'εἰμί', cols: [['Present', 'l1'], ['Imperfect', 'l1']] },
  { id: 'imper', group: V, from: 'l1', kind: 'items', title: 'Present imperative (commands)', short: 'Imperative', words: ['λύω', 'γράφω', 'πέμπω'], sec: 'Imperative',
    rows: [['To one person', /imperative, singular/], ['To more than one', /imperative, plural/]],
    note: '“Don’t …!” is <i>μή</i> + imperative: <i>μὴ λῦε</i>.' },
  { id: 'fut', group: V, from: 'l1', kind: 'verbs', title: 'Future tense (“shall …”, “will …”)', short: 'Future', words: ['λύω', 'γράφω', 'πέμπω', 'ἄγω'], sec: ACT, tense: 'Future',
    note: 'A consonant at the end of the stem joins with the <i>σ</i>: <i>φ</i> or <i>π</i> + <i>σ</i> → <i>ψ</i>; <i>γ</i> or <i>κ</i> + <i>σ</i> → <i>ξ</i>.' },
  { id: 'impf', group: V, from: 'l1', kind: 'verbs', title: 'Imperfect tense (“was …ing”)', short: 'Imperfect', words: ['λύω', 'γράφω', 'ἄγω'], sec: ACT, tense: 'Imperfect',
    note: 'A verb beginning with a vowel lengthens it instead of adding <i>ἐ-</i>: <i>ἄγω</i> → <i>ἦγον</i>.' },
  { id: 'aor', group: V, from: 'l2', kind: 'verbs', title: 'Aorist tense (“…ed”)', short: 'Aorist', words: ['λύω', 'γράφω', 'πέμπω', 'λείπω', 'βαίνω'], sec: ACT, tense: 'Aorist',
    note: '<i>λείπω</i> has a strong aorist (a new stem with the imperfect endings) and <i>βαίνω</i> a root aorist (<i>ἔβην</i>).' },
  { id: 'inf', group: V, from: 'l2', kind: 'items', title: 'Present infinitive (“to …”)', short: 'Infinitive', words: ['λύω', 'γράφω', 'εἰμί', 'οἷός τ’ εἰμί'], sec: 'Infinitive',
    rows: [['Present', /infinitive/]] },
  { id: 'pareimi', group: V, from: 'l2', kind: 'tenses', word: 'πάρειμι', sec: 'Indicative', title: 'πάρειμι (I am present)', short: 'πάρειμι', cols: [['Present', 'l2'], ['Imperfect', 'l2']] },
  { id: 'hoios', group: V, from: 'l2', kind: 'tenses', word: 'οἷός τ’ εἰμί', sec: 'Indicative', title: 'οἷός τ’ εἰμί (I am able)', short: 'οἷός τ’ εἰμί', cols: [['Present', 'l2'], ['Imperfect', 'l2']],
    note: '<i>οἷος</i> agrees with the subject: a woman says <i>οἵα τ’ εἰμί</i>.' },
  { id: 'mid', group: V, from: 'gcse', kind: 'tenses', word: 'λύω', sec: 'Indicative middle or passive', title: 'Middle and passive: λύομαι', short: 'Middle and passive', cols: [['Present', 'gcse'], ['Imperfect', 'gcse']] }
];

const NOTES = {
  voc_pp: 'Learn the future and the aorist of each verb with its present: <i>λύω, λύσω, ἔλυσα</i>. Most just add <i>σ</i>, but some change their stem (<i>λείπω</i>, aorist <i>ἔλιπον</i>).',

  v_pres: 'Add <i>-ω, -εις, -ει, -ομεν, -ετε, -ουσι(ν)</i> to the stem: <i>λύω</i>, “I free” or “I am freeing”. The ending shows the person, so “I”, “you”, “he” and so on are usually not separate words.',
  v_eimi: '<i>εἰμί</i> (I am) is irregular: <i>εἰμί, εἶ, ἐστί(ν), ἐσμέν, ἐστέ, εἰσί(ν)</i>; imperfect <i>ἦ (ἦν), ἦσθα, ἦν, ἦμεν, ἦτε, ἦσαν</i>. The word after it is in the nominative.',
  v_imper: 'The present imperative gives an order: <i>λῦε</i> to one person, <i>λύετε</i> to more than one. For “don’t”, put <i>μή</i> in front: <i>μὴ λῦε</i>.',
  v_fut: 'The future means “I shall …” or “I will …”: add <i>σ</i> to the stem, then the present endings (<i>λύσω</i>). A consonant at the end of the stem joins with the <i>σ</i>: <i>γράφω</i> → <i>γράψω</i>, <i>ἄγω</i> → <i>ἄξω</i>.',
  v_impf: 'The imperfect means “was …ing” or “used to …”: put the augment <i>ἐ-</i> in front and use <i>-ον, -ες, -ε(ν), -ομεν, -ετε, -ον</i> (<i>ἔλυον</i>). A verb that begins with a vowel lengthens it instead: <i>ἄγω</i> → <i>ἦγον</i>.',
  v_aor: 'The aorist is the simple past, “I …ed”: augment + stem + <i>σ</i> + <i>-α, -ας, -ε(ν), -αμεν, -ατε, -αν</i> (<i>ἔλυσα</i>). Strong aorists use a different stem with the imperfect endings: <i>λείπω</i> → <i>ἔλιπον</i>.',
  v_inf: 'The present infinitive ends in <i>-ειν</i> and means “to …”: <i>λύειν</i>, “to free”. “To be” is <i>εἶναι</i>.',
  v_irr: '<i>πάρειμι</i> (I am present) goes like <i>εἰμί</i> with <i>παρ-</i> in front. <i>οἷός τ’ εἰμί</i> means “I am able” and is followed by an infinitive; <i>οἷος</i> changes to agree with the subject.',

  art: 'The article <i>ὁ, ἡ, τό</i> means “the” and agrees with its noun in gender, number and case, so it is your best clue to the case. There is no word for “a”: just leave the article out.',
  n1f: '1st declension feminine nouns end in <i>-η</i> (<i>νίκη</i>) or <i>-α</i> (<i>χώρα, θάλασσα</i>). After <i>ε</i>, <i>ι</i> or <i>ρ</i> the <i>α</i> stays all through the singular; otherwise the genitive and dative singular change to <i>-ης, -ῃ</i>.',
  n1m: 'Some 1st declension nouns are masculine and end in <i>-ης</i> or <i>-ας</i>: <i>ναύτης</i> (sailor), <i>νεανίας</i> (young man). Their genitive singular ends in <i>-ου</i>; the rest goes like the feminine nouns.',
  n2: '2nd declension nouns end in <i>-ος</i> (<i>λόγος</i>, mostly masculine) or <i>-ον</i> (<i>δῶρον</i>, neuter). Neuters have the same nominative and accusative, with <i>-α</i> in the plural.',
  n3: '3rd declension nouns have all sorts of nominatives, so always learn the genitive: take off <i>-ος</i> to find the stem (<i>φύλαξ, φύλακος</i> → <i>φύλακ-</i>). Then add <i>-α, -ος, -ι</i>; plural <i>-ες, -ας, -ων, -σι(ν)</i>.',

  adj: 'Adjectives agree with their noun in gender, number and case: <i>σοφός, σοφή, σοφόν</i> go like <i>λόγος</i>, <i>νίκη</i> and <i>δῶρον</i>. An adjective between the article and its noun describes it: <i>ὁ σοφὸς ἀνήρ</i>, “the wise man”.',
  prep: 'Each preposition takes a particular case: <i>εἰς</i> (into) + accusative, <i>ἐκ</i> (out of) and <i>ἀπό</i> (from) + genitive, <i>ἐν</i> (in) + dative. Some change their meaning with the case: <i>διά</i> + genitive “through”, + accusative “because of”.',
  comp: 'Comparatives end in <i>-τερος, -τέρα, -τερον</i> (“…er”, “more …”) and superlatives in <i>-τατος, -τάτη, -τατον</i> (“…est”, “most …”, “very …”): <i>σοφώτερος</i>, <i>σοφώτατος</i>.',
  pron: '<i>ἐγώ</i> (I) and <i>σύ</i> (you) are only used as subjects for emphasis; their other cases are objects (<i>ἐμέ, με</i>; <i>σοί</i>). <i>αὐτός</i> means “-self” in the nominative, “him, her, it, them” in other cases, and “the same” after the article (<i>ὁ αὐτός</i>).',
  tis: '<i>τίς; τί;</i> with an accent on the first syllable means “who? what?” and asks a question. <i>τις, τι</i> (an enclitic, leaning on the word before) means “someone, something” or “a certain”.',
  num: '<i>εἷς, μία, ἕν</i> (one), <i>δύο</i> (two) and <i>τρεῖς, τρία</i> (three) change their endings; most other numbers do not. <i>οὐδείς, οὐδεμία, οὐδέν</i> (no one, nothing) goes like <i>εἷς</i>.',

  s_svo: 'The endings show who does what to whom: nominative for the subject, accusative for the object, dative for “to” or “for”. Greek word order is free, so find the verb first, then its subject.',
  s_imp: 'To speak to someone, use <i>ὦ</i> with the vocative: <i>ὦ δοῦλε</i>, “slave!” Commands use the imperative: <i>ἄκουε, ὦ δοῦλε</i>, “listen, slave!”',
  s_dpos: 'The dative with <i>ἐστί</i> can show who owns something: <i>ἔστι μοι ἵππος</i> is literally “there is a horse to me”, so “I have a horse”.',
  s_inf: 'Some verbs are followed by an infinitive: <i>ἐθέλω μένειν</i>, “I want to stay”; <i>κελεύω σε μένειν</i>, “I order you to stay”; <i>οἷός τ’ εἰμὶ μένειν</i>, “I am able to stay”.',
  s_comp: 'In a comparison, “than” is <i>ἤ</i>, with both things in the same case; or leave out <i>ἤ</i> and put the second thing in the genitive: <i>σοφώτερος τοῦ ἀδελφοῦ</i>, “wiser than his brother”.',
  s_time: 'How long: accusative (<i>τρεῖς ἡμέρας</i>, “for three days”). When: dative (<i>τῇ ὑστεραίᾳ</i>, “on the next day”). Within which: genitive (<i>νυκτός</i>, “during the night”).',

  voc_gcse: 'The GCSE list adds over 200 more words, given in their dictionary form. Learn them like any other words on the list.',
  v_mid: 'The middle and passive use <i>-ομαι, -ῃ (-ει), -εται, -ομεθα, -εσθε, -ονται</i> in the present and <i>-όμην, -ου, -ετο, -όμεθα, -εσθε, -οντο</i> in the imperfect. The passive means “I am being …ed”; the middle often means “I … for myself”.'
};

const SEE = {
  voc_pp: ['luo'], v_pres: ['luo'], v_eimi: ['eimi'], v_imper: ['imper'], v_fut: ['fut', 'luo'], v_impf: ['impf', 'luo'], v_aor: ['aor', 'luo'], v_inf: ['inf'], v_irr: ['pareimi', 'hoios'],
  art: ['art'], n1f: ['n1f'], n1m: ['n1m'], n2: ['n2'], n3: ['n3', 'n3irr'], adj: ['sophos', 'mikros'], prep: ['preps'], comp: ['comp'], pron: ['pers', 'autos'], tis: ['tis'],
  num: ['heis', 'duo', 'treis', 'oudeis'], s_inf: ['inf'], s_imp: ['imper'], v_mid: ['mid']
};

/* principal parts sit with the verbs on the Grammar tab */
root.REF_GREEK = { tables: TABLES, notes: NOTES, see: SEE, groupOf: { voc_pp: 'Verbs' } };
})(window);
