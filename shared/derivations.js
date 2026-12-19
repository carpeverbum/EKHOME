/* =====================================================================
   DERIVATIONS: English words from Latin and Greek roots, with TYPED answers.
   Shared by the Derivatives page, the Daily Challenge and any game that asks
   about derivations, on both sites. Load it after latin-core.js (or
   greek-core.js) and ui.js:
     <script src="../shared/derivations.js"></script>        (Latin pages)
     <script src="../../shared/derivations.js"></script>     (Greek pages)

   Marking is tolerant:
   - any English word on the root's list counts, in any ordinary form
     (plurals, -ed, -ing, -ly) and in British or American spelling;
   - a word that is not on the list but plainly contains the root (e.g.
     "aquaplaning" for aqua) is not marked wrong: it is shown as "check with
     your teacher" and listed at the end;
   - a word that comes from a different root on the list gets a helpful
     message ("vision comes from video, not audio").

   To add words: add them to the root's row below (root | stems | words).
   Stems are the English spellings of the root (4+ letters are used for the
   "check with your teacher" match).
   ===================================================================== */
(function (root) {
'use strict';
const GREEK = /\/greek\//.test(location.pathname);
const LC = root.LC;

const EXTRA_LATIN = `
aqua|aqu|aquamarine, aqualung, aquaplane, aquifer, aqueous, subaqua
amo|amor amat amic amia|amour, amateurish, enamoured, amorously
porto|port|portability, transportation, export, import, report, support, deport, porterage, portfolio, importer, exporter, deportation
voco|voc vok|vocalist, vocabulary, provoke, revoke, evoke, invocation, advocate, convocation, equivocal, vocative, vociferous, irrevocable, provocation, provocative
laudo|laud plaud plaus|laudatory, applause, plaudits, lauded
specto|spect spic|inspector, inspection, spectacles, spectacular, respect, prospect, suspect, perspective, retrospect, introspection, circumspect, spectre, expect, aspect, speculate, conspicuous
paro|par pair|preparation, preparatory, reparation, apparatus, separate, irreparable
navigo|navig|navigator, navigable, circumnavigate
pugno|pugn|pugnacity, repugnance, impugn
habito|habit|habitable, uninhabited, inhabitant, habitation, cohabit
clamo|clam claim|exclamation, proclamation, acclaim, claim, reclaim, declaim
laboro|labor labour|labourer, collaborate, collaboration, elaborate, belabour
ambulo|ambul|amble, ambulatory, preamble, somnambulist
canto|cant chant|enchant, enchantment, cantata, canticle, descant, recant, cantor, chanting
do|don dat|donation, condone, date, data, pardon, donative
sto|sta|stable, stability, statue, status, stature, static, stance, constant, distant, obstacle, circumstance, instant, substance, statuesque, stationery, establish
supero|super|superiority, insurmountable
rogo|rog|arrogant, arrogance, prerogative, derogatory, abrogate, surrogate, interrogative, interrogator
aedifico|edific edif|edification, edifying
video|vid vis|visual, visit, visitor, revise, revision, supervise, television, evident, evidence, provide, invisible, vista, visage, visionary, envisage, advise, improvise, providence
audio|audi audit|auditorium, audition, auditor, audibly, inaudible, audiobook
dormio|dorm|dormouse, dormancy
venio|ven vent|venue, event, intervene, prevent, convent, invent, invention, adventure, circumvent, avenue, souvenir, revenue, convenient, intervention
capio|capt cap ceiv cept cip|captivity, captor, capacity, accept, except, receive, perceive, deceive, conceive, reception, recipient, participate, intercept, susceptible, capacious, incapable
facio|fac fact fic fect|faction, factor, facile, facsimile, manufacturer, benefactor, artefact, effect, affect, perfect, infect, defect, efficient, sufficient, artificial, fiction, office, factual, malefactor
iacio|ject jac|ejection, projector, injection, reject, subject, object, interject, dejected, trajectory, conjecture, adjective, abject
cupio|cup|Cupid, concupiscence
dico|dic dict|dictator, diction, contradict, verdict, indicate, edict, benediction, valediction, addict, dedicate, predicament, dictum, jurisdiction, indictment, prediction, vindictive
duco|duc duct|conductor, deduce, educate, education, introduce, produce, reduce, seduce, abduct, product, deduct, viaduct, ductile, induction, duke, duct, reproduce
mitto|miss mit|admit, commit, emit, omit, permit, submit, remit, dismiss, emission, commission, missionary, permission, transmission, intermittent, mission, missive, remittance
scribo|scrib script|describe, inscribe, prescribe, subscribe, transcribe, scripture, manuscript, postscript, description, prescription, subscription, nondescript, scribble, transcript, conscript
lego|leg lect|legibility, illegible, lectern, lecturer, collect, select, elect, neglect, intellect, legendary, legion, eligible
rego|reg rect|regulation, regent, regime, regiment, region, rector, correct, direct, erect, rectangle, rectify, regular, irregular
pono|pon pos posit|positive, deposit, opponent, exponent, proponent, compose, oppose, propose, suppose, impose, expose, dispose, compost, composite, proposition, deposition, preposition, postpone
curro|curr curs cour|currency, curriculum, cursor, cursory, recur, occur, occurrence, concur, incur, excursion, incursion, precursor, course, courier, concourse
ludo|lud lus|delude, delusion, illusion, allude, allusion, elude, elusive, interlude, collude, ludicrously
bibo|bib|bibulous, imbibing
consumo|consum sumpt|consumer, consumable, consumption, consumerism
timeo|tim|timidity, timorously, intimidate
teneo|ten tain tin|tenacity, tenet, tenure, tenor, tenement, untenable, detain, obtain, contain, maintain, sustain, abstain, attain, retention, detention, content, continent, continue, pertinent, lieutenant
moveo|mov mot mob|movement, motive, motor, emotion, promote, promotion, remove, removal, demote, locomotion, mobility, momentum, commotion, automobile, immovable
deleo|del|deletion, indelibly
terreo|terr|terrific, terrifying, terrorist, terrorise, deter, deterrent
moneo|mon|monument, admonition, premonition, monitoring, summon
habeo|hab hib|habitual, exhibit, prohibit, inhibit, prohibition, exhibition
maneo|man|remainder, permanence, manse, immanent, remnant
respondeo|respon spons|responsive, responsible, responsibility, correspond, correspondence, sponsor
rideo|rid ris|ridicule, derision, derisive, derisory, risible, ridiculously
iubeo|iuss juss|jussive
femina|femin|femininity, feminist, effeminate
filia|fili|filial, affiliation
regina|reg|regal, regalia, reign, regency, regent, regina
nauta|naut|nautically, aeronaut, cosmonaut, Argonaut
agricola|agricol cult agri|agriculturalist, agrarian
terra|terr|terrace, terracotta, terrier, Mediterranean, extraterrestrial, subterranean, territorial, inter, interment, terrarium, terrain
via|via vi voy|deviation, devious, obvious, viable, trivial, convoy, voyage, envoy
villa|vill|villager, villain
silva|silv sylv|sylvan, silviculture, Sylvia
insula|insul isl|insulation, insulator, insularity, peninsular, isolate, isle
epistula|epist|epistolary
servus|serv|service, servitude, servility, serf, servant, servile
dominus|domin|domination, dominant, domineering, dominion, dominate, predominant, condominium, Dominic, domino
amicus|amic amia|amicably, amiable, amity, amiability
filius|fili|filial, affiliate
puer|puer|puerility
magister|magist|magisterial, magistracy, master, mastery, mistress
vir|vir|virility, virtuous, virtue, triumvirate, decemvir
equus|equ|equestrian, equine, equestrianism
ager|agr|agrarian, agriculture, agricultural, peregrine, pilgrim
deus|dei div|deification, deist, deism, divine, divinity
gladius|gladi|gladiatorial, gladiolus, gladioli
murus|mur|mural, murals, intramural, extramural, immure
bellum|bell|belligerence, bellicose, rebellion, rebellious, antebellum
templum|templ|temples, templar
verbum|verb|verbatim, proverb, adverb, verbosity, verbiage, verbalise
donum|don|donor, donate, donation, condone
vinum|vin|vintage, vintner, viniculture, vinous
patria|patri|patriotism, compatriot, expatriate, repatriate
pecunia|pecuni|pecuniary, impecunious
poeta|poe|poem, poetic, poetical, poetess
ira|ir|irascible, ire
iratus|irat|irate, irately
liber|libr|librarian, libretto, libraries
locus|loc|locality, locate, allocate, dislocate, relocate, locomotion, location, locale, lieu
caelum|cael celest|celestial
periculum|peri peril|imperil, perilously
scutum|scut|escutcheon, scutage
aurum|aur|aureole, auriferous, aureate
ventus|vent|ventilation, ventilator, vent
captivus|captiv|captive, captivity, captivate, captivating
nuntius|nunci nounc|announcement, pronouncement, denounce, enunciate, renounce, pronunciation, annunciation, nuncio
socius|soci|sociable, socialise, sociology, association, dissociate, socialist
consilium|consil counsel|counsellor, counsel, counselling
rex|reg|regal, regicide, regalia, reign, regent
miles|milit|military, militia, militant, militarism, militaristic
pater|pater patr|paternal, paternity, patriarch, patron, patronise, patrician, paternalism
mater|mater matr|maternal, maternity, matron, matriarch, matrimony, matrix, matriculate
frater|frater fratr|fraternal, fraternity, fraternise, fratricide, friar
soror|soror|sorority, sororal
homo|hom|homicide, homicidal, human, humane, humanity, hominid
uxor|uxor|uxorious, uxoricide
senex|sen|senile, senior, seniority, senility, senate, senator
iuvenis|juven iuven|juvenile, juvenility, rejuvenate
civis|civ|civil, civic, civilian, civilisation, civility, civilise, city
navis|nav|naval, navy, navigate, navigation, nave
urbs|urb|urban, suburb, suburban, urbane, urbanisation, conurbation
mons|mon mount|mountain, mount, mountainous, mountaineer, promontory, surmount, insurmountable, paramount, amount
pars|part|part, particle, partial, partition, particular, participate, depart, department, apartment, partner, party, parcel, portion
corpus|corp|corpse, corporal, corpulent, corporation, incorporate, corps, corpuscle, corporeal
nomen|nom nomin|nominate, nomination, nominal, nominee, nominative, denomination, noun, pronoun, ignominy
flumen|flum|flume
vulnus|vulner|vulnerable, invulnerable, vulnerability
iter|iter itin|itinerary, itinerant
mare|mar|marine, mariner, maritime, submarine, ultramarine, aquamarine, marina
vox|voc voic|vocal, voice, vocalise, vociferous, vowel
lux|luc lum|lucid, elucidate, lucidity, translucent, Lucifer, luminous, illuminate
mors|mort|mortal, mortality, immortal, immortality, mortuary, mortician, mortify, mortgage
virtus|virtu|virtue, virtuous, virtuoso, virtual
dux|duc duk|duke, duchess, duchy, conduct, ducal
clamor|clam|clamour, clamorous
comes|com count|count, countess, county, concomitant
bonus|bon boun|bonus, bonanza, bounty, bountiful, bonbon
malus|mal|malice, malicious, malevolent, malfunction, malign, malady, malnutrition, maladroit, malefactor, malpractice, dismal, malediction
magnus|magn|magnify, magnitude, magnificent, magnificence, magnate, magnanimous, magnum
multus|mult|multiply, multitude, multiple, multiplication, multimedia, multicoloured, multinational, multilingual, multiplex
novus|nov|novel, novice, novelty, renovate, innovate, innovation, nova, supernova, novella
pulcher|pulchr|pulchritude, pulchritudinous
miser|miser|misery, miserable, miser, miserly, commiserate
clarus|clar|clarity, clarify, clarification, declare, declaration, clarion, claret
altus|alt|altitude, altimeter, exalt, alto, altar
validus|valid|valid, validate, validity, invalid, invalidate
fortis|fort|fortitude, fortify, fort, fortress, fortification, comfort, effort, forte
omnis|omn|omnipotent, omnivore, omnivorous, omnibus, omniscient, omnipresent
crudelis|cruel|cruel, cruelty, cruelly
facilis|facil|facility, facilitate, facile, facilitator
difficilis|difficil difficul|difficult, difficulty, difficulties
nobilis|nobil nobl|noble, nobility, nobleman, ignoble, ennoble
audax|audac|audacious, audacity, audaciously
felix|felic|felicity, felicitous, felicitate, infelicitous, Felix
sapiens|sapi|sapient, sapience, sapiens
longus|long|longitude, elongate, longevity, prolong, longitudinal, oblong
primus|prim|primary, prime, primitive, primate, primer, primeval, primordial, premier, prima donna
semper|semp|sempiternal
bene|ben|benefit, benevolent, benefactor, beneficial, benediction, beneficiary, benign, benevolence
non|non|nonsense, nonstop, nonentity, nonexistent
iterum|iter|reiterate, iterate, iteration, reiteration
et|et|etcetera
trans|trans|transport, transatlantic, transfer, translate, transmit, transparent, transform, transplant, transition, transfusion
contra|contra contro counter|contradict, contrary, contrast, contraception, contraband, controversy, contravene, counteract
per|per|perforate, permeate, perennial, persist, permit, perfect, perfume, pervade, perambulate
sub|sub|submarine, subway, submerge, subtract, subdue, submit, subterranean, subtitle, subordinate, subsoil
super|super sur|superior, supersonic, supermarket, superstar, superhuman, supervise, superlative, superfluous, superintendent, surplus
inter|inter|international, interval, interrupt, intervene, interact, interject, intercept, interlude, interview, interstellar
circum|circum|circumference, circumnavigate, circumstance, circumvent, circumspect, circumscribe, circumlocution
post|post|postpone, postscript, posthumous, postnatal, postgraduate, postwar, posterity, posterior, postmortem
ante|ante anti|antenatal, antecedent, anteroom, antediluvian, antechamber, ante, anterior, antique
pro|pro|proceed, propel, project, progress, protect, provide, promote, produce, pronoun, prolong
unus|un|unit, unite, unicorn, uniform, unison, unique, union, unanimous, unify, universe, unicycle, unilateral
duo|du|duet, dual, duo, duplicate, duplex, duel, double, duplicity, dozen
tres|tri|trio, triple, triangle, trinity, tricycle, trident, triplets, triumvirate, trivial, triennial
quattuor|quart quadr|quartet, quarter, quartile, quadrant, quadrilateral, quadruple, quadruped, quadrangle
quinque|quin|quintet, quintuplets, quintuple, quintessence, quincunx
sex|sext|sextet, sextant, sextuple, sextuplets
septem|sept|September, septet, septuagenarian
octo|oct|October, octagon, octave, octet, octopus, octogenarian
novem|nov|November, novena
decem|dec|December, decimal, decimate, decade, decimetre, decathlon
centum|cent|century, centurion, cent, centipede, centenary, centenarian, centimetre, centennial, percent, percentage
mille|mill|millennium, millipede, mile, million, millimetre, millilitre, millennial, millionaire
manus|man|manual, manuscript, manufacture, manipulate, manacle, manicure, manoeuvre, emancipate, mandate, manage
exercitus|exerc|exercise, exercises
domus|dom|domestic, dome, domicile, domesticate, domesticity
res|re|republic, reality, real, realistic, realise, rebus
dies|di|diary, diurnal, dial, meridian, quotidian, dismal
spes|sper spair|despair, desperate, desperation, desperado, prosper
nox|noct|nocturnal, nocturne, equinox, equinoctial, noctilucent
annus|ann enn|annual, anniversary, annuity, annals, perennial, biennial, centennial, millennium
hora|hor hour|hour, hourly, horoscope
leo|leo leon lion|leonine, Leo, lion
animal|anim|animal, animate, animation, animated
tempestas|tempest|tempest, tempestuous
custos|custod|custody, custodian, custodial
imperator|imper emper|emperor, imperial, imperative, imperious, empire, imperialism
princeps|princ|prince, principal, principle, princess, principality
gens|gen gent|gentle, genteel, gentile, gentility, gentry, gentleman, genus, gender
opus|oper|opera, operate, operation, operator, operative, cooperate, opus, operetta
sequor|sequ secut|sequel, sequence, consequence, consecutive, subsequent, sequential, persecute, prosecute, execute, obsequious, consequently
loquor|loqu locut|loquacious, eloquent, eloquence, colloquial, soliloquy, ventriloquist, elocution, circumlocution, interlocutor
patior|pati pass|patient, patience, impatient, passion, passive, passionate, compassion, compatible
morior|mor mort|moribund, mortal, mortality, immortal
egredior|egress gress|egress
ingredior|ingredi gress|ingredient, ingress
progredior|progress gress|progress, progression, progressive, regress, transgress, aggressive, digress
`;
const EXTRA_GREEK = `
ἄγω|agog|synagogue, demagogue, pedagogue, pedagogy, demagogy, pedagogical
βάλλω|ball bol blem|ballistic, ballistics, problem, symbol, emblem, hyperbole, parable, metabolism, diabolical
γράφω|graph gram|graph, graphic, graphics, autograph, paragraph, photograph, geography, biography, calligraphy, telegraph, choreography, graphite, photography, grammar, programme, telegram, diagram, epigram
θεραπεύω|therap|therapy, therapist, therapeutic, physiotherapy, psychotherapy
λαμβάνω|lab lep lem|syllable, epilepsy, epileptic, dilemma
λύω|lys lyt|analysis, paralysis, catalyst, analyse, analytical, electrolysis, paralyse, dialysis, catalytic, analyst
παύω|paus|pause, paused, pausing
ἀγγέλλω|angel|angel, evangelist, angelic, archangel, evangelical, evangelism
πέμπω|pomp|pomp, pompous, pomposity
φυλάσσω|phylac phylax|prophylactic, prophylaxis
γῆ|geo|geography, geology, geometry, geologist, geothermal, geographer, geocentric, apogee, perigee
ἐπιστολή|epist|epistle, epistolary
φωνή|phon|telephone, phonics, symphony, microphone, phone, saxophone, xylophone, megaphone, phonetic, euphony, cacophony, homophone, headphones, gramophone, polyphony
ἀγορά|agora|agoraphobia, agoraphobic, agora
ἡμέρα|hemer|ephemeral, ephemera
θεός|the|theology, atheist, pantheon, enthusiasm, theologian, monotheism, polytheism, atheism, pantheism, theocracy, theist, apotheosis, enthusiast, Theodore, Dorothy
δεσπότης|despot|despot, despotic, despotism
κριτής|crit cri|critic, criticise, criticism, critical, criterion, criteria, hypocrite, hypocrisy, crisis, critique
ναύτης|naut|nautical, astronaut, cosmonaut, Argonaut, aeronaut, nautilus
πολίτης|polit|politics, political, cosmopolitan, politician, polity, politically
Ἀθηναῖος|athen|Athenian, Athens
ἄνθρωπος|anthrop|anthropology, philanthropist, misanthrope, philanthropy, anthropologist, misanthropic, anthropoid, lycanthrope, anthropomorphic
βάρβαροι|barbar|barbarian, barbaric, barbarous, barbarism, barbarity
βίος|bio|biology, biography, antibiotic, biologist, biodiversity, autobiography, biome, biopsy, biochemistry, symbiosis, amphibian, microbe
δῆμος|dem|democracy, epidemic, demography, democrat, democratic, demagogue, pandemic, endemic
ἰατρός|iatr|paediatrician, psychiatrist, geriatric, psychiatry, paediatrics, podiatrist
ἵππος|hipp|hippopotamus, hippodrome, Philip, hippocampus
λόγος|log|logic, dialogue, prologue, monologue, epilogue, catalogue, logical, analogy, apology, eulogy, biology, theology, geology, zoology, logo, anthology, trilogy, terminology
ὁδός|od|exodus, method, episode, odometer, synod, period, anode, cathode, electrode
πολέμιοι|polem|polemic, polemical
ποταμός|potam|hippopotamus, Mesopotamia
χρυσός|chrys|chrysanthemum, chrysalis, chrysolite
δένδρον|dendr|rhododendron, dendrology, dendrite, philodendron
ζῷον|zo|zoo, zoology, zodiac, zoologist, protozoa, zoological
ὅπλα|hopl|hoplite, hoplites
σοφία|soph|philosophy, sophisticated, philosopher, sophistication, sophomore, Sophie, Sophia, theosophy
ποιητής|poe poie|poet, poetry, poetic, poem, onomatopoeia
ἀδελφός|adelph|Philadelphia
ἥλιος|heli|helium, heliocentric, heliotrope, heliograph
θάνατος|thanat than|euthanasia, thanatology
ξένος|xen|xenophobia, xenophobic, xenon, xenophile
στρατηγός|strat|strategy, strategic, strategist, stratagem
ὕπνος|hypn|hypnosis, hypnotise, hypnotic, hypnotist, hypnotism
βίβλος|bibl|Bible, bibliography, biblical, bibliophile
νῆσος|nes|Polynesia, Peloponnese, Indonesia, Micronesia, Melanesia
ἔργον|erg|energy, ergonomic, allergy, ergonomics, energetic, synergy, erg, metallurgy, surgery, liturgy
κακός|cac|cacophony, cacophonous
καλός|cal kal|calligraphy, kaleidoscope, calligrapher, callisthenics
μικρός|micr|microscope, microphone, microbe, microchip, microwave, microcosm, microscopic, micron, microbiology
μῶρος|mor|moron, oxymoron, moronic
σοφός|soph|sophisticated, philosopher, sophist, sophistry, philosophy
δεινός|din|dinosaur, dinosaurs, Dinotherium
μακρός|macr|macron, macrocosm, macroeconomics, macrobiotic
ἀκούω|acou acu|acoustic, acoustics, acoustically
εὑρίσκω|eur heur|eureka, heuristic
κρύπτω|crypt|crypt, cryptic, encrypt, encryption, cryptography, cryptogram, apocrypha, apocryphal, cryptocurrency
λείπω|lip leip ellip|ellipse, eclipse, elliptical, ellipsis
πίπτω|pto|symptom, symptomatic, asymptote
εἰρήνη|iren|Irene, irenic
τιμή|tim|Timothy
πόλεμος|polem|polemic, polemical, polemicist
φόβος|phob|phobia, arachnophobia, claustrophobia, phobic, xenophobia, agoraphobia, hydrophobia, technophobe
χρόνος|chron|chronology, chronic, synchronise, chronicle, chronological, anachronism, chronometer, synchronous
ἆθλον|athl|athlete, athletics, athletic, decathlon, pentathlon, triathlon, biathlon, heptathlon
ἀνήρ|andr|android, polyandry, Andrew, androgynous, philander, philanderer
βασιλεύς|basil|basilica, basil, basilisk
γέρων|ger|geriatric, gerontology, geriatrics
γυνή|gyn|gynaecology, misogynist, misogyny, gynaecologist, androgynous
ἡγεμών|hegemon|hegemony, hegemonic
μήτηρ|metr|metropolis, metropolitan
ναῦς|nau|nausea, nautical, nauseous, nautilus, astronaut, Argonaut
ὄνομα|onym onom|anonymous, synonym, onomatopoeia, antonym, pseudonym, homonym, eponymous, acronym, patronymic
παῖς|paed ped|paediatrician, encyclopaedia, paediatrics, pedagogue, pedagogy, encyclopedia, pediatrician
πατήρ|patr|patriarch, patriot, patriarchy, patronymic, patriotic
πόλις|pol|metropolis, acropolis, police, politics, cosmopolitan, necropolis, megalopolis, policy, political, politician, Minneapolis
σῶμα|som|psychosomatic, chromosome, somatic, ribosome
ὕδωρ|hydr|hydrogen, dehydrate, hydrant, hydraulic, hydroelectric, hydrate, hydrofoil, hydrophobia, dehydration, hydrotherapy, hydra
ἄλλος|all|allergy, allegory, allergic, allegorical
δεύτερος|deuter|Deuteronomy, deuterium
μέγιστος|meg|megaphone, megalith, megabyte, megalomaniac, megastar, megalopolis, omega, megawatt
μόνος|mon|monologue, monopoly, monotonous, monk, monastery, monarch, monotone, monogamy, monolith, monochrome, monocle, monorail, monoplane, monopolise, monosyllable, monotheism
ὀλίγος|olig|oligarchy, oligarch, oligarchic
πλούσιος|plut|plutocrat, plutocracy, Pluto, plutonium
πρῶτος|prot|prototype, protagonist, proton, protocol, protozoa, protoplasm
τρεῖς, τρία|tri|triangle, tripod, trilogy, triathlon, tricycle, trio, triple, trident, trigonometry, triplet, tripartite
αὐτός, -ή, -ό|aut|automatic, autograph, autobiography, automobile, autonomy, autonomous, autocrat, autism, autopsy, autopilot, automaton, autocracy
ἐγώ|ego|ego, egotist, egoism, egotistical, egocentric, egotism, egomaniac
`;
function parseExtra(s) {
  const m = {};
  s.trim().split('\n').forEach(line => { const [k, stems, words] = line.split('|'); m[k.trim()] = { stems: stems.trim().split(/\s+/), words: words.split(',').map(w => w.trim()).filter(Boolean) }; });
  return m;
}
const EXTRA = parseExtra(GREEK ? EXTRA_GREEK : EXTRA_LATIN);


/* ---------------- English words made from more than one Latin or Greek word ----------------
   For "Which Latin word does X come from?", any of the words listed here is right,
   as is any root whose list above contains X. */
const COMPOUND_LATIN = `
aqueduct|aqua duco; viaduct|via duco; agriculture|ager colo; agricultural|ager colo; manuscript|manus scribo; manufacture|manus facio; manufacturer|manus facio;
benefactor|bene facio; benefit|bene facio; beneficial|bene facio; malefactor|malus facio; benevolent|bene volo; malevolent|malus volo; benediction|bene dico; malediction|malus dico;
omnipotent|omnis possum; omnivore|omnis voro; omniscient|omnis scio; omnipresent|omnis sum; circumnavigate|circum navigo; circumference|circum fero; circumscribe|circum scribo;
circumspect|circum specto; circumvent|circum venio; circumlocution|circum loquor; circumstance|circum sto; magnanimous|magnus animus; unanimous|unus animus; magnify|magnus facio;
fortify|fortis facio; clarify|clarus facio; terrify|terreo facio; edifice|aedifico; perennial|per annus; centipede|centum pes; millipede|mille pes; quadruped|quattuor pes;
triumvirate|tres vir; decemvir|decem vir; homicide|homo caedo; regicide|rex caedo; fratricide|frater caedo; uxoricide|uxor caedo; equinox|aequus nox; equinoctial|aequus nox;
soliloquy|solus loquor; transport|trans porto; transmit|trans mitto; postscript|post scribo; submarine|sub mare; suburb|sub urbs; suburban|sub urbs; peninsula|paene insula;
somnambulist|somnus ambulo; perambulate|per ambulo; antenatal|ante nascor; postnatal|post nascor; television|video; supervise|super video; subterranean|sub terra;
extraterrestrial|extra terra; Mediterranean|medius terra; intramural|intra murus; extramural|extra murus; international|inter natio; transatlantic|trans; quintessence|quinque sum;
decimetre|decem; centimetre|centum; millimetre|mille; millennium|mille annus; centennial|centum annus; biennial|bis annus; triennial|tres annus; locomotion|locus moveo;
deify|deus facio; deification|deus facio; armistice|arma sto; nominate|nomen
`;
const COMPOUND_GREEK = `
hippopotamus|ἵππος ποταμός; philosophy|φίλος σοφία; philosopher|φίλος σοφία; biography|βίος γράφω; autobiography|αὐτός βίος γράφω; geography|γῆ γράφω; geographer|γῆ γράφω;
calligraphy|καλός γράφω; calligrapher|καλός γράφω; democracy|δῆμος κράτος; democrat|δῆμος κράτος; democratic|δῆμος κράτος; demagogue|δῆμος ἄγω; demagogy|δῆμος ἄγω;
pedagogue|παῖς ἄγω; pedagogy|παῖς ἄγω; anthropology|ἄνθρωπος λόγος; anthropologist|ἄνθρωπος λόγος; philanthropist|φίλος ἄνθρωπος; philanthropy|φίλος ἄνθρωπος;
misanthrope|ἄνθρωπος; theology|θεός λόγος; theologian|θεός λόγος; biology|βίος λόγος; biologist|βίος λόγος; geology|γῆ λόγος; geologist|γῆ λόγος; zoology|ζῷον λόγος;
zoologist|ζῷον λόγος; zoological|ζῷον λόγος; chronology|χρόνος λόγος; chronological|χρόνος λόγος; monologue|μόνος λόγος; monotheism|μόνος θεός; polytheism|θεός;
xenophobia|ξένος φόβος; xenophobic|ξένος φόβος; agoraphobia|ἀγορά φόβος; agoraphobic|ἀγορά φόβος; hydrophobia|ὕδωρ φόβος; Philadelphia|φίλος ἀδελφός;
microphone|μικρός φωνή; cacophony|κακός φωνή; cacophonous|κακός φωνή; metropolis|μήτηρ πόλις; metropolitan|μήτηρ πόλις; acropolis|ἄκρος πόλις; necropolis|νεκρός πόλις;
megalopolis|μέγας πόλις; cosmopolitan|κόσμος πολίτης; paediatrician|παῖς ἰατρός; paediatrics|παῖς ἰατρός; pediatrician|παῖς ἰατρός; encyclopaedia|παῖς; encyclopedia|παῖς;
dinosaur|δεινός; heliocentric|ἥλιος; geocentric|γῆ; android|ἀνήρ; androgynous|ἀνήρ γυνή; misogynist|γυνή; hippodrome|ἵππος; autograph|αὐτός γράφω; chronometer|χρόνος;
theocracy|θεός κράτος; plutocrat|πλοῦτος κράτος; plutocracy|πλοῦτος κράτος; oligarchy|ὀλίγος ἄρχω; monarch|μόνος ἄρχω; monopoly|μόνος; prototype|πρῶτος; protagonist|πρῶτος ἀγών
`;
const parseCompounds = txt => { const m = {}; txt.trim().split(';').map(x => x.trim()).filter(Boolean).forEach(x => { const [w, r] = x.split('|'); m[w.trim().toLowerCase()] = r.trim().split(/\s+/); }); return m; };
const COMPOUNDS = parseCompounds(GREEK ? COMPOUND_GREEK : COMPOUND_LATIN);

/* ---------------- Latin words made from other Latin words ----------------
   word|the word it comes from. "irate" comes from iratus, which itself comes
   from ira, so a pupil who says irate comes from ira is right too, and "irate"
   counts as an English word from ira. It does not work the other way: "ire"
   comes from ira, not from iratus. */
const FAMILY_LATIN = `
iratus|ira; clamor|clamo; captivus|capio; virtus|vir
`;
const FAMILY = GREEK ? {} : Object.fromEntries(FAMILY_LATIN.trim().split(';').map(x => x.trim().split('|').map(y => y.trim())));
/* true if the Latin word a comes from b (directly or a step further back) */
const comesFrom = (a, b) => { for (let k = FAMILY[a], n = 0; k && n < 5; k = FAMILY[k], n++) if (k === b) return true; return false; };
/* ---------------- spelling helpers ---------------- */
const low = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
/* British and American spellings, ae/e (paediatric), -ise/-ize, -our/-or, -tre/-ter */
const canon = w => low(w).replace(/ae/g, 'e').replace(/oe/g, 'e').replace(/is(e|ed|es|ing|ation|ations)$/, 'iz$1').replace(/ys(e|ed|es|ing)$/, 'yz$1').replace(/our/g, 'or').replace(/tre$/, 'ter').replace(/tres$/, 'ters').replace(/ll(ed|ing|er)$/, 'l$1');
/* the forms a word might be typed in: plural, past, -ing, -ly */
function bases(w) {
  w = canon(w); const b = new Set([w]);
  const add = x => { if (x.length >= 3) b.add(x); };
  if (/ies$/.test(w)) add(w.slice(0, -3) + 'y');
  if (/es$/.test(w)) add(w.slice(0, -2));
  if (/s$/.test(w) && !/ss$/.test(w)) add(w.slice(0, -1));
  if (/ied$/.test(w)) add(w.slice(0, -3) + 'y');
  if (/ed$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -1)); }
  if (/ing$/.test(w)) { add(w.slice(0, -3)); add(w.slice(0, -3) + 'e'); }
  if (/ly$/.test(w)) add(w.slice(0, -2));
  return [...b];
}
const sameWord = (a, b) => { const A = bases(a); return bases(b).some(x => A.includes(x)); };

/* ---------------- the pool for a level ---------------- */
let ALL = null;
function allEntries() {
  if (ALL) return ALL;
  ALL = LC.D.DERIVATIVES.map(d => { const key = d.gk || d.lat, x = EXTRA[key] || { stems: [], words: [] };
    return { key, words: [...new Set([...d.words, ...x.words])], stems: x.stems, shown: d.words }; });
  return ALL;
}
function entries(cfg) {
  const extra = Object.fromEntries(allEntries().map(e => [e.key, e]));
  return LC.derivativePool(cfg).map(d => { const key = d.gk || d.lat, e = extra[key];
    const meaning = NUM_WORDS[String(d.meaning).trim()] || d.meaning;
    return Object.assign({}, d, { key, root: key, meaning, words: e.words, stems: e.stems, shown: d.words }); });
}
const NUM_WORDS = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 100: 'a hundred', 1000: 'a thousand' };
/* Latin root as pupils would write it, e.g. "aqua" (not "aqua, aquae") */
const rootWord = e => e.key;

/* ---------------- marking ---------------- */
/* An English word for root e.
   returns { ok: true, word } | { check: true } | { ok: false, other: entry, self: bool } */
function markEnglish(e, typed) {
  const t = low(typed);
  if (!t) return { ok: false, empty: true };
  const hit = e.words.find(w => sameWord(w, t));
  if (hit) return { ok: true, word: hit };
  const lat = GREEK ? '' : low(e.key);
  if (lat && (t === lat || (e.dict && low(e.dict.split(',')[0]) === t))) return { ok: false, self: true };
  /* irate for ira: irate is listed under iratus, which comes from ira */
  const kin = allEntries().find(x => x.key !== e.key && comesFrom(x.key, e.key) && x.words.some(w => sameWord(w, t)));
  if (kin) return { ok: true, word: kin.words.find(w => sameWord(w, t)), via: kin.key };
  const other = allEntries().find(x => x.key !== e.key && x.words.some(w => sameWord(w, t)));
  if (other) return { ok: false, other };
  const c = canon(t);
  if (e.stems.some(s => s.length >= 4 && c.includes(canon(s)) && c.length >= s.length + 2)) return { check: true };
  return { ok: false };
}
/* The root, typed in Latin (any of its dictionary parts) or in Greek (accents not needed) */
function markRootOne(e, typed) {
  if (GREEK) { const t = UI.norm(typed); return !!t && [e.key, ...String(e.key).split(/[,\s]+/), e.dict || ''].concat(String(e.dict || '').split(/[,\s]+/)).some(f => f && UI.norm(f) === t); }
  const n = s => low(s).replace(/j/g, 'i');
  const t = n(typed); if (!t) return false;
  /* the verb's infinitive still counts if a pupil writes it (porto or portare) */
  const v = (LC.D.VERBS || []).find(x => x.lemma === e.key) || (LC.D.DEPONENTS || []).find(x => x.lemma === e.key);
  const forms = [e.key].concat(String(e.dict || '').split(/[,;\s()]+/), v ? [v.inf] : []).map(n).filter(f => f.length > 1);
  return forms.includes(t);
}
/* other words an English word comes from: any root whose list has the word, and the COMPOUNDS above */
function otherRoots(e, word) {
  if (!word) return [];
  const w = String(word).toLowerCase();
  const fromLists = allEntries().filter(x => x.key !== e.key && x.words.some(y => sameWord(y, w))).map(x => x.key);
  const found = [e.key].concat(fromLists, COMPOUNDS[w] || []);
  /* and the words those come from: irate comes from iratus, and so from ira */
  const back = []; found.forEach(k => { for (let p = FAMILY[k], n = 0; p && n < 5; p = FAMILY[p], n++) back.push(p); });
  return [...new Set(found.concat(back))].filter(k => k !== e.key);
}
/* The root, typed in Latin (any of its dictionary parts) or in Greek (accents not needed).
   word: the English word asked about; if it comes from two words, either is right. */
function markRoot(e, typed, word) {
  if (markRootOne(e, typed)) return true;
  return otherRoots(e, word).some(k => markRootOne({ key: k, dict: (allEntries().find(x => x.key === k) || {}).dict || k }, typed));
}
/* What the root means: any key word of the meaning */
const STOP = new Set(['the', 'and', 'for', 'with', 'from', 'into', 'onto', 'who', 'which', 'what', 'one', 'someone', 'something', 'thing', 'person', 'make', 'have', 'get', 'its', 'his', 'her', 'are', 'was', 'not', 'very']);
function markMeaning(e, typed) {
  /* a number may be typed in figures: "8" for octo (eight) */
  const n = UI.numberIn(typed);
  if (n != null && String(e.meaning).replace(/\(.*?\)/g, ' ').split(/[,;\/]|\bor\b/).some(x => UI.numberIn(x) === n)) return true;
  typed = UI.digitsToWords(typed);
  const keys0 = String(e.meaning).toLowerCase().replace(/\([^)]*\)/g, ' ').split(/[^a-z]+/).filter(k => k.length >= 3 && !STOP.has(k));
  /* "stay" for maneo ("remain"): any word that means the same (TL.synonymsOf, in trainer-lang.js) */
  const keys = [...new Set(keys0.flatMap(k => root.TL && root.TL.synonymsOf ? root.TL.synonymsOf(k) : [k]))];
  const words = String(typed).toLowerCase().split(/[^a-z]+/).filter(w => w.length >= 3);
  if (!keys.length) return low(typed) === low(e.meaning);
  return words.some(w => keys.some(k => { const kk = k.slice(0, Math.max(4, k.length - 2)); return w.startsWith(kk) || (w.length >= 4 && k.startsWith(w)) || sameWord(w, k); }));
}

/* ---------------- an inflected form of the root (CE Level 2 upwards) ---------------- */
function formOf(cfg, e) {
  if (GREEK) return null;
  try {
    const D = LC.D, n = D.NOUNS.find(x => x.nom === e.key);
    if (n) { const t = LC.decline(n), all = [...(t.sg || []).slice(1), ...(t.pl || [])].filter(f => f && f !== n.nom); return all.length ? LC.pick(all) : null; }
    const v = D.VERBS.find(x => x.lemma && x.lemma.split(' ')[0] === e.key);
    if (v) { const cells = LC.verbCells(v, { tenses: LC.enabledTenses(cfg) }).filter(c => c.f && c.f !== e.key); return cells.length ? LC.pick(cells).f : null; }
  } catch (er) {}
  return null;
}

/* ---------------- questions ----------------
   kinds: 'give'  Give an English word from this root.
          'root'  Which Latin/Greek word does this English word come from?
          'mean'  This English word comes from X: what does X mean?
          'form'  Give an English word from the word this form comes from (CE style).
          'two'   Give two different English words from this root (Scholarship). */
const LANG = GREEK ? 'Greek' : 'Latin';
function kindsFor(level) {
  return {
    y5: ['give', 'give', 'root', 'mean'], y6: ['give', 'give', 'root', 'mean'], ce1: ['give', 'give', 'root', 'mean'],
    ce2: ['give', 'root', 'form', 'mean'], ce3: ['give', 'root', 'form', 'form'], sch: ['form', 'root', 'two', 'two'],
    l1: ['give', 'give', 'root', 'mean'], l2: ['give', 'root', 'mean', 'two']
  }[level] || ['give', 'root'];
}
function question(cfg, kind, e) {
  const P = entries(cfg);
  e = e || LC.pick(P);
  kind = kind || LC.pick(kindsFor(cfg.level));
  const R = `<span class="lat">${UI.esc(e.key)}</span>`;
  const word = LC.pick(e.shown && e.shown.length ? e.shown : e.words);
  if (kind === 'form') {
    const f = formOf(cfg, e);
    if (!f) kind = 'give';
    else return { kind, e, form: f, marks: 1, html: `Give an English word derived from <span class="lat">${UI.esc(f)}</span>. <span class="muted small">(Work out which ${LANG} word it comes from first.)</span>`, plain: `English word from the word behind ${f}`, explain: `${f} comes from ${e.dict || e.key} (${e.meaning}). English words from it include ${e.words.slice(0, 4).join(', ')}.` };
  }
  if (kind === 'root') return { kind, e, word, marks: 1, html: `Which ${LANG} word does <b>${UI.esc(word)}</b> come from?`, plain: `Which ${LANG} word does ${word} come from?`, explain: `${word} comes from ${e.dict || e.key}, “${e.meaning}”.` };
  if (kind === 'mean') return { kind, e, word, marks: 1, html: `<b>${UI.esc(word)}</b> comes from ${R}. What does ${R} mean?`, plain: `${word} comes from ${e.key}: what does it mean?`, explain: `${e.key} means “${e.meaning}”, so ${word} is to do with “${e.meaning}”.` };
  if (kind === 'two' && e.words.length >= 3) return { kind, e, marks: 2, html: `Give <b>two different</b> English words that come from ${R} (${UI.esc(e.meaning)}).`, plain: `Two English words from ${e.key}`, explain: `English words from ${e.key} (${e.meaning}) include ${e.words.slice(0, 5).join(', ')}.` };
  return { kind: 'give', e, marks: 1, html: `Give an English word that comes from ${R} (${UI.esc(e.meaning)}).`, plain: `English word from ${e.key} (${e.meaning})`, explain: `English words from ${e.key} (${e.meaning}) include ${e.words.slice(0, 5).join(', ')}.` };
}
/* Mark a question. answers: array of typed strings (two for 'two').
   returns { marks, check: [words to check], parts: [{ok, check, text, msg}] } */
function mark(q, answers) {
  const e = q.e, res = { marks: 0, check: [], parts: [] };
  if (q.kind === 'root') { const ok = markRoot(e, answers[0], q.word), also = otherRoots(e, q.word);
    const more = also.length ? ` (and ${also.join(' and ')})` : '';
    res.marks = ok ? 1 : 0; res.parts.push({ ok, msg: ok ? `Yes: ${q.word} comes from ${e.dict || e.key}, “${e.meaning}”${more}.` : `It comes from ${e.dict || e.key}, “${e.meaning}”${more}.` }); return res; }
  if (q.kind === 'mean') { const ok = markMeaning(e, answers[0]); res.marks = ok ? 1 : 0; res.parts.push({ ok, msg: ok ? `Yes: ${e.key} means “${e.meaning}”.` : `${e.key} means “${e.meaning}”.` }); return res; }
  const used = [];
  answers.forEach(a => {
    const r = markEnglish(e, a), t = String(a || '').trim();
    const prev = r.ok && used.find(u => sameWord(u, r.word));
    if (prev) { res.parts.push({ ok: false, msg: `${t} is really the same word as ${prev}: the two words must be different.` }); return; }
    if (r.ok) { used.push(r.word); res.marks++; res.parts.push({ ok: true, msg: r.via ? `Yes: ${t} comes from ${r.via}, which comes from ${e.key}, “${e.meaning}”.` : `Yes: ${t} comes from ${e.key}, “${e.meaning}”.` }); }
    else if (r.check) { used.push(t); res.check.push(t); res.parts.push({ check: true, msg: `${t} is not on my list, but it may well be right. Check it with your teacher.` }); }
    else if (r.empty) res.parts.push({ ok: false, msg: 'No answer given.' });
    else if (r.self) res.parts.push({ ok: false, msg: `That is the ${LANG} word itself: give an English word that comes from it.` });
    else if (r.other) res.parts.push({ ok: false, msg: `${t} comes from ${r.other.key}, not from ${e.key}.` });
    else res.parts.push({ ok: false, msg: `${t} is not one I know from ${e.key}. If you are sure, check it with your teacher.` });
  });
  return res;
}
/* the answer box(es) for a question */
function inputsHTML(q, id) {
  id = id || 'dv';
  const ph = q.kind === 'root' ? `the ${LANG} word` : q.kind === 'mean' ? 'its meaning in English' : 'an English word';
  const n = q.kind === 'two' ? 2 : 1;
  return Array.from({ length: n }, (_, i) => `<input type="text" class="dv-in${q.kind === 'root' ? ' lat' : ''}" id="${id}${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${n > 1 ? (i ? 'Second' : 'First') + ' word' : 'Type ' + ph}" aria-label="${n > 1 ? (i ? 'Second' : 'First') + ' word' : 'Your answer: ' + ph}">`).join('');
}
/* a hint: first letters of a listed word */
function hint(q) { const w = q.kind === 'root' ? q.e.key : LC.pick(q.e.shown && q.e.shown.length ? q.e.shown : q.e.words); return q.kind === 'mean' ? `It starts with “${String(q.e.meaning).slice(0, 2)}…”` : `One answer starts with “${[...w].slice(0, Math.min(3, [...w].length - 1)).join('')}…”`; }

root.Deriv = { entries, allEntries, question, mark, markEnglish, markRoot, otherRoots, COMPOUNDS, FAMILY, comesFrom, markMeaning, inputsHTML, hint, kindsFor, sameWord, LANG };
})(typeof window !== 'undefined' ? window : globalThis);
