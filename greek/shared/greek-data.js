/* =====================================================================
   GREEK DATA: the ISEB Common Entrance Classical Greek vocabulary
   (Classics specification, Appendix III), with accents and breathings.

   tier: 0 = Level 1, Questions 1–6 list
         1 = Level 1, Questions 7–8 list (passage words)
         2 = Level 2 list
   The syllabus prints the Level 1 list without accents; the activities
   show or hide accents with a setting, so every word here is fully accented.

   A macron (U+0304, e.g. ῑ) in an 'm' (stem) field marks a long α, ι or υ.
   It is only needed where it changes an accent (e.g. πολῖται), and is never
   shown on screen.
   ===================================================================== */
(function (root) {
'use strict';

/* ---------------- VERBS ----------------
   p: present stem   i: imperfect stem (with augment)   f: future stem (or '')
   a: aorist: [kind, stem]  kind 'w' = weak (-σα), 's' = strong (-ον), 'r' = root (ἔβην)
   x: explicit forms (for εἰμί etc.)
   en: meanings (as in the syllabus)   e: English verb used to make sentences
   obj: what the verb can take as an object in made-up sentences
        (p people, a animals, t things, l places, w writing, n news)            */
const VERBS = [
  /* Level 1, Questions 1–6 */
  { lemma: 'ἄγω', p: 'ἀγ', i: 'ἠγ', f: 'ἀξ', a: null, en: 'lead, bring', e: 'lead', tier: 0, obj: 'pa' },
  { lemma: 'βάλλω', p: 'βαλλ', i: 'ἐβαλλ', f: '', a: null, en: 'throw, pelt', e: 'pelt', tier: 0, obj: 'pa' },
  { lemma: 'γράφω', p: 'γραφ', i: 'ἐγραφ', f: 'γραψ', a: ['w', 'ἐγραψ'], en: 'write', e: 'write', tier: 0, obj: 'w' },
  { lemma: 'εἰμί', irr: 'eimi', en: 'be', e: 'be', tier: 0 },
  { lemma: 'ἔχω', p: 'ἐχ', i: 'εἰχ', f: 'ἑξ', a: null, en: 'have, hold, keep', e: 'have', tier: 0, obj: 'at' },
  { lemma: 'θεραπεύω', p: 'θεραπευ', i: 'ἐθεραπευ', f: 'θεραπευσ', a: ['w', 'ἐθεραπευσ'], en: 'honour, worship, heal, cure, look after', e: 'look after', tier: 0, obj: 'pa' },
  { lemma: 'κολάζω', p: 'κολαζ', i: 'ἐκολαζ', f: 'κολασ', a: ['w', 'ἐκολασ'], en: 'punish', e: 'punish', tier: 0, obj: 'p' },
  { lemma: 'θύω', p: 'θῡ', i: 'ἐθῡ', f: 'θῡσ', a: ['w', 'ἐθῡσ'], en: 'sacrifice', e: 'sacrifice', tier: 0, obj: '' },
  { lemma: 'λαμβάνω', p: 'λαμβαν', i: 'ἐλαμβαν', f: '', a: null, en: 'take, capture, catch', e: 'capture', tier: 0, obj: 'pal' },
  { lemma: 'λέγω', p: 'λεγ', i: 'ἐλεγ', f: 'λεξ', a: null, en: 'say, speak', e: 'say', tier: 0, obj: '' },
  { lemma: 'λύω', p: 'λῡ', i: 'ἐλῡ', f: 'λῡσ', a: ['w', 'ἐλῡσ'], en: 'loose, set free', e: 'free', tier: 0, obj: 'pa' },
  { lemma: 'μένω', p: 'μεν', i: 'ἐμεν', f: '', a: null, en: 'remain, wait for', e: 'wait for', tier: 0, obj: 'p' },
  { lemma: 'παιδεύω', p: 'παιδευ', i: 'ἐπαιδευ', f: 'παιδευσ', a: ['w', 'ἐπαιδευσ'], en: 'train, educate', e: 'train', tier: 0, obj: 'pa' },
  { lemma: 'παύω', p: 'παυ', i: 'ἐπαυ', f: 'παυσ', a: ['w', 'ἐπαυσ'], en: 'stop', e: 'stop', tier: 0, obj: 'p' },
  { lemma: 'στρατεύω', p: 'στρατευ', i: 'ἐστρατευ', f: 'στρατευσ', a: ['w', 'ἐστρατευσ'], en: 'march, go on an expedition', e: 'march', tier: 0, obj: '' },
  { lemma: 'σῴζω', p: 'σῳζ', i: 'ἐσῳζ', f: 'σωσ', a: ['w', 'ἐσωσ'], en: 'save', e: 'save', tier: 0, obj: 'pal' },
  /* Level 1, Questions 7–8 */
  { lemma: 'ἀγγέλλω', p: 'ἀγγελλ', i: 'ἠγγελλ', f: '', a: null, en: 'announce, report', e: 'announce', tier: 1, obj: 'n' },
  { lemma: 'βλάπτω', p: 'βλαπτ', i: 'ἐβλαπτ', f: 'βλαψ', a: ['w', 'ἐβλαψ'], en: 'harm, injure, damage', e: 'harm', tier: 1, obj: 'pal' },
  { lemma: 'διώκω', p: 'διωκ', i: 'ἐδιωκ', f: 'διωξ', a: ['w', 'ἐδιωξ'], en: 'pursue, chase', e: 'chase', tier: 1, obj: 'pa' },
  { lemma: 'κωλύω', p: 'κωλῡ', i: 'ἐκωλῡ', f: 'κωλῡσ', a: ['w', 'ἐκωλῡσ'], en: 'hinder, prevent, obstruct', e: 'hinder', tier: 1, obj: 'p' },
  { lemma: 'πείθω', p: 'πειθ', i: 'ἐπειθ', f: 'πεισ', a: ['w', 'ἐπεισ'], en: 'persuade', e: 'persuade', tier: 1, obj: 'p' },
  { lemma: 'πέμπω', p: 'πεμπ', i: 'ἐπεμπ', f: 'πεμψ', a: ['w', 'ἐπεμψ'], en: 'send', e: 'send', tier: 1, obj: 'ptw' },
  { lemma: 'φεύγω', p: 'φευγ', i: 'ἐφευγ', f: '', a: null, en: 'flee', e: 'flee', tier: 1, obj: '' },
  { lemma: 'φυλάσσω', p: 'φυλασσ', i: 'ἐφυλασσ', f: 'φυλαξ', a: ['w', 'ἐφυλαξ'], en: 'guard', e: 'guard', tier: 1, obj: 'patl' },
  /* Level 2 */
  { lemma: 'ἀκούω', p: 'ἀκου', i: 'ἠκου', f: '', a: ['w', 'ἠκουσ'], en: 'hear, listen', e: 'hear', tier: 2, obj: '' },
  { lemma: 'ἀποθνῄσκω', p: 'ἀποθνῃσκ', i: 'ἀπεθνῃσκ', f: '', a: ['s', 'ἀπεθαν'], en: 'die, am killed', e: 'die', tier: 2, obj: '' },
  { lemma: 'ἀποκτείνω', p: 'ἀποκτειν', i: 'ἀπεκτειν', f: '', a: ['w0', 'ἀπεκτειν'], en: 'kill', e: 'kill', tier: 2, obj: 'pa' },
  { lemma: 'βαίνω', p: 'βαιν', i: 'ἐβαιν', f: '', a: ['r', 'ἐβη'], en: 'go', e: 'go', tier: 2, obj: '' },
  { lemma: 'ἦλθον', p: '', i: '', f: '', a: ['s', 'ἠλθ'], en: 'I went (aorist)', e: 'go', tier: 2, obj: '', aorOnly: true },
  { lemma: 'εὑρίσκω', p: 'εὑρισκ', i: 'εὑρισκ', f: 'εὑρησ', a: ['s', 'εὑρ'], en: 'find, find out', e: 'find', tier: 2, obj: 'patl' },
  { lemma: 'ἐθέλω', p: 'ἐθελ', i: 'ἠθελ', f: 'ἐθελησ', a: ['w', 'ἠθελησ'], en: 'am willing, wish', e: 'wish', tier: 2, obj: '', inf: true },
  { lemma: 'καθεύδω', p: 'καθευδ', i: 'ἐκαθευδ', f: 'καθευδησ', a: null, en: 'sleep', e: 'sleep', tier: 2, obj: '' },
  { lemma: 'καθίζω', p: 'καθιζ', i: 'ἐκαθιζ', f: '', a: ['w', 'ἐκαθισ'], en: 'sit', e: 'sit', tier: 2, obj: '' },
  { lemma: 'κελεύω', p: 'κελευ', i: 'ἐκελευ', f: 'κελευσ', a: ['w', 'ἐκελευσ'], en: 'order', e: 'order', tier: 2, obj: 'p' },
  { lemma: 'κρύπτω', p: 'κρυπτ', i: 'ἐκρυπτ', f: 'κρυψ', a: ['w', 'ἐκρυψ'], en: 'hide', e: 'hide', tier: 2, obj: 'tw' },
  { lemma: 'λείπω', p: 'λειπ', i: 'ἐλειπ', f: 'λειψ', a: ['s', 'ἐλιπ'], en: 'leave', e: 'leave', tier: 2, obj: 'pl' },
  { lemma: 'οἷός τ’ εἰμί', irr: 'hoios', en: 'am able', e: 'be able', tier: 2 },
  { lemma: 'παρασκευάζω', p: 'παρασκευαζ', i: 'παρεσκευαζ', f: 'παρασκευασ', a: ['w', 'παρεσκευασ'], en: 'prepare', e: 'prepare', tier: 2, obj: 't' },
  { lemma: 'πάρειμι', irr: 'pareimi', en: 'am present', e: 'be present', tier: 2 },
  { lemma: 'πίπτω', p: 'πῑπτ', i: 'ἐπῑπτ', f: '', a: ['s', 'ἐπεσ'], en: 'fall', e: 'fall', tier: 2, obj: '' },
  { lemma: 'πιστεύω', p: 'πιστευ', i: 'ἐπιστευ', f: 'πιστευσ', a: ['w', 'ἐπιστευσ'], en: 'trust, believe (+ dat.)', e: 'trust', tier: 2, obj: '', dat: true }
];

/* forms that are not made from a stem */
const IRREG = {
  eimi: { pres: ['εἰμί', 'εἶ', 'ἐστί(ν)', 'ἐσμέν', 'ἐστέ', 'εἰσί(ν)'], impf: ['ἦ / ἦν', 'ἦσθα', 'ἦν', 'ἦμεν', 'ἦτε', 'ἦσαν'], inf: 'εἶναι' },
  pareimi: { pres: ['πάρειμι', 'πάρει', 'πάρεστι(ν)', 'πάρεσμεν', 'πάρεστε', 'πάρεισι(ν)'], impf: ['παρῆ / παρῆν', 'παρῆσθα', 'παρῆν', 'παρῆμεν', 'παρῆτε', 'παρῆσαν'], inf: 'παρεῖναι' },
  hoios: { pres: ['οἷός τ’ εἰμί', 'οἷός τ’ εἶ', 'οἷός τ’ ἐστί(ν)', 'οἷοί τ’ ἐσμέν', 'οἷοί τ’ ἐστέ', 'οἷοί τ’ εἰσί(ν)'],
    impf: ['οἷός τ’ ἦ / ἦν', 'οἷός τ’ ἦσθα', 'οἷός τ’ ἦν', 'οἷοί τ’ ἦμεν', 'οἷοί τ’ ἦτε', 'οἷοί τ’ ἦσαν'], inf: 'οἷός τ’ εἶναι' }
};

/* ---------------- NOUNS ----------------
   t: type  1h (-η)  1a (-α, -ας: long α)  1s (-α, -ης: short α)  1m (-ης, -ου)  1ma (-ας, -ου)
            2m (-ος)  2n (-ον)  3 (third declension: forms written out in 'x')  x (written out)
   g: m f n (c = common)   p: a person   k: kind for sentences (p a t l w n)
   pl: plural only   sg: no plural   m: stem with macrons, where needed     */
const NOUNS = [
  /* Level 1, Questions 1–6 */
  { nom: 'Ἀθῆναι', t: '1h', g: 'f', en: 'Athens', tier: 0, pl: true, k: 'l', proper: true },
  { nom: 'γῆ', t: 'x', g: 'f', en: 'earth, land', tier: 0, sg: true, k: 'l', x: { sg: ['γῆ', 'γῆ', 'γῆν', 'γῆς', 'γῇ'] } },
  { nom: 'ἐπιστολή', t: '1h', g: 'f', en: 'letter', tier: 0, k: 'w' },
  { nom: 'μάχη', t: '1h', g: 'f', en: 'battle', tier: 0, k: '' },
  { nom: 'νίκη', t: '1h', g: 'f', en: 'victory', tier: 0, m: 'νῑκ', k: 'n' },
  { nom: 'φωνή', t: '1h', g: 'f', en: 'voice', tier: 0, k: '' },
  { nom: 'θάλασσα', t: '1s', g: 'f', en: 'sea', tier: 0, k: '' },
  { nom: 'ἀγορά', t: '1a', g: 'f', en: 'marketplace', tier: 0, k: 'l' },
  { nom: 'ἡμέρα', t: '1a', g: 'f', en: 'day', tier: 0, k: '' },
  { nom: 'θεά', t: '1a', g: 'f', en: 'goddess', tier: 0, p: 1, k: 'p' },
  { nom: 'οἰκία', t: '1a', g: 'f', en: 'house', tier: 0, k: 'l' },
  { nom: 'στρατιά', t: '1a', g: 'f', en: 'army', tier: 0, k: '' },
  { nom: 'χώρα', t: '1a', g: 'f', en: 'country', tier: 0, k: 'l' },
  { nom: 'δεσπότης', t: '1m', g: 'm', en: 'master', tier: 0, p: 1, k: 'p', voc: 'δέσποτα' },
  { nom: 'κριτής', t: '1m', g: 'm', en: 'judge', tier: 0, p: 1, k: 'p' },
  { nom: 'ναύτης', t: '1m', g: 'm', en: 'sailor', tier: 0, p: 1, k: 'p' },
  { nom: 'πολίτης', t: '1m', g: 'm', en: 'citizen', tier: 0, p: 1, k: 'p', m: 'πολῑτ' },
  { nom: 'στρατιώτης', t: '1m', g: 'm', en: 'soldier', tier: 0, p: 1, k: 'p' },
  { nom: 'ἀγρός', t: '2m', g: 'm', en: 'field, countryside', tier: 0, k: 'l' },
  { nom: 'Ἀθηναῖος', t: '2m', g: 'm', en: 'an Athenian', enS: 'Athenian', tier: 0, p: 1, k: 'p', proper: true },
  { nom: 'ἄνθρωπος', t: '2m', g: 'm', en: 'man', enS: 'man', enP: 'men', tier: 0, p: 1, k: 'p' },
  { nom: 'βάρβαροι', t: '2m', g: 'm', en: 'foreigners, barbarians', enS: 'barbarian', tier: 0, p: 1, k: 'p', pl: true },
  { nom: 'βίος', t: '2m', g: 'm', en: 'life', tier: 0, k: '' },
  { nom: 'δῆμος', t: '2m', g: 'm', en: 'people', tier: 0, k: '', enP: 'peoples' },
  { nom: 'δοῦλος', t: '2m', g: 'm', en: 'slave', tier: 0, p: 1, k: 'p' },
  { nom: 'θεός', t: '2m', g: 'm', en: 'god', tier: 0, p: 1, k: 'p', voc: 'θεός' },
  { nom: 'ἰατρός', t: '2m', g: 'm', en: 'doctor', tier: 0, p: 1, k: 'p' },
  { nom: 'ἵππος', t: '2m', g: 'm', en: 'horse', tier: 0, k: 'a' },
  { nom: 'λόγος', t: '2m', g: 'm', en: 'word', tier: 0, k: 'w' },
  { nom: 'ὁδός', t: '2m', g: 'f', en: 'road, way, journey', tier: 0, k: 'l' },
  { nom: 'πολέμιοι', t: '2m', g: 'm', en: 'enemy', enS: 'enemy', enP: 'enemy', tier: 0, p: 1, k: 'p', pl: true },
  { nom: 'ποταμός', t: '2m', g: 'm', en: 'river', tier: 0, k: 'l' },
  { nom: 'χρυσός', t: '2m', g: 'm', en: 'gold', tier: 0, k: 't', sg: true },
  { nom: 'δένδρον', t: '2n', g: 'n', en: 'tree', tier: 0, k: 'l' },
  { nom: 'δῶρον', t: '2n', g: 'n', en: 'present, gift', tier: 0, k: 't' },
  { nom: 'ζῷον', t: '2n', g: 'n', en: 'animal', tier: 0, k: 'a' },
  { nom: 'ὅπλα', t: '2n', g: 'n', en: 'weapons', enS: 'weapon', tier: 0, k: 't', pl: true },
  { nom: 'πλοῖον', t: '2n', g: 'n', en: 'boat, ship', tier: 0, k: 't' },
  { nom: 'τέκνον', t: '2n', g: 'n', en: 'child', enP: 'children', tier: 0, p: 1, k: 'p' },
  /* Level 1, Questions 7–8 */
  { nom: 'σοφία', t: '1a', g: 'f', en: 'wisdom', tier: 1, k: '', sg: true },
  { nom: 'νεανίας', t: '1ma', g: 'm', en: 'young man', enP: 'young men', tier: 1, p: 1, k: 'p' },
  { nom: 'ποιητής', t: '1m', g: 'm', en: 'poet', tier: 1, p: 1, k: 'p' },
  { nom: 'ἀδελφός', t: '2m', g: 'm', en: 'brother', tier: 1, p: 1, k: 'p', voc: 'ἄδελφε' },
  { nom: 'ἥλιος', t: '2m', g: 'm', en: 'sun', tier: 1, k: '', sg: true },
  { nom: 'θάνατος', t: '2m', g: 'm', en: 'death', tier: 1, k: '' },
  { nom: 'κίνδυνος', t: '2m', g: 'm', en: 'danger', tier: 1, k: '' },
  { nom: 'ξένος', t: '2m', g: 'm', en: 'friend, stranger', enS: 'stranger', tier: 1, p: 1, k: 'p' },
  { nom: 'στρατηγός', t: '2m', g: 'm', en: 'general', tier: 1, p: 1, k: 'p' },
  { nom: 'ὕπνος', t: '2m', g: 'm', en: 'sleep', tier: 1, k: '', sg: true },
  { nom: 'βίβλος', t: '2m', g: 'f', en: 'book', tier: 1, k: 'w' },
  { nom: 'νῆσος', t: '2m', g: 'f', en: 'island', tier: 1, k: 'l' },
  { nom: 'νόσος', t: '2m', g: 'f', en: 'illness, disease', tier: 1, k: '' },
  { nom: 'ἔργον', t: '2n', g: 'n', en: 'work, deed', tier: 1, k: '' },
  /* Level 2 */
  { nom: 'εἰρήνη', t: '1h', g: 'f', en: 'peace', tier: 2, k: 'n', sg: true },
  { nom: 'ὀργή', t: '1h', g: 'f', en: 'anger', tier: 2, k: '', sg: true },
  { nom: 'τιμή', t: '1h', g: 'f', en: 'honour', tier: 2, k: '' },
  { nom: 'πόλεμος', t: '2m', g: 'm', en: 'war', tier: 2, k: '' },
  { nom: 'σύμμαχος', t: '2m', g: 'm', en: 'ally', enP: 'allies', tier: 2, p: 1, k: 'p' },
  { nom: 'υἱός', t: '2m', g: 'm', en: 'son', tier: 2, p: 1, k: 'p' },
  { nom: 'φόβος', t: '2m', g: 'm', en: 'fear', tier: 2, k: '' },
  { nom: 'χρόνος', t: '2m', g: 'm', en: 'time', tier: 2, k: '', sg: true },
  { nom: 'ἆθλον', t: '2n', g: 'n', en: 'prize', tier: 2, k: 't' },
  { nom: 'στρατόπεδον', t: '2n', g: 'n', en: 'camp', tier: 2, k: 'l' },
  { nom: 'ἀνήρ', gen: 'ἀνδρός', t: '3', g: 'm', en: 'man, husband', enS: 'man', enP: 'men', tier: 2, p: 1, k: 'p',
    x: { sg: ['ἀνήρ', 'ἄνερ', 'ἄνδρα', 'ἀνδρός', 'ἀνδρί'], pl: ['ἄνδρες', 'ἄνδρες', 'ἄνδρας', 'ἀνδρῶν', 'ἀνδράσι(ν)'] } },
  { nom: 'βασιλεύς', gen: 'βασιλέως', t: '3', g: 'm', en: 'king', tier: 2, p: 1, k: 'p',
    x: { sg: ['βασιλεύς', 'βασιλεῦ', 'βασιλέα', 'βασιλέως', 'βασιλεῖ'], pl: ['βασιλῆς', 'βασιλῆς', 'βασιλέας', 'βασιλέων', 'βασιλεῦσι(ν)'] } },
  { nom: 'γέρων', gen: 'γέροντος', t: '3', g: 'm', en: 'old man', enP: 'old men', tier: 2, p: 1, k: 'p',
    x: { sg: ['γέρων', 'γέρον', 'γέροντα', 'γέροντος', 'γέροντι'], pl: ['γέροντες', 'γέροντες', 'γέροντας', 'γερόντων', 'γέρουσι(ν)'] } },
  { nom: 'γυνή', gen: 'γυναικός', t: '3', g: 'f', en: 'woman, wife', enS: 'woman', enP: 'women', tier: 2, p: 1, k: 'p',
    x: { sg: ['γυνή', 'γύναι', 'γυναῖκα', 'γυναικός', 'γυναικί'], pl: ['γυναῖκες', 'γυναῖκες', 'γυναῖκας', 'γυναικῶν', 'γυναιξί(ν)'] } },
  { nom: 'ἡγεμών', gen: 'ἡγεμόνος', t: '3', g: 'm', en: 'guide, leader', enS: 'leader', tier: 2, p: 1, k: 'p',
    x: { sg: ['ἡγεμών', 'ἡγεμών', 'ἡγεμόνα', 'ἡγεμόνος', 'ἡγεμόνι'], pl: ['ἡγεμόνες', 'ἡγεμόνες', 'ἡγεμόνας', 'ἡγεμόνων', 'ἡγεμόσι(ν)'] } },
  { nom: 'θυγάτηρ', gen: 'θυγατρός', t: '3', g: 'f', en: 'daughter', tier: 2, p: 1, k: 'p',
    x: { sg: ['θυγάτηρ', 'θύγατερ', 'θυγατέρα', 'θυγατρός', 'θυγατρί'], pl: ['θυγατέρες', 'θυγατέρες', 'θυγατέρας', 'θυγατέρων', 'θυγατράσι(ν)'] } },
  { nom: 'κῆρυξ', gen: 'κήρυκος', t: '3', g: 'm', en: 'herald', tier: 2, p: 1, k: 'p',
    x: { sg: ['κῆρυξ', 'κῆρυξ', 'κήρυκα', 'κήρυκος', 'κήρυκι'], pl: ['κήρυκες', 'κήρυκες', 'κήρυκας', 'κηρύκων', 'κήρυξι(ν)'] } },
  { nom: 'μήτηρ', gen: 'μητρός', t: '3', g: 'f', en: 'mother', tier: 2, p: 1, k: 'p',
    x: { sg: ['μήτηρ', 'μῆτερ', 'μητέρα', 'μητρός', 'μητρί'], pl: ['μητέρες', 'μητέρες', 'μητέρας', 'μητέρων', 'μητράσι(ν)'] } },
  { nom: 'ναῦς', gen: 'νεώς', t: '3', g: 'f', en: 'ship', tier: 2, k: 't',
    x: { sg: ['ναῦς', 'ναῦ', 'ναῦν', 'νεώς', 'νηί'], pl: ['νῆες', 'νῆες', 'ναῦς', 'νεῶν', 'ναυσί(ν)'] } },
  { nom: 'νύξ', gen: 'νυκτός', t: '3', g: 'f', en: 'night', tier: 2, k: '',
    x: { sg: ['νύξ', 'νύξ', 'νύκτα', 'νυκτός', 'νυκτί'], pl: ['νύκτες', 'νύκτες', 'νύκτας', 'νυκτῶν', 'νυξί(ν)'] } },
  { nom: 'ὄνομα', gen: 'ὀνόματος', t: '3', g: 'n', en: 'name', tier: 2, k: 'w',
    x: { sg: ['ὄνομα', 'ὄνομα', 'ὄνομα', 'ὀνόματος', 'ὀνόματι'], pl: ['ὀνόματα', 'ὀνόματα', 'ὀνόματα', 'ὀνομάτων', 'ὀνόμασι(ν)'] } },
  { nom: 'παῖς', gen: 'παιδός', t: '3', g: 'c', en: 'child, boy, girl, son, daughter', enS: 'child', enP: 'children', tier: 2, p: 1, k: 'p',
    x: { sg: ['παῖς', 'παῖ', 'παῖδα', 'παιδός', 'παιδί'], pl: ['παῖδες', 'παῖδες', 'παῖδας', 'παίδων', 'παισί(ν)'] } },
  { nom: 'πατήρ', gen: 'πατρός', t: '3', g: 'm', en: 'father', tier: 2, p: 1, k: 'p',
    x: { sg: ['πατήρ', 'πάτερ', 'πατέρα', 'πατρός', 'πατρί'], pl: ['πατέρες', 'πατέρες', 'πατέρας', 'πατέρων', 'πατράσι(ν)'] } },
  { nom: 'πόλις', gen: 'πόλεως', t: '3', g: 'f', en: 'city', enP: 'cities', tier: 2, k: 'l',
    x: { sg: ['πόλις', 'πόλι', 'πόλιν', 'πόλεως', 'πόλει'], pl: ['πόλεις', 'πόλεις', 'πόλεις', 'πόλεων', 'πόλεσι(ν)'] } },
  { nom: 'σῶμα', gen: 'σώματος', t: '3', g: 'n', en: 'body', enP: 'bodies', tier: 2, k: '',
    x: { sg: ['σῶμα', 'σῶμα', 'σῶμα', 'σώματος', 'σώματι'], pl: ['σώματα', 'σώματα', 'σώματα', 'σωμάτων', 'σώμασι(ν)'] } },
  { nom: 'ὕδωρ', gen: 'ὕδατος', t: '3', g: 'n', en: 'water', tier: 2, k: 't', sgOnly: false,
    x: { sg: ['ὕδωρ', 'ὕδωρ', 'ὕδωρ', 'ὕδατος', 'ὕδατι'], pl: ['ὕδατα', 'ὕδατα', 'ὕδατα', 'ὑδάτων', 'ὕδασι(ν)'] }, enP: 'waters' },
  { nom: 'φύλαξ', gen: 'φύλακος', t: '3', g: 'm', en: 'guard', tier: 2, p: 1, k: 'p',
    x: { sg: ['φύλαξ', 'φύλαξ', 'φύλακα', 'φύλακος', 'φύλακι'], pl: ['φύλακες', 'φύλακες', 'φύλακας', 'φυλάκων', 'φύλαξι(ν)'] } },
  { nom: 'χρήματα', gen: 'χρημάτων', t: '3', g: 'n', en: 'money', tier: 2, k: 't', pl: true,
    x: { pl: ['χρήματα', 'χρήματα', 'χρήματα', 'χρημάτων', 'χρήμασι(ν)'] } }
];

/* ---------------- ADJECTIVES ----------------
   f: feminine type 'h' (-η) or 'a' (-α, long)   cmp: [comparative, superlative] where regular
   en2: English comparative and superlative                                              */
const ADJECTIVES = [
  { lemma: 'ἀγαθός', f: 'h', en: 'good', tier: 0 },
  { lemma: 'δεινός', f: 'h', en: 'strange, terrible, horrible', tier: 0, cmp: ['δεινότερος', 'δεινότατος'], en2: ['more terrible', 'most terrible'], enC: 'terrible' },
  { lemma: 'κακός', f: 'h', en: 'bad, wicked', tier: 0 },
  { lemma: 'καλός', f: 'h', en: 'beautiful, fine', tier: 0 },
  { lemma: 'μικρός', f: 'a', en: 'small', tier: 0, m: 'μῑκρ', cmp: ['μικρότερος', 'μικρότατος'], en2: ['smaller', 'smallest'] },
  { lemma: 'μῶρος', f: 'a', en: 'foolish', tier: 0, cmp: ['μωρότερος', 'μωρότατος'], en2: ['more foolish', 'most foolish'] },
  { lemma: 'σοφός', f: 'h', en: 'wise', tier: 0, cmp: ['σοφώτερος', 'σοφώτατος'], en2: ['wiser', 'wisest'] },
  { lemma: 'φίλιος', f: 'a', en: 'friendly', tier: 0 },
  { lemma: 'ἀνδρεῖος', f: 'a', en: 'brave', tier: 1, cmp: ['ἀνδρειότερος', 'ἀνδρειότατος'], en2: ['braver', 'bravest'] },
  { lemma: 'δίκαιος', f: 'a', en: 'just', tier: 1, cmp: ['δικαιότερος', 'δικαιότατος'], en2: ['more just', 'most just'] },
  { lemma: 'μακρός', f: 'a', en: 'long', tier: 1, cmp: ['μακρότερος', 'μακρότατος'], en2: ['longer', 'longest'] },
  { lemma: 'χαλεπός', f: 'h', en: 'difficult, dangerous', tier: 1, cmp: ['χαλεπώτερος', 'χαλεπώτατος'], en2: ['more difficult', 'most difficult'] },
  { lemma: 'αἰσχρός', f: 'a', en: 'shameful, disgraceful', tier: 2 },
  { lemma: 'ἄλλος', f: 'h', en: 'other, another', tier: 2, neut: 'ἄλλο' },
  { lemma: 'δεύτερος', f: 'a', en: 'second', tier: 2 },
  { lemma: 'ἐλεύθερος', f: 'a', en: 'free', tier: 2, cmp: ['ἐλευθερώτερος', 'ἐλευθερώτατος'], en2: ['freer', 'freest'] },
  { lemma: 'ἕτοιμος', f: 'h', en: 'ready', tier: 2 },
  { lemma: 'μέγιστος', f: 'h', en: 'very great, greatest', tier: 2 },
  { lemma: 'μόνος', f: 'h', en: 'alone, only', tier: 2 },
  { lemma: 'ὀλίγος', f: 'h', en: 'little, small', tier: 2 },
  { lemma: 'πλούσιος', f: 'a', en: 'rich', tier: 2, cmp: ['πλουσιώτερος', 'πλουσιώτατος'], en2: ['richer', 'richest'] },
  { lemma: 'πρῶτος', f: 'h', en: 'first', tier: 2 },
  { lemma: 'χρήσιμος', f: 'h', en: 'useful', tier: 2, cmp: ['χρησιμώτερος', 'χρησιμώτατος'], en2: ['more useful', 'most useful'] }
];

/* ---------------- OTHER WORDS ----------------
   [Greek, English, part of speech, tier, note] */
const OTHER = [
  ['ἀλλά', 'but', 'conj', 0], ['καί', 'and, also, even', 'conj', 0], ['ὁ, ἡ, τό', 'the', 'art', 0],
  ['οὐ, οὐκ, οὐχ', 'not', 'adv', 0], ['ὦ', 'O (+ vocative)', 'other', 0],
  ['ἀπό', 'from', 'prep', 0, '+ gen.'], ['διά', 'because of', 'prep', 0, '+ acc.'], ['εἰς', 'into, to, for, up to, against', 'prep', 0, '+ acc.'],
  ['ἐκ, ἐξ', 'out of, from', 'prep', 0, '+ gen.'], ['ἐν', 'in, among, at', 'prep', 0, '+ dat.'], ['πρός', 'to, towards, against', 'prep', 0, '+ acc.'],
  ['ἆρα', '(makes a question)', 'other', 1], ['εὖ', 'well', 'adv', 1], ['οὐκέτι', 'no longer', 'adv', 1], ['εὐθύς', 'at once, immediately', 'adv', 1],
  ['νῦν', 'now', 'adv', 1], ['διά', 'through', 'prep', 1, '+ gen.'],
  ['ἐπεί', 'when, since', 'conj', 2], ['ὅτι', 'because', 'conj', 2], ['γάρ', 'for', 'conj', 2, '2nd word'], ['δέ', 'but, and', 'conj', 2, '2nd word'],
  ['οὖν', 'therefore', 'conj', 2, '2nd word'], ['ἤ', 'than; or', 'conj', 2], ['μέν … δέ …', 'on the one hand … on the other hand', 'conj', 2],
  ['οἱ μέν …, οἱ δέ …', 'some …, others …', 'other', 2], ['μή', 'not', 'adv', 2], ['οὔτε … οὔτε …', 'neither … nor …', 'conj', 2],
  ['ποῦ;', 'where?', 'other', 2], ['πῶς;', 'how?', 'other', 2],
  ['αὐτός, -ή, -ό', 'self; him, her, it, them; the same', 'pron', 2], ['ἐγώ', 'I', 'pron', 2], ['ἡμεῖς', 'we', 'pron', 2], ['σύ', 'you (sg.)', 'pron', 2],
  ['τις, τι', 'a certain, someone, anyone', 'pron', 2, 'enclitic'], ['τίς; τί;', 'who? what?', 'pron', 2], ['ὑμεῖς', 'you (pl.)', 'pron', 2],
  ['ἐπί', 'on, upon', 'prep', 2, '+ gen.'], ['κατά', 'according to, by way of', 'prep', 2, '+ acc.'], ['μετά', 'after', 'prep', 2, '+ acc.'], ['μετά', 'with', 'prep', 2, '+ gen.'],
  ['εἷς, μία, ἕν', 'one', 'num', 2], ['δύο', 'two', 'num', 2], ['τρεῖς, τρία', 'three', 'num', 2], ['οὐδείς, οὐδεμία, οὐδέν', 'no, no one, nothing', 'num', 2]
];

/* ---------------- GCSE WORDS (teacher-only GCSE level) ----------------
   Words from the OCR GCSE Classical Greek (J292) vocabulary that the CE lists
   above do not have: [Greek, English, part of speech]. Vocabulary questions only. */
const GCSE_WORDS = `
ἄγγελος|messenger|noun; ἀγών|contest, struggle|noun; ἀλήθεια|truth|noun; ἀρετή|courage, excellence|noun; ἄστυ|city, town|noun; βοή|shout|noun;
βουλή|council, plan|noun; γέφυρα|bridge|noun; γνώμη|opinion, mind|noun; δεῖπνον|dinner|noun; δίκη|justice, lawsuit|noun; δόξα|reputation, opinion|noun;
δύναμις|power|noun; ἐκκλησία|assembly|noun; ἐλπίς|hope|noun; Ἕλλην|a Greek|noun; ἑορτή|festival|noun; ἔτος|year|noun; ἡσυχία|quiet, peace|noun;
θόρυβος|uproar, din|noun; θύρα|door|noun; ἱερεύς|priest|noun; ἱερόν|temple|noun; ἱππεύς|horseman|noun; κεφαλή|head|noun; κώμη|village|noun;
λιμήν|harbour|noun; λίθος|stone|noun; μισθός|pay, wage|noun; ναυμαχία|sea battle|noun; ναυτικόν|fleet|noun; νόμος|law, custom|noun; οἶνος|wine|noun;
ὁπλίτης|hoplite|noun; ὄρος|mountain|noun; οὐρανός|sky, heaven|noun; ὀφθαλμός|eye|noun; πατρίς|fatherland|noun; πεδίον|plain|noun; πλῆθος|crowd, number|noun;
πόνος|toil, hard work|noun; πούς|foot|noun; πρᾶγμα|matter, affair|noun; πύλη|gate|noun; ῥήτωρ|speaker, orator|noun; σῖτος|food, corn|noun;
σωτηρία|safety|noun; τάφος|tomb|noun; τεῖχος|wall|noun; τέλος|end|noun; τέχνη|skill, art|noun; τύχη|luck, fortune|noun; ὕβρις|arrogance, violence|noun;
φίλος|friend|noun; φύσις|nature|noun; χείρ|hand|noun; ψυχή|soul, life|noun;
ἀδικέω|I wrong, I do wrong|verb; αἱρέω|I take, I capture|verb; αἰσθάνομαι|I perceive, I notice|verb; ἀναγκάζω|I compel|verb; ἀναχωρέω|I retreat|verb;
ἀποκρίνομαι|I answer|verb; ἀφικνέομαι|I arrive|verb; βοάω|I shout|verb; βοηθέω|I help|verb; βούλομαι|I want, I wish|verb; γίγνομαι|I become, I happen|verb;
γιγνώσκω|I get to know, I realise|verb; δεῖ|it is necessary|verb; δέχομαι|I receive|verb; δηλόω|I show|verb; διαφθείρω|I destroy, I corrupt|verb;
διδάσκω|I teach|verb; δίδωμι|I give|verb; δοκέω|I seem, I think|verb; δύναμαι|I am able|verb; ἐάω|I allow|verb; ἐλαύνω|I drive, I march|verb;
ἐλπίζω|I hope|verb; ἕπομαι|I follow|verb; ἔρχομαι|I come, I go|verb; ἐρωτάω|I ask|verb; ἐσθίω|I eat|verb; ζητέω|I seek|verb; ἡγέομαι|I lead, I think|verb;
ἥκω|I have come|verb; θάπτω|I bury|verb; θαυμάζω|I wonder at, I admire|verb; ἵστημι|I set up, I make stand|verb; καλέω|I call|verb; κλέπτω|I steal|verb;
κρίνω|I judge|verb; λανθάνω|I escape the notice of|verb; μανθάνω|I learn, I understand|verb; μάχομαι|I fight|verb; μέλλω|I intend, I am about to|verb;
νικάω|I conquer, I win|verb; νομίζω|I think, I consider|verb; οἰκέω|I live, I inhabit|verb; οἶδα|I know|verb; ὁράω|I see|verb; πάσχω|I suffer|verb;
πίνω|I drink|verb; πλέω|I sail|verb; ποιέω|I make, I do|verb; πορεύομαι|I march, I journey|verb; πράσσω|I do, I fare|verb; πυνθάνομαι|I learn, I find out|verb;
σπεύδω|I hurry|verb; τίθημι|I put, I place|verb; τιμάω|I honour|verb; τρέπω|I turn|verb; τρέχω|I run|verb; τυγχάνω|I happen, I hit|verb;
φαίνομαι|I appear|verb; φέρω|I carry, I bring|verb; φημί|I say|verb; φιλέω|I love|verb; φοβέομαι|I fear, I am afraid|verb; χαίρω|I rejoice|verb; χρή|it is necessary|verb;
ἀληθής|true|adjective; ἄξιος|worthy|adjective; ἅπας|all, whole|adjective; ἄριστος|best, very good|adjective; βαρύς|heavy|adjective; βραχύς|short|adjective;
δῆλος|clear, obvious|adjective; δυνατός|possible, powerful|adjective; ἐχθρός|hostile, enemy|adjective; ἔσχατος|last, furthest|adjective;
εὐδαίμων|happy, fortunate|adjective; ἡδύς|sweet, pleasant|adjective; ἱερός|sacred|adjective; ἴσος|equal|adjective; ἰσχυρός|strong|adjective;
κοινός|common, shared|adjective; λοιπός|remaining|adjective; μέγας|big, great|adjective; μέσος|middle|adjective; νέος|new, young|adjective;
ὅμοιος|like, similar|adjective; παλαιός|old, ancient|adjective; πᾶς|all, every|adjective; πολύς|much, many|adjective; ῥᾴδιος|easy|adjective;
σαφής|clear|adjective; ταχύς|quick, swift|adjective; ἀσθενής|weak|adjective; ἐμός|my|adjective; σός|your (sg.)|adjective; ἡμέτερος|our|adjective; ὑμέτερος|your (pl.)|adjective;
ἀεί|always|adverb; ἅμα|at the same time|adverb; αὖθις|again|adverb; αὔριον|tomorrow|adverb; ἐκεῖ|there|adverb; ἐνθάδε|here|adverb; ἔπειτα|then, next|adverb;
ἔτι|still, yet|adverb; ἤδη|already, now|adverb; μάλα|very|adverb; μάλιστα|most, especially|adverb; μᾶλλον|more, rather|adverb; μόλις|scarcely, with difficulty|adverb;
ὅμως|nevertheless|adverb; οὔποτε|never|adverb; οὔπω|not yet|adverb; οὕτως|so, in this way|adverb; πάλιν|again, back|adverb; πάνυ|very, completely|adverb;
πολλάκις|often|adverb; σφόδρα|very much|adverb; τότε|then, at that time|adverb; ὕστερον|later|adverb; χθές|yesterday|adverb; ναί|yes|adverb;
εἰ|if|conjunction; ἐάν|if (+ subjunctive)|conjunction; ἐπειδή|when, since|conjunction; ἕως|until, while|conjunction; ἵνα|in order that|conjunction;
καίπερ|although (+ participle)|conjunction; ὅτε|when|conjunction; ὥστε|so that, with the result that|conjunction; ὡς|as, that, how|conjunction;
ὥσπερ|just as|conjunction; πρίν|before, until|conjunction; τε|and|conjunction; οὐδέ|and not, not even|conjunction; μηδέ|and not, not even|conjunction;
ἄνευ|without (+ gen.)|preposition; ἀντί|instead of (+ gen.)|preposition; παρά|from, beside, to (+ gen., dat., acc.)|preposition; περί|about, around|preposition;
πρό|before (+ gen.)|preposition; σύν|with (+ dat.)|preposition; ὑπέρ|on behalf of, above|preposition; ὑπό|by, under|preposition;
οὗτος, αὕτη, τοῦτο|this|pronoun; ἐκεῖνος, -η, -ο|that|pronoun; ὅδε, ἥδε, τόδε|this (here)|pronoun; ὅς, ἥ, ὅ|who, which|pronoun; ἀλλήλους|each other|pronoun;
ἑαυτόν|himself, herself, itself|pronoun; ὅστις|whoever, anyone who|pronoun; ἕκαστος|each|pronoun; μηδείς|no one, nothing|pronoun; πότε;|when?|pronoun; ποῖ;|where to?|pronoun
`.split(/;(?=\s)/).map(x => x.trim()).filter(Boolean).map(x => x.split('|'));

/* prepositions used in made-up phrases: [Greek, case, English, tier, kinds of noun] */
const PREPS = [
  ['ἀπό', 'gen', 'from', 0, 'lp'], ['εἰς', 'acc', 'into', 0, 'l'], ['ἐκ', 'gen', 'out of', 0, 'l'], ['ἐν', 'dat', 'in', 0, 'l'],
  ['πρός', 'acc', 'towards', 0, 'lp'], ['διά', 'acc', 'because of', 0, 'x'], ['διά', 'gen', 'through', 1, 'l'],
  ['ἐπί', 'gen', 'on', 2, 't'], ['μετά', 'gen', 'with', 2, 'p'], ['μετά', 'acc', 'after', 2, 'x']
];

/* ---------------- PRONOUNS (Level 2) ---------------- */
const PRONOUNS = {
  ego: { label: 'ἐγώ (I)', sg: ['ἐγώ', '', 'ἐμέ, με', 'ἐμοῦ, μου', 'ἐμοί, μοι'], pl: ['ἡμεῖς', '', 'ἡμᾶς', 'ἡμῶν', 'ἡμῖν'],
    en: { sg: ['I', '', 'me', 'of me', 'to / for me'], pl: ['we', '', 'us', 'of us', 'to / for us'] } },
  su: { label: 'σύ (you)', sg: ['σύ', '', 'σέ', 'σοῦ', 'σοί'], pl: ['ὑμεῖς', '', 'ὑμᾶς', 'ὑμῶν', 'ὑμῖν'],
    en: { sg: ['you (sg.)', '', 'you (sg.)', 'of you (sg.)', 'to / for you (sg.)'], pl: ['you (pl.)', '', 'you (pl.)', 'of you (pl.)', 'to / for you (pl.)'] } },
  autos: { label: 'αὐτός (him, her, it)', m: { sg: ['αὐτός', '', 'αὐτόν', 'αὐτοῦ', 'αὐτῷ'], pl: ['αὐτοί', '', 'αὐτούς', 'αὐτῶν', 'αὐτοῖς'] },
    f: { sg: ['αὐτή', '', 'αὐτήν', 'αὐτῆς', 'αὐτῇ'], pl: ['αὐταί', '', 'αὐτάς', 'αὐτῶν', 'αὐταῖς'] },
    n: { sg: ['αὐτό', '', 'αὐτό', 'αὐτοῦ', 'αὐτῷ'], pl: ['αὐτά', '', 'αὐτά', 'αὐτῶν', 'αὐτοῖς'] } },
  tis: { label: 'τίς; τί; (who? what?)', m: { sg: ['τίς', '', 'τίνα', 'τίνος', 'τίνι'], pl: ['τίνες', '', 'τίνας', 'τίνων', 'τίσι(ν)'] },
    n: { sg: ['τί', '', 'τί', 'τίνος', 'τίνι'], pl: ['τίνα', '', 'τίνα', 'τίνων', 'τίσι(ν)'] } },
  tis2: { label: 'τις, τι (someone, a certain)', m: { sg: ['τις', '', 'τινά', 'τινός', 'τινί'], pl: ['τινές', '', 'τινάς', 'τινῶν', 'τισί(ν)'] },
    n: { sg: ['τι', '', 'τι', 'τινός', 'τινί'], pl: ['τινά', '', 'τινά', 'τινῶν', 'τισί(ν)'] } }
};

/* numbers (Level 2): m f n by case (nom, acc, gen, dat) */
const NUMBERS = {
  heis: { en: 'one', m: ['εἷς', 'ἕνα', 'ἑνός', 'ἑνί'], f: ['μία', 'μίαν', 'μιᾶς', 'μιᾷ'], n: ['ἕν', 'ἕν', 'ἑνός', 'ἑνί'] },
  duo: { en: 'two', m: ['δύο', 'δύο', 'δυοῖν', 'δυοῖν'], f: ['δύο', 'δύο', 'δυοῖν', 'δυοῖν'], n: ['δύο', 'δύο', 'δυοῖν', 'δυοῖν'] },
  treis: { en: 'three', m: ['τρεῖς', 'τρεῖς', 'τριῶν', 'τρισί(ν)'], f: ['τρεῖς', 'τρεῖς', 'τριῶν', 'τρισί(ν)'], n: ['τρία', 'τρία', 'τριῶν', 'τρισί(ν)'] },
  oudeis: { en: 'no one, nothing', m: ['οὐδείς', 'οὐδένα', 'οὐδενός', 'οὐδενί'], f: ['οὐδεμία', 'οὐδεμίαν', 'οὐδεμιᾶς', 'οὐδεμιᾷ'], n: ['οὐδέν', 'οὐδέν', 'οὐδενός', 'οὐδενί'] }
};

/* ---------------- ENGLISH DERIVATIVES (CE Question 3) ---------------- */
const DERIVATIVES = [
  { gk: 'ἄγω', words: ['synagogue', 'demagogue', 'pedagogue'] },
  { gk: 'βάλλω', words: ['ballistic', 'ballistics'] },
  { gk: 'γράφω', words: ['graphic', 'autograph', 'paragraph', 'photograph', 'geography'] },
  { gk: 'θεραπεύω', words: ['therapy', 'therapist'] },
  { gk: 'λαμβάνω', words: ['syllable', 'epilepsy'] },
  { gk: 'λύω', words: ['analysis', 'paralysis', 'catalyst'] },
  { gk: 'παύω', words: ['pause'] },
  { gk: 'ἀγγέλλω', words: ['angel', 'evangelist'] },
  { gk: 'πέμπω', words: ['pomp'] },
  { gk: 'φυλάσσω', words: ['prophylactic'] },
  { gk: 'γῆ', words: ['geography', 'geology', 'geometry'] },
  { gk: 'ἐπιστολή', words: ['epistle'] },
  { gk: 'φωνή', words: ['telephone', 'phonics', 'symphony', 'microphone'] },
  { gk: 'ἀγορά', words: ['agoraphobia'] },
  { gk: 'ἡμέρα', words: ['ephemeral'] },
  { gk: 'θεός', words: ['theology', 'atheist', 'pantheon', 'enthusiasm'] },
  { gk: 'δεσπότης', words: ['despot', 'despotic'] },
  { gk: 'κριτής', words: ['critic', 'criticise'] },
  { gk: 'ναύτης', words: ['nautical', 'astronaut'] },
  { gk: 'πολίτης', words: ['politics', 'political', 'cosmopolitan'] },
  { gk: 'Ἀθηναῖος', words: ['Athenian'] },
  { gk: 'ἄνθρωπος', words: ['anthropology', 'philanthropist', 'misanthrope'] },
  { gk: 'βάρβαροι', words: ['barbarian', 'barbaric'] },
  { gk: 'βίος', words: ['biology', 'biography', 'antibiotic'] },
  { gk: 'δῆμος', words: ['democracy', 'epidemic', 'demography'] },
  { gk: 'ἰατρός', words: ['paediatrician', 'psychiatrist', 'geriatric'] },
  { gk: 'ἵππος', words: ['hippopotamus', 'hippodrome'] },
  { gk: 'λόγος', words: ['logic', 'dialogue', 'prologue', 'monologue'] },
  { gk: 'ὁδός', words: ['exodus', 'method', 'episode', 'odometer'] },
  { gk: 'πολέμιοι', words: ['polemic'] },
  { gk: 'ποταμός', words: ['hippopotamus', 'Mesopotamia'] },
  { gk: 'χρυσός', words: ['chrysanthemum', 'chrysalis'] },
  { gk: 'δένδρον', words: ['rhododendron', 'dendrology'] },
  { gk: 'ζῷον', words: ['zoo', 'zoology', 'zodiac'] },
  { gk: 'ὅπλα', words: ['hoplite'] },
  { gk: 'σοφία', words: ['philosophy', 'sophisticated'] },
  { gk: 'ποιητής', words: ['poet', 'poetry'] },
  { gk: 'ἀδελφός', words: ['Philadelphia'] },
  { gk: 'ἥλιος', words: ['helium', 'heliocentric'] },
  { gk: 'θάνατος', words: ['euthanasia'] },
  { gk: 'ξένος', words: ['xenophobia'] },
  { gk: 'στρατηγός', words: ['strategy', 'strategic'] },
  { gk: 'ὕπνος', words: ['hypnosis', 'hypnotise'] },
  { gk: 'βίβλος', words: ['Bible', 'bibliography'] },
  { gk: 'νῆσος', words: ['Polynesia', 'Peloponnese', 'Indonesia'] },
  { gk: 'ἔργον', words: ['energy', 'ergonomic', 'allergy'] },
  { gk: 'κακός', words: ['cacophony'] },
  { gk: 'καλός', words: ['calligraphy', 'kaleidoscope'] },
  { gk: 'μικρός', words: ['microscope', 'microphone', 'microbe'] },
  { gk: 'μῶρος', words: ['moron', 'oxymoron'] },
  { gk: 'σοφός', words: ['sophisticated', 'philosopher'] },
  { gk: 'δεινός', words: ['dinosaur'] },
  { gk: 'μακρός', words: ['macron', 'macrocosm'] },
  { gk: 'ἀκούω', words: ['acoustic', 'acoustics'] },
  { gk: 'εὑρίσκω', words: ['eureka', 'heuristic'] },
  { gk: 'κρύπτω', words: ['crypt', 'cryptic', 'encrypt'] },
  { gk: 'λείπω', words: ['ellipse', 'eclipse'] },
  { gk: 'πίπτω', words: ['symptom'] },
  { gk: 'εἰρήνη', words: ['Irene'] },
  { gk: 'τιμή', words: ['Timothy'] },
  { gk: 'πόλεμος', words: ['polemic', 'polemical'] },
  { gk: 'φόβος', words: ['phobia', 'arachnophobia', 'claustrophobia'] },
  { gk: 'χρόνος', words: ['chronology', 'chronic', 'synchronise'] },
  { gk: 'ἆθλον', words: ['athlete', 'athletics'] },
  { gk: 'ἀνήρ', words: ['android', 'polyandry'] },
  { gk: 'βασιλεύς', words: ['basilica', 'basil'] },
  { gk: 'γέρων', words: ['geriatric', 'gerontology'] },
  { gk: 'γυνή', words: ['gynaecology', 'misogynist'] },
  { gk: 'ἡγεμών', words: ['hegemony'] },
  { gk: 'μήτηρ', words: ['metropolis'] },
  { gk: 'ναῦς', words: ['nausea', 'nautical'] },
  { gk: 'ὄνομα', words: ['anonymous', 'synonym', 'onomatopoeia'] },
  { gk: 'παῖς', words: ['paediatrician', 'encyclopaedia'] },
  { gk: 'πατήρ', words: ['patriarch', 'patriot'] },
  { gk: 'πόλις', words: ['metropolis', 'acropolis', 'police', 'politics'] },
  { gk: 'σῶμα', words: ['psychosomatic', 'chromosome'] },
  { gk: 'ὕδωρ', words: ['hydrogen', 'dehydrate', 'hydrant'] },
  { gk: 'ἄλλος', words: ['allergy', 'allegory'] },
  { gk: 'δεύτερος', words: ['Deuteronomy'] },
  { gk: 'μέγιστος', words: ['megaphone', 'megalith'] },
  { gk: 'μόνος', words: ['monologue', 'monopoly', 'monotonous'] },
  { gk: 'ὀλίγος', words: ['oligarchy'] },
  { gk: 'πλούσιος', words: ['plutocrat'] },
  { gk: 'πρῶτος', words: ['prototype', 'protagonist', 'proton'] },
  { gk: 'τρεῖς, τρία', words: ['triangle', 'tripod', 'trilogy'] },
  { gk: 'αὐτός, -ή, -ό', words: ['automatic', 'autograph', 'autobiography'] },
  { gk: 'ἐγώ', words: ['ego', 'egotist'] }
];

/* ---------------- NAMES FOR TRANSLITERATION (CE Questions 1–2) ---------------- */
const NAMES = [
  ['Ζεύς', 'Zeus', 'god'], ['Ἥρα', 'Hera', 'goddess'], ['Ἀθήνη', 'Athene', 'goddess'], ['Ἀπόλλων', 'Apollon', 'god'], ['Ἄρτεμις', 'Artemis', 'goddess'],
  ['Ἑρμῆς', 'Hermes', 'god'], ['Ποσειδῶν', 'Poseidon', 'god'], ['Ἀφροδίτη', 'Aphrodite', 'goddess'], ['Ἄρης', 'Ares', 'god'], ['Διόνυσος', 'Dionysos', 'god'],
  ['Ἥφαιστος', 'Hephaistos', 'god'], ['Δημήτηρ', 'Demeter', 'goddess'], ['Περσεφόνη', 'Persephone', 'goddess'],
  ['Ἀχιλλεύς', 'Achilleus', 'hero'], ['Ὀδυσσεύς', 'Odysseus', 'hero'], ['Ἕκτωρ', 'Hektor', 'hero'], ['Ἡρακλῆς', 'Herakles', 'hero'], ['Περσεύς', 'Perseus', 'hero'],
  ['Θησεύς', 'Theseus', 'hero'], ['Ἰάσων', 'Iason', 'hero'], ['Ἀγαμέμνων', 'Agamemnon', 'king'], ['Μενέλαος', 'Menelaos', 'king'], ['Πρίαμος', 'Priamos', 'king'],
  ['Ἑλένη', 'Helene', 'queen'], ['Πηνελόπη', 'Penelope', 'queen'], ['Τηλέμαχος', 'Telemachos', 'prince'], ['Πάρις', 'Paris', 'prince'],
  ['Μέδουσα', 'Medousa', 'monster'], ['Κύκλωψ', 'Kyklops', 'monster'], ['Μινώταυρος', 'Minotauros', 'monster'], ['Πήγασος', 'Pegasos', 'winged horse'],
  ['Σωκράτης', 'Sokrates', 'philosopher'], ['Πλάτων', 'Platon', 'philosopher'], ['Ἀριστοτέλης', 'Aristoteles', 'philosopher'], ['Περικλῆς', 'Perikles', 'statesman'],
  ['Θεμιστοκλῆς', 'Themistokles', 'general'], ['Λεωνίδας', 'Leonidas', 'king of Sparta'], ['Ξέρξης', 'Xerxes', 'Persian king'], ['Δαρεῖος', 'Dareios', 'Persian king'],
  ['Ὅμηρος', 'Homeros', 'poet'], ['Ἡρόδοτος', 'Herodotos', 'historian'], ['Σοφοκλῆς', 'Sophokles', 'poet'], ['Εὐριπίδης', 'Euripides', 'poet'], ['Ἀλέξανδρος', 'Alexandros', 'king'],
  ['Φίλιππος', 'Philippos', 'king'], ['Ψυχή', 'Psyche', 'princess'], ['Χάρυβδις', 'Charybdis', 'monster'],
  ['Σπάρτη', 'Sparte', 'city'], ['Κόρινθος', 'Korinthos', 'city'], ['Θῆβαι', 'Thebai', 'city'], ['Δελφοί', 'Delphoi', 'place'], ['Ὄλυμπος', 'Olympos', 'mountain'],
  ['Τροία', 'Troia', 'city'], ['Μαραθών', 'Marathon', 'place'], ['Σαλαμίς', 'Salamis', 'island'], ['Κρήτη', 'Krete', 'island'], ['Ἰθάκη', 'Ithake', 'island'],
  ['Ἄργος', 'Argos', 'city'], ['Μυκῆναι', 'Mykenai', 'city'], ['Ἀθῆναι', 'Athenai', 'city'], ['Ῥόδος', 'Rhodos', 'island'], ['Ὀλυμπία', 'Olympia', 'place'],
  ['Ἑλλάς', 'Hellas', 'country'], ['Αἴγυπτος', 'Aigyptos', 'country'], ['Μακεδονία', 'Makedonia', 'country'], ['Θερμοπύλαι', 'Thermopylai', 'place']
];

/* the usual English spellings of the names above, keyed by their transliteration.
   Pupils may give either. Roman names (Hercules, Ulysses, Minerva) are not
   included, as they are different names, not spellings. Small differences
   (c/k, ch/kh, y/u, -us/-os, ae/ai) are allowed anyway by GK.latinish. */
const ENGLISH_NAMES = {
  Athene: ['Athena'], Apollon: ['Apollo'], Dionysos: ['Dionysus'], Hephaistos: ['Hephaestus'],
  Achilleus: ['Achilles'], Hektor: ['Hector'], Herakles: ['Heracles'], Iason: ['Jason'], Menelaos: ['Menelaus'],
  Priamos: ['Priam'], Helene: ['Helen', 'Helena'], Telemachos: ['Telemachus'], Medousa: ['Medusa'], Kyklops: ['Cyclops'],
  Minotauros: ['Minotaur'], Pegasos: ['Pegasus'], Sokrates: ['Socrates'], Platon: ['Plato'], Aristoteles: ['Aristotle'],
  Perikles: ['Pericles'], Themistokles: ['Themistocles'], Dareios: ['Darius'], Homeros: ['Homer'], Herodotos: ['Herodotus'],
  Sophokles: ['Sophocles'], Alexandros: ['Alexander'], Philippos: ['Philip'], Sparte: ['Sparta'], Korinthos: ['Corinth'],
  Thebai: ['Thebes', 'Thebae'], Delphoi: ['Delphi'], Olympos: ['Olympus'], Troia: ['Troy'], Krete: ['Crete'], Ithake: ['Ithaca'],
  Mykenai: ['Mycenae'], Athenai: ['Athens'], Rhodos: ['Rhodes'], Aigyptos: ['Egypt'], Makedonia: ['Macedonia', 'Macedon'],
  Thermopylai: ['Thermopylae']
};

/* ---------------- SENSE: which words make sense together in made-up sentences ----------------
   Used by the "Serious / Silly / Both" sentence setting (see greek-core.js).
   Extra noun kinds on top of 'k' above: c a place that can be captured, saved or
   harmed (city, country, island, camp, house); g a group of people (army, people).
   Verbs: 'kinds that make sense | kinds that are borderline', and nouns that never
   make sense with the verb (no). A silly sentence uses an object that is neither
   sensible nor borderline ("the soldier writes the horse"); '*' means the verb
   suits too much to be made silly ("have", "find").                              */
const EXTRA_KIND = { 'γῆ': 'c', 'ἀγορά': 'c', 'οἰκία': 'c', 'χώρα': 'c', 'νῆσος': 'c', 'πόλις': 'c', 'στρατόπεδον': 'c', 'Ἀθῆναι': 'c', 'στρατιά': 'g', 'δῆμος': 'g' };
NOUNS.forEach(n => { n.k = (n.k || '') + (EXTRA_KIND[n.nom] || ''); });
const VERB_SENSE = {
  'ἄγω': ['pag|t'], 'βάλλω': ['pa|gc'], 'γράφω': ['w|n'], 'ἔχω': ['at|*'], 'θεραπεύω': ['pag|ct'], 'κολάζω': ['pg|a'],
  'λαμβάνω': ['pac|tlwg'], 'μένω': ['p|gat'], 'παιδεύω': ['pag|'], 'παύω': ['pg|a'], 'σῴζω': ['pacg|tl'],
  'ἀγγέλλω': ['n|w'], 'βλάπτω': ['pacg|tl'], 'διώκω': ['pag|t'], 'κωλύω': ['pg|a'], 'πείθω': ['pg|'],
  'πέμπω': ['ptwg|a', ['ὕδωρ', 'ὄνομα', 'λόγος']], 'φυλάσσω': ['patlg|w'], 'ἀποκτείνω': ['pa|g'], 'εὑρίσκω': ['patlg|*'],
  'κελεύω': ['pg|a'], 'κρύπτω': ['tw|a', ['ὕδωρ', 'ὄνομα', 'λόγος']], 'λείπω': ['plg|*'], 'παρασκευάζω': ['tg|', ['χρυσός']]
};
VERBS.forEach(v => { const x = VERB_SENSE[v.lemma]; if (!x) return; const [o, m] = x[0].split('|'); v.obj = o; v.meh = m || ''; v.no = x[1] || []; });
/* adjectives: kinds of noun they suit, or particular nouns ('=' first) */
const ADJ_FIT = {
  'ἀγαθός': 'patlw', 'δεινός': 'pa', 'κακός': 'pa', 'καλός': 'patlw', 'μικρός': 'patl', 'μῶρος': 'p', 'σοφός': 'p', 'φίλιος': 'p',
  'ἀνδρεῖος': 'p', 'δίκαιος': 'p', 'μακρός': '=ὁδός,ἐπιστολή,λόγος,ποταμός,βίβλος', 'χαλεπός': '=ὁδός,ἐπιστολή,βίβλος,λόγος',
  'αἰσχρός': 'pw', 'ἐλεύθερος': 'p', 'ἕτοιμος': 'p', 'πλούσιος': 'p', 'χρήσιμος': 'atw'
};
ADJECTIVES.forEach(a => { a.fit = ADJ_FIT[a.lemma] || ''; });

root.GREEK_DATA = { VERBS, IRREG, NOUNS, ADJECTIVES, OTHER, GCSE_WORDS, PREPS, PRONOUNS, NUMBERS, DERIVATIVES, NAMES, ENGLISH_NAMES };
})(typeof window !== 'undefined' ? window : globalThis);
