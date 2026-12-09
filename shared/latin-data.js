/* =====================================================================
   LATIN DATA shared by all the levelled activities.
   Tiers: 0 = Year 5, 2 = CE Level 1 (also Year 6), 3 = CE Level 2,
          4 = CE Level 3, 5 = Scholarship, 6 = GCSE (teacher-only for now).
   Tier 6 words are the ones on the OCR GCSE Latin (J282) Defined
   Vocabulary List that the CE lists above do not already have.
   To add a word, add it to the right list with its tier.
   ===================================================================== */
(function (root) {
'use strict';
const rows = s => s.split(';').map(x => x.trim()).filter(Boolean).map(x => x.split('|').map(y => y.trim()));

/* ---------- NOUNS: nom | gen | gender | English (sg) | tier | flags | English plural ----------
   flags: i = i-stem (gen. pl. -ium); ni = neuter i-stem; pl = plural only; sg = singular only;
          p = a person (used to pick sensible subjects). */
const NOUNS = rows(`
puella|puellae|f|girl|0|p; femina|feminae|f|woman|0|p|women; filia|filiae|f|daughter|0|p; regina|reginae|f|queen|0|p;
ancilla|ancillae|f|slave-girl|0|p; nauta|nautae|m|sailor|0|p; agricola|agricolae|m|farmer|0|p; dea|deae|f|goddess|0|p|goddesses;
aqua|aquae|f|water|0; cena|cenae|f|dinner|0; insula|insulae|f|island|0; terra|terrae|f|land|0; via|viae|f|road|0;
villa|villae|f|house|0; silva|silvae|f|wood|0; hasta|hastae|f|spear|0; epistula|epistulae|f|letter|0; mensa|mensae|f|table|0; fabula|fabulae|f|story|0||stories;
servus|servi|m|slave|0|p; dominus|domini|m|master|0|p; amicus|amici|m|friend|0|p; filius|filii|m|son|0|p; puer|pueri|m|boy|0|p;
magister|magistri|m|teacher|0|p; vir|viri|m|man|0|p|men; equus|equi|m|horse|0; ager|agri|m|field|0; deus|dei|m|god|0;
gladius|gladii|m|sword|0; murus|muri|m|wall|0; cibus|cibi|m|food|0|sg; bellum|belli|n|war|0; templum|templi|n|temple|0;
oppidum|oppidi|n|town|0; donum|doni|n|gift|0; vinum|vini|n|wine|0|sg; verbum|verbi|n|word|0;
incola|incolae|m|inhabitant|2|p; poeta|poetae|m|poet|2|p; domina|dominae|f|mistress|2|p; ira|irae|f|anger|2|sg; patria|patriae|f|country|2||countries;
pecunia|pecuniae|f|money|2|sg; sagitta|sagittae|f|arrow|2; turba|turbae|f|crowd|2; unda|undae|f|wave|2;
captivus|captivi|m|prisoner|2|p; libertus|liberti|m|freedman|2|p|freedmen; maritus|mariti|m|husband|2|p; nuntius|nuntii|m|messenger|2|p;
socius|socii|m|ally|2|p|allies; hortus|horti|m|garden|2; liber|libri|m|book|2; locus|loci|m|place|2; ventus|venti|m|wind|2;
aurum|auri|n|gold|2|sg; auxilium|auxilii|n|help|2|sg; caelum|caeli|n|sky|2|sg|skies; consilium|consilii|n|plan|2; periculum|periculi|n|danger|2;
proelium|proelii|n|battle|2; scutum|scuti|n|shield|2;
copiae|copiarum|f|forces|3|pl; arma|armorum|n|weapons|3|pl; liberi|liberorum|m|children|3|pl,p; mora|morae|f|delay|3;
rex|regis|m|king|3|p; dux|ducis|m|leader|3|p; miles|militis|m|soldier|3|p; pater|patris|m|father|3|p; mater|matris|f|mother|3|p;
frater|fratris|m|brother|3|p; soror|sororis|f|sister|3|p; homo|hominis|m|man|3|p|men; uxor|uxoris|f|wife|3|p|wives;
senex|senis|m|old man|3|p|old men; iuvenis|iuvenis|m|young man|3|p|young men; comes|comitis|m|companion|3|p; mulier|mulieris|f|woman|3|p|women;
parens|parentis|m|parent|3|p; civis|civis|m|citizen|3|i,p; hostes|hostium|m|enemy|3|pl,p|enemy;
clamor|clamoris|m|shout|3; vox|vocis|f|voice|3; lux|lucis|f|light|3|sg; mors|mortis|f|death|3|i,sg; virtus|virtutis|f|courage|3|sg;
navis|navis|f|ship|3|i; urbs|urbis|f|city|3|i||cities; mons|montis|m|mountain|3|i; pars|partis|f|part|3|i;
corpus|corporis|n|body|3||bodies; nomen|nominis|n|name|3; flumen|fluminis|n|river|3; vulnus|vulneris|n|wound|3;
iter|itineris|n|journey|3; mare|maris|n|sea|3|ni;
hora|horae|f|hour|4; bestia|bestiae|f|beast|4; annus|anni|m|year|4; praemium|praemii|n|reward|4; telum|teli|n|spear|4;
custos|custodis|m|guard|4|p; princeps|principis|m|chief|4|p; imperator|imperatoris|m|general|4|p; leo|leonis|m|lion|4;
tempestas|tempestatis|f|storm|4; nox|noctis|f|night|4|i; gens|gentis|f|tribe|4|i; opus|operis|n|work|4|sg; animal|animalis|n|animal|4|ni;
res|rei|f|thing|4; dies|diei|m|day|4; spes|spei|f|hope|4|sg; fides|fidei|f|faith|4|sg;
manus|manus|f|hand|5; exercitus|exercitus|m|army|5||armies; impetus|impetus|m|attack|5; senatus|senatus|m|senate|5|sg; domus|domus|f|house|5|sg;
cornu|cornus|n|horn|5;
cura|curae|f|care|6|sg; ianua|ianuae|f|door|6; poena|poenae|f|punishment|6; porta|portae|f|gate|6; taberna|tabernae|f|shop|6; victoria|victoriae|f|victory|6||victories;
vita|vitae|f|life|6||lives; animus|animi|m|mind|6; inimicus|inimici|m|enemy|6|p|enemies; modus|modi|m|way|6; castra|castrorum|n|camp|6|pl;
forum|fori|n|forum|6; gaudium|gaudii|n|joy|6|sg; imperium|imperii|n|empire|6; regnum|regni|n|kingdom|6||kingdoms;
amor|amoris|m|love|6|sg; consul|consulis|m|consul|6|p; labor|laboris|m|work|6; pes|pedis|m|foot|6; sanguis|sanguinis|m|blood|6|sg; senator|senatoris|m|senator|6|p;
ars|artis|f|skill|6|i; legio|legionis|f|legion|6; pax|pacis|f|peace|6|sg; caput|capitis|n|head|6; scelus|sceleris|n|crime|6; tempus|temporis|n|time|6
`).map(r => ({ nom: r[0], gen: r[1], g: r[2], en: r[3], tier: +r[4], flags: (r[5] || '').split(','), enpl: r[6] || '' }));

/* ---------- VERBS: principal parts | conj (5 = mixed) | English | tier | t (transitive) ---------- */
const VERBS = rows(`
amo amare amavi amatum|1|love|0|t; porto portare portavi portatum|1|carry|0|t; voco vocare vocavi vocatum|1|call|0|t;
laudo laudare laudavi laudatum|1|praise|0|t; specto spectare spectavi spectatum|1|watch|0|t; paro parare paravi paratum|1|prepare|0|t;
oppugno oppugnare oppugnavi oppugnatum|1|attack|0|t; neco necare necavi necatum|1|kill|0|t; supero superare superavi superatum|1|overcome|0|t;
rogo rogare rogavi rogatum|1|ask|0|t; do dare dedi datum|1|give|0|t; aedifico aedificare aedificavi aedificatum|1|build|0|t;
ambulo ambulare ambulavi ambulatum|1|walk|0; clamo clamare clamavi clamatum|1|shout|0; laboro laborare laboravi laboratum|1|work|0;
festino festinare festinavi festinatum|1|hurry|0; navigo navigare navigavi navigatum|1|sail|0; pugno pugnare pugnavi pugnatum|1|fight|0;
habito habitare habitavi habitatum|1|live|0; sto stare steti statum|1|stand|0; canto cantare cantavi cantatum|1|sing|0; intro intrare intravi intratum|1|enter|0|t;
video videre vidi visum|2|see|0|t; habeo habere habui habitum|2|have|0|t; moneo monere monui monitum|2|warn|0|t; teneo tenere tenui tentum|2|hold|0|t;
terreo terrere terrui territum|2|frighten|0|t; deleo delere delevi deletum|2|destroy|0|t; iubeo iubere iussi iussum|2|order|0|t; moveo movere movi motum|2|move|0|t;
timeo timere timui -|2|fear|0; maneo manere mansi mansum|2|remain|0; respondeo respondere respondi responsum|2|reply|0; rideo ridere risi risum|2|laugh|0;
dico dicere dixi dictum|3|say|0|t; duco ducere duxi ductum|3|lead|0|t; mitto mittere misi missum|3|send|0|t; scribo scribere scripsi scriptum|3|write|0|t;
lego legere legi lectum|3|read|0|t; rego regere rexi rectum|3|rule|0|t; pono ponere posui positum|3|place|0|t; consumo consumere consumpsi consumptum|3|eat|0|t;
curro currere cucurri cursum|3|run|0; ludo ludere lusi lusum|3|play|0; bibo bibere bibi -|3|drink|0; discedo discedere discessi discessum|3|depart|0;
audio audire audivi auditum|4|hear|0|t; venio venire veni ventum|4|come|0; dormio dormire dormivi dormitum|4|sleep|0;
capio capere cepi captum|5|take|0|t; facio facere feci factum|5|make|0|t; iacio iacere ieci iactum|5|throw|0|t; cupio cupere cupivi cupitum|5|want|0|t;
ostendo ostendere ostendi ostentum|3|show|2|t; constituo constituere constitui constitutum|3|decide|2;
appropinquo appropinquare appropinquavi appropinquatum|1|approach|3; erro errare erravi erratum|1|wander|3; exspecto exspectare exspectavi exspectatum|1|wait for|3|t;
libero liberare liberavi liberatum|1|free|3|t; narro narrare narravi narratum|1|tell|3|t; nuntio nuntiare nuntiavi nuntiatum|1|announce|3|t;
occupo occupare occupavi occupatum|1|seize|3|t; saluto salutare salutavi salutatum|1|greet|3|t; servo servare servavi servatum|1|save|3|t;
vulnero vulnerare vulneravi vulneratum|1|wound|3|t; colligo colligere collegi collectum|3|collect|3|t; defendo defendere defendi defensum|3|defend|3|t;
occido occidere occidi occisum|3|kill|3|t; reduco reducere reduxi reductum|3|lead back|3|t; trado tradere tradidi traditum|3|hand over|3|t;
vinco vincere vici victum|3|conquer|3|t; ruo ruere rui rutum|3|rush|3; advenio advenire adveni adventum|4|arrive|3; invenio invenire inveni inventum|4|find|3|t;
punio punire punivi punitum|4|punish|3|t; accipio accipere accepi acceptum|5|receive|3|t; conspicio conspicere conspexi conspectum|5|catch sight of|3|t;
fugio fugere fugi fugitum|5|flee|3; effugio effugere effugi -|5|escape|3;
iuvo iuvare iuvi iutum|1|help|4|t; impero imperare imperavi imperatum|1|order|4; persuadeo persuadere persuasi persuasum|2|persuade|4;
relinquo relinquere reliqui relictum|3|leave|4|t; peto petere petivi petitum|3|seek|4|t; cogo cogere coegi coactum|3|force|4|t;
pello pellere pepuli pulsum|3|drive|4|t; credo credere credidi creditum|3|believe|4; contendo contendere contendi contentum|3|march|4;
custodio custodire custodivi custoditum|4|guard|4|t; convenio convenire conveni conventum|4|meet|4; interficio interficere interfeci interfectum|5|kill|4|t;
cognosco cognoscere cognovi cognitum|3|find out|5|t; promitto promittere promisi promissum|3|promise|5|t; quaero quaerere quaesivi quaesitum|3|search for|5|t;
celo celare celavi celatum|1|hide|6|t; cogito cogitare cogitavi cogitatum|1|think|6; invito invitare invitavi invitatum|1|invite|6|t; lacrimo lacrimare lacrimavi lacrimatum|1|weep|6;
oro orare oravi oratum|1|beg|6|t; puto putare putavi putatum|1|think, consider|6; spero sperare speravi speratum|1|hope|6;
debeo debere debui debitum|2|owe, ought|6|t; doceo docere docui doctum|2|teach|6|t; faveo favere favi fautum|2|favour|6; iaceo iacere iacui -|2|lie|6;
sedeo sedere sedi sessum|2|sit|6; taceo tacere tacui tacitum|2|be silent|6;
accido accidere accidi -|3|happen|6; adduco adducere adduxi adductum|3|lead to|6|t; ago agere egi actum|3|do, drive|6|t; ascendo ascendere ascendi ascensum|3|climb|6|t;
cado cadere cecidi casum|3|fall|6; descendo descendere descendi descensum|3|go down|6; emo emere emi emptum|3|buy|6|t; gero gerere gessi gestum|3|wear, wage|6|t;
incendo incendere incendi incensum|3|set fire to, burn|6|t; intellego intellegere intellexi intellectum|3|understand|6|t; opprimo opprimere oppressi oppressum|3|crush|6|t;
procedo procedere processi processum|3|advance|6; reddo reddere reddidi redditum|3|give back|6|t; resisto resistere restiti -|3|resist|6; surgo surgere surrexi -|3|rise, get up|6;
tollo tollere sustuli sublatum|3|raise, lift up|6|t; traho trahere traxi tractum|3|drag|6|t; vendo vendere vendidi venditum|3|sell|6|t; verto vertere verti versum|3|turn|6|t;
vivo vivere vixi victum|3|live|6; conficio conficere confeci confectum|5|finish|6|t; rapio rapere rapui raptum|5|seize, grab|6|t;
pervenio pervenire perveni perventum|4|arrive, reach|6; scio scire scivi scitum|4|know|6|t; sentio sentire sensi sensum|4|feel, notice|6|t
`).map(r => { const p = r[0].split(' ');
  return { lemma: p[0], inf: p[1], perf: p[2].slice(0, -1), sup: p[3] === '-' ? null : p[3], conj: +r[1], en: r[2], tier: +r[3], t: r[4] === 't' && p[3] !== '-' }; });

/* Deponents (Scholarship): lemma inf ppp | conj | English | tier */
const DEPONENTS = rows(`
conor conari conatus|1|try|5; hortor hortari hortatus|1|encourage|5; miror mirari miratus|1|wonder at|5;
loquor loqui locutus|3|speak|5; sequor sequi secutus|3|follow|5; proficiscor proficisci profectus|3|set out|5;
patior pati passus|5|suffer|5; morior mori mortuus|5|die|5; ingredior ingredi ingressus|5|enter|5;
egredior egredi egressus|5|go out|5; progredior progredi progressus|5|advance|5
`).map(r => { const p = r[0].split(' ');
  return { lemma: p[0], inf: p[1], ppp: p[2], conj: +r[1], en: r[2], tier: +r[3], dep: true }; });

/* ---------- ADJECTIVES: dictionary form | English | tier | type ----------
   type: 12 = -us/-er -a -um; 3 = 3rd declension ('fortis, forte' / 'ingens, ingentis') */
const ADJECTIVES = rows(`
bonus bona bonum|good|0|12; malus mala malum|bad|0|12; magnus magna magnum|big|0|12; parvus parva parvum|small|0|12;
multus multa multum|much, many|0|12; laetus laeta laetum|happy|0|12; iratus irata iratum|angry|0|12; fessus fessa fessum|tired|0|12;
novus nova novum|new|0|12; pulcher pulchra pulchrum|beautiful|0|12; miser misera miserum|miserable|0|12; clarus clara clarum|famous|0|12;
altus alta altum|high, deep|2|12; notus nota notum|well-known|2|12; saevus saeva saevum|savage|2|12; tutus tuta tutum|safe|2|12; validus valida validum|strong|2|12;
sacer sacra sacrum|sacred|2|12; Romanus Romana Romanum|Roman|2|12; meus mea meum|my|2|12; tuus tua tuum|your (sg.)|2|12; noster nostra nostrum|our|2|12;
fortis forte|brave|3|3; omnis omne|all, every|3|3; tristis triste|sad|3|3; crudelis crudele|cruel|3|3; facilis facile|easy|3|3; difficilis difficile|difficult|3|3;
nobilis nobile|noble|3|3; ingens ingentis|huge|3|3; audax audacis|bold|3|3; felix felicis|lucky|3|3; sapiens sapientis|wise|3|3;
longus longa longum|long|4|12; ceteri ceterae cetera|the rest|4|12; primus prima primum|first|4|12; medius media medium|middle|4|12;
celer celeris celere|quick|5|3;
dirus dira dirum|dreadful|6|12; lentus lenta lentum|slow|6|12; perterritus perterrita perterritum|terrified|6|12; proximus proxima proximum|nearest|6|12;
scelestus scelesta scelestum|wicked|6|12; stultus stulta stultum|stupid|6|12; summus summa summum|highest, top of|6|12; suus sua suum|his own, her own, their own|6|12;
tantus tanta tantum|so great|6|12; vester vestra vestrum|your (pl.)|6|12; brevis breve|short|6|3; diligens diligentis|careful|6|3; ferox ferocis|fierce|6|3;
fidelis fidele|faithful, loyal|6|3; gravis grave|heavy, serious|6|3; infelix infelicis|unlucky|6|3; talis tale|such|6|3
`).map(r => ({ dict: r[0], en: r[1], tier: +r[2], type: +r[3], lemma: r[0].split(' ')[0] }));

/* Comparison (CE Level 2): positive | comparative | superlative | Eng pos | Eng comp | Eng sup */
const COMPARISON = rows(`
altus|altior|altissimus|high|higher|highest; laetus|laetior|laetissimus|happy|happier|happiest; clarus|clarior|clarissimus|famous|more famous|most famous;
fortis|fortior|fortissimus|brave|braver|bravest; tristis|tristior|tristissimus|sad|sadder|saddest; saevus|saevior|saevissimus|savage|more savage|most savage;
validus|validior|validissimus|strong|stronger|strongest; fessus|fessior|fessissimus|tired|more tired|very tired; crudelis|crudelior|crudelissimus|cruel|crueller|cruellest;
nobilis|nobilior|nobilissimus|noble|nobler|noblest; ingens|ingentior|ingentissimus|huge|huger|hugest; sapiens|sapientior|sapientissimus|wise|wiser|wisest;
miser|miserior|miserrimus|miserable|more miserable|most miserable; pulcher|pulchrior|pulcherrimus|beautiful|more beautiful|most beautiful;
facilis|facilior|facillimus|easy|easier|easiest; difficilis|difficilior|difficillimus|difficult|more difficult|most difficult;
bonus|melior|optimus|good|better|best; malus|peior|pessimus|bad|worse|worst; magnus|maior|maximus|big|bigger|biggest;
parvus|minor|minimus|small|smaller|smallest; multus|plus|plurimus|much|more|most
`);

/* Adverbs | English | tier */
const ADVERBS = rows(`
non|not|0; saepe|often|0; semper|always|0; numquam|never|0; subito|suddenly|0; statim|immediately|0; tandem|at last|0;
iam|now, already|0; mox|soon|0; diu|for a long time|0; bene|well|0; etiam|also, even|0; iterum|again|0; ibi|there|0; deinde|then|0;
fortiter|bravely|2; magnopere|greatly|2; olim|once upon a time|2; sic|thus, so|2; hic|here|2;
celeriter|quickly|3; lente|slowly|3; tum|then|3; postea|afterwards|3; quoque|also|3; tamen|however|3;
nunc|now|4; heri|yesterday|4; hodie|today|4; cras|tomorrow|4; satis|enough|4; vix|scarcely|5; frustra|in vain|5; paene|almost|5;
adeo|so much, to such an extent|6; antea|before|6; domi|at home|6; forte|by chance|6; interea|meanwhile|6; ita|in this way, so|6; libenter|gladly|6;
maxime|very much, most|6; minime|very little, no|6; multo|much (by much)|6; multum|much|6; postridie|on the next day|6; primo|at first|6; quam|than, how|6;
simul|at the same time|6; tam|so|6; umquam|ever|6; vehementer|violently, strongly|6
`);

/* Conjunctions | English | tier */
const CONJUNCTIONS = rows(`
et|and|0; sed|but|0; quod|because|0; ubi|when|0; itaque|and so|0; igitur|therefore|0;
neque|and not, nor|3; quamquam|although|3; nam|for|3; postquam|after|4; ut|in order to, that|4; ne|in order not to, not to|4; dum|while|4;
cum|when, since|5; simulac|as soon as|5;
ac|and|6; atque|and|6; enim|for|6; nec|and not, nor|6; nisi|unless, except|6; si|if|6; simulatque|as soon as|6
`);

/* Prepositions | English | case (acc / abl / both) | tier.  For 'both': English for acc then abl. */
const PREPOSITIONS = rows(`
ad|to, towards|acc|2; contra|against|acc|2; per|through|acc|2; prope|near|acc|2; trans|across|acc|2;
a / ab|from, by|abl|2; cum|with|abl|2; de|down from, about|abl|2; e / ex|out of|abl|2; in|into / in, on|both|2;
ante|before|acc|3; circum|around|acc|3; inter|among, between|acc|3; post|after, behind|acc|3; propter|because of|acc|3;
pro|in front of, on behalf of|abl|3; sine|without|abl|3; sub|under|abl|3; super|above|acc|3
`);

/* Other words: pronouns, question words | English | tier */
const OTHERS = rows(`
ego|I|2; tu|you (sg.)|2; nos|we|2; vos|you (pl.)|2; quis?|who?|2; quid?|what?|2; cur?|why?|2; ubi?|where?|2; -ne?|(asks a question)|2;
nonne?|surely?|3; num?|surely … not?|3; quando?|when?|3; quo?|where to?|3; unde?|from where?|3
`);

/* Numbers: Latin | value | tier (cardinals) */
/* GCSE words that do not fit the lists above (irregular verbs, pronouns, quantity words):
   Latin | English | tier.  Vocabulary questions only. */
const GCSE_OTHERS = rows(`
se|himself, herself, themselves|6; quidam|a certain (man)|6; nemo|no one|6; nihil|nothing|6; alius|other, another|6; alter|the other, one (of two)|6;
nullus|no, not any|6; solus|alone, only|6; totus|whole|6; pauci|few, a few|6; nonnulli|some, several|6; plus|more|6; tot|so many|6;
quot?|how many?|6; quantus?|how big? how much?|6; qualis?|what sort of?|6; quomodo?|how?|6;
abeo|I go away|6; absum|I am absent, I am away|6; adeo, adire|I go to, I approach|6; adfero|I bring to|6; adsum|I am here, I am present|6;
aufero|I take away, I carry off|6; exeo|I go out|6; malo|I prefer|6; offero|I offer|6; pereo|I die, I perish|6; redeo|I go back, I return|6;
refero|I bring back, I report|6; nescio|I do not know|6; coepi|I began|6; inquit|he says, she says|6; videor|I seem, I am seen|6;
audeo|I dare|6; gaudeo|I rejoice|6; soleo|I am accustomed|6; regredior|I go back|6; poenas do|I pay the penalty|6
`);

const NUMBERS = rows(`
unus|1|2; duo|2|2; tres|3|2; quattuor|4|2; quinque|5|2; sex|6|2; septem|7|2; octo|8|2; novem|9|2; decem|10|2;
undecim|11|3; duodecim|12|3; tredecim|13|3; quattuordecim|14|3; quindecim|15|3; sedecim|16|3; septendecim|17|3; duodeviginti|18|3; undeviginti|19|3; viginti|20|3;
triginta|30|4; quadraginta|40|4; quinquaginta|50|4; sexaginta|60|4; septuaginta|70|4; octoginta|80|4; nonaginta|90|4; centum|100|4; mille|1000|4
`);
const ORDINALS = rows(`primus|first; secundus|second; tertius|third; quartus|fourth; quintus|fifth; sextus|sixth; septimus|seventh; octavus|eighth; nonus|ninth; decimus|tenth`);

/* Ablative absolutes (Scholarship) */
const ABL_ABS = rows(`
urbe capta|the city having been captured|when the city had been captured; oppido oppugnato|the town having been attacked|when the town had been attacked;
hostibus victis|the enemy having been conquered|when the enemy had been conquered; rege necato|the king having been killed|when the king had been killed;
epistula scripta|the letter having been written|when the letter had been written; nuntio audito|the messenger having been heard|when the messenger had been heard;
cena parata|the dinner having been prepared|when the dinner had been prepared; consilio capto|the plan having been adopted|when the plan had been adopted;
donis datis|the gifts having been given|when the gifts had been given; servo liberato|the slave having been freed|when the slave had been freed;
navibus paratis|the ships having been prepared|when the ships had been prepared; muris deletis|the walls having been destroyed|when the walls had been destroyed;
duce viso|the leader having been seen|when the leader had been seen; signo dato|the signal having been given|when the signal had been given
`);

/* English derivatives: Latin word | derivatives (comma separated) */
const DERIVATIVES = rows(`
aqua|aquarium, aquatic, aqueduct; amo|amorous, amiable, amateur; porto|porter, portable, transport; voco|vocal, vocation, invoke;
laudo|laudable, applaud; specto|spectator, spectacle, inspect; paro|prepare, repair; navigo|navigate, navigation; pugno|pugnacious, repugnant;
habito|inhabit, habitat; clamo|exclaim, clamour, proclaim; laboro|laboratory, laborious, labour; ambulo|ambulance, perambulate; canto|chant, incantation;
do|donate, donor; sto|stationary, station, statue; supero|superior, insuperable; rogo|interrogate, interrogation; aedifico|edifice, edify;
video|video, vision, visible; audio|audio, audience, audible; dormio|dormitory, dormant; venio|convene, convention, advent; capio|capture, captive, capable;
facio|factory, manufacture, fact; iacio|eject, project, inject; cupio|cupidity, covet; dico|dictate, dictionary, predict; duco|conduct, aqueduct, induce;
mitto|mission, missile, transmit; scribo|scribe, script, inscription; lego|legible, lecture, legend; rego|regal, regulate, regime; pono|position, postpone, component;
curro|current, courier, recurring; ludo|ludicrous, prelude, collusion; bibo|imbibe, bib; consumo|consume, consumption; timeo|timid, timorous; teneo|tenacious, tenant, retain;
moveo|move, motion, mobile; deleo|delete, indelible; terreo|terrify, terror, terrible; moneo|monitor, admonish; habeo|habit, inhabit; maneo|remain, permanent, mansion;
respondeo|respond, response; rideo|ridiculous, deride; iubeo|jussive;
femina|feminine, female; filia|filial, affiliate; regina|regal, reign; nauta|nautical, astronaut; agricola|agriculture, agricultural;
terra|terrain, territory, terrestrial; via|viaduct, deviate, via; villa|village, villa; silva|sylvan, Pennsylvania; insula|insulate, peninsula, insular;
epistula|epistle; servus|servant, serve, servile; dominus|dominate, domineer, dominion; amicus|amicable; filius|filial;
puer|puerile; magister|magistrate, master; vir|virile, virtue; equus|equine, equestrian; ager|agriculture; deus|deity, deify; gladius|gladiator, gladiolus;
murus|mural; bellum|belligerent, rebel; templum|temple; verbum|verb, verbal, verbose; donum|donation, donor; vinum|vine, vinegar, vineyard;
patria|patriot, patriotic; pecunia|pecuniary, impecunious; poeta|poet, poetry; ira|irate, ire; liber|library, libretto; locus|location, local, locomotive;
caelum|celestial, ceiling; periculum|peril, perilous; scutum|escutcheon; aurum|aureate, auriferous; ventus|ventilate, vent; captivus|captive, captivity;
nuntius|announce, pronounce, nuncio; socius|social, society, associate; consilium|counsel, council;
rex|regal; miles|military, militia, militant; pater|paternal, patriarch; mater|maternal, maternity; frater|fraternal, fraternity; soror|sorority;
homo|homicide, human; uxor|uxorious; senex|senile, senior; iuvenis|juvenile; civis|civil, civic, civilian; navis|naval, navy, navigate;
urbs|urban, suburb; mons|mountain, mount; pars|part, particle, partial; corpus|corpse, corporal, corpulent; nomen|nominate, noun, nominal; flumen|flume;
vulnus|vulnerable, invulnerable; iter|itinerary; mare|marine, maritime, submarine; vox|vocal, voice; lux|lucid, elucidate; mors|mortal, mortuary, immortal;
virtus|virtue, virtuous; dux|duke, conduct; clamor|clamour; comes|count, concomitant;
bonus|bonus, bonanza; malus|malice, malevolent, malfunction; magnus|magnify, magnitude, magnificent; multus|multiply, multitude, multiple; novus|novel, novice, renovate;
pulcher|pulchritude; miser|misery, miserable; clarus|clarity, clarify, declare; altus|altitude, altimeter; validus|valid, validate;
fortis|fortitude, fortify, fort; omnis|omnipotent, omnivore, omnibus; crudelis|cruel, cruelty; facilis|facility, facilitate; difficilis|difficult;
nobilis|noble, nobility; audax|audacious, audacity; felix|felicity, felicitous; sapiens|sapient, Homo sapiens; longus|longitude, elongate; primus|primary, prime, primitive;
semper|sempiternal; bene|benefit, benevolent, benefactor; non|nonsense, non-stop; iterum|reiterate, iterate;
et|etcetera; trans|transport, transatlantic; contra|contradict, contrary; per|perforate, permeate; sub|submarine, subway; super|superior, supersonic;
inter|international, interval; circum|circumference, circumnavigate; post|postpone, postscript; ante|antenatal, antecedent; pro|proceed, propel;
unus|unit, unite, unicorn; duo|duet, dual, duo; tres|trio, triple, triangle; quattuor|quartet, quarter; quinque|quintet, quintuplets; sex|sextet;
septem|September; octo|October, octagon; novem|November; decem|December, decimal, decimate; centum|century, centurion, cent; mille|millennium, millipede;
manus|manual, manuscript, manufacture; exercitus|exercise; domus|domestic, dome; res|republic, reality; dies|diary, diurnal; spes|despair, desperate;
nox|nocturnal; annus|annual, anniversary; hora|hour; leo|leonine; animal|animal, animate; tempestas|tempest, tempestuous; custos|custody, custodian;
imperator|emperor, imperial; princeps|prince, principal; gens|gentle, genteel; opus|opera, operate; sequor|sequel, sequence, consequence; loquor|loquacious, eloquent;
patior|patient, passion; morior|moribund; egredior|egress; ingredior|ingredient; progredior|progress
`).map(r => ({ lat: r[0], words: r[1].split(',').map(s => s.trim()) }));

/* ---------- SENSE: which words make sense together in made-up sentences ----------
   Used by the "Serious / Silly / Both" sentence setting. Each noun gets one or
   more kinds; each transitive verb lists the kinds of object it can sensibly
   take; each adjective lists the kinds of noun it can sensibly describe.
   A serious sentence uses only sensible pairs ("the master announces the
   delay"); a silly one deliberately breaks them ("the master announces the
   house") while staying grammatically correct.
   Kinds:  p person   a animal   f food   d drink   m weapon   w writing (letter, book)
           y story    v money, gifts, rewards   o object you can hold or move
           b building or wall   c country, city, island   l land, place   r road
           s ship   g group (army, crowd)   e wild weather or water (storm, waves)
           z sound   n news (something that can be announced)   h time
           q quality (courage, loyalty)   k armed forces (copiae, exercitus)
   A noun with no kind is never used as a sensible object or described by an adjective. */
const NOUN_KIND = {
  aqua: 'd', cena: 'f', insula: 'lc', terra: 'lc', via: 'r', villa: 'b', silva: 'l', hasta: 'm', epistula: 'w', mensa: 'o', fabula: 'y',
  equus: 'a', ager: 'l', gladius: 'm', murus: 'b', cibus: 'f', bellum: 'n', templum: 'b', oppidum: 'bc', donum: 'v', vinum: 'd', verbum: 'w',
  patria: 'c', pecunia: 'v', sagitta: 'm', turba: 'g', unda: 'e', hortus: 'l', liber: 'w', locus: 'l', ventus: 'z', aurum: 'v',
  consilium: 'n', periculum: 'n', proelium: 'n', scutum: 'm', copiae: 'gk', arma: 'm', mora: 'n', clamor: 'z', vox: 'zq',
  mors: 'n', virtus: 'q', navis: 's', urbs: 'bc', mons: 'l', flumen: 'l', mare: 'l', hora: 'h', bestia: 'a', annus: 'h', praemium: 'v',
  telum: 'm', leo: 'a', tempestas: 'en', nox: 'h', gens: 'g', animal: 'a', dies: 'h', fides: 'q', exercitus: 'gk', impetus: 'n',
  senatus: 'g', domus: 'b', cornu: 'o',
  ianua: 'b', porta: 'b', taberna: 'b', victoria: 'n', poena: 'n', castra: 'b', forum: 'l', regnum: 'c', legio: 'gk', pes: 'o', caput: 'o', scelus: 'n'
};
NOUNS.forEach(n => { n.k = (n.flags.includes('p') ? 'p' : '') + (NOUN_KIND[n.nom] || ''); });
const CONCRETE = 'pafdmwovblcsgr';
/* verb: 'kinds that make sense | kinds that are borderline'. A silly sentence uses
   an object of neither sort, so it is plainly nonsense ("the girls eat the island").
   '*' as the borderline part: the verb suits too much to be made silly ("love", "see"). */
const VERB_OBJ = {
  amo: 'pafdlcbwvqy|*', porto: 'fdmwvo|pas', voco: 'pa|g', laudo: 'pawbcqfy|*', specto: 'pages|lbcrmwfvdoy', paro: 'fmsk|wgbdop',
  oppugno: 'bcpgas|lrk', neco: 'pa|g', supero: 'pagekn|sbcql', rogo: 'p|ga', aedifico: 'bsr|clmo', video: CONCRETE + 'e|*',
  habeo: 'afdmwovsb|*', moneo: 'pg|a', teneo: 'mwovaf|pdsy', terreo: 'pag|k', deleo: 'bsmwgr|clofvpk', iubeo: 'pg|ak',
  moveo: 'omasvk|pfdwbg', dico: '|wyzn', duco: 'pag|k', mitto: 'pwmvask|fdog', scribo: 'wy|', lego: 'wy|', rego: 'gc|pklr',
  pono: 'omwfv|mad', consumo: 'f|d', audio: 'pazy|gew', capio: 'pamvbcsfw|lrgkdo', facio: 'fmos|bvrwsky', iacio: 'm|ofv',
  cupio: 'fdvmsowcbla|*', ostendo: 'wmvoasrf|pbcldyq', exspecto: 'pgsfwhe|kndy', libero: 'pac|gk', narro: 'y|wn', nuntio: 'n|ywz',
  occupo: 'cblsmvr|fdok', saluto: 'pg|a', servo: 'pacbsg|kmvlrwfo', vulnero: 'pa|gk', colligo: 'mfvwo|d', defendo: 'pcbslr|gkamvq',
  occido: 'pa|gk', reduco: 'pag|k', trado: 'pmvwfocs|abkgd', vinco: 'pgc|ka', invenio: CONCRETE + '|*', punio: 'p|ga',
  accipio: 'wvmfdo|ps', conspicio: 'pasgbcle|rmwfdovk', iuvo: 'pg|ak', relinquo: 'pacblsgmr|*', peto: 'pcblvfa|rmwsdok',
  cogo: '|pgka', pello: 'a|pgk', custodio: 'pcbsmvlra|fdwokg', interficio: 'pa|gk', cognosco: '|n', promitto: 'vf|dmows',
  quaero: CONCRETE + '|*',
  celo: 'vmwofa|p', invito: 'p|g', oro: 'p|g', debeo: 'v|', doceo: 'p|g', adduco: 'pag|k', ascendo: 'lb|s', emo: 'fdvomwa|s', gero: 'm|',
  incendo: 'bslc|w', intellego: 'wy|n', opprimo: 'pgc|k', reddo: 'vmwfo|pa', tollo: 'mo|wfv', traho: 'pao|ms', vendo: 'fdvomwa|s', rapio: 'pamvfwo|d', conficio: 'w|'
  /* dico, cogo and cognosco have no sensible object among the nouns in the lists, so serious sentences leave them out */
};
VERBS.forEach(v => { const [o, m] = (VERB_OBJ[v.lemma] || '|*').split('|'); v.obj = o; v.meh = m || ''; });
/* adjectives: kinds of noun they suit, or a list of particular nouns ('=' first) */
const ADJ_FIT = {
  bonus: 'pafdmwoblcsgry', malus: 'pafdmwoblcsgry', magnus: 'pamwoblcsgre', parvus: 'pamwoblcsg', multus: 'pamwoblcsg',
  laetus: 'p', iratus: 'pa', fessus: 'pa', novus: 'mwovbsr', pulcher: 'pamoblcsrwy', miser: 'pa', clarus: 'pbcy',
  altus: '=murus,mons,unda', notus: 'pbclry', saevus: 'pae', tutus: 'pbclrs', validus: 'pabs', sacer: '=silva,mons,aqua,via,insula',
  fortis: 'p', tristis: 'p', crudelis: 'p', facilis: '=via,fabula,liber,epistula', difficilis: '=via,fabula,liber,epistula', nobilis: 'p',
  ingens: 'pamoblcsge', audax: 'p', felix: 'p', sapiens: 'p', longus: '=via,hasta,murus,epistula,fabula,nox,hora,annus,dies,flumen',
  primus: 'pamwoblcsgrhy', celer: 'pas',
  dirus: 'paen', lentus: 'pas', perterritus: 'pa', scelestus: 'p', stultus: 'p', ferox: 'pa', fidelis: 'pa', gravis: 'mon', infelix: 'p', brevis: 'yw', diligens: 'p', proximus: 'lbc'
  /* omnis ("all") and ceteri ("the rest") do not go between "the" and a noun in English, so they are not used in sentences */
};
ADJECTIVES.forEach(a => { a.fit = ADJ_FIT[a.lemma] || ''; });

root.LATIN_DATA = { NOUNS, VERBS, DEPONENTS, ADJECTIVES, COMPARISON, ADVERBS, CONJUNCTIONS, PREPOSITIONS, OTHERS, GCSE_OTHERS, NUMBERS, ORDINALS, ABL_ABS, DERIVATIVES };
})(typeof window !== 'undefined' ? window : globalThis);
