/* =====================================================================
   DERIVATION OF THE DAY ("Origo diei" / "Ἔτυμον τῆς ἡμέρας"): a stone in
   the Hodie strip on the homepage that turns over like the fact of the day.
   The front shows an English word; the back shows the Latin (or, on the
   Greek site, Greek) words it comes from, with what they mean.

   The words go far beyond the syllabus on purpose. Everyone sees the same
   word on the same day, and a few dates have a word that suits them
   (see DATES). Load it after famous.js, which supplies the stone's look
   and the click that turns it over:
     <script src="shared/derivatio.js"></script>        (Latin homepage)
     <script src="../shared/derivatio.js"></script>     (Greek homepage)

   To add a word, add a line to the list:
     english word | root = meaning + root = meaning | a short note (optional)
   Put G: in front of a Greek root on the Latin list (and L: in front of a
   Latin root on the Greek list) and it is labelled as such.
   ===================================================================== */
(function (root) {
'use strict';
const GREEK = /\/greek\//.test(location.pathname);

const LATIN = `
manuscript|manus = hand + scrībō, scrīptum = I write|Written by hand, before printing.
aqueduct|aqua = water + dūcō, ductum = I lead|A channel that leads water into a town.
agriculture|ager, agrī = field + colō, cultum = I farm, I look after|Looking after the fields.
benevolent|bene = well + volō = I wish|Wishing others well.
malevolent|male = badly + volō = I wish|Wishing others harm.
omnivore|omnis = all + vorō = I swallow, I devour|An animal that eats everything.
carnivore|carō, carnis = flesh + vorō = I swallow, I devour|An animal that eats meat.
herbivore|herba = grass, plant + vorō = I swallow, I devour|An animal that eats plants.
pedestrian|pedester = on foot + pēs, pedis = foot|Someone who goes on foot.
centipede|centum = a hundred + pēs, pedis = foot|Most have far fewer than a hundred legs.
millennium|mīlle = a thousand + annus = year|A thousand years.
mile|mīlle passūs = a thousand paces|A Roman pace was two steps, about five feet.
ventriloquist|venter, ventris = belly + loquor = I speak|Someone who seems to speak from their belly.
circumnavigate|circum = around + nāvigō = I sail (nāvis = ship)|To sail all the way around.
submarine|sub = under + mare, maris = sea|A boat that goes under the sea.
insect|in = into + secō, sectum = I cut|An animal "cut into" sections: head, thorax, abdomen.
dentist|dēns, dentis = tooth|Someone who looks after your teeth.
dandelion|dēns, dentis = tooth + leō, leōnis = lion|"Lion's tooth" (French dent-de-lion), from its jagged leaves.
vinegar|vīnum = wine + ācer = sharp, sour|Sour wine, through French vin aigre.
salary|sāl, salis = salt|From salārium, money paid to Roman soldiers, said to be for buying salt.
candidate|candidus = shining white|Romans standing for office wore a specially whitened toga, the toga candida.
sinister|sinister = on the left|The left side was thought to be unlucky.
dexterity|dexter = on the right, skilful|Skill with the hands, as if with your right hand.
ambidextrous|ambō = both + dexter = right hand|Able to use both hands as well as a right hand.
tremendous|tremō = I tremble|Tremendus: "to be trembled at".
stupendous|stupeō = I am amazed|Stupendus: "to be marvelled at".
agenda|agō = I do|Agenda: "things to be done".
memorandum|memorō = I remind, I mention|Memorandum: "a thing to be remembered".
companion|cum = with + pānis = bread|Someone you share your bread with.
muscle|mūsculus = little mouse (mūs = mouse)|A flexing muscle was thought to look like a mouse moving under the skin.
disaster|dis- = badly + G:astrum = star|An "ill-starred" event: the stars were thought to be against you.
capital|caput, capitis = head|The head city of a country, or a "head" letter.
decapitate|dē = from + caput, capitis = head|To cut the head off.
pupil|pūpilla = little girl, little doll|A young person being taught, and also the dark centre of your eye, where you see a tiny doll-like reflection of yourself.
ludicrous|lūdus = game, play + lūdō = I play|So silly it seems like a joke.
prelude|prae = before + lūdō = I play|A piece played before the main one.
nocturnal|nox, noctis = night|Active at night.
equinox|aequus = equal + nox, noctis = night|When day and night are the same length.
solstice|sōl = sun + sistō = I stand still|When the sun seems to stop moving north or south in the sky.
lunatic|lūna = moon|Madness was once blamed on the moon.
subterranean|sub = under + terra = earth|Under the ground.
Mediterranean|medius = middle + terra = land|The sea in the middle of the lands.
peninsula|paene = almost + īnsula = island|Land that is almost an island.
biscuit|bis = twice + coquō, coctum = I cook|Twice-cooked, through French.
recipe|recipe = take! (from recipiō = I take)|Old prescriptions for medicine began with "recipe".
veto|vetō = I forbid|What a Roman tribune said to block a law.
exit|exit = he/she goes out|A stage direction in old plays.
alibi|alibī = elsewhere|Proof that you were somewhere else.
umbrella|umbra = shade, shadow|Through Italian ombrella, "a little shade".
triangle|trēs = three + angulus = corner|A shape with three corners.
quadruped|quattuor = four + pēs, pedis = foot|An animal with four feet.
duel|duellum = an old word for bellum, war|Later linked with duo, two, as a duel is fought by two.
belligerent|bellum = war + gerō = I wage|Ready to wage war, or eager to pick a fight.
rebel|re- = again + bellum = war|Rebellāre: to make war again, as a conquered people did.
magnanimous|magnus = great + animus = mind, spirit|Generous: having a great spirit.
unanimous|ūnus = one + animus = mind|Everyone of one mind.
equestrian|equus = horse + eques = horseman|To do with riding horses.
library|liber, librī = book|Liber first meant the inner bark of a tree, which was written on.
projectile|prō = forward + iaciō, iactum = I throw|Something thrown forward.
interrupt|inter = between + rumpō, ruptum = I break|To break into a conversation.
manufacture|manus = hand + faciō, factum = I make|Made by hand, though now usually by machine.
manicure|manus = hand + cūra = care|Care of the hands.
president|prae = in front + sedeō = I sit|The one who sits in front.
supervise|super = over + videō, vīsum = I see|To oversee.
television|G:tēle = far off + vīsiō = seeing (videō = I see)|A mixed word: half Greek, half Latin.
contradict|contrā = against + dīcō, dictum = I say|To speak against.
verdict|vērus = true + dīcō, dictum = I say|A "true saying", through medieval Latin vērēdictum.
valediction|valē = farewell + dīcō, dictum = I say|Saying goodbye.
infant|in- = not + fārī = to speak|A child who cannot yet speak.
nativity|nāscor, nātus = I am born|A birth, especially the birth of Jesus.
Advent|ad = to + veniō, ventum = I come|The coming of Christmas.
arena|harēna = sand|The floor of an amphitheatre was covered in sand.
gladiolus|gladius = sword|Gladiolus means "little sword", from the shape of its leaves.
salutation|salūs, salūtis = health, safety + salūtō = I greet|Romans greeted each other by wishing good health.
survive|super = over + vīvō = I live|To live on after something.
convivial|cum = with + vīvō = I live|Convīvium was a feast: "living together".
aviation|avis = bird|Flying like a bird.
auspicious|avis = bird + speciō = I look at|An auspex watched birds to see if the gods favoured a plan.
inaugurate|in = in + augur = a priest who read omens|Augurs took the omens before anything important began.
January|Iānus = Janus|Janus, two-faced god of doorways and beginnings, who looks back and forward.
July|Iūlius = Julius|Named after Julius Caesar.
August|Augustus|Named after the first emperor, Augustus.
October|octō = eight|The eighth month of the old Roman year, which began in March.
December|decem = ten|The tenth month of the old Roman year, which began in March.
Saturday|Sāturnus = Saturn|Saturn's day. His festival, the Saturnalia, was in December.
senate|senex, senis = old man|A council of elders.
palace|Palātium = the Palatine Hill|The emperors lived on the Palatine Hill in Rome.
money|Monēta = a title of the goddess Juno|Rome's mint was beside the temple of Juno Moneta.
volcano|Vulcānus = Vulcan|The Roman god of fire and the forge.
cereal|Cerēs = Ceres|The Roman goddess of grain and harvest.
jovial|Iuppiter, Iovis = Jupiter|People born under the planet Jupiter were thought to be cheerful.
martial|Mars, Martis = Mars|The Roman god of war.
focus|focus = hearth, fireplace|The hearth was the centre of a Roman home.
index|index = forefinger, pointer|The finger you point with; an index points you to the page.
digit|digitus = finger|We first counted numbers on our fingers.
calculate|calculus = small pebble|Romans did sums with pebbles on a counting board.
tandem|tandem = at last, at length|A joke: a bicycle where riders sit one behind the other, "at length".
quarantine|quadrāgintā = forty|Through Italian quaranta: ships were kept apart for forty days.
preposterous|prae = before + posterus = coming after|"Before-after": back to front, absurd.
rival|rīvus = stream|Rīvālēs were neighbours who shared the same stream.
ambition|ambiō = I go round|Roman candidates went round asking for votes.
sacrifice|sacer = holy + faciō = I make|To make something holy by offering it.
supercilious|supercilium = eyebrow|Looking down on others with raised eyebrows.
accident|ad = towards + cadō = I fall|Something that "falls" on you.
delirious|dē = away from + līra = furrow|To go off the straight furrow while ploughing.
investigate|in = in + vestīgium = footprint|To follow the footprints.
pecuniary|pecūnia = money (pecus = cattle)|Wealth was once counted in cattle.
vaccine|vacca = cow|The first vaccine used cowpox to protect against smallpox.
alarm|arma = weapons|Through Italian all'arme!, "to arms!"
excruciating|ex = out + cruciō = I torture (crux = cross)|Painful like torture.
ventilate|ventus = wind|To let air blow through.
explode|ex = out + plaudō = I clap|To clap an actor off the stage. Only later did it mean "blow up".
hibernate|hībernus = wintry (hiems = winter)|To spend the winter asleep.
fortitude|fortis = brave, strong|Courage in pain or trouble.
omnipotent|omnis = all + potēns = powerful|All-powerful.
eloquent|ē = out + loquor = I speak|Speaking out well.
procrastinate|prō = forward + crās = tomorrow|To put things off until tomorrow.
`;

const GREEK_LIST = `
telephone|τῆλε = far off + φωνή = voice, sound|A voice from far off.
telescope|τῆλε = far off + σκοπέω = I look at|For looking at things far off.
microscope|μικρός = small + σκοπέω = I look at|For looking at small things.
dinosaur|δεινός = terrible + σαῦρος = lizard|A "terrible lizard", named in 1842.
hippopotamus|ἵππος = horse + ποταμός = river|A "river horse".
rhinoceros|ῥίς, ῥινός = nose + κέρας = horn|A "nose horn".
octopus|ὀκτώ = eight + πούς, ποδός = foot|Eight feet (really eight arms).
democracy|δῆμος = the people + κράτος = power|Power belongs to the people.
aristocracy|ἄριστος = best + κράτος = power|Rule by the "best" people.
monarchy|μόνος = alone + ἄρχω = I rule|Rule by one person.
anarchy|ἀν- = without + ἀρχή = rule|Having no ruler.
autograph|αὐτός = self + γράφω = I write|Something written by the person themselves.
biography|βίος = life + γράφω = I write|Writing about someone's life.
photograph|φῶς, φωτός = light + γράφω = I write, I draw|Drawing with light.
pentagon|πέντε = five + γωνία = angle|A shape with five angles.
alphabet|ἄλφα + βῆτα|The first two letters of the Greek alphabet.
orthodontist|ὀρθός = straight + ὀδούς, ὀδόντος = tooth|Someone who straightens teeth.
psychology|ψυχή = soul, mind + λόγος = word, study|The study of the mind.
philosophy|φιλέω = I love + σοφία = wisdom|The love of wisdom.
Philadelphia|φίλος = friend, loving + ἀδελφός = brother|The city of brotherly love.
Philip|φίλος = friend, loving + ἵππος = horse|A lover of horses.
hippodrome|ἵππος = horse + δρόμος = race, racecourse|A racecourse for horses and chariots.
astronaut|ἄστρον = star + ναύτης = sailor|A sailor among the stars.
nausea|ναῦς = ship|Seasickness.
astronomy|ἄστρον = star + νόμος = law, arrangement|Studying the laws of the stars.
atom|ἀ- = not + τέμνω = I cut|Something too small to be cut. (We can now split atoms.)
anatomy|ἀνά = up + τέμνω = I cut|Cutting up a body to study it.
pandemic|πᾶς, παντός = all + δῆμος = the people|A disease that reaches all people.
panorama|πᾶν = all + ὅραμα = sight|A view of everything.
panic|Πάν = Pan|The god Pan could fill travellers with sudden fear.
music|Μοῦσα = a Muse|The art of the Muses, goddesses of the arts.
museum|Μουσεῖον = a shrine of the Muses|The Museum at Alexandria was a great centre of learning.
echo|Ἠχώ = Echo|A nymph who could only repeat the last words she heard.
narcissistic|Νάρκισσος = Narcissus|A young man who fell in love with his own reflection.
tantalise|Τάνταλος = Tantalus|Punished in the Underworld with food and water always just out of reach.
atlas|Ἄτλας = Atlas|The Titan who held up the sky; he was pictured on early books of maps.
hypnosis|ὕπνος = sleep|A sleep-like state. Hypnos was the god of sleep.
synchronise|σύν = with, together + χρόνος = time|To make things happen at the same time.
chronological|χρόνος = time + λόγος = word, account|In order of time.
symphony|σύν = with, together + φωνή = sound|Sounding together.
sympathy|σύν = with + πάθος = feeling, suffering|Feeling with someone.
apathy|ἀ- = without + πάθος = feeling|Not caring at all.
thermometer|θερμός = hot + μέτρον = measure|For measuring heat.
kilometre|χίλιοι = a thousand + μέτρον = measure|A thousand metres.
pterodactyl|πτερόν = wing + δάκτυλος = finger|Its wing stretched from one very long finger.
helicopter|ἕλιξ, ἕλικος = spiral + πτερόν = wing|A spinning wing.
triceratops|τρεῖς = three + κέρας = horn + ὤψ = face|A three-horned face.
crocodile|κροκόδειλος = lizard|Herodotus says Greeks named the Egyptian crocodiles after the lizards on their walls at home.
amphibian|ἀμφί = on both sides + βίος = life|Living both in water and on land.
amphitheatre|ἀμφί = around + θέατρον = a place for watching|A theatre with seats all the way round.
hypocrite|ὑποκριτής = actor|Someone who is acting a part.
tragedy|τράγος = goat + ᾠδή = song|"Goat song": nobody knows quite why.
comedy|κῶμος = party, revel + ᾠδή = song|A song for a party.
melody|μέλος = song, tune + ᾠδή = song|A tune.
catastrophe|κατά = down + στρέφω = I turn|An overturning: the sudden end of a tragedy.
apostrophe|ἀπό = away + στρέφω = I turn|A mark showing that a letter has been "turned away".
encyclopaedia|ἐν = in + κύκλος = circle + παιδεία = education|An all-round education.
bicycle|L:bi- = two + κύκλος = circle, wheel|A mixed word: half Latin, half Greek.
Cyclops|κύκλος = circle + ὤψ = eye|"Round eye": the one-eyed giant Odysseus met.
cyclone|κυκλόω = I go round|A storm that whirls round.
planet|πλανήτης = wanderer|The planets "wander" across the sky against the fixed stars.
comet|κομήτης = long-haired|A star with long hair: its tail.
galaxy|γάλα, γάλακτος = milk|Our galaxy is the Milky Way.
cosmetics|κόσμος = order, ornament|Things to adorn yourself with.
microphone|μικρός = small + φωνή = sound|It makes small sounds louder.
megaphone|μέγας = big + φωνή = sound|It makes your voice big.
xylophone|ξύλον = wood + φωνή = sound|The sound of wood.
nostalgia|νόστος = homecoming + ἄλγος = pain|Homesickness, like Odysseus longing for Ithaca.
analgesic|ἀν- = without + ἄλγος = pain|A painkiller.
anaesthetic|ἀν- = without + αἴσθησις = feeling|Something that stops you feeling pain.
dyslexia|δυσ- = bad, difficult + λέξις = word|Difficulty with words.
hydrophobia|ὕδωρ, ὕδατος = water + φόβος = fear|A fear of water.
arachnophobia|ἀράχνη = spider + φόβος = fear|A fear of spiders. Arachne was turned into a spider by Athena.
xenophobia|ξένος = stranger, foreigner + φόβος = fear|A fear or dislike of foreigners.
pedagogue|παῖς, παιδός = child + ἄγω = I lead|The paidagōgos was the slave who led children to school.
school|σχολή = free time, leisure|Free time was spent in learning and discussion.
academy|Ἀκαδήμεια = the Academy|Plato taught in a grove named after the hero Academus.
marathon|Μαραθών = Marathon|A runner was said to have run from Marathon to Athens with news of the victory.
stadium|στάδιον = a stade (about 185 metres)|A race of one stade, and the track it was run on.
gymnasium|γυμνός = naked|Greek athletes trained naked.
athlete|ἆθλον = prize|Someone who competes for a prize.
pentathlon|πέντε = five + ἆθλος = contest|Five events.
idiot|ἰδιώτης = private person|Someone who took no part in public life.
ostracise|ὄστρακον = piece of broken pottery|Athenians voted to exile someone by scratching their name on a piece of pottery.
metropolis|μήτηρ = mother + πόλις = city|A "mother city".
necropolis|νεκρός = dead + πόλις = city|A city of the dead: a large cemetery.
acropolis|ἄκρος = highest + πόλις = city|The high city.
cemetery|κοιμητήριον = a place for sleeping|Christians thought of the dead as sleeping.
sarcophagus|σάρξ, σαρκός = flesh + φαγεῖν = to eat|A "flesh-eating" stone coffin.
dragon|δράκων = serpent|Perhaps from δέρκομαι, I see clearly: the sharp-eyed one.
python|Πύθων = Python|The serpent at Delphi killed by Apollo.
chaos|χάος = empty space|In Greek myth, Chaos came first, before everything else.
character|χαρακτήρ = stamp, engraving tool|The mark stamped on something.
eureka|εὕρηκα = I have found it|What Archimedes is said to have shouted in his bath.
mathematics|μάθημα = something learned (μανθάνω = I learn)|What is learned.
geometry|γῆ = earth + μέτρον = measure|Measuring land.
diameter|διά = through + μέτρον = measure|A measurement through the middle.
method|μετά = after + ὁδός = road, way|Following a way.
exodus|ἐξ = out + ὁδός = road, way|A way out.
electric|ἤλεκτρον = amber|Rubbed amber picks up dust and hair.
magnet|Μάγνης λίθος = stone of Magnesia|Magnetic stones were found near Magnesia.
dynamite|δύναμις = power|Explosive power.
energy|ἐν = in + ἔργον = work|Work within.
allergy|ἄλλος = other + ἔργον = work|A different reaction from usual.
chameleon|χαμαί = on the ground + λέων = lion|A "ground lion".
rhododendron|ῥόδον = rose + δένδρον = tree|A rose tree.
chrysanthemum|χρυσός = gold + ἄνθεμον = flower|A golden flower.
anthology|ἄνθος = flower + λέγω = I gather|A gathering of flowers: a collection of poems.
geranium|γέρανος = crane|Its seed pod looks like a crane's beak.
euphoria|εὖ = well + φέρω = I bear, I carry|A feeling of great happiness.
eulogy|εὖ = well + λόγος = word|Speaking well of someone.
telepathy|τῆλε = far off + πάθος = feeling|Feeling from far off.
Bible|βιβλίον = book|From βύβλος, papyrus, named after the port of Byblos.
biology|βίος = life + λόγος = word, study|The study of life.
antibiotic|ἀντί = against + βίος = life|It works against living germs.
hemisphere|ἡμι- = half + σφαῖρα = ball|Half a globe.
hypothermia|ὑπό = under + θέρμη = heat|A body temperature below normal.
hypodermic|ὑπό = under + δέρμα = skin|Under the skin.
pachyderm|παχύς = thick + δέρμα = skin|A thick-skinned animal, such as an elephant.
dodecahedron|δώδεκα = twelve + ἕδρα = seat, face|A solid with twelve faces.
Christmas|Χριστός = anointed (χρίω = I anoint)|Christ's Mass: Christos translates the Hebrew "Messiah".
Epiphany|ἐπί = upon + φαίνω = I show|An appearing: the Magi visit the baby Jesus.
angel|ἄγγελος = messenger|God's messenger.
church|κυριακόν = the Lord's (house)|From κύριος, lord.
`;

/* a word for a few days of the year (month-day) */
const DATES = GREEK
  ? { '12-25': 'Christmas', '01-06': 'Epiphany', '12-24': 'angel', '03-14': 'mathematics', '04-22': 'geometry' }
  : { '12-25': 'nativity', '12-21': 'solstice', '12-17': 'Saturday', '12-01': 'Advent', '01-01': 'January', '03-20': 'equinox', '06-21': 'solstice', '09-22': 'equinox' };

function parse(text, other) {
  return text.trim().split('\n').map(line => {
    const [word, roots, note] = line.split('|');
    return { word: word.trim(), note: (note || '').trim(), roots: roots.split(' + ').map(r => {
      r = r.trim(); let tag = '';
      if (r.startsWith(other + ':')) { tag = other === 'G' ? 'Greek' : 'Latin'; r = r.slice(2); }
      const i = r.indexOf(' = ');
      return i < 0 ? { w: r, m: '', tag } : { w: r.slice(0, i), m: r.slice(i + 3), tag };
    }) };
  });
}
const WORDS = GREEK ? parse(GREEK_LIST, 'L') : parse(LATIN, 'G');
const BY_WORD = {}; WORDS.forEach(w => { BY_WORD[w.word] = w; });

const pad = n => String(n).padStart(2, '0');
function dayNumber(d) { return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
/* a fixed shuffle, so the order is the same for everyone */
function order(n, seed) {
  const a = Array.from({ length: n }, (_, i) => i); let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const ORDER = order(WORDS.length, GREEK ? 3141 : 2753);
function wordOfDay(d) {
  d = d || new Date();
  const fixed = DATES[pad(d.getMonth() + 1) + '-' + pad(d.getDate())];
  if (fixed && BY_WORD[fixed]) return BY_WORD[fixed];
  return WORDS[ORDER[dayNumber(d) % WORDS.length]];
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const HEAD = GREEK ? { stone: 'ΕΤΥΜΟΝ', sub: 'Ἔτυμον τῆς ἡμέρας', lang: 'el', from: 'Greek' }
  : { stone: 'ORIGO DIEI', sub: 'Origo diei', lang: 'la', from: 'Latin' };

function addCSS() {
  if (document.getElementById('dv-css')) return;
  const st = document.createElement('style'); st.id = 'dv-css';
  st.textContent = `
/* the derivation stone: the same marble stone as the fact of the day, in a warmer, sandier stone */
.fx-stone.dv-stone .fx-face { background:
    linear-gradient(120deg, transparent 44%, rgba(150, 110, 70, .22) 45%, transparent 46.5%),
    linear-gradient(30deg, transparent 70%, rgba(150, 110, 70, .18) 71%, transparent 72.5%),
    radial-gradient(ellipse at 25% 20%, #fffaf0 0%, transparent 55%),
    radial-gradient(ellipse at 80% 85%, #e3cfae 0%, transparent 60%),
    linear-gradient(180deg, #f6ecdb, #e8d6b8); border-color: #c4ab86; }
.fx-stone.dv-stone .fx-back { transform: rotateY(180deg); background:
    radial-gradient(ellipse at 70% 15%, #fffaf0 0%, transparent 55%),
    linear-gradient(180deg, #f5ead8, #e6d3b3); }
.dv-stone .fx-carve { color: #9a8160; }
.dv-word { font-family: var(--f-display, Georgia, serif); font-weight: 700; font-size: 1.35rem; color: #5a3f1e; line-height: 1.15; overflow-wrap: anywhere; }
.dv-stone .fx-back { gap: 5px; padding: 12px 10px; justify-content: center; }
.dv-stone .fx-back .dv-word { font-size: 1.05rem; }
.dv-roots { display: flex; flex-direction: column; gap: 3px; margin: 0; padding: 0; list-style: none; font-family: var(--f-body, system-ui, sans-serif); font-size: .86rem; line-height: 1.3; color: #2b2418; }
.dv-r b { display: block; }
.dv-roots b { font-family: var(--f-latin, Georgia, serif); font-size: 1rem; color: #6b3d12; }
.dv-roots i { font-style: normal; font-size: .7rem; text-transform: uppercase; letter-spacing: .05em; color: #8a7350; border: 1px solid #c9b18a; border-radius: 4px; padding: 0 3px; margin-left: 3px; }
.dv-note { font-family: var(--f-body, system-ui, sans-serif); font-size: .78rem; line-height: 1.3; color: #5b4c36; font-style: italic; }
.hodie-row .fx-stone.dv-stone .fx-carve { font-size: 1.05rem; padding: 6px 4px; }
`;
  (document.head || document.documentElement).appendChild(st);
}

function stoneHTML(d) {
  addCSS();
  const w = wordOfDay(d);
  const roots = w.roots.map(r => `<span class="dv-r"><b lang="${r.tag === 'Greek' ? 'el' : r.tag === 'Latin' ? 'la' : HEAD.lang}">${esc(r.w)}</b>${r.tag ? `<i>${r.tag}</i>` : ''}${r.m ? ` ${esc(r.m)}` : ''}</span>`).join('');
  return `<button type="button" class="fx-stone dv-stone" aria-pressed="false" aria-label="${esc(HEAD.sub)}, derivation of the day: ${esc(w.word)}. Turn the stone over to see the ${HEAD.from} it comes from.">
    <span class="fx-sin"><span class="fx-face fx-front"><span class="fx-carve">${esc(HEAD.stone)}</span><span class="dv-word">${esc(w.word)}</span><span class="fx-hint">where does it come from? click to turn over</span></span>
    <span class="fx-face fx-back"><span class="dv-word">${esc(w.word)}</span><span class="dv-roots">${roots}</span>${w.note ? `<span class="dv-note">${esc(w.note)}</span>` : ''}<span class="fx-hint">click to turn back</span></span></span></button>`;
}

root.Derivatio = { WORDS, wordOfDay, stoneHTML, DATES };
})(window);
