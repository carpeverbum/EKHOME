/* =====================================================================
   REFERENCE (Latin): the tables to show at each level and a short
   explanation of every grammar point, for the reference page
   (reference/, see shared/reference-page.js).

   The forms themselves come from the Word Lookup, so they always match
   the games. Here we only choose which tables each level shows.
   from / to: level ids of latin-core.js (y5, y6, ce1, ce2, ce3, sch, gcse).
   notes:     one per grammar point in latin-core.js (LC.TOPICS), in a
              sentence or two for pupils; Latin in <i>.
   see:       the tables that go with each grammar point.
   ===================================================================== */
(function (root) {
'use strict';
const FIVE = ['amo', 'moneo', 'rego', 'audio', 'capio'];
const ACT = /^Indicative( active)?$/, SUBJ = /^Subjunctive( active)?$/;
const N = 'Nouns', A = 'Adjectives', PR = 'Pronouns and numbers', PP = 'Prepositions', V = 'Verbs';
/* tenses all learnt together at one level (irregular verbs, the passive, deponents) */
const SAME = (from, extra) => ['Present', 'Imperfect', 'Future', 'Perfect', 'Pluperfect'].map(c => [c, from]).concat(extra === false ? [] : [['Future perfect', 'sch']]);

const TABLES = [
  /* ---------- nouns ---------- */
  { id: 'n12na', group: N, from: 'y5', to: 'y5', kind: 'nouns', title: '1st and 2nd declensions: subject and object', short: '1st and 2nd declensions',
    words: ['puella', 'servus', 'puer', 'ager', 'bellum'], cases: ['Nominative', 'Accusative'],
    note: 'The <b>nominative</b> is the subject (the person or thing doing the action); the <b>accusative</b> is the object (the one it is done to).' },
  { id: 'n12', group: N, from: 'y6', kind: 'nouns', title: '1st and 2nd declensions', words: ['puella', 'servus', 'puer', 'ager', 'bellum'],
    note: '<i>puer</i> keeps its <i>e</i>; <i>ager</i> drops it (<i>agri</i>). Neuter nouns like <i>bellum</i> have the same nominative and accusative, and <i>-a</i> in the plural.' },
  { id: 'n3', group: N, from: 'ce2', kind: 'nouns', title: '3rd declension', words: ['rex', 'nomen', 'civis'],
    note: 'Find the stem from the genitive: <i>regis</i> → <i>reg-</i>, <i>nominis</i> → <i>nomin-</i>. <i>civis</i> is an i-stem, so its genitive plural is <i>civium</i>.' },
  { id: 'n5', group: N, from: 'ce3', kind: 'nouns', title: '5th declension', words: ['res', 'dies'] },
  { id: 'n4', group: N, from: 'sch', kind: 'nouns', title: '4th declension', words: ['manus', 'exercitus', 'cornu'],
    note: '<i>domus</i> (house, home) mixes 4th and 2nd declension forms: <i>domi</i> “at home”, <i>domum</i> “(to) home”, <i>domo</i> “from home”.' },
  /* ---------- adjectives ---------- */
  { id: 'bonus', group: A, from: 'y6', kind: 'adj', word: 'bonus', title: 'bonus, bona, bonum (good)', short: 'bonus, -a, -um',
    note: 'Masculine like <i>servus</i>, feminine like <i>puella</i>, neuter like <i>bellum</i>. Some go like <i>puer</i> or <i>ager</i>: <i>miser, misera, miserum</i>; <i>pulcher, pulchra, pulchrum</i>.' },
  { id: 'omnis', group: A, from: 'ce2', kind: 'adj', word: 'omnis', title: 'omnis, omne (all, every): 3rd declension', short: 'omnis, omne' },
  { id: 'ingens', group: A, from: 'ce2', kind: 'adj', word: 'ingens', title: 'ingens, ingentis (huge): 3rd declension', short: 'ingens, ingentis',
    note: 'One nominative for all three genders; find the stem from the genitive, <i>ingentis</i> → <i>ingent-</i>.' },
  { id: 'comp', group: A, from: 'ce2', kind: 'compare', title: 'Comparatives and superlatives', short: 'Comparison',
    words: ['altus', 'laetus', 'fortis', 'facilis', 'miser', 'pulcher', 'bonus', 'malus', 'magnus', 'parvus', 'multus'],
    note: 'Most add <i>-ior</i> and <i>-issimus</i>. Adjectives in <i>-er</i> add <i>-rimus</i>, some in <i>-ilis</i> add <i>-limus</i>, and the last five are irregular.' },
  /* ---------- pronouns and numbers ---------- */
  { id: 'pers', group: PR, from: 'y6', kind: 'pron', title: 'ego, tu, nos, vos (I, you, we, you)', short: 'ego, tu, nos, vos',
    cols: [['1st person: I, we', ['ego', 'nos']], ['2nd person: you', ['tu', 'vos']]],
    note: 'With <i>cum</i> they join on the end: <i>mecum</i> (with me), <i>tecum</i>, <i>nobiscum</i>, <i>vobiscum</i>.' },
  { id: 'unus', group: PR, from: 'y6', kind: 'adj', word: 'unus', title: 'unus, una, unum (one)', short: 'unus' },
  { id: 'duo', group: PR, from: 'y6', kind: 'adj', word: 'duo', title: 'duo, duae, duo (two)', short: 'duo' },
  { id: 'tres', group: PR, from: 'y6', kind: 'adj', word: 'tres', title: 'tres, tria (three)', short: 'tres' },
  { id: 'is', group: PR, from: 'ce2', kind: 'adj', word: 'is', title: 'is, ea, id (he, she, it; that)', short: 'is, ea, id' },
  { id: 'hic', group: PR, from: 'ce3', kind: 'adj', word: 'hic', title: 'hic, haec, hoc (this)', short: 'hic' },
  { id: 'ille', group: PR, from: 'ce3', kind: 'adj', word: 'ille', title: 'ille, illa, illud (that)', short: 'ille' },
  { id: 'qui', group: PR, from: 'ce3', kind: 'adj', word: 'qui', title: 'qui, quae, quod (who, which)', short: 'qui' },
  { id: 'idem', group: PR, from: 'ce3', kind: 'adj', word: 'idem', title: 'idem, eadem, idem (the same)', short: 'idem' },
  { id: 'ipse', group: PR, from: 'ce3', kind: 'adj', word: 'ipse', title: 'ipse, ipsa, ipsum (-self, the very)', short: 'ipse' },
  /* ---------- prepositions ---------- */
  { id: 'preps', group: PP, from: 'y6', kind: 'preps', title: 'Prepositions and their cases', short: 'Prepositions',
    note: '<i>in</i> means “into, onto” with the accusative and “in, on” with the ablative.' },
  /* ---------- verbs ---------- */
  { id: 'pres', group: V, from: 'y5', kind: 'verbs', title: 'Present tense: the five conjugations', short: 'Present tense', words: FIVE, sec: ACT, tense: 'Present', stem: 'first',
    note: '1st <i>amo</i> (love), 2nd <i>moneo</i> (warn), 3rd <i>rego</i> (rule), 4th <i>audio</i> (hear), mixed <i>capio</i> (take). The stem is the “I” form without <i>-o</i>, <i>-eo</i> or <i>-io</i>: <i>am-</i>, <i>mon-</i>, <i>reg-</i>, <i>aud-</i>, <i>cap-</i>.' },
  { id: 'sum', group: V, from: 'y5', kind: 'tenses', word: 'sum', sec: 'Indicative', title: 'sum (I am)', short: 'sum',
    cols: [['Present', 'y5'], ['Imperfect', 'ce1'], ['Future', 'ce2'], ['Perfect', 'ce1'], ['Pluperfect', 'ce2'], ['Future perfect', 'sch']] },
  { id: 'imper', group: V, from: 'y6', kind: 'items', title: 'Imperatives (commands)', short: 'Imperatives', words: FIVE.concat('sum'), sec: 'Imperative', stem: 'first',
    rows: [['To one person', /imperative singular/], ['To more than one', /imperative plural/]],
    note: '“Don’t …!” is <i>noli</i> (to one person) or <i>nolite</i> (to more than one) with an infinitive: <i>noli currere!</i> “don’t run!”' },
  { id: 'inf', group: V, from: 'y6', kind: 'items', title: 'Infinitives (“to …”)', short: 'Infinitives', words: FIVE.concat('sum'), sec: 'Infinitives',
    rows: [['Present active', /^present infinitive( active)?$/], ['Present passive', /^present infinitive passive/, 'sch'], ['Perfect active', /^perfect infinitive( active)?$/, 'sch'],
      ['Perfect passive', /^perfect infinitive passive/, 'sch'], ['Future active', /^future infinitive/, 'sch']] },
  { id: 'amo', group: V, from: 'ce1', kind: 'tenses', word: 'amo', sec: 'Indicative active', title: 'One verb, every tense: amo (I love)', short: 'amo: every tense',
    cols: [['Present', 'ce1'], ['Imperfect', 'ce1'], ['Future', 'ce2'], ['Perfect', 'ce1'], ['Pluperfect', 'ce2'], ['Future perfect', 'sch']],
    note: 'The present, imperfect and future are made from the first principal part (<i>amo</i>: <i>amabam</i>, <i>amabo</i>); the perfect and pluperfect from the perfect stem in the third principal part (<i>amavi</i> → <i>amav-</i>).' },
  { id: 'impf', group: V, from: 'ce1', kind: 'verbs', title: 'Imperfect tense (“was …ing”)', short: 'Imperfect', words: FIVE, sec: ACT, tense: 'Imperfect' },
  { id: 'perf', group: V, from: 'ce1', kind: 'verbs', title: 'Perfect tense (“…ed”, “have …ed”)', short: 'Perfect', words: FIVE, sec: ACT, tense: 'Perfect' },
  { id: 'fut', group: V, from: 'ce2', kind: 'verbs', title: 'Future tense (“shall …”, “will …”)', short: 'Future', words: FIVE, sec: ACT, tense: 'Future',
    note: 'Two patterns: <i>-bo, -bis, -bit</i> for the 1st and 2nd conjugations; <i>-am, -es, -et</i> for the 3rd, 4th and mixed.' },
  { id: 'plup', group: V, from: 'ce2', kind: 'verbs', title: 'Pluperfect tense (“had …ed”)', short: 'Pluperfect', words: FIVE, sec: ACT, tense: 'Pluperfect' },
  { id: 'futperf', group: V, from: 'sch', kind: 'verbs', title: 'Future perfect tense (“shall have …ed”)', short: 'Future perfect', words: FIVE, sec: ACT, tense: 'Future perfect',
    note: 'The perfect stem + <i>-ero, -eris, -erit, -erimus, -eritis, -erint</i>. In English it is often best as a present: <i>si veneris, gaudebo</i>, “if you come, I shall be glad”.' },
  { id: 'possum', group: V, from: 'ce2', kind: 'tenses', word: 'possum', sec: 'Indicative', title: 'possum (I am able, I can)', short: 'possum', cols: SAME('ce2') },
  { id: 'eo', group: V, from: 'ce2', kind: 'tenses', word: 'eo', sec: 'Indicative', title: 'eo (I go)', short: 'eo', cols: SAME('ce2') },
  { id: 'passpres', group: V, from: 'ce3', kind: 'verbs', title: 'Present passive (“am being …ed”)', short: 'Present passive', words: FIVE, sec: 'Indicative passive', tense: 'Present' },
  { id: 'pass', group: V, from: 'ce3', kind: 'tenses', word: 'amo', sec: 'Indicative passive', title: 'The passive, every tense: amor (I am loved)', short: 'Passive: every tense', cols: SAME('ce3'),
    note: 'The perfect and pluperfect passive are the perfect participle with <i>sum</i> or <i>eram</i>; the participle agrees with the subject (<i>puella amata est</i>).' },
  { id: 'volo', group: V, from: 'ce3', kind: 'tenses', word: 'volo', sec: 'Indicative', title: 'volo (I want)', short: 'volo', cols: SAME('ce3') },
  { id: 'nolo', group: V, from: 'ce3', kind: 'tenses', word: 'nolo', sec: 'Indicative', title: 'nolo (I do not want)', short: 'nolo', cols: SAME('ce3') },
  { id: 'fero', group: V, from: 'ce3', kind: 'tenses', word: 'fero', sec: 'Indicative active', title: 'fero (I carry, I bear)', short: 'fero', cols: SAME('ce3') },
  { id: 'part', group: V, from: 'ce3', kind: 'items', title: 'Participles', short: 'Participles', words: FIVE, sec: 'Participles and gerundive',
    rows: [['Present (…ing)', /^present participle/], ['Perfect (having been …ed)', /^perfect (passive )?participle/], ['Future (about to …)', /^future participle/, 'sch'], ['Gerundive (needing to be …ed)', /^gerundive/, 'gcse']],
    note: 'Participles are adjectives: the perfect and future go like <i>bonus</i>, and the present like <i>ingens</i> (<i>amans, amantis</i>).' },
  { id: 'subj1', group: V, from: 'ce3', kind: 'verbs', title: 'Imperfect subjunctive', short: 'Imperfect subjunctive', words: FIVE.concat('sum'), sec: SUBJ, tense: 'Imperfect',
    note: 'Look for <i>-re-</i> just before the ending: <i>am-a-re-m</i>, <i>mon-e-re-m</i>, <i>reg-e-re-m</i>, <i>aud-i-re-m</i>, <i>cap-e-re-m</i>; <i>sum</i> gives <i>essem</i>.' },
  { id: 'subj2', group: V, from: 'sch', kind: 'verbs', title: 'Pluperfect subjunctive', short: 'Pluperfect subjunctive', words: FIVE.concat('sum'), sec: SUBJ, tense: 'Pluperfect',
    note: 'The perfect stem (from the third principal part) + <i>-isse-</i> + <i>-m, -s, -t, -mus, -tis, -nt</i>: <i>amav-isse-m</i>, <i>rex-isse-m</i>, <i>fu-isse-m</i>.' },
  { id: 'dep', group: V, from: 'sch', kind: 'tenses', word: 'conor', sec: 'Indicative', title: 'A deponent verb: conor (I try)', short: 'Deponents', cols: SAME('sch'),
    note: 'Other deponents on the list: <i>hortor</i> (encourage), <i>miror</i> (wonder at), <i>loquor</i> (speak), <i>sequor</i> (follow), <i>proficiscor</i> (set out), <i>patior</i> (suffer), <i>morior</i> (die), <i>ingredior</i> (enter), <i>egredior</i> (go out), <i>progredior</i> (advance).' },
  { id: 'subjpres', group: V, from: 'gcse', kind: 'verbs', title: 'Present subjunctive', short: 'Present subjunctive', words: FIVE.concat('sum'), sec: SUBJ, tense: 'Present' },
  { id: 'subjperf', group: V, from: 'gcse', kind: 'verbs', title: 'Perfect subjunctive', short: 'Perfect subjunctive', words: FIVE.concat('sum'), sec: SUBJ, tense: 'Perfect' },
  { id: 'subjpass', group: V, from: 'gcse', kind: 'tenses', word: 'amo', sec: 'Subjunctive passive', title: 'The passive subjunctive: amo', short: 'Passive subjunctive',
    cols: [['Present', 'gcse'], ['Imperfect', 'gcse'], ['Perfect', 'gcse'], ['Pluperfect', 'gcse']] }
];

const NOTES = {
  voc_pp: 'The principal parts give you the stems for every tense: <i>amo, amare, amavi, amatum</i>. The third part gives the perfect stem (<i>amav-</i>), and the fourth gives the perfect participle (<i>amatus</i>).',

  v_pres12: 'Learn each verb by its “I” form and its conjugation: <i>amo</i> (1), <i>moneo</i> (2). Take off <i>-o</i> or <i>-eo</i> to find the stem (<i>am-</i>, <i>mon-</i>) and add the endings: 1st <i>-o, -as, -at, -amus, -atis, -ant</i> (<i>amo, amas, amat</i>, “I love” or “I am loving”); 2nd <i>-eo, -es, -et, -emus, -etis, -ent</i> (<i>moneo, mones, monet</i>).',
  v_pres345: 'Take off <i>-o</i> or <i>-io</i> to find the stem: <i>rego</i> (3) → <i>reg-</i>, <i>audio</i> (4) → <i>aud-</i>, <i>capio</i> (mixed) → <i>cap-</i>. The 3rd conjugation adds <i>-o, -is, -it, -imus, -itis, -unt</i> (<i>rego, regis, regit</i>); the 4th and mixed add <i>-io, -is, -it, -imus, -itis, -iunt</i> (<i>audio, audis, audit</i>; <i>capio, capis, capit</i>).',
  v_sum: '<i>sum</i> (I am) is irregular, so learn it by heart: <i>sum, es, est, sumus, estis, sunt</i>. The word after it is in the nominative, not the accusative: <i>Marcus est servus</i>.',
  v_imper: 'An imperative gives an order. To one person: <i>amo</i> → <i>ama!</i>, <i>moneo</i> → <i>mone!</i>, <i>rego</i> → <i>rege!</i>, <i>audio</i> → <i>audi!</i>, <i>capio</i> → <i>cape!</i> To more than one, add <i>-te</i> (<i>amate!</i>, <i>monete!</i>, <i>audite!</i>), but the 3rd and mixed conjugations use <i>-ite</i> (<i>regite!</i>, <i>capite!</i>).',
  v_inf: 'The present infinitive means “to …” and ends in <i>-re</i>: <i>amare</i> (to love), <i>monere</i>, <i>regere</i>, <i>audire</i>, <i>capere</i>; <i>esse</i> means “to be”. It often follows verbs such as <i>possum</i> and <i>volo</i>, and <i>noli</i> / <i>nolite</i>: <i>noli currere!</i> “don’t run!”',
  v_impf: 'The imperfect means “was …ing” or “used to …”: add <i>-bam, -bas, -bat, -bamus, -batis, -bant</i> to the present stem, from the first principal part (<i>amabam</i>, <i>monebam</i>, <i>regebam</i>, <i>audiebam</i>). It describes something going on, or happening again and again, in the past.',
  v_perf: 'The perfect means “I …ed” or “I have …ed”: add <i>-i, -isti, -it, -imus, -istis, -erunt</i> to the perfect stem, from the third principal part (<i>amav-i</i>, <i>rex-i</i>).',
  v_sumpast: '<i>sum</i> in the imperfect is <i>eram, eras, erat, eramus, eratis, erant</i> (I was); in the perfect it is <i>fui, fuisti, fuit, fuimus, fuistis, fuerunt</i> (I was, I have been).',
  v_fut: 'The future means “I shall …” or “I will …”. The 1st and 2nd conjugations add <i>-bo, -bis, -bit, -bimus, -bitis, -bunt</i> (<i>amabo</i>); the 3rd, 4th and mixed use <i>-am, -es, -et, -emus, -etis, -ent</i> (<i>regam, audiam</i>).',
  v_plup: 'The pluperfect means “I had …ed”: add <i>-eram, -eras, -erat, -eramus, -eratis, -erant</i> to the perfect stem (<i>amaveram</i>, <i>rexeram</i>).',
  v_irreg2: '<i>possum</i> (I can) is <i>pot-</i> or <i>pos-</i> + <i>sum</i> (<i>possum, potes, potest</i>) and is usually followed by an infinitive. <i>eo</i> (I go) goes <i>eo, is, it, imus, itis, eunt</i>, and its infinitive is <i>ire</i>.',
  v_pass: 'In the passive the subject has the action done to it: <i>amor</i>, “I am loved”. The present, imperfect and future use the endings <i>-r, -ris, -tur, -mur, -mini, -ntur</i>; the perfect and pluperfect use the perfect participle with <i>sum</i> or <i>eram</i>. “By” a person is <i>a / ab</i> + ablative.',
  v_irreg3: '<i>volo</i> (I want) and <i>nolo</i> (I do not want) are irregular and usually take an infinitive: <i>volo, vis, vult, volumus, vultis, volunt</i>. <i>fero</i> (I carry) is 3rd conjugation but drops a vowel in some forms: <i>fers, fert, fertis, ferre</i>.',
  v_part: 'A participle is an adjective made from a verb. The present participle (<i>amans</i>) means “…ing”; the perfect participle (<i>amatus, -a, -um</i>) means “having been …ed”. Both agree with their noun.',
  v_subj1: 'You can spot the imperfect subjunctive by the <i>-re-</i> just before its ending: <i>amarem, monerem, regerem, audirem, caperem</i>; <i>sum</i> gives <i>essem</i>. It is used in clauses such as purpose clauses and indirect commands, and how you translate it depends on the clause.',
  v_dep: 'Deponent verbs look passive but mean something active: <i>conor</i>, “I try”; <i>sequor</i>, “I follow”. They have only three principal parts: <i>conor, conari, conatus sum</i>.',
  v_subj2: 'The pluperfect subjunctive is the perfect stem (from the third principal part) + <i>-isse-</i> + <i>-m, -s, -t, -mus, -tis, -nt</i> (<i>amavissem</i>, <i>rexissem</i>, <i>fuissem</i>). It is often used in <i>cum</i> clauses: <i>cum hoc fecisset</i>, “when he had done this”.',
  v_infall: 'Besides the present infinitive, there are the perfect active (<i>amavisse</i>, “to have loved”), the present passive (<i>amari</i>, <i>regi</i>), the perfect passive (<i>amatus esse</i>) and the future active (<i>amaturus esse</i>). They are used mostly in indirect statement.',
  v_futpart: 'The future participle is the supine stem + <i>-urus, -ura, -urum</i>: <i>amaturus</i>, “about to love” or “going to love”. It agrees with its noun, like <i>bonus</i>.',

  n1_na: '1st declension nouns end in <i>-a</i>, like <i>puella</i>. As the subject (nominative) they end <i>-a</i> (one) or <i>-ae</i> (more than one); as the object (accusative), <i>-am</i> or <i>-as</i>.',
  n2_na: '2nd declension nouns end in <i>-us</i>, <i>-er</i> or <i>-um</i>. The subject is <i>servus / servi</i> and the object <i>servum / servos</i>; neuters like <i>bellum / bella</i> are the same for both.',
  n1_all: 'Each case shows the noun’s job: nominative = subject, vocative = person spoken to, accusative = object, genitive = “of”, dative = “to, for”, ablative = “by, with, from”. The 1st declension endings are <i>-a, -a, -am, -ae, -ae, -a</i>; plural <i>-ae, -ae, -as, -arum, -is, -is</i>.',
  n2_all: 'The 2nd declension goes <i>servus, serve, servum, servi, servo, servo</i>; plural <i>servi, servi, servos, servorum, servis, servis</i>. Neuters like <i>bellum</i> have the same nominative and accusative, with <i>-a</i> in the plural.',
  n3: '3rd declension nouns have all sorts of nominatives (<i>rex, nomen, civis</i>), so always learn the genitive: the stem is the genitive without <i>-is</i> (<i>regis</i> → <i>reg-</i>). Then add <i>-em, -is, -i, -e</i>; plural <i>-es, -es, -um, -ibus, -ibus</i>.',
  n5: '5th declension nouns end in <i>-es</i> with genitive <i>-ei</i>, like <i>res</i> (thing) and <i>dies</i> (day): <i>res, rem, rei, rei, re</i>; plural <i>res, res, rerum, rebus, rebus</i>.',
  n4: '4th declension nouns end in <i>-us</i> with genitive <i>-us</i>, like <i>manus</i> (hand), or in <i>-u</i> if neuter, like <i>cornu</i> (horn). Take care: <i>manus</i> can be nominative or genitive singular, or nominative or accusative plural.',

  adj12: 'Adjectives agree with their noun in gender, number and case. <i>bonus, bona, bonum</i> go like <i>servus</i>, <i>puella</i> and <i>bellum</i>, so the endings do not always look alike: <i>agricola bonus</i>, “a good farmer”.',
  adj3: '3rd declension adjectives go like 3rd declension nouns, e.g. <i>omnis, omne</i> and <i>ingens, ingentis</i>. Their ablative singular ends in <i>-i</i>, the genitive plural in <i>-ium</i>, and the neuter plural in <i>-ia</i>.',
  comp: 'Comparatives mean “more …” or “…er” and end in <i>-ior</i> (<i>altior</i>, “higher”); superlatives mean “most …”, “very …” or “…est” and end in <i>-issimus</i> (<i>altissimus</i>). Learn the irregular ones: <i>bonus, melior, optimus</i>; <i>malus, peior, pessimus</i>; <i>magnus, maior, maximus</i>; <i>parvus, minor, minimus</i>; <i>multus, plus, plurimus</i>.',
  pron1: '<i>ego</i> (I), <i>tu</i> (you, one person), <i>nos</i> (we) and <i>vos</i> (you, more than one) are only used as subjects for emphasis, because the verb ending already shows the person. Their other cases are used as objects: <i>me</i> (me), <i>tibi</i> (to you).',
  pron2: '<i>is, ea, id</i> means “he, she, it” (plural “they”), or “that” when it goes with a noun. Its genitive <i>eius</i> means “his, her, its”, and <i>eorum, earum</i> mean “their”.',
  pron3: '<i>hic</i> means “this”, <i>ille</i> “that”, <i>idem</i> “the same” and <i>ipse</i> “-self” or “the very”. <i>qui, quae, quod</i> means “who” or “which”: it agrees with the noun it refers back to in gender and number, but its case comes from its job in its own clause.',
  prep: 'Prepositions with the accusative usually show motion towards or through (<i>ad, per, trans</i>); those with the ablative usually show place where or motion away (<i>a / ab, e / ex, cum, sine</i>). <i>in</i> takes either: “into” with the accusative, “in, on” with the ablative.',
  num: '<i>unus, duo</i> and <i>tres</i> change their endings to agree with their noun, but the numbers from four upwards do not. <i>mille</i> is “a thousand”; <i>milia</i> (“thousands”) is a noun and is followed by the genitive: <i>tria milia militum</i>.',

  s_svo: 'Latin word order is usually subject, object, verb, but it is the endings, not the order, that show who does what. Find the verb first, then the nominative (the subject) and the accusative (the object).',
  s_purp: 'A purpose clause says why someone did something: <i>ut</i> (or <i>ne</i>, “so that … not”) + subjunctive. <i>venit ut regem videret</i>: “he came to see the king”, or “in order to see the king”.',
  s_indcom: 'An indirect command reports an order or a request: a verb such as <i>impero</i>, <i>rogo</i> or <i>persuadeo</i>, then <i>ut</i> (or <i>ne</i>) + subjunctive. <i>eis imperavit ut discederent</i>: “he ordered them to leave”.',
  s_ablabs: 'An ablative absolute is a noun and a participle, both in the ablative, set apart from the rest of the sentence. <i>urbe capta</i> is literally “with the city having been captured”; in good English, “when the city had been captured”.',
  s_indst: 'Indirect statement reports what someone says, thinks or knows: the subject goes into the accusative and the verb becomes an infinitive. <i>dicit puellam cantare</i>: “he says that the girl is singing”.',
  s_cum: '<i>cum</i> + subjunctive means “when”, “since” or “although”: <i>cum Romam advenisset</i>, “when he had arrived at Rome”. (<i>cum</i> + ablative is the preposition “with”.)',

  voc_gcse: 'The GCSE list adds more irregular verbs, pronouns and words for “how much” and “how many”. Learn them like any other words on the list.',
  v_subj3: 'The present subjunctive changes the vowel (<i>amem, moneam, regam, audiam, capiam</i>; <i>sim</i> for <i>sum</i>); the perfect subjunctive is the perfect stem + <i>-erim, -eris, -erit</i>. They are used when the main verb is present or future, e.g. in indirect questions.',
  s_indq: 'An indirect question reports a question: a question word (<i>quis, cur, ubi, num</i>) + subjunctive. <i>rogavit cur lacrimarem</i>: “he asked why I was crying”.',
  s_result: 'A result clause says what happened as a result: a “so” word (<i>tam, ita, adeo, tantus, tot</i>) in the main clause, then <i>ut</i> (or <i>ut non</i>) + subjunctive. <i>tam fessus erat ut dormiret</i>: “he was so tired that he fell asleep”.',
  s_fear: 'After a verb of fearing (<i>timeo, vereor</i>), <i>ne</i> + subjunctive means “that” and <i>ne non</i> means “that … not”. <i>timeo ne veniat</i>: “I am afraid that he may come”.',
  s_gerv: 'The gerundive (<i>amandus, -a, -um</i>) with a part of <i>sum</i> means “must be …ed”: <i>Carthago delenda est</i>, “Carthage must be destroyed”. The person who must do it goes into the dative: <i>nobis laborandum est</i>, “we must work”.'
};

const SEE = {
  voc_pp: ['amo'], v_pres12: ['pres'], v_pres345: ['pres'], v_sum: ['sum'], v_imper: ['imper'], v_inf: ['inf'], v_impf: ['impf', 'amo'], v_perf: ['perf', 'amo'], v_sumpast: ['sum'],
  v_fut: ['fut'], v_plup: ['plup'], v_irreg2: ['possum', 'eo'], v_pass: ['passpres', 'pass'], v_irreg3: ['volo', 'nolo', 'fero'], v_part: ['part'], v_subj1: ['subj1'],
  v_dep: ['dep'], v_subj2: ['subj2'], v_infall: ['inf'], v_futpart: ['part'],
  n1_na: ['n12na'], n2_na: ['n12na'], n1_all: ['n12'], n2_all: ['n12'], n3: ['n3'], n5: ['n5'], n4: ['n4'],
  adj12: ['bonus'], adj3: ['omnis', 'ingens'], comp: ['comp'], pron1: ['pers'], pron2: ['is'], pron3: ['hic', 'ille', 'qui', 'idem', 'ipse'], prep: ['preps'], num: ['unus', 'duo', 'tres'],
  s_ablabs: ['part'], s_indst: ['inf'], s_purp: ['subj1'], s_indcom: ['subj1'], s_cum: ['subj2'], v_subj3: ['subjpres', 'subjperf'], s_indq: ['subjpres', 'subjperf'], s_gerv: ['part']
};

/* principal parts sit with the verbs on the Grammar tab */
/* Before CE Level 1 (Year 7) pupils have not met principal parts, so verbs are listed the UK way,
   "amo (1)", with their conjugation, and the word list's tip says only what those years learn */
const early = lv => root.LC.lvIndex(lv) < root.LC.lvIndex('ce1');
function dictFor(h, lv) {
  if (!early(lv) || h.pos !== 'verb') return h.dict;
  const m = String(h.cls).match(/^(\d)\w\w conjugation/);
  return m ? `${h.lat} (${m[1]})` : /^mixed/.test(h.cls) ? `${h.lat} (mixed)` : h.lat;
}
const wordsTip = lv => lv === 'y5' ? 'Learn each noun with its gender, and each verb with its conjugation, e.g. amo (1).'
  : lv === 'y6' ? 'Learn each noun with its genitive and gender, and each verb with its conjugation, e.g. amo (1).'
  : 'Learn nouns with their genitive and gender, and verbs with their principal parts.';
root.REF_LATIN = { tables: TABLES, notes: NOTES, see: SEE, groupOf: { voc_pp: 'Verbs' }, dictFor, wordsTip };
})(window);
