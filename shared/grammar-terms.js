/* =====================================================================
   GRAMMAR TERMS for the Grammar Trainer's "Grammar terms" activity.
   TERMS.latin and TERMS.greek: { t: term, d: definition, f: family, from: level }
     family: terms in the same family are offered as the wrong answers
             (a case for a case, a tense for a tense), so that the wrong
             answers are the ones pupils really mix up.
     from:   the level at which pupils need the term (the level ids of
             latin-core.js and greek-core.js).
   SPOT.latin / SPOT.greek / SPOT.english: sentences with each word's part
     of speech (and job in the sentence), for "Which word is the adverb?"
     Tags: n noun, v verb, adj adjective, adv adverb, conj conjunction,
     prep preposition, pron pronoun, art article; with a job after a colon:
     subj subject, obj object, io indirect object. '-' = never asked about.
   To add a term, add a line to the right list.
   ===================================================================== */
(function (root) {
'use strict';
const T = (t, f, from, d) => ({ t, f, from, d });

const LATIN = [
  /* word classes */
  T('noun', 'class', 'y5', 'A word that names a person, place, thing or idea, e.g. puella (girl), villa (house).'),
  T('verb', 'class', 'y5', 'A word for an action or a state: what someone does or is, e.g. ambulat (he walks), est (he is).'),
  T('adjective', 'class', 'y5', 'A word that describes a noun, e.g. magnus (big), laetus (happy).'),
  T('adverb', 'class', 'y5', 'A word that tells you more about a verb: how, when or where something happens, e.g. celeriter (quickly), saepe (often).'),
  T('conjunction', 'class', 'y5', 'A joining word that links words or clauses, e.g. et (and), sed (but), quod (because).'),
  T('preposition', 'class', 'y6', 'A word put in front of a noun or pronoun to show place, direction or time, e.g. in (in), ad (to, towards).'),
  T('pronoun', 'class', 'y6', 'A word that stands in place of a noun, e.g. ego (I), tu (you), is (he).'),
  /* jobs in the sentence */
  T('subject', 'role', 'y5', 'The person or thing doing the action of the verb. In Latin it is in the nominative case.'),
  T('object', 'role', 'y5', 'The person or thing that the action of the verb is done to. In Latin it is in the accusative case.'),
  T('indirect object', 'role', 'y6', 'The person to whom something is given, shown or said. In Latin it is in the dative case, e.g. puellae donum dat (he gives a gift to the girl).'),
  /* cases */
  T('case', 'nounbits', 'y5', 'The form of a noun, pronoun or adjective that shows its job in the sentence, e.g. the nominative for the subject.'),
  T('nominative', 'case', 'y5', 'The case of the subject of the verb, e.g. puella in puella cantat (the girl sings).'),
  T('accusative', 'case', 'y5', 'The case of the object of the verb. It is also used after some prepositions, e.g. ad, per, trans.'),
  T('genitive', 'case', 'y6', 'The case meaning “of”, often showing who owns something, e.g. villa puellae (the house of the girl, the girl’s house).'),
  T('dative', 'case', 'y6', 'The case meaning “to” or “for”, used for the indirect object, e.g. puellae (to or for the girl).'),
  T('ablative', 'case', 'y6', 'The case meaning “by”, “with” or “from”. It is also used after some prepositions, e.g. in (in, on), cum (with), e / ex (out of).'),
  T('vocative', 'case', 'y6', 'The case used when speaking to someone directly, e.g. Marce! (Marcus!), domine! (master!).'),
  /* number, gender and the rest */
  T('singular', 'number', 'y5', 'Meaning just one person or thing, e.g. puella (girl), portat (he carries).'),
  T('plural', 'number', 'y5', 'Meaning more than one person or thing, e.g. puellae (girls), portant (they carry).'),
  T('declension', 'nounbits', 'y5', 'A group of nouns that share the same pattern of endings, e.g. the 1st declension (puella) and the 2nd declension (servus).'),
  T('ending', 'nounbits', 'y5', 'The last letters of a word, which change to show its job: the case and number of a noun, or the person, number and tense of a verb.'),
  T('stem', 'nounbits', 'y5', 'The part of a word that stays the same while the endings change, e.g. port- in porto, portas, portat.'),
  T('gender', 'nounbits', 'y6', 'Whether a noun is masculine, feminine or neuter. An adjective changes its endings to match it.'),
  T('agreement', 'nounbits', 'y6', 'When an adjective matches the noun it describes in case, number and gender, e.g. puellam laetam (the happy girl, accusative).'),
  T('derivative', 'other', 'y5', 'An English word that comes from a Latin word, e.g. aquarium from aqua (water).'),
  /* verbs */
  T('person', 'verbbits', 'y5', 'Who is doing the action: the 1st person is I or we, the 2nd person is you, and the 3rd person is he, she, it or they.'),
  T('tense', 'verbbits', 'y5', 'The form of a verb that shows when the action happens: in the past, present or future.'),
  T('conjugation', 'verbbits', 'y5', 'A group of verbs that share the same pattern of endings, e.g. the 1st conjugation (porto) and the 2nd conjugation (moneo).'),
  T('irregular verb', 'verbbits', 'y5', 'A verb that does not follow the usual patterns, e.g. sum (I am), possum (I am able), eo (I go).'),
  T('present tense', 'tense', 'y5', 'The tense for what is happening now, e.g. portat (he carries, he is carrying).'),
  T('infinitive', 'mood', 'y6', 'The “to …” form of a verb, e.g. portare (to carry), esse (to be).'),
  T('imperative', 'mood', 'y6', 'The form of a verb that gives an order, e.g. porta! (carry!, to one person), portate! (carry!, to more than one).'),
  T('imperfect tense', 'tense', 'ce1', 'A past tense for something that was going on, kept happening or used to happen, e.g. portabat (he was carrying, he used to carry).'),
  T('perfect tense', 'tense', 'ce1', 'A past tense for a single, completed action, e.g. portavit (he carried, he has carried).'),
  T('principal parts', 'verbbits', 'ce1', 'The forms of a verb from which all its other forms are made, e.g. porto, portare, portavi, portatum.'),
  T('parse', 'other', 'ce1', 'To describe a word fully: for a verb its person, number, tense, mood and voice and the verb it comes from; for a noun its case, number and gender.'),
  T('transitive verb', 'verbbits', 'ce1', 'A verb that takes a direct object, e.g. porto (I carry something).'),
  T('intransitive verb', 'verbbits', 'ce1', 'A verb that does not take a direct object, e.g. ambulo (I walk), dormio (I sleep).'),
  T('future tense', 'tense', 'ce2', 'The tense for what will happen, e.g. portabit (he will carry).'),
  T('pluperfect tense', 'tense', 'ce2', 'A past tense for something that had already happened before another past event, e.g. portaverat (he had carried).'),
  T('comparative', 'compare', 'ce2', 'The form of an adjective or adverb meaning “more …” or “…er”, e.g. altior (higher), fortior (braver).'),
  T('superlative', 'compare', 'ce2', 'The form of an adjective or adverb meaning “most …”, “…est” or “very …”, e.g. altissimus (highest, very high).'),
  T('clause', 'clause', 'ce2', 'A group of words that contains a verb.'),
  T('main clause', 'clause', 'ce2', 'A clause that makes sense on its own, e.g. “the slave ran away” in “When he saw his master, the slave ran away”.'),
  T('subordinate clause', 'clause', 'ce2', 'A clause that depends on the main clause and does not make sense on its own, e.g. one starting “because …” or “when …”.'),
  T('active', 'voice', 'ce3', 'The form of a verb in which the subject does the action, e.g. servus portat (the slave carries).'),
  T('passive', 'voice', 'ce3', 'The form of a verb in which the subject has the action done to it, e.g. servus portatur (the slave is carried).'),
  T('voice', 'verbbits', 'ce3', 'Whether a verb is active (the subject does the action) or passive (the action is done to the subject).'),
  T('mood', 'verbbits', 'ce3', 'The form of a verb that shows how it is used: the indicative states facts, the imperative gives orders and the subjunctive is used in certain clauses.'),
  T('indicative', 'mood', 'ce3', 'The ordinary mood of a verb, used to state facts and ask direct questions, e.g. portat (he carries).'),
  T('subjunctive', 'mood', 'ce3', 'A mood of the verb used in certain clauses, such as purpose clauses and indirect commands, e.g. portaret.'),
  T('participle', 'mood', 'ce3', 'An adjective made from a verb, e.g. portans (carrying), portatus (having been carried).'),
  T('relative pronoun', 'clause', 'ce3', 'A pronoun such as qui, quae, quod (who, which) that begins a relative clause and refers back to a noun.'),
  T('antecedent', 'clause', 'ce3', 'The noun that a relative pronoun refers back to, e.g. puella in puella quam vidi (the girl whom I saw).'),
  T('purpose clause', 'construction', 'ce3', 'A clause saying why something is done, using ut (or ne) and the subjunctive: “in order to …”.'),
  T('indirect command', 'construction', 'ce3', 'A reported order or request, using ut (or ne) and the subjunctive after verbs such as impero and rogo, e.g. “he ordered them to run”.'),
  T('deponent verb', 'verbbits', 'sch', 'A verb that is passive in form but active in meaning, e.g. conor (I try), sequor (I follow).'),
  T('ablative absolute', 'construction', 'sch', 'A noun and a participle in the ablative, standing apart from the rest of the sentence, e.g. urbe capta (when the city had been captured).'),
  T('indirect statement', 'construction', 'sch', 'A reported statement: in Latin, an accusative and an infinitive after a verb of saying, thinking or knowing, e.g. dicit puellam cantare (he says that the girl is singing).'),
  T('cum clause', 'construction', 'sch', 'A clause beginning with cum and using the subjunctive, meaning “when”, “since” or “although”.'),
  T('indirect question', 'construction', 'gcse', 'A reported question, using a question word and the subjunctive, e.g. rogat cur venias (he asks why you are coming).'),
  T('result clause', 'construction', 'gcse', 'A clause saying what happened as a result, after tam, tantus or ita, using ut and the subjunctive: “so … that …”.'),
  T('gerundive', 'mood', 'gcse', 'An adjective made from a verb meaning “needing to be …”, used with sum to show what must be done, e.g. puella laudanda est (the girl must be praised).')
];

const GREEK = [
  T('noun', 'class', 'l1', 'A word that names a person, place, thing or idea, e.g. λόγος (word), οἰκία (house).'),
  T('verb', 'class', 'l1', 'A word for an action or a state: what someone does or is, e.g. λύω (I free), εἰμί (I am).'),
  T('adjective', 'class', 'l1', 'A word that describes a noun, e.g. καλός (beautiful), σοφός (wise).'),
  T('adverb', 'class', 'l1', 'A word that tells you more about a verb: how, when or where something happens, e.g. εὖ (well), νῦν (now).'),
  T('conjunction', 'class', 'l1', 'A joining word that links words or clauses, e.g. καί (and), ἀλλά (but).'),
  T('preposition', 'class', 'l1', 'A word put in front of a noun to show place, direction or time, e.g. ἐν (in), εἰς (into).'),
  T('article', 'class', 'l1', 'The word for “the”: ὁ, ἡ, τό. It changes to match its noun in case, number and gender. Latin has no article.'),
  T('pronoun', 'class', 'l2', 'A word that stands in place of a noun, e.g. ἐγώ (I), σύ (you), αὐτόν (him).'),
  T('particle', 'class', 'l2', 'A little word that links sentences or adds emphasis, often second word in its sentence, e.g. γάρ (for), δέ (and, but), οὖν (therefore).'),
  T('subject', 'role', 'l1', 'The person or thing doing the action of the verb. In Greek it is in the nominative case.'),
  T('object', 'role', 'l1', 'The person or thing that the action of the verb is done to. In Greek it is in the accusative case.'),
  T('indirect object', 'role', 'l1', 'The person to whom something is given, shown or said. In Greek it is in the dative case, e.g. τῷ θεῷ (to the god).'),
  T('case', 'nounbits', 'l1', 'The form of a noun, pronoun, adjective or article that shows its job in the sentence, e.g. the nominative for the subject.'),
  T('nominative', 'case', 'l1', 'The case of the subject of the verb, e.g. ὁ δοῦλος in ὁ δοῦλος τρέχει (the slave runs).'),
  T('vocative', 'case', 'l1', 'The case used when speaking to someone directly, often after ὦ, e.g. ὦ δοῦλε (O slave).'),
  T('accusative', 'case', 'l1', 'The case of the object of the verb. It is also used after some prepositions, e.g. εἰς (into), πρός (towards).'),
  T('genitive', 'case', 'l1', 'The case meaning “of”, often showing who owns something. It is also used after some prepositions, e.g. ἀπό (from), ἐκ (out of).'),
  T('dative', 'case', 'l1', 'The case meaning “to” or “for”, used for the indirect object; it can also mean “with” or “by”, and is used after ἐν (in).'),
  T('singular', 'number', 'l1', 'Meaning just one person or thing, e.g. ὁ ἵππος (the horse), λύει (he frees).'),
  T('plural', 'number', 'l1', 'Meaning more than one person or thing, e.g. οἱ ἵπποι (the horses), λύουσι (they free).'),
  T('declension', 'nounbits', 'l1', 'A group of nouns that share the same pattern of endings, e.g. the 1st declension (τιμή) and the 2nd declension (λόγος).'),
  T('gender', 'nounbits', 'l1', 'Whether a noun is masculine, feminine or neuter. The article and adjectives change to match it.'),
  T('agreement', 'nounbits', 'l1', 'When an adjective or the article matches its noun in case, number and gender, e.g. τὸν καλὸν ἵππον.'),
  T('stem', 'nounbits', 'l1', 'The part of a word that stays the same while the endings change, e.g. λυ- in λύω, λύεις, λύει.'),
  T('ending', 'nounbits', 'l1', 'The last letters of a word, which change to show its job: the case and number of a noun, or the person, number and tense of a verb.'),
  T('person', 'verbbits', 'l1', 'Who is doing the action: the 1st person is I or we, the 2nd person is you, and the 3rd person is he, she, it or they.'),
  T('tense', 'verbbits', 'l1', 'The form of a verb that shows when the action happens: in the past, present or future.'),
  T('present tense', 'tense', 'l1', 'The tense for what is happening now, e.g. λύει (he frees, he is freeing).'),
  T('imperfect tense', 'tense', 'l1', 'A past tense for something that was going on, kept happening or used to happen, e.g. ἔλυε (he was freeing).'),
  T('future tense', 'tense', 'l1', 'The tense for what will happen, e.g. λύσει (he will free).'),
  T('aorist tense', 'tense', 'l2', 'A past tense for a single, completed action, e.g. ἔλυσε (he freed).'),
  T('augment', 'verbbits', 'l1', 'The ἐ- (or a lengthened first vowel) added to the front of a verb in the past tenses, e.g. ἔλυον, ἤκουον.'),
  T('imperative', 'mood', 'l1', 'The form of a verb that gives an order, e.g. λῦε (free!, to one person), λύετε (free!, to more than one).'),
  T('infinitive', 'mood', 'l2', 'The “to …” form of a verb, e.g. λύειν (to free), εἶναι (to be).'),
  T('principal parts', 'verbbits', 'l2', 'The forms of a verb from which its other forms are made, e.g. λύω, λύσω, ἔλυσα.'),
  T('rough breathing', 'writing', 'l1', 'The mark ῾ over a vowel (or ρ) at the start of a word, which adds an “h” sound, e.g. ἡμέρα (hēmera).'),
  T('smooth breathing', 'writing', 'l1', 'The mark ᾿ over a vowel at the start of a word, which shows there is no “h” sound, e.g. ἀγορά (agora).'),
  T('iota subscript', 'writing', 'l1', 'A small ι written under α, η or ω, e.g. τῷ, τῇ. It is not pronounced.'),
  T('accent', 'writing', 'l1', 'A mark showing which syllable is stressed or pitched: acute ´, grave ` or circumflex ῀.'),
  T('transliteration', 'writing', 'l1', 'Writing a Greek word in English letters, e.g. λόγος as logos.'),
  T('derivative', 'writing', 'l1', 'An English word that comes from a Greek word, e.g. telephone from φωνή (voice).'),
  T('dative of possession', 'construction', 'l1', 'Using the dative to show who has something, with the verb “to be”, e.g. ἔστι μοι ἵππος (I have a horse; literally “there is a horse to me”).'),
  T('comparative', 'compare', 'l2', 'The form of an adjective meaning “more …” or “…er”, e.g. σοφώτερος (wiser).'),
  T('superlative', 'compare', 'l2', 'The form of an adjective meaning “most …”, “…est” or “very …”, e.g. σοφώτατος (wisest, very wise).'),
  T('genitive of comparison', 'construction', 'l2', 'Using the genitive to mean “than”, instead of ἤ, e.g. σοφώτερος τοῦ δεσπότου (wiser than the master).'),
  T('enclitic', 'writing', 'l2', 'A short word that leans on the word before it and often gives its accent to it, e.g. τις (someone), ἐστί (is).'),
  T('middle voice', 'verbbits', 'gcse', 'A form of the verb in which the subject does the action for itself or to itself, e.g. λύομαι (I free for myself, I ransom).')
];

/* ---- sentences for "Which word is the …?" ---- */
const S = (text, tags, en, from) => ({ words: text.split(' '), tags: tags.split(' '), en, from });
const SPOT_LATIN = [
  S('puella laeta servum saepe vocat.', 'n:subj adj n:obj adv v', 'The happy girl often calls the slave.', 'y5'),
  S('magister pueros malos non laudat.', 'n:subj n:obj adj adv v', 'The teacher does not praise the bad boys.', 'y5'),
  S('subito servus gladium magnum capit.', 'adv n:subj n:obj adj v', 'Suddenly the slave takes the big sword.', 'y5'),
  S('nautae fessi aquam bibunt sed cibum non habent.', 'n:subj adj n:obj v conj n:obj adv v', 'The tired sailors drink water but do not have food.', 'y5'),
  S('dominus et servi in agro diu laborant.', 'n:subj conj n:subj prep n adv v', 'The master and the slaves work in the field for a long time.', 'y6'),
  S('regina multa dona feminis dat.', 'n:subj adj n:obj n:io v', 'The queen gives many gifts to the women.', 'y6'),
  S('pueri in silva ludunt quod laeti sunt.', 'n:subj prep n v conj adj v', 'The boys play in the wood because they are happy.', 'y6'),
  S('ego epistulam tibi celeriter scribo.', 'pron:subj n:obj pron:io adv v', 'I quickly write a letter to you.', 'y6')
];
const SPOT_GREEK = [
  S('ὁ ἀγαθὸς δοῦλος τὸν ἵππον ἄγει.', 'art adj n:subj art n:obj v', 'The good slave leads the horse.', 'l1'),
  S('ὁ στρατηγὸς εὐθὺς τοὺς πολεμίους διώκει.', 'art n:subj adv art n:obj v', 'The general at once pursues the enemy.', 'l1'),
  S('οἱ ναῦται ἐκ τῆς θαλάσσης φεύγουσιν.', 'art n:subj prep art n v', 'The sailors flee out of the sea.', 'l1'),
  S('ὁ ποιητὴς καλὴν ἐπιστολὴν γράφει.', 'art n:subj adj n:obj v', 'The poet writes a fine letter.', 'l1'),
  S('ὁ δεσπότης τοὺς δούλους κολάζει ἀλλὰ τοὺς ἵππους οὐ κολάζει.', 'art n:subj art n:obj v conj art n:obj adv v', 'The master punishes the slaves but does not punish the horses.', 'l1'),
  S('οἱ πολῖται δῶρα τῷ θεῷ πέμπουσιν.', 'art n:subj n:obj art n:io v', 'The citizens send gifts to the god.', 'l1'),
  S('ἐν τῇ ἀγορᾷ ὁ κριτὴς νῦν λέγει.', 'prep art n art n:subj adv v', 'The judge is now speaking in the market place.', 'l1')
];
const SPOT_ENGLISH = [
  S('The brave soldier quickly crossed the river.', '- adj n:subj adv v - n:obj', '', 'y5'),
  S('Suddenly a huge wave hit the ship.', 'adv - adj n:subj v - n:obj', '', 'y5'),
  S('The angry farmer shouted at the slaves because they were lazy.', '- adj n:subj v prep - n conj pron v adj', '', 'y5'),
  S('My sister and I walked slowly to the forum.', '- n:subj conj pron:subj v adv prep - n', '', 'y6'),
  S('She often gives the girls small gifts.', 'pron:subj adv v - n:io adj n:obj', '', 'y6')
];
const TAG_NAME = { n: 'noun', v: 'verb', adj: 'adjective', adv: 'adverb', conj: 'conjunction', prep: 'preposition', pron: 'pronoun', art: 'article' };
const ROLE_NAME = { subj: 'subject', obj: 'object', io: 'indirect object' };

root.GrammarTerms = { latin: LATIN, greek: GREEK, spot: { latin: SPOT_LATIN, greek: SPOT_GREEK, english: SPOT_ENGLISH }, TAG_NAME, ROLE_NAME };
})(window);
