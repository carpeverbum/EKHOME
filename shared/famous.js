/* =====================================================================
   FAMOUS ROMANS AND GREEKS, and a FUN FACT, for each day.
   On each homepage: "Did you know?" (a fact about Rome or Greece that
   changes every day) and "Famous Roman / Greek of the day" (a portrait
   with quick facts). Clicking the famous person opens their card; reading
   it and pressing "Collect" adds them to the pupil's collection, which is
   shown in the Forum (Latin) or the Agora (Greek).
   The collection is kept in this browser only, like the rest of the
   pupil's progress.

   TO ADD A FACT: add a line to ROMAN_FACTS or GREEK_FACTS.
   TO ADD A PERSON: add an entry to ROMANS or GREEKS. "look" describes the
   portrait (see EK.bust in visuals.js for the choices). Give each person a
   new id; never change an id, or pupils who collected them will lose them.
   ===================================================================== */
(function (root) {
'use strict';
const GREEK = /\/greek\//.test(location.pathname);
const KEY = GREEK ? 'greekGames-famous-v1' : 'latinGames-famous-v1';
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* ---------------- Did you know? ---------------- */
const ROMAN_FACTS = `
Roman public toilets had long stone benches with rows of holes, so people sat side by side and chatted.
Instead of toilet paper, many Romans probably used a sea sponge on a stick, called a tersorium, which was rinsed in water and shared.
Roman laundries (fullonicae) cleaned clothes with urine, which was collected in pots on street corners. The emperor Vespasian even taxed it, saying “Pecunia non olet”: money does not smell.
The Colosseum could hold around 50,000 spectators, and they could all leave through its 80 entrances in a few minutes.
To keep the crowd cool, the Colosseum had a huge awning called the velarium, worked by sailors from the Roman fleet.
The Colosseum’s real name was the Flavian Amphitheatre. “Colosseum” probably comes from a giant statue of Nero, the Colossus, which stood next to it.
Roman concrete could even set under water, and harbours built with it 2,000 years ago are still standing.
The dome of the Pantheon in Rome is still the largest dome of unreinforced concrete in the world, almost 1,900 years after it was built.
Rich Romans ate dinner lying on couches around a low table, in a dining room called a triclinium.
The Romans’ favourite sauce was garum, made from fish guts left to ferment in the sun for weeks.
Roman children played games with nuts, rather like marbles. “Nuces relinquere”, “to leave the nuts behind”, meant to grow up.
A freeborn Roman boy wore a lucky charm called a bulla round his neck until he became a man, at about 14 to 16.
A Roman citizen man usually had three names: a praenomen, a nomen (his family) and a cognomen, as in Gaius Julius Caesar.
Many Roman surnames began as nicknames. Cicero means “chickpea”, and the poet Ovid’s family name, Naso, means “big nose”.
On a march, a Roman legion was expected to cover 20 Roman miles (about 30 km) in five hours, carrying heavy packs.
A Roman mile was a thousand paces: mille passus. That is where our word “mile” comes from.
The Via Appia, the “queen of roads”, was begun in 312 BC, and you can still walk on parts of it today.
By the 3rd century AD, eleven aqueducts brought fresh water into the city of Rome.
Hadrian’s Wall runs for 73 miles (80 Roman miles) across northern England, from Wallsend to Bowness-on-Solway.
At Vindolanda, near Hadrian’s Wall, archaeologists found a birthday party invitation written on a thin wooden tablet about 1,900 years ago.
London began as the Roman town of Londinium, founded around AD 50 beside a bridge over the Thames.
At Bath (Aquae Sulis), Romans threw “curse tablets” into the sacred spring, asking the goddess Sulis Minerva to punish people who had stolen from them.
Roman baths had a hot room (caldarium), a warm room (tepidarium) and a cold plunge (frigidarium).
Romans did not use soap to wash. They rubbed olive oil into their skin and scraped it off, with the dirt, using a curved tool called a strigil.
Rich Romans had underfloor heating called a hypocaust: hot air from a furnace flowed under the floor, which rested on little stacks of tiles.
July is named after Julius Caesar, and August after the emperor Augustus.
September, October, November and December mean the 7th, 8th, 9th and 10th months, because the earliest Roman year began in March.
To fix the calendar, Julius Caesar made the year 46 BC last 445 days. Then he brought in a year of 365 days with a leap day every four years.
At the winter festival of Saturnalia, Romans gave each other presents, and masters sometimes served their slaves at dinner.
Six Vestal Virgins kept the sacred fire of Vesta burning. They served the goddess for at least thirty years.
Before a battle, Roman generals watched how the sacred chickens ate. If they ate greedily, it was a good sign.
In 249 BC, the commander Publius Claudius Pulcher threw the sacred chickens into the sea when they would not eat, saying “Let them drink!” He then lost the battle.
A retiarius was a gladiator who fought with a net, a trident and a dagger, and wore almost no armour.
Gladiators were expensive to train, so many fights ended without anyone being killed.
Chariot racing teams were called the Reds, the Whites, the Blues and the Greens, and fans were fiercely loyal to their colour.
The charioteer Gaius Appuleius Diocles won 1,462 races and earned about 35 million sesterces, making him one of the richest sportsmen ever.
A Pompeii graffito says: “I am amazed, O wall, that you have not fallen down, since you hold up the boring writings of so many people.”
A mosaic at the door of a house in Pompeii shows a fierce dog and the words CAVE CANEM: “beware of the dog”.
Pliny the Younger watched Vesuvius erupt from across the bay in AD 79, and described it in two letters to the historian Tacitus.
In 1863 the archaeologist Giuseppe Fiorelli poured plaster into the hollows left in the ash by the people of Pompeii, making the famous casts.
Romans could buy hot food and drink at street counters called thermopolia. Pompeii had dozens of them.
Most people in Rome lived in blocks of flats called insulae. Augustus limited them to about 70 Roman feet high, because they kept falling down or catching fire.
Augustus set up the vigiles, thousands of freedmen who fought fires and patrolled the streets of Rome at night.
The Great Fire of Rome in AD 64 burned for six days. Nero blamed the Christians for it.
Tyrian purple dye was made from thousands of sea snails, so it was fabulously expensive. In time, only emperors could wear a toga that was all purple.
SPQR stands for Senatus Populusque Romanus, “the Senate and People of Rome”. You can still see it on drain covers in Rome today.
The Romans used one letter, I, for both “i” and “j”, and one letter, V, for both “u” and “v”.
Roman numerals have no zero. The Romans did their sums on a counting board or an abacus.
According to the historian Cassius Dio, the emperor Claudius brought elephants with him when he came to Britain in AD 43.
Julius Caesar crossed to Britain twice, in 55 and 54 BC, but he did not conquer it.
In 218 BC Hannibal led his army, with 37 elephants, over the Alps to attack Rome.
When the Gauls tried to climb the Capitol at night, around 390 BC, the sacred geese of Juno honked and woke the Roman defenders.
Under Augustus, Rome probably had around a million people: no city in Europe was as big again until London, about 1,800 years later.
A toga was a semicircle of wool several metres long. It was so heavy and tricky that most Romans needed help to put it on.
Roman families had a shrine at home called a lararium, where they made offerings to the Lares, the spirits who protected the household.
Fashionable Roman women had very elaborate hairstyles, done by slaves called ornatrices.
It was said that the emperor Caligula planned to make his favourite horse, Incitatus, a consul.
Nero entered the chariot race at the Olympic Games. He fell out of his chariot, but was still declared the winner.
Pliny the Elder’s encyclopaedia, the Natural History, has 37 books on everything from stars to sea creatures.
The Pons Fabricius, built in 62 BC, is the oldest bridge in Rome still in use.
A loaf of bread baked on the day Vesuvius erupted was found at Herculaneum. It is stamped with the name of the baker’s slave, Celer.
Scrolls burned black by Vesuvius at Herculaneum are now being read for the first time, using X-ray scans and computers.
Roman soldiers swore an oath, the sacramentum, to their general and later to the emperor.
The eagle (aquila) was the most precious standard of a legion. Losing it was a terrible disgrace.
Romans wrote notes on wax tablets with a pointed stylus. The flat end of the stylus rubbed the wax smooth again.
The Roman Senate met in the Curia in the Forum. The building you can visit today was rebuilt by the emperor Diocletian.
Wealthy Romans kept a slave called a nomenclator, whose job was to whisper the names of the people they met.
The Romans believed that the Sibylline Books, bought by King Tarquin from a prophetess, held the secrets of Rome’s future.
`.trim().split('\n');

const GREEK_FACTS = `
By tradition, the first Olympic Games were held in 776 BC, at Olympia, in honour of Zeus.
Olympic winners won no gold medals: their prize was a crown of wild olive leaves.
Greek athletes competed naked. The word “gymnasium” comes from gymnos, “naked”.
Herodotus says that before the battle of Marathon a runner called Philippides ran from Athens to Sparta, about 240 km, in two days.
Married women could not watch the Olympic Games, but at Olympia there was a separate festival for women, the Heraia, with races for girls.
During the Olympic Games there was a sacred truce, so that athletes and spectators could travel safely to Olympia.
In the Olympic pankration, a mixture of boxing and wrestling, almost anything was allowed except biting and gouging eyes.
The word “alphabet” comes from the first two Greek letters, alpha and beta.
The Greeks borrowed their alphabet from the Phoenicians, and added letters for the vowels.
“Democracy” comes from dēmos, “the people”, and kratos, “power”. Athens began its democracy in about 508 BC.
To send a politician into exile for ten years, Athenians scratched his name on a piece of broken pottery called an ostrakon. This is called ostracism.
Athenians chose people for many jobs by lot, using a stone machine with slots called a kleroterion.
Athenian juries were huge: often 501 citizens, and sometimes more. Socrates was tried by a jury of 501.
In Athenian law courts, speeches were timed with a water clock called a klepsydra.
In Greek theatre all the actors were men, and they wore masks, even to play women.
The theatre at Epidaurus held about 14,000 people, and its sound is so good that a coin dropped on the stage can be heard in the back row.
Greek tragedies were performed in competitions at the festival of Dionysus, and the best playwright won a prize.
Spartan boys left home at the age of seven to begin the agoge, a tough training to make them soldiers.
Spartan girls ran races, wrestled and threw the javelin, which shocked many other Greeks.
“Laconic” means using very few words, after Laconia, the land of the Spartans. When Philip of Macedon threatened “If I invade Laconia…”, the Spartans replied: “If.”
The Spartans were said to use heavy iron bars as money, so that nobody would bother to steal it or hoard it.
The famous silver coins of Athens showed the head of Athena on one side and her owl on the other, so people called them “owls”.
A trireme was a warship with three rows of oars on each side, rowed by about 170 men.
In 480 BC, the Greek fleet led by Themistocles beat the much bigger Persian fleet at the battle of Salamis.
At Thermopylae in 480 BC, King Leonidas and his 300 Spartans, with a few thousand other Greeks, held back the huge Persian army for three days.
The columns of the Parthenon bulge slightly in the middle and lean a little inwards, to make them look perfectly straight from a distance.
Inside the Parthenon stood a statue of Athena about 12 metres tall, made of gold and ivory by the sculptor Pheidias.
The statue of Zeus at Olympia, also by Pheidias, was one of the Seven Wonders of the Ancient World.
The Colossus of Rhodes, a bronze statue of the sun god Helios over 30 metres tall, stood for only about 54 years before an earthquake knocked it down.
The Lighthouse of Alexandria, on the island of Pharos, was one of the Seven Wonders of the Ancient World. “Pharos” still means lighthouse in some languages.
The Library of Alexandria tried to own a copy of every book in the world. Ships in the harbour were searched for books to copy.
In about 240 BC, Eratosthenes worked out the size of the Earth using shadows, and got remarkably close to the right answer.
The Antikythera mechanism, found in a shipwreck in 1901, is a bronze machine full of gears that predicted eclipses: a kind of ancient computer.
Greek statues and temples were not plain white: they were painted in bright colours, which have mostly worn away.
Pandora did not open a box: in the Greek myth it was a large jar, a pithos. The “box” comes from a mistake in a translation.
The word “school” comes from the Greek scholē, which meant “leisure” or “free time”.
“Museum” comes from the Mouseion, a “place of the Muses” in Alexandria, where scholars lived and worked.
The word “panic” comes from the god Pan, who could fill travellers with sudden fear.
A book of maps is called an atlas, after the Titan Atlas, who held up the sky.
The Greeks believed Delphi was the centre of the world, where two eagles sent by Zeus from opposite ends of the earth met.
Over the temple of Apollo at Delphi were carved the words “Know yourself”: gnōthi seauton.
At a symposium (a drinking party), Greeks mixed their wine with water. Drinking it neat was thought uncivilised.
A favourite party game was kottabos: flicking the last drops of wine from your cup at a target.
Spartan mothers were said to tell their sons, as they handed them their shields: “Come back with this, or on it.”
Hoplites usually fought in a phalanx, a block of soldiers often eight rows deep, with their round shields overlapping.
Herodotus says that when a storm wrecked his bridge across the Hellespont, the Persian king Xerxes had the sea whipped 300 times.
The first coins were made in Lydia, next to the Greek cities of Ionia, around 600 BC. The Greeks soon made their own.
Winners at the Panathenaic Games in Athens won big painted jars full of olive oil from Athena’s sacred trees.
The followers of Pythagoras refused to eat beans.
The philosopher Diogenes lived in a large storage jar in the middle of Athens.
Aesop’s fables, such as The Tortoise and the Hare, have been told for about 2,500 years.
The Greek gods were said to live on Mount Olympus, the highest mountain in Greece, nearly 3,000 metres high.
The Greeks used letters as numbers: α was 1, β was 2, γ was 3, ι was 10 and ρ was 100.
In Greek, a question mark looks like an English semicolon (;).
Socrates never wrote anything down. We know about him from his pupils, Plato and Xenophon.
Alexander the Great founded around twenty cities named Alexandria, and one named after his horse, Bucephalus.
As a boy, Alexander tamed the wild horse Bucephalus by turning him to face the sun, because the horse was frightened of its own shadow.
At Mycenae, the archaeologist Heinrich Schliemann found a gold death mask in 1876 and called it the “Mask of Agamemnon”. It is actually even older than the Trojan War.
Wall paintings from Knossos in Crete show young people leaping over the backs of charging bulls.
The ancient writing called Linear B was deciphered in 1952 by Michael Ventris, who proved it was an early form of Greek.
In Aristophanes’ comedy The Birds, two Athenians persuade the birds to build a city in the sky called Cloudcuckooland.
Students learned Homer by heart. Some Greeks could recite the whole of the Iliad and the Odyssey.
Homer’s Iliad has about 15,700 lines, and the Odyssey about 12,100.
Sparta had two kings at the same time, from two different royal families.
The marathon race was invented for the first modern Olympic Games, in Athens in 1896, inspired by the legend of a runner from Marathon to Athens.
Greek doctors followed Hippocrates in looking for natural causes of illness, rather than blaming the gods.
Greek houses were built round a courtyard, with walls of mud brick. Burglars were called “wall-diggers” (toichōrychoi), because they dug through the walls.
`.trim().split('\n');

/* ---------------- Famous people ----------------
   n: name in English · l: name in Latin or Greek · d: dates · from: where from
   r: what they were · k: two or three things they are famous for
   look: the portrait (see EK.bust in visuals.js) */
const ROMANS = [
  { id: 'romulus', n: 'Romulus', l: 'Rōmulus', d: 'by tradition, ruled 753–716 BC', from: 'Alba Longa, in Latium', r: 'legendary founder and first king of Rome',
    k: ['According to legend, he and his twin brother Remus were thrown into the River Tiber as babies and saved by a she-wolf.', 'Roman tradition says he founded Rome on 21 April 753 BC, after quarrelling with Remus over where to build it.', 'The Romans believed he was taken up to the gods and worshipped as the god Quirinus.'],
    look: { dress: 'armour', drape: '#7a3a8a', hair: 'curly', beard: 1, head: 'gold', item: 'crown' } },
  { id: 'cincinnatus', n: 'Cincinnatus', l: 'Lūcius Quīnctius Cincinnātus', d: 'about 519–430 BC', from: 'Rome', r: 'farmer and dictator (from Roman tradition)',
    k: ['In 458 BC messengers found him ploughing his small farm and told him he had been made dictator, to rescue a Roman army trapped by the Aequi.', 'He defeated the enemy, gave up his power after only sixteen days, and went back to his plough.', 'Romans remembered him as the perfect citizen, who served his country and did not cling to power.'],
    look: { dress: 'tunic', cloth: '#c8a46a', hair: 'short', beard: 1, old: 1, hc: '#8a8478', item: 'field' } },
  { id: 'scipio', n: 'Scipio Africanus', l: 'Pūblius Cornēlius Scīpiō Āfricānus', d: '236–183 BC', from: 'Rome', r: 'general who defeated Hannibal',
    k: ['In 209 BC, aged about 26, he captured New Carthage, the Carthaginians’ main base in Spain.', 'He invaded Africa and beat Hannibal at the battle of Zama in 202 BC, ending the Second Punic War.', 'He was given the extra name “Africanus” for his victory in Africa.'],
    look: { dress: 'armour', hair: 'short', item: 'sword' } },
  { id: 'cato', n: 'Cato the Elder', l: 'Mārcus Porcius Catō', d: '234–149 BC', from: 'Tusculum, near Rome', r: 'statesman, censor and writer',
    k: ['As censor in 184 BC he was famously strict, punishing senators for luxury and bad behaviour.', 'He is said to have ended his speeches in the Senate with “Carthage must be destroyed”.', 'His book on farming is the oldest complete work of Latin prose that survives, and he wrote the first history of Rome in Latin.'],
    look: { dress: 'senator', hair: 'bald', hc: '#b8b2a8', old: 1, item: 'scroll' } },
  { id: 'cornelia', n: 'Cornelia', l: 'Cornēlia', d: 'about 190–115 BC', from: 'Rome', r: 'mother of the Gracchi',
    k: ['She was the daughter of Scipio Africanus and the mother of Tiberius and Gaius Gracchus, two famous reforming politicians.', 'When a visitor showed off her jewels, Cornelia pointed to her sons and said: “These are my jewels.”', 'The Romans set up a bronze statue of her: one of the first public statues of a real Roman woman.'],
    look: { dress: 'stola', cloth: '#8a5aa8', drape: '#e8d4f0', hair: 'bun', f: 1, old: 1, hc: '#8a8478', item: 'book' } },
  { id: 'marius', n: 'Gaius Marius', l: 'Gāius Marius', d: '157–86 BC', from: 'Arpinum, in Italy', r: 'general and seven times consul',
    k: ['He was consul seven times, more than anyone before him.', 'He reformed the army, and his soldiers carried so much kit that they were nicknamed “Marius’ mules”.', 'He defeated the invading Cimbri and Teutones, two huge German tribes.'],
    look: { dress: 'armour', hair: 'short', hc: '#6a6258', old: 1, item: 'standard' } },
  { id: 'spartacus', n: 'Spartacus', l: 'Spartacus', d: 'about 111–71 BC', from: 'Thrace (modern Bulgaria)', r: 'gladiator who led a slave revolt',
    k: ['In 73 BC he escaped from a gladiator school at Capua with about 70 others.', 'Tens of thousands of slaves joined him, and his army beat several Roman armies.', 'He was finally defeated by Crassus in 71 BC.'],
    look: { dress: 'tunic', cloth: '#8a6a44', drape: '#6a3a14', hair: 'curly', beard: 1, skin: 1, item: 'sword' } },
  { id: 'pompey', n: 'Pompey the Great', l: 'Gnaeus Pompēius Magnus', d: '106–48 BC', from: 'Picenum, in Italy', r: 'general and rival of Julius Caesar',
    k: ['In 67 BC he cleared the whole Mediterranean of pirates in about three months.', 'He conquered large parts of the East, including Syria and Jerusalem.', 'He lost the civil war against Julius Caesar at Pharsalus in 48 BC, and was killed in Egypt.'],
    look: { dress: 'armour', hair: 'wavy', item: 'trireme' } },
  { id: 'cicero', n: 'Cicero', l: 'Mārcus Tullius Cicerō', d: '106–43 BC', from: 'Arpinum, in Italy', r: 'orator, lawyer and writer',
    k: ['He was Rome’s greatest speaker. As consul in 63 BC he exposed Catiline’s plot to seize power.', 'More than 50 of his speeches and over 900 of his letters survive.', 'He made speeches against Mark Antony, who had him killed in 43 BC.'],
    look: { dress: 'senator', hair: 'short', hc: '#6a5a48', old: 1, item: 'scroll' } },
  { id: 'caesar', n: 'Julius Caesar', l: 'Gāius Iūlius Caesar', d: '100–44 BC', from: 'Rome', r: 'general, dictator and writer',
    k: ['He conquered Gaul (modern France) and wrote about it in his Gallic War, which pupils still read today.', 'In 49 BC he crossed the River Rubicon with his army, starting a civil war, and later became dictator for life.', 'He was murdered in the Senate on the Ides of March (15 March) 44 BC. The month of July is named after him.'],
    look: { dress: 'senator', hair: 'short', head: 'laurel', item: 'scroll' } },
  { id: 'catullus', n: 'Catullus', l: 'Gāius Valerius Catullus', d: 'about 84–54 BC', from: 'Verona', r: 'poet',
    k: ['He wrote love poems to a woman he called “Lesbia”.', 'One of his best-known poems is about the death of Lesbia’s pet sparrow.', 'About 116 of his poems survive, many of them short, witty and rude.'],
    look: { dress: 'toga', hair: 'curly', item: 'bird' } },
  { id: 'antony', n: 'Mark Antony', l: 'Mārcus Antōnius', d: '83–30 BC', from: 'Rome', r: 'general and politician',
    k: ['He was Julius Caesar’s right-hand man, and gave a famous speech at Caesar’s funeral.', 'He ruled the eastern half of the Roman world and became the partner of Cleopatra, Queen of Egypt.', 'Octavian (later Augustus) defeated him at the sea battle of Actium in 31 BC.'],
    look: { dress: 'armour', hair: 'curly', beard: 1, item: 'ship' } },
  { id: 'virgil', n: 'Virgil', l: 'Pūblius Vergilius Marō', d: '70–19 BC', from: 'Andes, near Mantua', r: 'poet',
    k: ['He wrote the Aeneid, an epic poem about the Trojan hero Aeneas, ancestor of the Romans.', 'He also wrote the Eclogues, poems about shepherds, and the Georgics, poems about farming.', 'Dying, he asked for the unfinished Aeneid to be burned, but Augustus would not allow it.'],
    look: { dress: 'toga', hair: 'short', head: 'laurel', item: 'scroll' } },
  { id: 'horace', n: 'Horace', l: 'Quīntus Horātius Flaccus', d: '65–8 BC', from: 'Venusia, in southern Italy', r: 'poet',
    k: ['He was the son of a freed slave, and became a friend of Augustus.', 'His Odes include the famous words “carpe diem”, “seize the day”.', 'As a young man he fought for Brutus on the losing side at the battle of Philippi.'],
    look: { dress: 'toga', hair: 'short', hc: '#6a6258', item: 'lyre' } },
  { id: 'livy', n: 'Livy', l: 'Titus Līvius', d: '59 BC – AD 17', from: 'Patavium (Padua)', r: 'historian',
    k: ['He wrote a history of Rome from its founding, called Ab Urbe Condita, in 142 books.', 'Only 35 of those books survive.', 'Many famous stories, such as Horatius holding the bridge, come from Livy.'],
    look: { dress: 'toga', hair: 'short', item: 'book' } },
  { id: 'augustus', n: 'Augustus', l: 'Imperātor Caesar Augustus', d: '63 BC – AD 14', from: 'Rome', r: 'the first Roman emperor',
    k: ['Born Gaius Octavius, he was the great-nephew and adopted son of Julius Caesar.', 'He defeated Antony and Cleopatra at Actium in 31 BC, and ruled Rome as its first emperor for over 40 years.', 'He boasted that he found Rome a city of brick and left it a city of marble. The month of August is named after him.'],
    look: { dress: 'armour', hair: 'short', head: 'laurel', item: 'eagle' } },
  { id: 'livia', n: 'Livia', l: 'Līvia Drūsilla', d: '58 BC – AD 29', from: 'Rome', r: 'empress, wife of Augustus',
    k: ['She was married to Augustus for over fifty years, and was one of his most trusted advisers.', 'Her son Tiberius became the second emperor.', 'Her villa at Prima Porta had a famous painted garden room, which you can see in a museum in Rome.'],
    look: { dress: 'stola', cloth: '#2f6fb0', drape: '#f6efe0', hair: 'bun', head: 'veil', f: 1, item: 'tree' } },
  { id: 'ovid', n: 'Ovid', l: 'Pūblius Ovidius Nāsō', d: '43 BC – AD 17', from: 'Sulmo, in Italy', r: 'poet',
    k: ['His Metamorphoses tells over 250 myths about change, such as Daedalus and Icarus, and King Midas.', 'In AD 8, Augustus banished him to Tomis on the Black Sea, for “a poem and a mistake”.', 'He never returned to Rome, and wrote sad poems from exile.'],
    look: { dress: 'toga', hair: 'curly', head: 'laurel', item: 'book' } },
  { id: 'tiberius', n: 'Tiberius', l: 'Tiberius Caesar Augustus', d: '42 BC – AD 37', from: 'Rome', r: 'the second Roman emperor',
    k: ['He was a successful general before he became emperor in AD 14.', 'In his later years he ruled the Empire from the island of Capri.', 'Jesus was crucified in Judaea while Tiberius was emperor.'],
    look: { dress: 'toga', hair: 'short', head: 'laurel', old: 1, item: 'coins' } },
  { id: 'caligula', n: 'Caligula', l: 'Gāius Caesar Augustus Germānicus', d: 'AD 12–41', from: 'Antium, in Italy', r: 'the third Roman emperor',
    k: ['His nickname means “little boot”: as a small boy in his father’s army camp he wore a tiny soldier’s uniform and boots.', 'Ancient writers describe him as cruel and extravagant.', 'He was killed by officers of his own guard in AD 41.'],
    look: { dress: 'triumph', hair: 'short', head: 'laurel', item: 'horse' } },
  { id: 'claudius', n: 'Claudius', l: 'Tiberius Claudius Caesar Augustus Germānicus', d: '10 BC – AD 54', from: 'Lugdunum (Lyon, in Gaul)', r: 'the fourth Roman emperor',
    k: ['His family thought him foolish because of a limp and a stammer, but he became emperor in AD 41.', 'In AD 43 he sent the army to conquer Britain, and came himself to see the capture of Colchester.', 'He was a scholar who wrote histories of the Etruscans and Carthage, and tried to add three new letters to the alphabet.'],
    look: { dress: 'toga', hair: 'short', head: 'laurel', old: 1, hc: '#8a8478', item: 'scroll' } },
  { id: 'agrippina', n: 'Agrippina the Younger', l: 'Iūlia Agrippīna', d: 'AD 15–59', from: 'Ara Ubiorum (Cologne, in Germany)', r: 'empress, mother of Nero',
    k: ['She was the sister of Caligula, the wife of Claudius and the mother of Nero.', 'The city of Cologne, where she was born, was renamed Colonia Agrippina in her honour.', 'She was one of the most powerful women in Roman history, until her son Nero had her killed.'],
    look: { dress: 'stola', cloth: '#b8352b', drape: '#f2c14e', hair: 'curly', f: 1, item: 'crown' } },
  { id: 'seneca', n: 'Seneca', l: 'Lūcius Annaeus Seneca', d: 'about 4 BC – AD 65', from: 'Corduba (Córdoba, in Spain)', r: 'philosopher, playwright and adviser to Nero',
    k: ['He was a Stoic philosopher, and his Letters give advice on living a good life.', 'He was Nero’s tutor, and then his chief adviser in the first years of his reign.', 'He also wrote tragedies, such as Medea. Nero later ordered him to kill himself.'],
    look: { dress: 'toga', hair: 'bald', hc: '#8a8478', old: 1, item: 'scroll' } },
  { id: 'nero', n: 'Nero', l: 'Nerō Claudius Caesar Augustus Germānicus', d: 'AD 37–68', from: 'Antium, in Italy', r: 'the fifth Roman emperor',
    k: ['He loved to sing, act and race chariots, and performed in public, which shocked the Romans.', 'After the Great Fire of Rome in AD 64 he built a vast palace, the Golden House.', 'Facing rebellion, he died in AD 68, saying “What an artist dies with me!”'],
    look: { dress: 'triumph', hair: 'curly', hc: '#8a5a2a', beard: 1, head: 'laurel', item: 'lyre' } },
  { id: 'pliny-elder', n: 'Pliny the Elder', l: 'Gāius Plīnius Secundus', d: 'AD 23–79', from: 'Novum Comum (Como, in Italy)', r: 'writer, scientist and admiral',
    k: ['He wrote the Natural History, an encyclopaedia in 37 books.', 'He commanded the Roman fleet at Misenum, on the Bay of Naples.', 'When Vesuvius erupted in AD 79, he sailed towards it to rescue people and died on the shore.'],
    look: { dress: 'toga', hair: 'short', hc: '#8a8478', old: 1, item: 'volcano' } },
  { id: 'pliny-younger', n: 'Pliny the Younger', l: 'Gāius Plīnius Caecilius Secundus', d: 'about AD 61–113', from: 'Comum (Como, in Italy)', r: 'lawyer, governor and letter writer',
    k: ['He wrote two letters to the historian Tacitus describing the eruption of Vesuvius, which he saw as a teenager.', 'Ten books of his letters survive.', 'As governor of Bithynia he wrote to the emperor Trajan for advice, and Trajan’s replies survive too.'],
    look: { dress: 'toga', hair: 'short', item: 'letter' } },
  { id: 'vespasian', n: 'Vespasian', l: 'Titus Flāvius Vespasiānus', d: 'AD 9–79', from: 'Falacrinae, in the Sabine hills', r: 'Roman emperor',
    k: ['As a general he helped conquer Britain in AD 43, capturing more than twenty hillforts in the south-west.', 'He became emperor in AD 69 and began building the Colosseum.', 'Dying, he joked: “Oh dear, I think I’m becoming a god!”'],
    look: { dress: 'toga', hair: 'bald', hc: '#6a6258', old: 1, head: 'laurel', item: 'coins' } },
  { id: 'martial', n: 'Martial', l: 'Mārcus Valerius Mārtiālis', d: 'about AD 40–104', from: 'Bilbilis, in Spain', r: 'poet',
    k: ['He wrote over 1,500 epigrams: short, witty poems, often with a sting in the tail.', 'His Book of Spectacles celebrates the opening of the Colosseum in AD 80.', 'His poems tell us a lot about everyday life in Rome.'],
    look: { dress: 'toga', hair: 'curly', item: 'quill' } },
  { id: 'tacitus', n: 'Tacitus', l: 'Pūblius Cornēlius Tacitus', d: 'about AD 56–120', from: 'probably northern Italy or southern Gaul', r: 'historian',
    k: ['His Annals and Histories tell the story of Rome’s emperors in the 1st century AD.', 'He wrote a life of his father-in-law, Agricola, governor of Britain, which is one of our best sources for Roman Britain.', 'In it, a British chief says of the Romans: “They make a desert and call it peace.”'],
    look: { dress: 'senator', hair: 'short', item: 'scroll' } },
  { id: 'agricola', n: 'Agricola', l: 'Gnaeus Iūlius Agricola', d: 'AD 40–93', from: 'Forum Iulii (Fréjus, in Gaul)', r: 'general and governor of Britain',
    k: ['He was governor of Britain for about seven years, from around AD 77.', 'He marched deep into Scotland and won the battle of Mons Graupius.', 'His fleet sailed round the north of Scotland, proving that Britain is an island.'],
    look: { dress: 'armour', hair: 'short', item: 'ship' } },
  { id: 'claudia-severa', n: 'Claudia Severa', l: 'Claudia Sevēra', d: 'lived around AD 100', from: 'northern Britain', r: 'writer of a birthday invitation',
    k: ['She was the wife of Aelius Brocchus, commander of a fort near Vindolanda, close to where Hadrian’s Wall was later built.', 'She sent her friend Sulpicia Lepidina an invitation to her birthday party, written on a thin wooden tablet.', 'Her greeting at the end is one of the oldest pieces of Latin known to be written in a woman’s own hand.'],
    look: { dress: 'stola', cloth: '#3f8f46', drape: '#f2c14e', hair: 'bun', f: 1, item: 'tablet' } },
  { id: 'trajan', n: 'Trajan', l: 'Mārcus Ulpius Trāiānus', d: 'AD 53–117', from: 'Italica, near Seville in Spain', r: 'Roman emperor',
    k: ['He was the first emperor born outside Italy.', 'Under him the Roman Empire was at its largest.', 'Trajan’s Column in Rome shows his wars against the Dacians in a spiral of carvings about 200 metres long.'],
    look: { dress: 'armour', hair: 'short', head: 'laurel', item: 'column' } },
  { id: 'hadrian', n: 'Hadrian', l: 'Pūblius Aelius Hadriānus', d: 'AD 76–138', from: 'probably Italica, in Spain', r: 'Roman emperor',
    k: ['He visited Britain in AD 122 and ordered the building of Hadrian’s Wall.', 'He rebuilt the Pantheon in Rome, with its great concrete dome.', 'He was the first emperor to wear a full beard, perhaps because he admired the Greeks.'],
    look: { dress: 'armour', hair: 'curly', beard: 1, head: 'laurel', item: 'wall' } },
  { id: 'marcus-aurelius', n: 'Marcus Aurelius', l: 'Mārcus Aurēlius Antōnīnus', d: 'AD 121–180', from: 'Rome', r: 'emperor and philosopher',
    k: ['He spent much of his reign fighting wars on the River Danube.', 'He wrote his Meditations, thoughts on how to live well, in Greek, while on campaign.', 'A bronze statue of him on horseback has survived for almost 2,000 years. The original is now in the Capitoline Museums in Rome.'],
    look: { dress: 'armour', hair: 'curly', beard: 2, hc: '#6a4a2a', item: 'book' } },
  { id: 'septimius-severus', n: 'Septimius Severus', l: 'Lūcius Septimius Sevērus', d: 'AD 145–211', from: 'Lepcis Magna, in North Africa (Libya)', r: 'Roman emperor',
    k: ['He was the first Roman emperor born in Africa.', 'His great arch still stands in the Roman Forum.', 'He led an army into Scotland, and died at York (Eboracum) in AD 211.'],
    look: { dress: 'armour', skin: 2, hair: 'curly', beard: 2, hc: '#4a3a2a', head: 'laurel', item: 'standard' } },
  { id: 'julia-domna', n: 'Julia Domna', l: 'Iūlia Domna', d: 'about AD 160–217', from: 'Emesa, in Syria', r: 'empress, wife of Septimius Severus',
    k: ['She came from a family of priests of the sun god in Syria.', 'She travelled with the army, even to Britain, and was given the title “Mother of the Camps”.', 'She gathered writers and thinkers around her, and her wavy hairstyle was copied all over the Empire.'],
    look: { dress: 'stola', skin: 2, cloth: '#7a3fb0', drape: '#f2c14e', hair: 'long', hc: '#1e140c', f: 1, item: 'sun' } },
  { id: 'constantine', n: 'Constantine the Great', l: 'Flāvius Valerius Cōnstantīnus', d: 'about AD 272–337', from: 'Naissus (Niš, in Serbia)', r: 'Roman emperor',
    k: ['He was proclaimed emperor by the army at York in AD 306.', 'He won the battle of the Milvian Bridge in AD 312, and became the first Christian emperor.', 'He founded a new capital, Constantinople (now Istanbul), in AD 330.'],
    look: { dress: 'royal', cloth: '#6a2a7a', drape: '#b8352b', hair: 'short', head: 'diadem', item: 'gate' } }
];

const GREEKS = [
  { id: 'homer', n: 'Homer', l: 'Ὅμηρος', d: 'perhaps 8th century BC', from: 'Ionia (Chios and Smyrna both claimed him)', r: 'epic poet',
    k: ['The Iliad and the Odyssey, the two great epics of the Trojan War and its aftermath, are said to be his.', 'Ancient Greeks believed he was a blind wandering singer; some scholars think “Homer” stands for many poets.', 'Greek children learned his poems by heart, and they are still read all over the world.'],
    look: { dress: 'himation', drape: '#e8dcc0', hair: 'long', hc: '#d8d4cc', beard: 2, old: 1, head: 'band', band: '#fffdf7', item: 'lyre' } },
  { id: 'sappho', n: 'Sappho', l: 'Σαπφώ', d: 'about 630–570 BC', from: 'the island of Lesbos', r: 'lyric poet',
    k: ['She wrote poems to be sung to the lyre, many of them about love.', 'Plato is said to have called her “the tenth Muse”.', 'Only one complete poem survives, but new fragments of her poems have been found on scraps of papyrus as recently as 2014.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#c86a8a', hair: 'long', f: 1, head: 'band', band: '#f2c14e', item: 'lyre' } },
  { id: 'aesop', n: 'Aesop', l: 'Αἴσωπος', d: 'about 620–564 BC', from: 'probably Thrace or Phrygia', r: 'teller of fables',
    k: ['Ancient writers say he was a slave who was freed for his wisdom.', 'His fables are short stories, often about animals, that teach a lesson.', 'They include The Tortoise and the Hare, and The Fox and the Grapes.'],
    look: { dress: 'tunic', cloth: '#a8743e', hair: 'curly', beard: 1, item: 'turtle' } },
  { id: 'solon', n: 'Solon', l: 'Σόλων', d: 'about 638–558 BC', from: 'Athens', r: 'lawgiver and poet',
    k: ['He made new laws for Athens in about 594 BC.', 'He cancelled debts and freed Athenians who had been made slaves because they could not pay.', 'He explained his laws in poems, and was counted among the Seven Sages of Greece.'],
    look: { dress: 'himation', drape: '#d8c8a0', hair: 'short', hc: '#d8d4cc', beard: 2, old: 1, item: 'tablet' } },
  { id: 'thales', n: 'Thales', l: 'Θαλῆς', d: 'about 624–546 BC', from: 'Miletus, in Ionia', r: 'the first Greek philosopher',
    k: ['He tried to explain the world without myths, and thought that everything was made from water.', 'Herodotus says he predicted an eclipse of the sun, which happened in 585 BC.', 'He was counted among the Seven Sages of Greece.'],
    look: { dress: 'himation', drape: '#c8b48a', hair: 'bald', hc: '#d8d4cc', beard: 2, old: 1, item: 'sun' } },
  { id: 'pythagoras', n: 'Pythagoras', l: 'Πυθαγόρας', d: 'about 570–495 BC', from: 'the island of Samos', r: 'philosopher and mathematician',
    k: ['His name is given to the theorem about right-angled triangles that you learn in maths.', 'He found that musical notes that sound good together follow simple number ratios.', 'He set up a community at Croton in southern Italy, whose members would not eat beans.'],
    look: { dress: 'himation', drape: '#fbf6ea', hair: 'long', hc: '#6a6258', beard: 2, head: 'band', band: '#fffdf7', item: 'bean' } },
  { id: 'cleisthenes', n: 'Cleisthenes', l: 'Κλεισθένης', d: 'active around 508 BC', from: 'Athens', r: 'founder of Athenian democracy',
    k: ['In about 508 BC he reorganised the people of Athens into ten new tribes.', 'His reforms gave power to the Assembly of citizens, and he is called the “father of democracy”.', 'Ostracism, the vote to exile a politician for ten years, is traditionally said to have been his idea.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#2f6fb0', hair: 'curly', beard: 1, item: 'scales' } },
  { id: 'gorgo', n: 'Gorgo', l: 'Γοργώ', d: 'born about 506 BC', from: 'Sparta', r: 'queen of Sparta',
    k: ['She was the daughter of one Spartan king, Cleomenes, and the wife of another, Leonidas.', 'Herodotus says that as a girl of eight she warned her father not to let a foreign visitor bribe him.', 'She worked out how to read a secret message warning of the Persian invasion, hidden under the wax of a blank writing tablet.'],
    look: { dress: 'peplos', cloth: '#b8352b', drape: '#f2c14e', hair: 'braid', f: 1, head: 'band', band: '#fbf6ea', item: 'tablet' } },
  { id: 'leonidas', n: 'Leonidas', l: 'Λεωνίδας', d: 'about 540–480 BC', from: 'Sparta', r: 'king of Sparta',
    k: ['He led 300 Spartans and a few thousand other Greeks at Thermopylae in 480 BC.', 'For three days they held the narrow pass against the huge army of the Persian king Xerxes.', 'Told to hand over their weapons, he is said to have replied: “Come and take them!” (μολὼν λαβέ).'],
    look: { dress: 'hoplite', drape: '#8a1c1c', hair: 'long', beard: 1, head: 'helmG', crest: '#b8352b', item: 'aspis' } },
  { id: 'themistocles', n: 'Themistocles', l: 'Θεμιστοκλῆς', d: 'about 524–459 BC', from: 'Athens', r: 'general and statesman',
    k: ['He persuaded the Athenians to spend the silver from their mines on a fleet of warships.', 'He led the Greeks to victory over the Persian fleet at Salamis in 480 BC.', 'Later the Athenians ostracised him, and he ended his days serving the king of Persia.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#2f6fb0', hair: 'short', beard: 1, item: 'trireme' } },
  { id: 'aeschylus', n: 'Aeschylus', l: 'Αἰσχύλος', d: 'about 525–456 BC', from: 'Eleusis, near Athens', r: 'writer of tragedies',
    k: ['He fought for Athens against the Persians at Marathon in 490 BC.', 'His Oresteia, three plays about Agamemnon and his family, is the only complete trilogy of Greek plays to survive.', 'According to his epitaph, he was proudest of fighting at Marathon, not of his plays.'],
    look: { dress: 'himation', drape: '#7a6a52', hair: 'bald', hc: '#6a6258', beard: 1, old: 1, item: 'scroll' } },
  { id: 'pericles', n: 'Pericles', l: 'Περικλῆς', d: 'about 495–429 BC', from: 'Athens', r: 'statesman and general',
    k: ['He led Athens for about thirty years, in its “Golden Age”.', 'He had the Parthenon and the other great buildings of the Acropolis built.', 'His statues show him wearing a helmet, a sign that he was elected general (strategos) many times.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#2f6fb0', hair: 'curly', beard: 1, head: 'helmG', crest: '#2f6fb0', item: 'temple' } },
  { id: 'aspasia', n: 'Aspasia', l: 'Ἀσπασία', d: 'about 470 – after 428 BC', from: 'Miletus, in Ionia', r: 'teacher and partner of Pericles',
    k: ['She came to Athens from Miletus and became the partner of Pericles.', 'She was famous for her intelligence and her skill in speaking.', 'Plato wrote that Socrates learned from her.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#7a3fb0', hair: 'bun', f: 1, head: 'band', band: '#2f6fb0', item: 'scroll' } },
  { id: 'herodotus', n: 'Herodotus', l: 'Ἡρόδοτος', d: 'about 484–425 BC', from: 'Halicarnassus (Bodrum, in Turkey)', r: 'historian',
    k: ['He wrote the Histories, about the wars between the Greeks and the Persians.', 'Cicero called him “the father of history”.', 'He travelled widely, to Egypt and beyond, and filled his book with stories about other peoples.'],
    look: { dress: 'himation', drape: '#c8a46a', hair: 'curly', beard: 2, item: 'scroll' } },
  { id: 'sophocles', n: 'Sophocles', l: 'Σοφοκλῆς', d: 'about 497–406 BC', from: 'Colonus, near Athens', r: 'writer of tragedies',
    k: ['He wrote over 120 plays, but only seven survive, including Oedipus the King and Antigone.', 'He won first prize in the drama competitions at Athens more often than any other tragedian.', 'He also served Athens as a general, alongside Pericles.'],
    look: { dress: 'himation', drape: '#b8352b', hair: 'curly', hc: '#8a8478', beard: 1, old: 1, item: 'scroll' } },
  { id: 'euripides', n: 'Euripides', l: 'Εὐριπίδης', d: 'about 480–406 BC', from: 'Athens (legend says Salamis)', r: 'writer of tragedies',
    k: ['More of his plays survive than of any other Greek tragedian, including Medea and the Bacchae.', 'His characters often question the gods, and he liked to show strong, clever women.', 'Plutarch says some Athenian prisoners in Sicily won their freedom by reciting his verses.'],
    look: { dress: 'himation', drape: '#7a6a52', hair: 'long', hc: '#8a8478', beard: 2, old: 1, item: 'book' } },
  { id: 'pheidias', n: 'Pheidias', l: 'Φειδίας', d: 'about 480–430 BC', from: 'Athens', r: 'sculptor',
    k: ['He made the huge gold and ivory statue of Athena that stood inside the Parthenon.', 'His statue of Zeus at Olympia was one of the Seven Wonders of the Ancient World.', 'Archaeologists found his workshop at Olympia, with a cup scratched with the words “I belong to Pheidias”.'],
    look: { dress: 'tunic', cloth: '#c8a46a', hair: 'curly', beard: 1, item: 'hammer' } },
  { id: 'socrates', n: 'Socrates', l: 'Σωκράτης', d: '469–399 BC', from: 'Athens', r: 'philosopher',
    k: ['He taught by asking questions, to show people that they did not know as much as they thought.', 'He never wrote anything down: we know about him from his pupils Plato and Xenophon.', 'In 399 BC an Athenian jury condemned him to death, and he drank a cup of poison hemlock.'],
    look: { dress: 'himation', drape: '#a89a7a', hair: 'bald', hc: '#8a8478', beard: 2, old: 1, item: 'question' } },
  { id: 'hippocrates', n: 'Hippocrates', l: 'Ἱπποκράτης', d: 'about 460–370 BC', from: 'the island of Kos', r: 'doctor',
    k: ['He is called “the father of medicine”.', 'He taught that illnesses have natural causes, and are not punishments from the gods.', 'The Hippocratic Oath, a promise doctors made to help and not harm their patients, is named after him.'],
    look: { dress: 'himation', drape: '#fbf6ea', hair: 'bald', hc: '#b8b2a8', beard: 1, old: 1, item: 'bowl' } },
  { id: 'thucydides', n: 'Thucydides', l: 'Θουκυδίδης', d: 'about 460–400 BC', from: 'Athens', r: 'historian and general',
    k: ['He wrote the history of the Peloponnesian War between Athens and Sparta.', 'He caught the terrible plague of Athens in 430 BC, survived, and described its symptoms.', 'As a general he failed to save the city of Amphipolis, and was exiled for twenty years.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#7a6a52', hair: 'short', beard: 1, item: 'scroll' } },
  { id: 'aristophanes', n: 'Aristophanes', l: 'Ἀριστοφάνης', d: 'about 446–386 BC', from: 'Athens', r: 'writer of comedies',
    k: ['Eleven of his comedies survive, including The Clouds, The Wasps, The Birds and The Frogs.', 'He made fun of famous Athenians, even Socrates and the playwright Euripides.', 'His jokes are still performed on stage today.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#3f8f46', hair: 'curly', beard: 1, item: 'bird' } },
  { id: 'xenophon', n: 'Xenophon', l: 'Ξενοφῶν', d: 'about 430–354 BC', from: 'Athens', r: 'soldier, historian and pupil of Socrates',
    k: ['He helped lead ten thousand Greek soldiers home from deep inside the Persian Empire, and told the story in his Anabasis.', 'When the soldiers finally saw the Black Sea, they shouted “Thalatta! Thalatta!”: “The sea! The sea!”', 'He also wrote about Socrates, and books on horses and hunting.'],
    look: { dress: 'hoplite', drape: '#2f6fb0', hair: 'short', beard: 1, head: 'helmG', crest: '#2f6fb0', item: 'wave' } },
  { id: 'cynisca', n: 'Cynisca', l: 'Κυνίσκα', d: 'born about 440 BC', from: 'Sparta', r: 'Spartan princess and Olympic champion',
    k: ['She was the daughter of King Archidamus II of Sparta.', 'Her chariot team won the four-horse race at the Olympic Games in 396 and 392 BC.', 'She was the first woman to win at Olympia, and a statue of her was set up there.'],
    look: { dress: 'peplos', cloth: '#b8352b', drape: '#f2c14e', hair: 'braid', f: 1, head: 'gold', item: 'chariot' } },
  { id: 'plato', n: 'Plato', l: 'Πλάτων', d: 'about 427–347 BC', from: 'Athens', r: 'philosopher',
    k: ['He was a pupil of Socrates, and wrote dialogues in which Socrates is the main speaker.', 'He founded the Academy in Athens, one of the first schools of higher learning.', 'He told the story of Atlantis, an island that sank beneath the sea.'],
    look: { dress: 'himation', drape: '#2f6fb0', hair: 'short', hc: '#8a8478', beard: 2, item: 'book' } },
  { id: 'diogenes', n: 'Diogenes', l: 'Διογένης', d: 'about 412–323 BC', from: 'Sinope, on the Black Sea', r: 'Cynic philosopher',
    k: ['He lived in a large storage jar in Athens, owning almost nothing, to show how little a person needs.', 'He is said to have walked around in daylight with a lamp, “looking for an honest man”.', 'When Alexander the Great offered him anything he wanted, he replied: “Stand out of my sunlight.”'],
    look: { dress: 'himation', drape: '#8a7a5a', hair: 'bald', hc: '#b8b2a8', beard: 2, old: 1, item: 'lamp' } },
  { id: 'demosthenes', n: 'Demosthenes', l: 'Δημοσθένης', d: '384–322 BC', from: 'Athens', r: 'orator',
    k: ['He was the greatest speaker of Athens.', 'To cure his stammer, he is said to have practised speaking with pebbles in his mouth over the roar of the sea.', 'His speeches against Philip of Macedon, the Philippics, gave us the word “philippic” for a fierce attack in words.'],
    look: { dress: 'himation', drape: '#c8a46a', hair: 'short', beard: 1, item: 'scroll' } },
  { id: 'aristotle', n: 'Aristotle', l: 'Ἀριστοτέλης', d: '384–322 BC', from: 'Stagira, in northern Greece', r: 'philosopher and scientist',
    k: ['He studied for twenty years at Plato’s Academy, and later founded his own school, the Lyceum.', 'He was the tutor of the young Alexander the Great.', 'He wrote about almost everything: logic, politics, poetry, the stars, and hundreds of kinds of animals.'],
    look: { dress: 'himation', drape: '#3f8f46', hair: 'short', beard: 1, item: 'owl' } },
  { id: 'philip', n: 'Philip II of Macedon', l: 'Φίλιππος', d: '382–336 BC', from: 'Pella, in Macedonia', r: 'king of Macedon',
    k: ['He turned Macedon into the strongest power in Greece, with a new army armed with very long spears.', 'He defeated Athens and Thebes at the battle of Chaeronea in 338 BC.', 'He lost an eye in battle, and was the father of Alexander the Great.'],
    look: { dress: 'hoplite', drape: '#7a3fb0', hair: 'curly', beard: 1, head: 'diadem', item: 'phalanx' } },
  { id: 'alexander', n: 'Alexander the Great', l: 'Ἀλέξανδρος', d: '356–323 BC', from: 'Pella, in Macedonia', r: 'king of Macedon and conqueror',
    k: ['He was taught by Aristotle, and became king at twenty.', 'He conquered the whole Persian Empire, from Egypt to India, without losing a battle.', 'He founded the city of Alexandria in Egypt, and died in Babylon aged only 32.'],
    look: { dress: 'hoplite', drape: '#7a3fb0', hair: 'wavy', hc: '#8a5a2a', head: 'diadem', item: 'horse' } },
  { id: 'epicurus', n: 'Epicurus', l: 'Ἐπίκουρος', d: '341–270 BC', from: 'the island of Samos', r: 'philosopher',
    k: ['He taught that the aim of life is a calm and happy mind, free from fear.', 'He founded a school in Athens called the Garden, which welcomed women and slaves.', 'He believed everything is made of tiny atoms moving through empty space.'],
    look: { dress: 'himation', drape: '#c8b48a', hair: 'short', hc: '#6a6258', beard: 2, item: 'tree' } },
  { id: 'euclid', n: 'Euclid', l: 'Εὐκλείδης', d: 'worked around 300 BC', from: 'Alexandria, in Egypt', r: 'mathematician',
    k: ['His Elements, in thirteen books, was used to teach geometry for over 2,000 years.', 'It starts from a few simple rules and proves hundreds of facts about shapes and numbers.', 'He is said to have told a king that there is “no royal road to geometry”.'],
    look: { dress: 'himation', drape: '#2f8a8a', hair: 'curly', hc: '#6a6258', beard: 2, item: 'hex' } },
  { id: 'archimedes', n: 'Archimedes', l: 'Ἀρχιμήδης', d: 'about 287–212 BC', from: 'Syracuse, in Sicily', r: 'mathematician and inventor',
    k: ['The story goes that he jumped out of his bath shouting “Eureka!” (“I have found it!”) when he understood how to test the king’s gold crown.', 'He said: “Give me a place to stand, and I will move the earth”, about the power of levers.', 'He invented machines to defend Syracuse against the Romans, and was killed when the city fell in 212 BC.'],
    look: { dress: 'himation', drape: '#c8693a', hair: 'curly', hc: '#8a8478', beard: 2, old: 1, item: 'water' } },
  { id: 'eratosthenes', n: 'Eratosthenes', l: 'Ἐρατοσθένης', d: 'about 276–194 BC', from: 'Cyrene, in North Africa', r: 'scientist and librarian',
    k: ['He was chief librarian of the great Library of Alexandria.', 'He measured the size of the Earth using shadows, and came remarkably close to the right answer.', 'He drew maps of the known world and was one of the first to use the word “geography”.'],
    look: { dress: 'himation', drape: '#2f6fb0', hair: 'short', hc: '#8a8478', beard: 1, old: 1, item: 'sun' } },
  { id: 'cleopatra', n: 'Cleopatra VII', l: 'Κλεοπάτρα', d: '69–30 BC', from: 'Alexandria, in Egypt', r: 'queen of Egypt',
    k: ['She was the last ruler of the Ptolemies, a Macedonian Greek family that ruled Egypt for nearly 300 years.', 'Plutarch says she spoke many languages, and was the first of her family to learn Egyptian.', 'She was the partner first of Julius Caesar and then of Mark Antony.'],
    look: { dress: 'royal', cloth: '#7a3fb0', drape: '#2f8a8a', hair: 'bun', hc: '#2a1a10', f: 1, head: 'diadem', item: 'scarab' } },
  { id: 'plutarch', n: 'Plutarch', l: 'Πλούταρχος', d: 'about AD 46–120', from: 'Chaeronea, in Boeotia', r: 'biographer and priest at Delphi',
    k: ['His Parallel Lives pair a famous Greek with a famous Roman, such as Alexander and Julius Caesar.', 'Many of the best stories about ancient Greeks and Romans come from him.', 'He was a priest of Apollo at Delphi for the last thirty years of his life.'],
    look: { dress: 'himation', drape: '#fbf6ea', hair: 'curly', hc: '#8a8478', beard: 2, old: 1, head: 'laurel', item: 'book' } },
  { id: 'ptolemy', n: 'Ptolemy', l: 'Πτολεμαῖος', d: 'about AD 100–170', from: 'Alexandria, in Egypt', r: 'astronomer and geographer',
    k: ['His book the Almagest described a universe with the Earth at its centre.', 'His ideas about the heavens were followed for about 1,400 years.', 'His Geography listed thousands of places with their positions, for drawing maps of the world.'],
    look: { dress: 'himation', drape: '#2f6fb0', hair: 'short', beard: 1, item: 'star' } },
  { id: 'hypatia', n: 'Hypatia', l: 'Ὑπατία', d: 'about AD 355–415', from: 'Alexandria, in Egypt', r: 'mathematician, astronomer and philosopher',
    k: ['She was the daughter of the mathematician Theon, and worked with him on books of mathematics and astronomy.', 'She taught philosophy in public, and students came from far away to hear her.', 'She was killed by a mob in Alexandria in AD 415.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#2f6fb0', hair: 'bun', f: 1, item: 'star' } }
];

const FACTS = GREEK ? GREEK_FACTS : ROMAN_FACTS;
const PEOPLE = GREEK ? GREEKS : ROMANS;
const BY_ID = {}; PEOPLE.forEach(p => { BY_ID[p.id] = p; });

/* ---------------- today ---------------- */
const pad = n => String(n).padStart(2, '0');
const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function dayNumber(d) { d = d || new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
/* a fixed shuffle, so the order is not alphabetical but is the same for everyone */
function order(n, seed) {
  const a = Array.from({ length: n }, (_, i) => i); let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const FACT_ORDER = order(FACTS.length, GREEK ? 4242 : 1717);
const PERSON_ORDER = order(PEOPLE.length, GREEK ? 908 : 753);
function factOfDay(d) { return FACTS[FACT_ORDER[dayNumber(d) % FACTS.length]]; }
function personOfDay(d) { return PEOPLE[PERSON_ORDER[dayNumber(d) % PEOPLE.length]]; }

/* ---------------- the collection ---------------- */
function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
function save(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }
const has = id => !!load()[id];
function collect(id) { const c = load(); if (!c[id] && BY_ID[id]) { c[id] = dayKey(new Date()); save(c); return true; } return false; }

const WORD = GREEK ? { one: 'Greek', many: 'Greeks', place: 'the Agora', placeHref: 'agora/', where: 'the Monument of the Heroes in your Agora' }
  : { one: 'Roman', many: 'Romans', place: 'the Forum', placeHref: 'forum/', where: 'the Hall of Statues in your Forum' };
const portrait = (p, locked) => (root.EK && root.EK.bust) ? root.EK.bust(p.look, { locked }) : '';
const isF = p => !!(p.look && p.look.f);

/* ---------------- styles ---------------- */
const CSS = `
.fx-today { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 16px; margin: 22px 0 6px; }
@media (max-width: 760px) { .fx-today { grid-template-columns: 1fr; } }
.fx-card { position: relative; background: #fffdf7; border: 2px solid #f0dcae; border-radius: 16px; padding: 14px 16px 14px; box-shadow: 0 3px 0 #f0dcae; }
.fx-card h3 { margin: 0 0 6px; font-family: var(--f-display, Georgia, serif); color: var(--brass-2, #b35a00); font-size: 1.05rem; letter-spacing: .04em; display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
.fx-card h3 small { font-family: var(--f-latin, Georgia, serif); font-style: italic; font-weight: 400; color: #6b604c; letter-spacing: 0; font-size: .95rem; }
.fx-fact p { margin: 0; font-size: 1.02rem; line-height: 1.45; color: #3a3020; }
.fx-fact .fx-bulb { position: absolute; right: 12px; top: 8px; font-size: 1.6rem; opacity: .85; }
.fx-person { display: flex; gap: 14px; align-items: center; text-align: left; width: 100%; font: inherit; color: inherit; cursor: pointer; }
.fx-person:hover, .fx-person:focus-visible { border-color: var(--brass, #d8a84a); outline: none; transform: translateY(-1px); }
.fx-person .ek-bust { width: 96px; height: 106px; flex: none; }
.fx-person .fx-who { flex: 1; min-width: 0; }
.fx-person .fx-name { font-family: var(--f-display, Georgia, serif); font-size: 1.25rem; color: #7a2a10; font-weight: 700; letter-spacing: .02em; line-height: 1.15; }
.fx-person .fx-l { font-family: var(--f-latin, Georgia, serif); font-style: italic; color: #6b604c; font-size: .95rem; }
.fx-person .fx-d { font-size: .92rem; color: #3a3020; margin-top: 3px; }
.fx-person .fx-cta { display: inline-block; margin-top: 7px; font-weight: 700; font-size: .88rem; color: #fff; background: #b8352b; border-radius: 999px; padding: 4px 12px; }
.fx-person .fx-cta.got { background: #2f9e44; }
.fx-person .fx-count { font-size: .8rem; color: #6b604c; margin-top: 4px; }
html.ek-nox .fx-card { background: #2a2418; border-color: #5a4a2a; box-shadow: 0 3px 0 #5a4a2a; }
html.ek-nox .fx-fact p, html.ek-nox .fx-person .fx-d { color: #ece6d6; }
html.ek-nox .fx-person .fx-name { color: #ffb48a; }
html.ek-nox .fx-card h3 small, html.ek-nox .fx-person .fx-l, html.ek-nox .fx-person .fx-count { color: #c8bca4; }

/* the scroll: used for famous people here and for the fact files of legions and cities */
.fx-ov { position: fixed; inset: 0; z-index: 1200; background: rgba(30, 24, 12, .55); display: flex; align-items: flex-start; justify-content: center; padding: 4vh 12px; overflow: auto; }
.fx-scroll { position: relative; width: min(620px, 100%); margin: 14px 0; color: #2b2418; }
.fx-scroll .fx-paper { background: linear-gradient(90deg, #ecd9aa, #f8ecc8 12%, #fbf1d4 50%, #f8ecc8 88%, #ecd9aa); padding: 22px 30px 20px; border-left: 1px solid #c9a96a; border-right: 1px solid #c9a96a; }
.fx-scroll .fx-rod { height: 26px; border-radius: 13px; background: linear-gradient(180deg, #c99a5a, #8a5a2a 55%, #6a4220); position: relative; box-shadow: 0 3px 8px rgba(0, 0, 0, .25); margin: 0 -14px; }
.fx-scroll .fx-rod::before, .fx-scroll .fx-rod::after { content: ''; position: absolute; top: -5px; width: 22px; height: 36px; border-radius: 8px; background: radial-gradient(circle at 40% 35%, #f2c14e, #a8741a); }
.fx-scroll .fx-rod::before { left: -14px; } .fx-scroll .fx-rod::after { right: -14px; }
@media (prefers-reduced-motion: no-preference) {
  .fx-scroll .fx-paper { animation: fx-unroll .55s ease-out both; transform-origin: 50% 0; }
  @keyframes fx-unroll { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0 0); } }
}
.fx-scroll h2 { margin: 0; font-family: var(--f-display, Georgia, serif); color: #7a2a10 !important; font-size: 1.6rem; letter-spacing: .04em; line-height: 1.15; }
.fx-scroll .fx-sub { font-family: var(--f-latin, Georgia, serif); font-style: italic; color: #6b4a26; margin: 2px 0 0; }
.fx-scroll .fx-head { display: flex; gap: 16px; align-items: center; margin-bottom: 12px; }
.fx-scroll .fx-head .ek-bust, .fx-scroll .fx-head .fx-badge svg { width: 120px; height: 132px; flex: none; }
.fx-scroll .fx-head .fx-badge svg { width: 92px; height: 92px; }
.fx-scroll dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; margin: 0 0 10px; }
.fx-scroll dt { font-weight: 700; color: #7a4a1a; }
.fx-scroll dd { margin: 0; }
.fx-scroll h3 { font-family: var(--f-display, Georgia, serif); color: #8a3a10; font-size: 1rem; letter-spacing: .05em; margin: 12px 0 6px; }
.fx-scroll ul { margin: 0; padding-left: 20px; } .fx-scroll li { margin: 0 0 6px; line-height: 1.45; }
.fx-scroll p.fx-file { margin: 0 0 8px; line-height: 1.5; }
.fx-scroll .fx-btns { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 16px; }
.fx-btn { font: 700 1rem var(--f-body, system-ui, sans-serif); border: 0; border-radius: 10px; padding: 10px 18px; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; }
.fx-btn.go { background: #b8352b; color: #fff6c0; box-shadow: 0 3px 0 #7a1a12; }
.fx-btn.go:hover, .fx-btn.go:focus-visible { background: #d0453a; outline: none; }
.fx-btn.plain { background: #fff6dc; color: #5a3a10; border: 2px solid #e3c88e; }
.fx-btn.plain:hover, .fx-btn.plain:focus-visible { background: #ffe9a8; outline: none; }
.fx-btn[disabled] { opacity: .6; cursor: default; }
.fx-got { text-align: center; font-weight: 700; color: #2f7a3a; margin: 12px 0 0; }
.fx-won { text-align: center; font-family: var(--f-display, Georgia, serif); color: #b35a00; letter-spacing: .06em; margin: 0 0 8px; font-size: .95rem; }

/* the collection (in the Forum and the Agora) */
.fx-coll { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
.fx-coll li { margin: 0; }
.fx-coll button { width: 100%; font: inherit; color: inherit; background: #fff; border: 2px solid #f0e0b8; border-radius: 12px; padding: 8px 6px 10px; text-align: center; cursor: pointer; }
.fx-coll button:hover, .fx-coll button:focus-visible { border-color: #f2a93b; outline: none; }
.fx-coll button[disabled] { cursor: default; border-style: dashed; opacity: .7; }
.fx-coll .ek-bust { width: 84px; height: 92px; display: block; margin: 0 auto 4px; }
.fx-coll b { display: block; font-family: var(--f-display, Georgia, serif); font-size: .9rem; color: #7a2a10; line-height: 1.15; }
.fx-coll small { display: block; color: #6b604c; font-size: .78rem; }
html.ek-nox .fx-coll button { background: #2d271c; border-color: #5a4a2a; }
html.ek-nox .fx-coll b { color: #ffb48a; } html.ek-nox .fx-coll small { color: #c8bca4; }

/* small hover notes (legions and cities) */
.fx-tip { position: fixed; z-index: 1300; max-width: 280px; background: #fffaf0; color: #2b2418; border: 2px solid #e3c88e; border-radius: 10px; padding: 8px 11px; font: .9rem/1.4 var(--f-body, system-ui, sans-serif); box-shadow: 0 6px 18px rgba(0, 0, 0, .2); pointer-events: none; }
.fx-tip b { display: block; font-family: var(--f-display, Georgia, serif); color: #7a2a10; font-size: .92rem; margin-bottom: 2px; }
.fx-tip i { display: block; color: #8a6a3a; font-size: .8rem; margin-top: 4px; font-style: normal; }
[data-ff] { cursor: help; }
[data-ff].won, .won [data-ff], [data-ff][data-won] { cursor: pointer; }

/* in the homepage header: the famous person beside Progressus meus, and "res diei" on the right */
header .pm-home.fx-famous { left: calc(max(16px, env(safe-area-inset-left, 0px)) + 162px); background: none; border: 0; font: inherit; cursor: pointer; }
.pm-home.fx-famous .ek-bust { width: 112px; height: 124px; display: block; }
.pm-home.fx-famous .fx-star { position: absolute; top: 6px; right: 14px; font-size: 1.1rem; line-height: 1; color: #f2a93b; text-shadow: 0 1px 0 #fff; }
.pm-home.fx-famous.got .fx-star { color: #2f9e44; }
.fx-diei { position: absolute; top: 62px; right: max(16px, env(safe-area-inset-right, 0px)); width: var(--side-w, min(300px, calc(50vw - 330px))); z-index: 2; text-align: left; background: #fffdf7; border: 2px solid #f0dcae; border-radius: 14px; padding: 9px 13px 10px; box-shadow: 0 3px 0 #f0dcae; }
.fx-diei h3 { margin: 0 0 3px; font-family: var(--f-display, Georgia, serif); color: var(--brass-2, #b35a00); font-size: .95rem; letter-spacing: .05em; display: flex; align-items: baseline; gap: 7px; flex-wrap: wrap; }
.fx-diei h3 small { font-family: var(--f-body, system-ui, sans-serif); font-weight: 400; color: #6b604c; letter-spacing: 0; font-size: .8rem; }
.fx-diei p { margin: 0; font-size: .9rem; line-height: 1.4; color: #3a3020; font-style: normal; font-family: var(--f-body, system-ui, sans-serif); }
html.ek-nox .fx-diei { background: #2a2418; border-color: #5a4a2a; box-shadow: 0 3px 0 #5a4a2a; }
html.ek-nox .fx-diei p { color: #ece6d6; } html.ek-nox .fx-diei h3 small { color: #c8bca4; }

.fx-look { top: 104px; }
.fx-look h3 a { color: inherit; text-decoration: none; } .fx-look h3 a:hover { text-decoration: underline; }
.fx-lrow { display: flex; gap: 6px; margin: 4px 0 5px; }
.fx-lrow input { flex: 1; min-width: 0; font: 1rem var(--f-latin, Georgia, serif); padding: 6px 10px; border: 2px solid #e3c88e; border-radius: 10px; background: #fff; color: #2b2418; }
.fx-lrow input:focus { outline: none; border-color: var(--brass, #d8a84a); }
.fx-lrow button { font-size: 1rem; border: 0; border-radius: 10px; background: #f2a93b; padding: 0 12px; cursor: pointer; box-shadow: 0 2px 0 #d0851e; }
.fx-lrow button:hover, .fx-lrow button:focus-visible { background: #ffbf55; outline: none; }
.fx-look p { font-size: .8rem; color: #6b604c; }
html.ek-nox .fx-lrow input { background: #1e1a12; color: #ece6d6; border-color: #5a4a2a; } html.ek-nox .fx-look p { color: #c8bca4; }
/* the Greek site: a pop-up Greek keyboard under the lookup box */
.fx-gkb { position: absolute; top: calc(100% + 6px); right: 0; width: 300px; z-index: 5; background: #fffdf7; border: 2px solid #f0dcae; border-radius: 12px; padding: 7px; box-shadow: 0 6px 18px rgba(120, 90, 30, .2); display: grid; grid-template-columns: repeat(8, 1fr); gap: 4px; user-select: none; }
.fx-gkb[hidden] { display: none; }
.fx-gkb button { font: 1.1rem 'Gentium Book Plus', var(--f-latin, Georgia, serif); line-height: 1.05; padding: 3px 0 1px; border: 1px solid #e3c88e; border-radius: 7px; background: #fff; color: #2b2418; cursor: pointer; box-shadow: 0 2px 0 #e3c88e; }
.fx-gkb button small { display: block; font: .58rem var(--f-body, system-ui, sans-serif); color: #8a7b5c; }
.fx-gkb button:hover { border-color: #f2a93b; } .fx-gkb button:active { transform: translateY(2px); box-shadow: none; }
.fx-gkb .w2 { grid-column: span 2; font-size: .85rem; }
.fx-gkb .fx-gnote { grid-column: 1 / -1; font-size: .72rem; color: #6b604c; margin: 2px 0 0; }
html.ek-nox .fx-gkb { background: #2a2418; border-color: #5a4a2a; } html.ek-nox .fx-gkb button { background: #1e1a12; color: #ece6d6; border-color: #5a4a2a; }


/* the Seasonal tile: translucent until its festival is in season */
.door.fx-season { background: linear-gradient(180deg, #fff, #e8f6e4); border-style: dashed; cursor: pointer; }
.door.fx-season.live { border: 2px solid #2f9e44; box-shadow: 0 0 0 4px rgba(47,158,68,.15); }
.door.fx-season.off { opacity: .55; filter: saturate(.55); }
.door.fx-season.off:hover { opacity: .8; }
.door.fx-season .count { font-size: .85rem; color: var(--muted, #6b604c); }
html.ek-nox .door.fx-season { background: #24301f; }
/* Res diei: a marble stone that turns over */
.fx-stone { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; perspective: 900px; min-height: 250px; display: block; width: 100%; text-align: center; border-radius: 16px; }
.fx-stone:focus-visible { outline: 3px solid var(--brass, #d8a84a); outline-offset: 3px; }
.fx-sin { position: relative; display: block; width: 100%; height: 100%; min-height: 250px; transform-style: preserve-3d; transition: transform .7s cubic-bezier(.3, .7, .3, 1); }
.fx-stone.on .fx-sin { transform: rotateY(180deg); }
.fx-stone:hover .fx-sin { transform: rotateY(-6deg); } .fx-stone.on:hover .fx-sin { transform: rotateY(174deg); }
@media (prefers-reduced-motion: reduce) { .fx-sin { transition: none; } .fx-stone:hover .fx-sin { transform: none; } .fx-stone.on:hover .fx-sin { transform: rotateY(180deg); } }
.fx-face { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 20px 18px; border-radius: 10px; backface-visibility: hidden; -webkit-backface-visibility: hidden;
  border: 1px solid #b9b2a4; box-shadow: inset 0 0 0 6px rgba(255, 255, 255, .35), inset 0 0 0 7px rgba(120, 110, 95, .35), 0 6px 14px rgba(60, 50, 30, .22);
  background:
    linear-gradient(115deg, transparent 38%, rgba(140, 130, 115, .35) 39%, transparent 41%),
    linear-gradient(160deg, transparent 62%, rgba(150, 140, 125, .28) 63%, transparent 64.5%),
    linear-gradient(35deg, transparent 18%, rgba(160, 150, 135, .22) 19%, transparent 20.5%),
    radial-gradient(ellipse at 25% 20%, #ffffff 0%, transparent 55%),
    radial-gradient(ellipse at 80% 85%, #ddd6c8 0%, transparent 60%),
    linear-gradient(180deg, #f4f1ea, #e6e0d4); }
.fx-back { transform: rotateY(180deg); background:
    radial-gradient(ellipse at 70% 15%, #ffffff 0%, transparent 55%),
    linear-gradient(140deg, transparent 70%, rgba(150, 140, 125, .25) 71%, transparent 72.5%),
    linear-gradient(180deg, #f3efe6, #e4ddcf); }
.fx-carve { font-family: 'Cinzel', Georgia, serif; font-weight: 700; font-size: 1.9rem; letter-spacing: .14em; color: #8f8778; text-shadow: 0 1px 0 #ffffff, 0 -1px 0 rgba(70, 60, 45, .55); line-height: 1.2; padding: 10px 6px; border-top: 2px solid rgba(143, 135, 120, .55); border-bottom: 2px solid rgba(143, 135, 120, .55); }
.fx-hint { font-size: .78rem; color: #7a7262; font-family: var(--f-body, system-ui, sans-serif); }
.fx-bh { font-family: 'Cinzel', Georgia, serif; font-weight: 700; letter-spacing: .1em; color: #7a6a52; font-size: .95rem; }
.fx-bt { font-size: .98rem; line-height: 1.45; color: #2b2418; font-family: var(--f-body, system-ui, sans-serif); }
html.ek-nox .fx-face { filter: brightness(.82); }

@media (max-width: 1180px) {
  header { padding-top: 64px; }
  header .pm-home { position: static; display: inline-flex; vertical-align: top; margin: 0 6px 4px; }
  header .pm-home.fx-famous { position: relative; left: auto; }
  .pm-home.fx-famous .ek-bust { width: 92px; height: 100px; }
  .fx-diei { position: static; width: auto; max-width: 560px; margin: 4px auto 14px; }
}
@media print { .fx-ov { position: static; background: none; } }
`;
function addCSS() {
  if (document.getElementById('fx-css')) return;
  const st = document.createElement('style'); st.id = 'fx-css'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
}

/* ---------------- the homepage panel ---------------- */
function homeHTML() {
  addCSS();
  const f = factOfDay(), p = personOfDay(), got = has(p.id), n = Object.keys(load()).filter(id => BY_ID[id]).length;
  return `<section class="fx-today" aria-label="Today">
    <div class="fx-card fx-fact"><span class="fx-bulb" aria-hidden="true">💡</span><h3>Did you know? <small>${GREEK ? 'ἆρ’ οἶσθα;' : 'scīsne?'}</small></h3><p>${esc(f)}</p></div>
    <button type="button" class="fx-card fx-person" data-fx-person="${esc(p.id)}" aria-label="Famous ${WORD.one} of the day: ${esc(p.n)}. Open to read about ${isF(p) ? 'her' : 'him'}${got ? '' : ' and collect ' + (isF(p) ? 'her' : 'him')}.">
      ${portrait(p)}<span class="fx-who"><h3>Famous ${WORD.one} of the day <small>${esc(fixLabel(p))}</small></h3>
      <span class="fx-name">${esc(p.n)}</span> <span class="fx-l">${esc(p.l)}</span>
      <div class="fx-d">${esc(p.d)} · ${esc(p.r)}</div>
      <span class="fx-cta${got ? ' got' : ''}">${got ? '✓ In your collection: read again' : `Read about ${isF(p) ? 'her' : 'him'} and collect ${isF(p) ? 'her' : 'him'}`}</span>
      <div class="fx-count">${n} of ${PEOPLE.length} famous ${WORD.many} collected · a new one every day</div></span>
    </button>
  </section>`;
}
/* the Latin or Greek label, for a man or a woman */
function fixLabel(p) { return GREEK ? (isF(p) ? 'ἡ ἔνδοξος τῆς ἡμέρας' : 'ὁ ἔνδοξος τῆς ἡμέρας') : (isF(p) ? 'fēmina illūstris hodiē' : 'vir illūstris hodiē'); }

/* ---------------- the person's card, on a scroll ---------------- */
let ov = null, lastFocus = null;
function closeOv() { if (ov) { ov.remove(); ov = null; if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {} } }
function openOv(inner, label) {
  addCSS(); closeOv(); lastFocus = document.activeElement;
  ov = document.createElement('div'); ov.className = 'fx-ov';
  ov.innerHTML = `<div class="fx-scroll" role="dialog" aria-modal="true" aria-label="${esc(label)}"><div class="fx-rod"></div><div class="fx-paper">${inner}</div><div class="fx-rod"></div></div>`;
  document.body.appendChild(ov);
  const b = ov.querySelector('[data-fx-collect]:not([disabled]), [data-fx-close]'); if (b) b.focus();
  return ov;
}
function personHTML(p, today) {
  const got = has(p.id);
  return `<div class="fx-head">${portrait(p)}<div><h2>${esc(p.n)}</h2><p class="fx-sub">${esc(p.l)}</p><p class="fx-sub" style="font-style:normal">${esc(p.r)}</p></div></div>
    <dl><dt>Dates</dt><dd>${esc(p.d)}</dd><dt>From</dt><dd>${esc(p.from)}</dd></dl>
    <h3>Famous for</h3><ul>${p.k.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    ${got ? `<p class="fx-got">✓ ${esc(p.n)} is in your collection, in ${esc(WORD.where)}.</p>` : ''}
    <div class="fx-btns">${!got && today ? `<button type="button" class="fx-btn go" data-fx-collect="${esc(p.id)}">★ Collect ${esc(p.n)}</button>` : ''}
      <button type="button" class="fx-btn plain" data-fx-close>${GREEK ? 'Χαῖρε' : 'Valē'}: close</button></div>`;
}
function openPerson(id, opts) {
  const p = BY_ID[id]; if (!p) return;
  const today = opts && opts.today != null ? opts.today : personOfDay().id === id;
  openOv(personHTML(p, today), p.n);
}
function afterCollect(p) {
  if (!ov) return;
  const btns = ov.querySelector('.fx-btns');
  const href = location.pathname.replace(/\/(index\.html)?$/, '/').match(/\/(forum|agora)\/$/) ? null : WORD.placeHref;
  btns.insertAdjacentHTML('beforebegin', `<p class="fx-got">★ ${esc(p.n)} has joined your collection! You can find ${isF(p) ? 'her' : 'him'} in ${esc(WORD.where)}.</p>`);
  const c = btns.querySelector('[data-fx-collect]'); if (c) c.remove();
  if (href && document.getElementById('pmHome')) btns.insertAdjacentHTML('afterbegin', `<a class="fx-btn go" href="${href}">See your collection</a>`);
  /* refresh the homepage panel and the Forum/Agora */
  document.querySelectorAll('[data-fx-person="' + p.id + '"]').forEach(el => { const cta = el.querySelector('.fx-cta'); if (cta) { cta.classList.add('got'); cta.textContent = '✓ In your collection: read again'; } const ct = el.querySelector('.fx-count'); if (ct) ct.textContent = `${Object.keys(load()).filter(i => BY_ID[i]).length} of ${PEOPLE.length} famous ${WORD.many} collected · a new one every day`; });
  if (document.getElementById('fxFamous')) mountHeader();
  try { document.dispatchEvent(new CustomEvent('fx-collected', { detail: p.id })); } catch (e) {}
}

/* ---------------- the collection, for the Forum and the Agora ---------------- */
function collectionHTML() {
  addCSS();
  const c = load(), today = personOfDay();
  const got = PEOPLE.filter(p => c[p.id]).sort((a, b) => c[a.id] < c[b.id] ? -1 : 1);
  const all = PEOPLE.map(p => c[p.id]
    ? `<li><button type="button" data-fx-open="${esc(p.id)}" title="${esc(p.n)}: collected ${esc(c[p.id])}">${portrait(p)}<b>${esc(p.n)}</b><small>${esc(p.d)}</small></button></li>`
    : `<li><button type="button" ${p.id === today.id ? `data-fx-open="${esc(p.id)}" title="Today’s famous ${WORD.one}: open to collect"` : 'disabled title="Not met yet: look out for them on the homepage"'}>${portrait(p, p.id !== today.id)}<b>${p.id === today.id ? esc(p.n) : '?'}</b><small>${p.id === today.id ? 'today: collect now!' : 'not met yet'}</small></button></li>`).join('');
  return `<p>${got.length ? `You have collected <b>${got.length} of ${PEOPLE.length}</b> famous ${WORD.many}.` : `No famous ${WORD.many} yet.`} A different famous ${WORD.one} appears on the homepage every day: open their card and press <b>Collect</b> to add them here. Click anyone you have collected to read their card again.</p>
    <ul class="fx-coll">${all}</ul>`;
}



/* ---------------- Seasonal tile ----------------
   Festivals and seasons of the year. Each has the dates (month-day) when its
   games unlock. The tile is bright when a festival is in season AND it has
   games; otherwise it is translucent and says what comes next.
   TO ADD A GAME: put its folder in that festival's games list, e.g. games: ['saturnalia/']. */
const SEASONS = GREEK ? [
  { name: 'Lenaia', en: 'Dionysus’ winter festival of comedy', from: '01-12', to: '01-26', games: [] },
  { name: 'Anthesteria', en: 'the festival of flowers and new wine, when ghosts walked', from: '02-20', to: '03-04', games: [] },
  { name: 'Great Dionysia', en: 'the great drama festival of Athens', from: '03-12', to: '03-28', games: [] },
  { name: 'Olympic Games', en: 'the Games at Olympia, in honour of Zeus', from: '06-20', to: '07-12', games: [] },
  { name: 'Panathenaia', en: 'Athena’s birthday festival', from: '07-13', to: '07-24', games: [] },
  { name: 'Thesmophoria', en: 'the women’s festival of Demeter', from: '10-15', to: '10-28', games: [] },
  { name: 'Christmas in Greek', en: 'carols and the Christmas story in Greek', from: '12-01', to: '12-24', games: [] }
] : [
  { name: 'Kalendae Ianuariae', en: 'the New Year, and two-faced Janus', from: '01-01', to: '01-14', games: [] },
  { name: 'Lupercalia', en: 'the festival of the she-wolf’s cave', from: '02-08', to: '02-17', games: [] },
  { name: 'Idus Martiae', en: 'the Ides of March: the murder of Caesar', from: '03-08', to: '03-17', games: [] },
  { name: 'Parilia', en: 'Rome’s birthday, 21 April', from: '04-14', to: '04-27', games: [] },
  { name: 'Floralia', en: 'the festival of flowers', from: '04-28', to: '05-05', games: [] },
  { name: 'Lemuria', en: 'when ghosts were chased out of the house', from: '05-06', to: '05-15', games: [] },
  { name: 'Carmina Natalicia', en: 'Christmas carols in Latin', from: '12-01', to: '12-24', games: [] },
  { name: 'Saturnalia', en: 'the best of days, from 17 December', from: '12-10', to: '12-23', games: [] }
];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const md = d => pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const mdText = k => (+k.slice(3)) + ' ' + MONTHS[+k.slice(0, 2) - 1];
function seasonNow(d) {
  d = d || new Date(); const k = md(d);
  const now = SEASONS.filter(x => k >= x.from && k <= x.to);
  const later = SEASONS.slice().sort((a, b) => a.from < b.from ? -1 : 1);
  const next = later.find(x => x.from > k) || later[0];
  return { now, next };
}
function seasonHTML() {
  addCSS();
  if (root.Feriae) return root.Feriae.tileHTML();
  const { now, next } = seasonNow(), live = now.filter(x => x.games.length);
  const ICON = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="8" y="14" width="48" height="42" rx="5" fill="currentColor" fill-opacity=".12"/><path d="M8 26h48M20 8v12M44 8v12"/><path d="M32 33l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="#f2c14e" stroke-width="1.6"/></svg>';
  const line = now.length ? `In season: ${now.map(x => x.name).join(' · ')}` : `Next: ${next.name}, from ${mdText(next.from)}`;
  const tip = SEASONS.map(x => `${x.name} (${mdText(x.from)} – ${mdText(x.to)}): ${x.en}`).join('\n');
  return `<div class="door fx-season${live.length ? '' : ' off'}" title="${esc('Seasonal games unlock at festival times:\n' + tip)}">
    <span class="icon">${ICON}</span><span class="name">${GREEK ? 'Ἑορταί' : 'Feriae'}</span><span class="latin">festivals and seasons</span>
    <span class="year">Seasonal</span><span class="count">${live.length ? '' : '<span class="lockmark" aria-hidden="true">🔒</span> '}${esc(line)}${live.length ? '' : ' · games coming soon'}</span></div>`;
}
/* ---------------- the homepage header ----------------
   The famous person of the day sits beside Progressus meus (mouse over for
   a few facts, click for the scroll), and the Word Lookup box sits on the
   right. The fact of the day ("res diei") is a stone tile among the doors. */
const HEAD = GREEK
  ? { m: 'Ἕλλην ἔνδοξος', f: 'Ἑλληνὶς ἔνδοξος', fact: 'Τὸ τῆς ἡμέρας', stone: 'ΤΟ ΤΗΣ ΗΜΕΡΑΣ', look: 'λεξικόν', ph: 'e.g. λόγους', lookHelp: 'Type a Greek word to parse it and find its meaning.' }
  : { m: 'Romanus clarus hodie', f: 'Romana clara hodie', fact: 'Res diei', stone: 'RES DIEI', look: 'Quaere verbum', ph: 'e.g. puellam', lookHelp: 'Type a Latin word to parse it and find its meaning.' };
/* "Res diei": a marble stone tile beside the year doors; click it to turn it over and read today's fact */
function stoneHTML() {
  addCSS();
  return `<button type="button" class="fx-stone" aria-pressed="false" aria-label="${esc(HEAD.fact)}: turn the stone over to read today’s fact">
    <span class="fx-sin"><span class="fx-face fx-front"><span class="fx-carve">${esc(HEAD.stone)}</span><span class="fx-hint">a new fact every day · click to turn over</span></span>
    <span class="fx-face fx-back"><span class="fx-bh">${esc(HEAD.fact)}</span><span class="fx-bt">${esc(factOfDay())}</span><span class="fx-hint">click to turn back</span></span></span></button>`;
}
document.addEventListener('click', e => { const st = e.target.closest && e.target.closest('.fx-stone'); if (st) { const on = !st.classList.contains('on'); st.classList.toggle('on', on); st.setAttribute('aria-pressed', String(on)); } });
function mountHeader() {
  addCSS();
  const pm = document.getElementById('pmHome'); if (!pm) return;
  const p = personOfDay(), got = has(p.id);
  let b = document.getElementById('fxFamous');
  if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'fxFamous'; pm.insertAdjacentElement('afterend', b); }
  b.className = 'pm-home fx-famous' + (got ? ' got' : '');
  b.setAttribute('data-fx-person', p.id);
  b.setAttribute('aria-label', `${isF(p) ? HEAD.f : HEAD.m}: ${p.n}, ${p.d}, ${p.r}. Click to read about ${isF(p) ? 'her' : 'him'}${got ? '' : ' and collect ' + (isF(p) ? 'her' : 'him')}.`);
  b.innerHTML = `${portrait(p)}<span class="fx-star" aria-hidden="true">${got ? '✓' : '★'}</span><span class="pm-cap">${esc(isF(p) ? HEAD.f : HEAD.m)}</span><span class="pm-rank">${esc(p.n)}</span>`;
  if (!document.querySelector('.fx-diei')) {
    /* the Word Lookup: type a word and go straight to lookup/ with it */
    const d = document.createElement('form'); d.className = 'fx-diei fx-look'; d.action = 'lookup/'; d.method = 'get'; d.setAttribute('role', 'search');
    d.innerHTML = `<h3><a href="lookup/">${esc(HEAD.look)}</a> <small>Word Lookup</small></h3>
      <div class="fx-lrow"><input name="q" type="search" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="${esc(HEAD.ph)}" aria-label="Word to look up" required><button type="submit" aria-label="Look it up">🔍</button></div>
      <p>${esc(HEAD.lookHelp)}</p>`;
    if (GREEK) greekKeys(d);
    const nav = pm.parentNode.querySelector('.sitenav');
    (nav || pm).insertAdjacentElement('afterend', d);
  }
}
/* The Greek lookup box: English keys type Greek letters (the same keys as the
   Greek keyboard in the activities), and a Greek keyboard pops up below it. */
const GKEYS = { a: 'α', b: 'β', g: 'γ', d: 'δ', e: 'ε', z: 'ζ', h: 'η', u: 'θ', i: 'ι', k: 'κ', l: 'λ', m: 'μ', n: 'ν', j: 'ξ', o: 'ο', p: 'π', r: 'ρ', s: 'σ', w: 'ς', t: 'τ', y: 'υ', f: 'φ', x: 'χ', c: 'ψ', v: 'ω' };
const GLAT = Object.fromEntries(Object.entries(GKEYS).map(([k, v]) => [v, k]));
function greekKeys(form) {
  const inp = form.querySelector('input'), kb = document.createElement('div');
  inp.lang = 'el'; inp.setAttribute('inputmode', 'text');
  const fin = v => v.replace(/σ(?=$|[\s,.;:!?])/g, 'ς');
  inp.addEventListener('input', () => {
    if (!/[a-zA-Z]/.test(inp.value)) return;
    const a = inp.selectionStart;
    inp.value = inp.value.replace(/[a-zA-Z]/g, k => GKEYS[k.toLowerCase()] || k);
    try { inp.setSelectionRange(a, a); } catch (e) {}
  });
  kb.className = 'fx-gkb'; kb.hidden = true;
  kb.innerHTML = 'αβγδεζηθικλμνξοπρσςτυφχψω'.split('').map(c => `<button type="button" data-c="${c}">${c}<small>${GLAT[c]}</small></button>`).join('') +
    '<button type="button" class="w2" data-c=" ">space</button><button type="button" class="w2" data-b="1" aria-label="Delete">⌫</button><button type="button" class="w2" data-x="1" aria-label="Close the keyboard">✕ close</button>' +
    '<p class="fx-gnote">Or type with English letters: u = θ, j = ξ, c = ψ, v = ω, x = χ. Accents are not needed.</p>';
  kb.addEventListener('mousedown', e => e.preventDefault());
  kb.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.x) { kb.hidden = true; return; }
    const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? inp.value.length;
    let pre = inp.value.slice(0, a);
    if (b.dataset.b) pre = a === z ? [...pre].slice(0, -1).join('') : pre;
    else pre += b.dataset.c;
    if (b.dataset.c === ' ') pre = fin(pre);
    inp.value = pre + inp.value.slice(z); inp.focus(); inp.setSelectionRange(pre.length, pre.length);
  });
  form.appendChild(kb);
  inp.addEventListener('focus', () => { kb.hidden = false; });
  form.addEventListener('submit', () => { inp.value = fin(inp.value.trim()); });
  document.addEventListener('click', e => { if (!form.contains(e.target)) kb.hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') kb.hidden = true; });
}
/* the small note when the mouse is over the famous person */
let tipEl = null;
function hideTip() { if (tipEl) { tipEl.remove(); tipEl = null; } }
function showTip(el) {
  const p = BY_ID[el.getAttribute('data-fx-person')]; if (!p) return;
  if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'fx-tip'; tipEl.setAttribute('role', 'tooltip'); document.body.appendChild(tipEl); }
  const got = has(p.id), n = Object.keys(load()).filter(id => BY_ID[id]).length;
  tipEl.innerHTML = `<b>${esc(p.n)}</b><span style="font-style:italic">${esc(p.l)}</span><br>${esc(p.d)} · ${esc(p.r)}<br>From ${esc(p.from)}<i>${got ? '✓ In your collection: click to read again' : `Click to read about ${isF(p) ? 'her' : 'him'} and collect ${isF(p) ? 'her' : 'him'}`} · ${n} of ${PEOPLE.length} collected</i>`;
  const r = el.getBoundingClientRect();
  tipEl.style.left = Math.min(window.innerWidth - tipEl.offsetWidth - 8, Math.max(8, r.left + 10)) + 'px';
  tipEl.style.top = Math.min(window.innerHeight - tipEl.offsetHeight - 8, r.bottom + 6) + 'px';
}
document.addEventListener('mouseover', e => { const el = e.target.closest && e.target.closest('.fx-famous'); if (el) showTip(el); else hideTip(); });
document.addEventListener('focusin', e => { const el = e.target.closest && e.target.closest('.fx-famous'); if (el) showTip(el); else hideTip(); });
document.addEventListener('scroll', hideTip, true);
/* ---------------- clicks ---------------- */
document.addEventListener('click', e => {
  const t = e.target;
  if (ov && (t === ov || t.closest('[data-fx-close]'))) { closeOv(); return; }
  const col = t.closest('[data-fx-collect]');
  if (col && ov) { const id = col.getAttribute('data-fx-collect'); if (collect(id)) afterCollect(BY_ID[id]); return; }
  const per = t.closest('[data-fx-person]');
  if (per) { hideTip(); openPerson(per.getAttribute('data-fx-person'), { today: true }); return; }
  const op = t.closest('[data-fx-open]');
  if (op) { const id = op.getAttribute('data-fx-open'); openPerson(id, { today: personOfDay().id === id }); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && ov) { closeOv(); e.stopImmediatePropagation(); } });

root.Famous = { GREEK, FACTS, PEOPLE, ROMANS, GREEKS, ROMAN_FACTS, GREEK_FACTS, factOfDay, personOfDay, has, collect, load,
  homeHTML, mountHeader, stoneHTML, seasonHTML, SEASONS, seasonNow, collectionHTML, openPerson, openScroll: openOv, closeScroll: closeOv, addCSS, portrait, label: fixLabel, WORD };
})(typeof window !== 'undefined' ? window : this);
