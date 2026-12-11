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
    look: { dress: 'royal', cloth: '#6a2a7a', drape: '#b8352b', hair: 'short', head: 'diadem', item: 'gate' } },
  /* ----- added December 2026 ----- */
  { id: 'aeneas', n: 'Aeneas', l: 'Aenēās', d: 'legendary, at the time of the Trojan War', from: 'Troy', r: 'Trojan prince and legendary ancestor of the Romans',
    k: ['According to legend, he escaped from burning Troy carrying his old father, Anchises, on his shoulders.', 'Virgil’s Aeneid tells of his long voyage to Italy, and his visit to Queen Dido in Carthage.', 'The Romans believed that his descendants, Romulus and Remus, founded Rome.'],
    look: { dress: 'armour', drape: '#2f6fb0', hair: 'curly', beard: 1, item: 'ship' } },
  { id: 'numa', n: 'Numa Pompilius', l: 'Numa Pompilius', d: 'by tradition, ruled 715–673 BC', from: 'Cures, a Sabine town', r: 'second king of Rome (from Roman tradition)',
    k: ['Roman tradition says he was a peaceful, wise king who organised Rome’s religion.', 'He was said to have set up the Vestal Virgins and the priests called the Salii.', 'He was also said to have added January and February to the calendar.'],
    look: { dress: 'toga', hair: 'long', beard: 2, old: 1, hc: '#8a8478', head: 'gold', item: 'scroll' } },
  { id: 'tarquin', n: 'Tarquin the Proud', l: 'Lūcius Tarquinius Superbus', d: 'by tradition, ruled 535–509 BC', from: 'Rome', r: 'seventh and last king of Rome',
    k: ['He ruled harshly, so the Romans called him Superbus, “the proud”.', 'Tradition says he bought the Sibylline Books, books of prophecy, from a mysterious old woman.', 'He was driven out in 509 BC, and Rome became a republic ruled by two consuls each year.'],
    look: { dress: 'royal', cloth: '#7a3a8a', drape: '#5a2a6a', hair: 'curly', beard: 1, head: 'gold', item: 'crown' } },
  { id: 'brutus-founder', n: 'Lucius Junius Brutus', l: 'Lūcius Iūnius Brūtus', d: 'active about 509 BC', from: 'Rome', r: 'founder of the Roman Republic (from Roman tradition)',
    k: ['Roman tradition says he led the revolt that drove out Tarquin the Proud, the last king.', 'He was one of the first two consuls of the new Republic, in 509 BC.', 'He made the Romans swear never again to let anyone be king in Rome.'],
    look: { dress: 'toga', hair: 'short', beard: 1, item: 'fasces' } },
  { id: 'horatius', n: 'Horatius Cocles', l: 'Pūblius Horātius Cocles', d: 'about 508 BC', from: 'Rome', r: 'hero who held the bridge (from Roman tradition)',
    k: ['He held back the Etruscan army of Lars Porsenna at the Pons Sublicius while the Romans cut down the bridge behind him.', 'When the bridge fell, he jumped into the River Tiber in his armour and swam to safety.', 'The English poet Macaulay told his story in a famous poem, “Horatius”.'],
    look: { dress: 'armour', hair: 'short', head: 'helmR', item: 'scutum' } },
  { id: 'scaevola', n: 'Mucius Scaevola', l: 'Gāius Mūcius Scaevola', d: 'about 508 BC', from: 'Rome', r: 'young hero (from Roman tradition)',
    k: ['He crept into the Etruscan camp to kill King Lars Porsenna, but killed the king’s secretary by mistake.', 'To show he was not afraid, he held his right hand in a fire until it burned.', 'Afterwards he was called Scaevola, “left-handed”.'],
    look: { dress: 'tunic', cloth: '#c8a46a', hair: 'short', item: 'fire' } },
  { id: 'cloelia', n: 'Cloelia', l: 'Cloelia', d: 'about 508 BC', from: 'Rome', r: 'heroine (from Roman tradition)',
    k: ['She was a Roman girl held as a hostage by the Etruscan king Lars Porsenna.', 'She escaped and led the other girls across the River Tiber to safety.', 'The Romans honoured her with a statue of her on horseback, very rare for a woman.'],
    look: { dress: 'stola', cloth: '#2f6fb0', drape: '#cfe0f4', hair: 'bun', f: 1, item: 'river' } },
  { id: 'coriolanus', n: 'Coriolanus', l: 'Gnaeus Mārcius Coriolānus', d: 'active about 490 BC', from: 'Rome', r: 'proud general (from Roman tradition)',
    k: ['He won his name by capturing the Volscian town of Corioli.', 'After being exiled from Rome, he led the Volsci against his own city.', 'His mother, Veturia, persuaded him to turn back. Shakespeare wrote a play about him.'],
    look: { dress: 'armour', hair: 'short', beard: 1, item: 'sword' } },
  { id: 'camillus', n: 'Camillus', l: 'Mārcus Fūrius Camillus', d: 'about 446–365 BC', from: 'Rome', r: 'general, called the “second founder of Rome”',
    k: ['He captured the Etruscan city of Veii in 396 BC after a long siege.', 'He refused to use a treacherous schoolmaster’s offer to hand over the children of Falerii.', 'Livy says he saved Rome from the Gauls and persuaded the Romans to rebuild their city.'],
    look: { dress: 'triumph', hair: 'short', old: 1, hc: '#8a8478', head: 'laurel', item: 'eagle' } },
  { id: 'appius-claudius', n: 'Appius Claudius Caecus', l: 'Appius Claudius Caecus', d: 'about 340–273 BC', from: 'Rome', r: 'censor, builder and speaker',
    k: ['As censor in 312 BC he began the Via Appia, Rome’s first great road.', 'He also built the Aqua Appia, Rome’s first aqueduct.', 'Though he became blind (caecus), he made a famous speech urging the Senate not to make peace with King Pyrrhus.'],
    look: { dress: 'senator', hair: 'bald', hc: '#b8b2a8', old: 1, beard: 1, item: 'road' } },
  { id: 'fabricius', n: 'Fabricius', l: 'Gāius Fabricius Luscinus', d: 'active 282–275 BC', from: 'Rome', r: 'consul famous for his honesty',
    k: ['He refused gold offered by King Pyrrhus, and was not frightened when Pyrrhus surprised him with an elephant.', 'When Pyrrhus’ doctor offered to poison the king, Fabricius warned Pyrrhus instead.', 'He was famously poor, and the Romans remembered him as a model of old-fashioned honesty.'],
    look: { dress: 'toga', cloth: '#e8dcc0', hair: 'short', beard: 1, old: 1, item: 'scales' } },
  { id: 'regulus', n: 'Regulus', l: 'Mārcus Atīlius Rēgulus', d: 'died about 250 BC', from: 'Rome', r: 'consul and general in the First Punic War',
    k: ['He invaded Africa in 256 BC but was defeated and captured by the Carthaginians.', 'Sent to Rome to arrange an exchange of prisoners, he advised the Senate to refuse.', 'The story says he kept his promise to go back to Carthage, knowing he would be put to death.'],
    look: { dress: 'armour', hair: 'short', beard: 1, old: 1, item: 'letter' } },
  { id: 'fabius', n: 'Fabius Maximus', l: 'Quīntus Fabius Maximus Cūnctātor', d: 'about 280–203 BC', from: 'Rome', r: 'general who wore Hannibal down',
    k: ['After Hannibal’s great victories, he refused to fight a big battle, and harassed Hannibal’s army instead.', 'This earned him the nickname Cunctator, “the delayer”, at first as an insult.', 'A “Fabian” strategy still means winning by patience rather than by a single battle.'],
    look: { dress: 'senator', hair: 'short', hc: '#8a8478', old: 1, item: 'hourglass' } },
  { id: 'marcellus', n: 'Marcellus', l: 'Mārcus Claudius Mārcellus', d: 'about 268–208 BC', from: 'Rome', r: 'general, five times consul',
    k: ['He was called “the sword of Rome” for his attacks on Hannibal.', 'He besieged Syracuse, which was defended by the inventions of Archimedes, and captured it in 212 BC.', 'He had ordered that Archimedes should not be harmed, and was upset when he was killed.'],
    look: { dress: 'armour', hair: 'short', head: 'helmR', item: 'sword' } },
  { id: 'ennius', n: 'Ennius', l: 'Quīntus Ennius', d: '239–169 BC', from: 'Rudiae, in southern Italy', r: 'poet, the “father of Roman poetry”',
    k: ['He wrote the Annales, a long poem telling the history of Rome from Aeneas onwards.', 'He was the first Roman poet to use the hexameter, the metre later used by Virgil.', 'Only fragments of his poems survive, quoted by later writers.'],
    look: { dress: 'toga', hair: 'short', beard: 1, old: 1, item: 'scroll' } },
  { id: 'plautus', n: 'Plautus', l: 'Titus Maccius Plautus', d: 'about 254–184 BC', from: 'Sarsina, in Umbria', r: 'writer of comedies',
    k: ['He wrote lively comedies full of clever slaves, boastful soldiers and mistaken identities.', '21 of his plays survive, the oldest complete works of Latin literature.', 'Shakespeare based his Comedy of Errors on one of Plautus’ plays about twins.'],
    look: { dress: 'tunic', cloth: '#d8a84a', hair: 'curly', beard: 1, item: 'question' } },
  { id: 'terence', n: 'Terence', l: 'Pūblius Terentius Āfer', d: 'about 190–159 BC', from: 'Carthage, in North Africa', r: 'writer of comedies',
    k: ['He was brought to Rome as a slave, educated by his master and then freed.', 'Six of his comedies survive, and they were read in schools for centuries.', 'He wrote the famous line: “I am human, and I think nothing human is foreign to me.”'],
    look: { dress: 'toga', hair: 'curly', skin: 2, item: 'scroll' } },
  { id: 'scipio-aemilianus', n: 'Scipio Aemilianus', l: 'Pūblius Cornēlius Scīpiō Aemiliānus', d: '185–129 BC', from: 'Rome', r: 'general who destroyed Carthage',
    k: ['He was the adopted grandson of Scipio Africanus.', 'He captured and destroyed Carthage in 146 BC, ending the Third Punic War.', 'He was a friend of the Greek historian Polybius and loved Greek learning.'],
    look: { dress: 'armour', hair: 'short', item: 'fire' } },
  { id: 'tiberius-gracchus', n: 'Tiberius Gracchus', l: 'Tiberius Semprōnius Gracchus', d: 'about 163–133 BC', from: 'Rome', r: 'reforming tribune of the people',
    k: ['He was a son of Cornelia, and a grandson of Scipio Africanus.', 'As tribune in 133 BC he passed a law to share out public land among poor citizens.', 'He was killed in a riot led by senators, the first political murder in Rome for centuries.'],
    look: { dress: 'toga', hair: 'short', item: 'field' } },
  { id: 'gaius-gracchus', n: 'Gaius Gracchus', l: 'Gāius Semprōnius Gracchus', d: 'about 154–121 BC', from: 'Rome', r: 'reforming tribune of the people',
    k: ['The younger brother of Tiberius Gracchus, he carried on his brother’s reforms.', 'He arranged for the people of Rome to buy grain at a low, fixed price.', 'He was a brilliant and passionate speaker, and like his brother he died in political violence.'],
    look: { dress: 'toga', hair: 'curly', item: 'bread' } },
  { id: 'sulla', n: 'Sulla', l: 'Lūcius Cornēlius Sulla', d: '138–78 BC', from: 'Rome', r: 'general and dictator',
    k: ['In 88 BC he became the first Roman general to march his army on Rome itself.', 'As dictator, he drew up lists of enemies who could be killed and their property taken.', 'Surprisingly, he gave up his power in 79 BC and retired to the countryside.'],
    look: { dress: 'armour', hair: 'wavy', hc: '#c8843a', item: 'sword' } },
  { id: 'crassus', n: 'Crassus', l: 'Mārcus Licinius Crassus', d: 'about 115–53 BC', from: 'Rome', r: 'the richest man in Rome',
    k: ['He grew rich by buying burning buildings cheaply and then putting out the fire with his own fire brigade.', 'He defeated the slave army of Spartacus in 71 BC.', 'With Pompey and Caesar he formed the alliance called the First Triumvirate. He was killed fighting the Parthians at Carrhae.'],
    look: { dress: 'senator', hair: 'short', old: 1, item: 'coins' } },
  { id: 'lucullus', n: 'Lucullus', l: 'Lūcius Licinius Lūcullus', d: 'about 118–56 BC', from: 'Rome', r: 'general famous for his luxury',
    k: ['He won great victories in the East against King Mithridates.', 'He is said to have brought the first cherry trees to Italy.', 'His feasts were so lavish that “Lucullan” still means extremely luxurious.'],
    look: { dress: 'senator', hair: 'curly', item: 'grapes' } },
  { id: 'sertorius', n: 'Sertorius', l: 'Quīntus Sertōrius', d: 'about 123–72 BC', from: 'Nursia, in Italy', r: 'rebel general in Spain',
    k: ['He led a rebellion in Spain against the government of Sulla and held out for years.', 'He kept a tame white fawn, which the Spanish believed brought him messages from the goddess Diana.', 'To show his men the value of patience, he had one pull out a horse’s tail hair by hair.'],
    look: { dress: 'armour', hair: 'short', beard: 1, item: 'horse' } },
  { id: 'cato-younger', n: 'Cato the Younger', l: 'Mārcus Porcius Catō Uticēnsis', d: '95–46 BC', from: 'Rome', r: 'senator and Stoic',
    k: ['He was the great-grandson of Cato the Elder, and famous for being stubbornly honest.', 'He opposed Julius Caesar at every step and sided with Pompey in the civil war.', 'He was a follower of Stoic philosophy, and later Romans admired him as a defender of freedom.'],
    look: { dress: 'senator', hair: 'short', beard: 1, item: 'book' } },
  { id: 'brutus', n: 'Brutus', l: 'Mārcus Iūnius Brūtus', d: '85–42 BC', from: 'Rome', r: 'leader of the plot against Caesar',
    k: ['Though Caesar had pardoned him and favoured him, he became a leader of the plot to murder him.', 'He believed he was defending the Republic, as his famous ancestor had done against the kings.', 'He was defeated by Mark Antony and Octavian at Philippi in 42 BC.'],
    look: { dress: 'senator', hair: 'short', beard: 1, item: 'sword' } },
  { id: 'cassius', n: 'Cassius', l: 'Gāius Cassius Longīnus', d: 'died 42 BC', from: 'Rome', r: 'plotter against Caesar',
    k: ['He was a fine soldier who saved part of the Roman army after the disaster at Carrhae.', 'He was one of the leaders of the plot to murder Julius Caesar in 44 BC.', 'Shakespeare describes him as having “a lean and hungry look”.'],
    look: { dress: 'armour', hair: 'short', item: 'sword' } },
  { id: 'fulvia', n: 'Fulvia', l: 'Fulvia', d: 'about 83–40 BC', from: 'Rome', r: 'politician’s wife who raised armies',
    k: ['She was married to three powerful politicians, the last of them Mark Antony.', 'She was unusually active in politics, which shocked many Romans.', 'She even raised troops to fight Octavian in Italy, in the Perusine War of 41 BC.'],
    look: { dress: 'stola', cloth: '#b8352b', drape: '#f2d0c0', hair: 'bun', f: 1, item: 'sword' } },
  { id: 'octavia', n: 'Octavia', l: 'Octāvia', d: 'about 69–11 BC', from: 'Rome', r: 'sister of Augustus',
    k: ['She was married to Mark Antony to keep the peace between him and her brother.', 'Antony left her for Cleopatra, but she looked after all of his children, including Cleopatra’s.', 'The Romans admired her as a loyal and dignified woman, and Augustus named a portico after her.'],
    look: { dress: 'stola', cloth: '#5a8a6a', drape: '#e0efe4', hair: 'bun', f: 1, item: 'house' } },
  { id: 'hortensia', n: 'Hortensia', l: 'Hortēnsia', d: 'active 42 BC', from: 'Rome', r: 'speaker who stood up to the triumvirs',
    k: ['She was the daughter of the great orator Hortensius, Cicero’s rival.', 'In 42 BC the triumvirs ordered 1,400 rich women to pay a heavy tax for the war.', 'She made a speech in the Forum against the tax, and it was reduced. Her speech was still being read a century later.'],
    look: { dress: 'stola', cloth: '#7a3a8a', drape: '#e8d4f0', hair: 'bun', f: 1, item: 'scroll' } },
  { id: 'sallust', n: 'Sallust', l: 'Gāius Sallustius Crispus', d: '86–35 BC', from: 'Amiternum, in Italy', r: 'historian',
    k: ['He was a supporter of Julius Caesar and governor of the province of Africa.', 'He wrote about the plot of Catiline and about the war against the African king Jugurtha.', 'His short, punchy style of writing was much copied by later historians.'],
    look: { dress: 'toga', hair: 'short', item: 'quill' } },
  { id: 'varro', n: 'Varro', l: 'Mārcus Terentius Varrō', d: '116–27 BC', from: 'Reate, in Italy', r: 'scholar who wrote about everything',
    k: ['He was said to have written about 74 works in 620 books, on almost every subject.', 'His books on the Latin language and on farming partly survive.', 'Julius Caesar chose him to organise Rome’s first public library.'],
    look: { dress: 'toga', hair: 'bald', hc: '#b8b2a8', old: 1, item: 'book' } },
  { id: 'lucretius', n: 'Lucretius', l: 'Titus Lucrētius Cārus', d: 'about 99–55 BC', from: 'probably Rome', r: 'poet and philosopher',
    k: ['He wrote a long poem, On the Nature of Things, explaining the ideas of the philosopher Epicurus.', 'In it he explains that everything is made of tiny atoms moving through empty space.', 'He wanted to free people from the fear of death and of the gods.'],
    look: { dress: 'toga', hair: 'curly', beard: 1, item: 'star' } },
  { id: 'agrippa', n: 'Agrippa', l: 'Mārcus Vipsānius Agrippa', d: 'about 63–12 BC', from: 'Italy', r: 'general, admiral and builder',
    k: ['He was Augustus’ closest friend and won his greatest battles for him, including Actium in 31 BC.', 'He built the first Pantheon, and his name is still on the front of the one rebuilt by Hadrian.', 'He repaired Rome’s aqueducts and sewers, and even sailed through the great sewer in a boat to inspect it.'],
    look: { dress: 'armour', hair: 'short', item: 'trireme' } },
  { id: 'maecenas', n: 'Maecenas', l: 'Gāius Maecēnās', d: 'about 70–8 BC', from: 'Arretium, in Etruria', r: 'friend of Augustus and supporter of poets',
    k: ['He was one of Augustus’ most trusted advisers.', 'He supported the poets Virgil and Horace, and gave Horace a farm in the Sabine hills.', 'Today a rich person who supports the arts is still sometimes called a “Maecenas”.'],
    look: { dress: 'toga', cloth: '#f4e6c0', hair: 'curly', item: 'gift' } },
  { id: 'vitruvius', n: 'Vitruvius', l: 'Mārcus Vitrūvius Polliō', d: 'about 80–15 BC', from: 'Italy', r: 'architect and engineer',
    k: ['He wrote On Architecture, the only complete book on architecture to survive from the ancient world.', 'He said a building should be strong, useful and beautiful.', 'Leonardo da Vinci’s famous drawing of a man in a circle and a square is called the “Vitruvian Man” after him.'],
    look: { dress: 'tunic', cloth: '#c8a46a', hair: 'short', beard: 1, item: 'column' } },
  { id: 'sulpicia', n: 'Sulpicia', l: 'Sulpicia', d: 'active about 20 BC', from: 'Rome', r: 'poet',
    k: ['She is the only Roman woman poet whose poems survive.', 'Six short love poems by her were kept among the poems of Tibullus.', 'She was the niece of Messalla, a patron of poets in the time of Augustus.'],
    look: { dress: 'stola', cloth: '#d86a8a', drape: '#f8d8e0', hair: 'bun', f: 1, item: 'tablet' } },
  { id: 'julia-augusti', n: 'Julia', l: 'Iūlia', d: '39 BC–AD 14', from: 'Rome', r: 'daughter of Augustus',
    k: ['She was Augustus’ only child, and he used her marriages to choose his heirs.', 'She was married in turn to Marcellus, Agrippa and Tiberius.', 'She was known for her quick wit, but Augustus banished her in 2 BC.'],
    look: { dress: 'stola', cloth: '#2f6fb0', drape: '#cfe0f4', hair: 'curly', f: 1, item: 'rose' } },
  { id: 'germanicus', n: 'Germanicus', l: 'Germānicus Iūlius Caesar', d: '15 BC–AD 19', from: 'Rome', r: 'popular general',
    k: ['He was the nephew and adopted son of the emperor Tiberius.', 'He led campaigns in Germany and recovered two of the eagle standards lost in AD 9.', 'He was hugely popular, and his early death in Syria caused great grief in Rome. He was the father of Caligula.'],
    look: { dress: 'armour', hair: 'short', item: 'eagle' } },
  { id: 'agrippina-elder', n: 'Agrippina the Elder', l: 'Vipsānia Agrippīna', d: '14 BC–AD 33', from: 'the Roman world', r: 'granddaughter of Augustus',
    k: ['She was the daughter of Agrippa and Julia, and the wife of Germanicus.', 'She went with her husband on campaign, and once stopped soldiers from destroying a bridge over the Rhine.', 'She was the mother of the emperor Caligula and of Agrippina the Younger.'],
    look: { dress: 'stola', cloth: '#5a7a3a', drape: '#e4ecd4', hair: 'curly', f: 1, item: 'standard' } },
  { id: 'lucan', n: 'Lucan', l: 'Mārcus Annaeus Lūcānus', d: 'AD 39–65', from: 'Corduba, in Spain', r: 'poet',
    k: ['He was the nephew of the philosopher Seneca.', 'He wrote a long poem, the Pharsalia, about the civil war between Caesar and Pompey.', 'He fell out with Nero, joined a plot against him and was forced to die aged only 25.'],
    look: { dress: 'toga', hair: 'curly', item: 'scroll' } },
  { id: 'quintilian', n: 'Quintilian', l: 'Mārcus Fabius Quīntiliānus', d: 'about AD 35–100', from: 'Calagurris, in Spain', r: 'teacher of public speaking',
    k: ['He was the first teacher paid a salary by the Roman state, under the emperor Vespasian.', 'He wrote a great book on how to train a public speaker, from early childhood onwards.', 'He believed that children learn best through play and praise, not beatings.'],
    look: { dress: 'toga', hair: 'short', old: 1, item: 'tablet' } },
  { id: 'titus', n: 'Titus', l: 'Titus Flāvius Vespasiānus', d: 'AD 39–81', from: 'Rome', r: 'emperor AD 79–81',
    k: ['As a general he captured Jerusalem in AD 70. The Arch of Titus in Rome shows his triumph.', 'He opened the Colosseum in AD 80 with games lasting 100 days.', 'He helped the victims of the eruption of Vesuvius and of a great fire in Rome.'],
    look: { dress: 'armour', hair: 'short', head: 'laurel', item: 'column' } },
  { id: 'domitian', n: 'Domitian', l: 'Titus Flāvius Domitiānus', d: 'AD 51–96', from: 'Rome', r: 'emperor AD 81–96',
    k: ['He was the younger brother of Titus, and a hard-working but suspicious ruler.', 'He built a huge palace on the Palatine Hill and a stadium whose shape survives as the Piazza Navona.', 'Senators hated him, and he was murdered in a palace plot.'],
    look: { dress: 'senator', hair: 'curly', head: 'laurel', item: 'house' } },
  { id: 'nerva', n: 'Nerva', l: 'Mārcus Cocceius Nerva', d: 'AD 30–98', from: 'Narnia, in Italy', r: 'emperor AD 96–98',
    k: ['The Senate chose him as emperor, at the age of about 66, after Domitian was murdered.', 'He adopted the successful general Trajan as his son and heir.', 'He was the first of the “Five Good Emperors”.'],
    look: { dress: 'senator', hair: 'bald', hc: '#b8b2a8', old: 1, head: 'laurel', item: 'scroll' } },
  { id: 'antoninus', n: 'Antoninus Pius', l: 'Titus Aurēlius Antōnīnus Pius', d: 'AD 86–161', from: 'near Lanuvium, in Italy', r: 'emperor AD 138–161',
    k: ['His reign was the most peaceful in Roman history.', 'He built the Antonine Wall across Scotland, north of Hadrian’s Wall.', 'He was given the name Pius for his loyalty to Hadrian, who had adopted him.'],
    look: { dress: 'senator', hair: 'curly', beard: 1, head: 'laurel', item: 'wall' } },
  { id: 'commodus', n: 'Commodus', l: 'Commodus', d: 'AD 161–192', from: 'Lanuvium, in Italy', r: 'emperor AD 180–192',
    k: ['He was the son of the wise emperor Marcus Aurelius, but very different from his father.', 'He fought as a gladiator in the arena and liked to dress as the hero Hercules.', 'He was murdered in AD 192, strangled by a wrestler called Narcissus.'],
    look: { dress: 'tunic', cloth: '#d9a441', drape: '#a8743e', hair: 'curly', beard: 1, item: 'lion' } },
  { id: 'caracalla', n: 'Caracalla', l: 'Mārcus Aurēlius Antōnīnus Caracalla', d: 'AD 188–217', from: 'Lugdunum (Lyon), in Gaul', r: 'emperor AD 198–217',
    k: ['He was the son of Septimius Severus and Julia Domna. His nickname came from a Gallic hooded cloak.', 'In AD 212 he made almost every free person in the Empire a Roman citizen.', 'He built enormous public baths in Rome, whose ruins are now used for outdoor operas.'],
    look: { dress: 'armour', hair: 'curly', beard: 1, item: 'water' } },
  { id: 'zenobia', n: 'Zenobia', l: 'Zēnobia', d: 'about AD 240–after 274', from: 'Palmyra, in Syria', r: 'queen of Palmyra',
    k: ['She ruled Palmyra for her young son after her husband was murdered.', 'She conquered Egypt and much of the eastern Roman Empire.', 'The emperor Aurelian defeated her in 272, and she was led in his triumph in Rome.'],
    look: { dress: 'royal', cloth: '#7a3a8a', drape: '#3a1a4a', hair: 'long', f: 1, skin: 2, head: 'diadem', item: 'crown' } },
  { id: 'aurelian', n: 'Aurelian', l: 'Lūcius Domitius Aureliānus', d: 'AD 214–275', from: 'the Balkans', r: 'emperor AD 270–275',
    k: ['He reunited the Roman Empire, which had split into three parts.', 'He defeated Queen Zenobia of Palmyra and the breakaway Gallic Empire.', 'He built a new wall round Rome, the Aurelian Walls, much of which still stands.'],
    look: { dress: 'armour', hair: 'short', beard: 1, head: 'laurel', item: 'wall' } },
  { id: 'diocletian', n: 'Diocletian', l: 'Gāius Aurēlius Valerius Diocletiānus', d: 'about AD 244–311', from: 'Dalmatia (modern Croatia)', r: 'emperor AD 284–305',
    k: ['He split the rule of the Empire between four emperors, two senior and two junior.', 'He rebuilt the Senate House in the Forum, which still stands today.', 'He retired to grow cabbages in his palace at Split, in Croatia, and refused to come back to power.'],
    look: { dress: 'royal', cloth: '#6a2a7a', hair: 'short', beard: 1, head: 'gold', item: 'field' } },
  { id: 'helena', n: 'Helena', l: 'Flāvia Iūlia Helena', d: 'about AD 248–330', from: 'probably Bithynia, in Asia Minor', r: 'mother of Constantine the Great',
    k: ['She was the mother of Constantine, the first Christian emperor.', 'In old age she travelled to the Holy Land and paid for churches to be built there.', 'Later legend said she found the cross on which Jesus was crucified.'],
    look: { dress: 'stola', cloth: '#6a2a7a', drape: '#e8d4f0', hair: 'bun', f: 1, old: 1, head: 'diadem', item: 'temple' } },
  { id: 'theodosius', n: 'Theodosius the Great', l: 'Flāvius Theodosius', d: 'AD 347–395', from: 'Cauca, in Spain', r: 'emperor AD 379–395',
    k: ['He made Christianity the official religion of the Roman Empire.', 'He was the last emperor to rule both the eastern and western halves of the Empire.', 'Bishop Ambrose of Milan made him do public penance for a massacre at Thessalonica.'],
    look: { dress: 'royal', cloth: '#6a2a7a', hair: 'short', head: 'diadem', item: 'crown' } },
  { id: 'augustine', n: 'St Augustine', l: 'Aurēlius Augustīnus', d: 'AD 354–430', from: 'Thagaste, in North Africa', r: 'bishop and writer',
    k: ['In his Confessions he wrote about his own life, including stealing pears as a boy just for fun.', 'He was bishop of Hippo, in North Africa, for over thirty years.', 'After Rome was sacked in 410 he wrote The City of God, one of the most influential Christian books.'],
    look: { dress: 'toga', cloth: '#fbf6ea', hair: 'short', beard: 1, skin: 2, old: 1, item: 'book' } },
  { id: 'jerome', n: 'St Jerome', l: 'Eusebius Sophronius Hierōnymus', d: 'about AD 347–420', from: 'Stridon, in the Balkans', r: 'scholar and translator',
    k: ['He translated the Bible into Latin. His version, the Vulgate, was used for over a thousand years.', 'He learnt Hebrew so he could translate the Old Testament from the original.', 'In paintings he is often shown with a lion, from a later legend that he took a thorn from its paw.'],
    look: { dress: 'himation', drape: '#b8352b', hair: 'bald', hc: '#b8b2a8', beard: 2, old: 1, item: 'lion' } },
  { id: 'boethius', n: 'Boethius', l: 'Anicius Mānlius Sevērīnus Boēthius', d: 'about AD 480–524', from: 'Rome', r: 'philosopher and statesman',
    k: ['He served Theodoric, the Gothic king who ruled Italy after the fall of the Western Empire.', 'Accused of treason and imprisoned, he wrote The Consolation of Philosophy.', 'In the Middle Ages it was one of the most widely read books in Europe; King Alfred translated it into English.'],
    look: { dress: 'senator', hair: 'short', beard: 1, old: 1, item: 'book' } },
  { id: 'frontinus', n: 'Frontinus', l: 'Sextus Iūlius Frontīnus', d: 'about AD 40–103', from: 'probably southern Gaul', r: 'governor and water commissioner',
    k: ['As governor of Britain, he conquered the Silures in Wales.', 'He was put in charge of Rome’s water supply, and wrote a book about its aqueducts.', 'He boasted that the aqueducts were more useful than the idle pyramids or the famous buildings of the Greeks.'],
    look: { dress: 'senator', hair: 'short', old: 1, item: 'water' } },
  { id: 'suetonius', n: 'Suetonius', l: 'Gāius Suētōnius Tranquillus', d: 'about AD 69–after 122', from: 'probably North Africa', r: 'biographer',
    k: ['He wrote The Twelve Caesars, lives of Julius Caesar and the first eleven emperors.', 'He loved gossip and strange details, which is why his books are so entertaining.', 'He worked as secretary to the emperor Hadrian, and was a friend of Pliny the Younger.'],
    look: { dress: 'toga', hair: 'short', item: 'quill' } },
  { id: 'juvenal', n: 'Juvenal', l: 'Decimus Iūnius Iuvenālis', d: 'active about AD 100–130', from: 'Aquinum, in Italy', r: 'satirical poet',
    k: ['He wrote angry, funny poems attacking the faults of life in Rome.', 'He complained that the people only wanted “panem et circenses”, “bread and circuses”.', 'He also wrote “mens sana in corpore sano”, “a healthy mind in a healthy body”.'],
    look: { dress: 'toga', hair: 'short', beard: 1, old: 1, item: 'scroll' } },
  { id: 'apicius', n: 'Apicius', l: 'Mārcus Gavius Apīcius', d: 'active in the 1st century AD', from: 'Rome', r: 'gourmet',
    k: ['He was famous for spending a fortune on fine food.', 'A Roman cookery book was later named after him, with recipes such as stuffed dormice.', 'A later writer says that he sailed to Africa to try some giant prawns, and sailed home without landing because they were too small.'],
    look: { dress: 'tunic', cloth: '#f4e6c0', drape: '#b8352b', hair: 'curly', item: 'bowl' } },
  { id: 'diocles', n: 'Diocles', l: 'Gāius Appuleius Dioclēs', d: 'AD 104–after 146', from: 'Lusitania (modern Portugal)', r: 'charioteer',
    k: ['He raced chariots for 24 years, mostly for the Reds.', 'He won 1,462 races, and was famous for winning with a late sprint.', 'He earned about 35 million sesterces, making him one of the richest sportsmen in history.'],
    look: { dress: 'tunic', cloth: '#b8352b', hair: 'short', head: 'band', band: '#b8352b', item: 'chariot' } },
  { id: 'perpetua', n: 'Perpetua', l: 'Vibia Perpetua', d: 'about AD 181–203', from: 'Carthage, in North Africa', r: 'Christian martyr and writer',
    k: ['She was a young Christian noblewoman arrested with her slave Felicity.', 'In prison she kept a diary, one of the very first works written by a woman to survive in Latin.', 'She was put to death in the arena at Carthage in AD 203, and is honoured as a saint.'],
    look: { dress: 'stola', cloth: '#fbf6ea', drape: '#d8c8e8', hair: 'long', f: 1, skin: 2, item: 'book' } },
  { id: 'turia', n: 'Turia', l: '“Tūria”', d: 'died about 9 BC', from: 'Rome', r: 'heroic wife remembered on her tombstone',
    k: ['Her husband carved a long speech in praise of her on her tombstone, and part of it survives.', 'During the civil wars she hid her husband from his enemies and pleaded bravely for his life.', 'Scholars call her “Turia”, though we cannot be sure of her real name.'],
    look: { dress: 'stola', cloth: '#5a7a9a', drape: '#e0e8f0', hair: 'bun', f: 1, item: 'tablet' } },
  /* ----- second batch, December 2026 ----- */
  { id: 'tullus', n: 'Tullus Hostilius', l: 'Tullus Hostīlius', d: 'by tradition, ruled 673–642 BC', from: 'Rome', r: 'third king of Rome (from Roman tradition)',
    k: ['Roman tradition says he was a warlike king, unlike peaceful Numa before him.', 'In his reign the Horatii triplets fought the Curiatii to decide the war with Alba Longa.', 'He was said to have built the first Senate House, the Curia Hostilia.'],
    look: { dress: 'armour', hair: 'short', beard: 1, head: 'gold', item: 'sword' } },
  { id: 'ancus', n: 'Ancus Marcius', l: 'Ancus Mārcius', d: 'by tradition, ruled 642–617 BC', from: 'Rome', r: 'fourth king of Rome (from Roman tradition)',
    k: ['He was said to be the grandson of King Numa.', 'Tradition says he built the first bridge over the Tiber, the wooden Pons Sublicius.', 'He was also said to have founded Ostia, Rome’s port at the mouth of the Tiber.'],
    look: { dress: 'toga', hair: 'curly', beard: 1, head: 'gold', item: 'ship' } },
  { id: 'tarquinius-priscus', n: 'Tarquinius Priscus', l: 'Lūcius Tarquinius Prīscus', d: 'by tradition, ruled 616–579 BC', from: 'Tarquinii, in Etruria', r: 'fifth king of Rome (from Roman tradition)',
    k: ['Livy says that as he arrived in Rome, an eagle took his cap and then put it back on his head, a sign that he would be king.', 'He was said to have drained the Forum and laid out the Circus Maximus.', 'He began the great temple of Jupiter on the Capitol.'],
    look: { dress: 'royal', cloth: '#7a3a8a', hair: 'curly', beard: 1, head: 'gold', item: 'eagle' } },
  { id: 'tanaquil', n: 'Tanaquil', l: 'Tanaquil', d: '6th century BC (from Roman tradition)', from: 'Tarquinii, in Etruria', r: 'Etruscan queen of Rome',
    k: ['She was the wife of Tarquinius Priscus, and was skilled at reading signs from the gods.', 'She persuaded her husband to move to Rome, where he became king.', 'When he was murdered, she cleverly kept it secret until her favourite, Servius Tullius, could take power.'],
    look: { dress: 'royal', cloth: '#b8352b', drape: '#7a1a12', hair: 'long', f: 1, head: 'diadem', item: 'bird' } },
  { id: 'servius', n: 'Servius Tullius', l: 'Servius Tullius', d: 'by tradition, ruled 578–535 BC', from: 'Rome', r: 'sixth king of Rome (from Roman tradition)',
    k: ['Livy says that as a child, flames played round his head while he slept without harming him.', 'He was said to have divided the Roman people into classes by wealth, and held the first census.', 'The early city wall of Rome is still called the “Servian Wall” after him.'],
    look: { dress: 'toga', hair: 'short', head: 'gold', item: 'wall' } },
  { id: 'publicola', n: 'Valerius Publicola', l: 'Pūblius Valerius Pūblicola', d: 'died 503 BC', from: 'Rome', r: 'early consul (from Roman tradition)',
    k: ['He helped Brutus drive out the last king, and was one of the first consuls.', 'When people feared he wanted to be king, he pulled down his own grand house on a hill.', 'His nickname Publicola means “friend of the people”. He died so poor that he was buried at public expense.'],
    look: { dress: 'toga', hair: 'short', beard: 1, item: 'fasces' } },
  { id: 'decius-mus', n: 'Decius Mus', l: 'Pūblius Decius Mūs', d: 'died 340 BC', from: 'Rome', r: 'consul who gave his life for his army',
    k: ['In a battle against the Latins, he offered his own life to the gods of the Underworld in return for victory.', 'He then rode alone into the enemy ranks and was killed, and the Romans won.', 'Livy says his son did the same thing in a later battle.'],
    look: { dress: 'armour', hair: 'short', head: 'helmR', item: 'horse' } },
  { id: 'duilius', n: 'Gaius Duilius', l: 'Gāius Duīlius', d: 'active 260 BC', from: 'Rome', r: 'admiral who won Rome’s first sea battle',
    k: ['He won Rome’s first great naval victory, against Carthage at Mylae in 260 BC.', 'His ships used the corvus, a boarding bridge with a spike, to grab enemy ships.', 'A column decorated with the bronze beaks of captured ships was set up in the Forum in his honour.'],
    look: { dress: 'armour', hair: 'short', beard: 1, item: 'trireme' } },
  { id: 'aemilius-paullus', n: 'Aemilius Paullus', l: 'Lūcius Aemilius Paullus', d: 'about 229–160 BC', from: 'Rome', r: 'general who conquered Macedonia',
    k: ['He defeated King Perseus of Macedon at the battle of Pydna in 168 BC.', 'His triumph was so splendid that it took three days to pass through Rome.', 'He kept none of the treasure for himself except the Macedonian king’s library, for his sons.'],
    look: { dress: 'triumph', hair: 'short', old: 1, hc: '#8a8478', head: 'laurel', item: 'book' } },
  { id: 'flamininus', n: 'Flamininus', l: 'Titus Quīnctius Flāminīnus', d: 'about 229–174 BC', from: 'Rome', r: 'general who “freed” Greece',
    k: ['He defeated King Philip V of Macedon at Cynoscephalae in 197 BC.', 'At the Isthmian Games in 196 BC he announced that the Greek cities were free.', 'Plutarch says the crowd cheered so loudly that birds flying overhead fell from the sky.'],
    look: { dress: 'armour', hair: 'curly', item: 'wreath' } },
  { id: 'laelius', n: 'Laelius', l: 'Gāius Laelius Sapiēns', d: 'about 190–after 129 BC', from: 'Rome', r: 'statesman, called “the Wise”',
    k: ['He was the closest friend of Scipio Aemilianus.', 'Their friendship was so famous that Cicero wrote a book on friendship with Laelius as the main speaker.', 'He was a lover of Greek philosophy and a patron of the playwright Terence.'],
    look: { dress: 'senator', hair: 'short', old: 1, item: 'scroll' } },
  { id: 'clodia', n: 'Clodia', l: 'Clōdia Metellī', d: 'born about 95 BC', from: 'Rome', r: 'noblewoman',
    k: ['She came from the proud Claudian family, and was the sister of the politician Clodius.', 'Many scholars think she was the woman the poet Catullus called “Lesbia”.', 'Cicero attacked her in a famous courtroom speech, the Pro Caelio.'],
    look: { dress: 'stola', cloth: '#b8352b', drape: '#f8d8e0', hair: 'curly', f: 1, item: 'bird' } },
  { id: 'atticus', n: 'Atticus', l: 'Titus Pompōnius Atticus', d: '110–32 BC', from: 'Rome', r: 'banker, publisher and friend of Cicero',
    k: ['He lived in Athens for many years, which is how he got his nickname.', 'More than 400 of Cicero’s letters to him survive.', 'He managed to stay friends with people on every side of the civil wars.'],
    look: { dress: 'toga', hair: 'short', item: 'letter' } },
  { id: 'tiro', n: 'Tiro', l: 'Mārcus Tullius Tīrō', d: 'about 103–4 BC', from: 'Arpinum, in Italy', r: 'Cicero’s secretary',
    k: ['He was Cicero’s slave, then his freedman, secretary and close friend.', 'He is said to have invented a form of shorthand, the “Tironian notes”, to write down speeches quickly.', 'His shorthand sign for “et”, which looks like a 7, is still used on signs in Ireland.'],
    look: { dress: 'tunic', cloth: '#c8a46a', hair: 'short', item: 'tablet' } },
  { id: 'terentia', n: 'Terentia', l: 'Terentia', d: 'about 98 BC–AD 6', from: 'Rome', r: 'wife of Cicero',
    k: ['She was rich and strong-minded, and managed her own property.', 'She supported Cicero bravely when he was exiled in 58 BC.', 'The writer Pliny says she lived to the age of 103.'],
    look: { dress: 'stola', cloth: '#5a7a9a', drape: '#e0e8f0', hair: 'bun', f: 1, old: 1, item: 'coins' } },
  { id: 'calpurnia', n: 'Calpurnia', l: 'Calpurnia', d: 'born about 76 BC', from: 'Rome', r: 'wife of Julius Caesar',
    k: ['She married Julius Caesar in 59 BC.', 'The night before the Ides of March, she dreamt that Caesar had been murdered, and begged him to stay at home.', 'After his death she handed his papers and money to Mark Antony.'],
    look: { dress: 'stola', cloth: '#7a3a8a', drape: '#e8d4f0', hair: 'bun', f: 1, item: 'moon' } },
  { id: 'porcia', n: 'Porcia', l: 'Porcia', d: 'died 43 or 42 BC', from: 'Rome', r: 'wife of Brutus',
    k: ['She was the daughter of Cato the Younger and the wife of Brutus.', 'Plutarch says she wounded her own thigh to prove to Brutus that she could keep a secret.', 'She was the only woman who knew about the plot against Julius Caesar.'],
    look: { dress: 'stola', cloth: '#2f6f3a', drape: '#e0efe4', hair: 'bun', f: 1, item: 'key' } },
  { id: 'lepidus', n: 'Lepidus', l: 'Mārcus Aemilius Lepidus', d: 'about 89–13 BC', from: 'Rome', r: 'third member of the Second Triumvirate',
    k: ['He joined Mark Antony and Octavian in the Second Triumvirate in 43 BC.', 'The other two soon pushed him aside, and he was left to rule Africa.', 'Augustus let him keep the title of chief priest, pontifex maximus, until he died.'],
    look: { dress: 'senator', hair: 'short', old: 1, item: 'fasces' } },
  { id: 'antonia', n: 'Antonia Minor', l: 'Antōnia Minor', d: '36 BC–AD 37', from: 'Athens', r: 'daughter of Mark Antony and Octavia',
    k: ['She was the niece of Augustus and the mother of Germanicus and of the emperor Claudius.', 'She warned the emperor Tiberius about the plots of his minister Sejanus.', 'She was the grandmother of Caligula and the great-grandmother of Nero.'],
    look: { dress: 'stola', cloth: '#5a8a6a', drape: '#e0efe4', hair: 'curly', f: 1, item: 'letter' } },
  { id: 'drusus', n: 'Drusus the Elder', l: 'Nerō Claudius Drūsus', d: '38–9 BC', from: 'Rome', r: 'general in Germany',
    k: ['He was the younger son of Livia and the stepson of Augustus.', 'He led the first Roman army to reach the River Elbe in Germany.', 'He died after falling from his horse, and was given the name Germanicus after his death.'],
    look: { dress: 'armour', hair: 'short', item: 'horse' } },
  { id: 'sejanus', n: 'Sejanus', l: 'Lūcius Aelius Sēiānus', d: '20 BC–AD 31', from: 'Volsinii, in Etruria', r: 'commander of the Praetorian Guard',
    k: ['He was the emperor Tiberius’ most trusted minister.', 'He gathered the Praetorian Guard into one camp in Rome, which made it very powerful.', 'When Tiberius discovered his ambitions, a letter was read to the Senate, and he was arrested and executed the same day.'],
    look: { dress: 'armour', drape: '#3a3a6a', hair: 'short', item: 'key' } },
  { id: 'petronius', n: 'Petronius', l: 'Petrōnius Arbiter', d: 'died AD 66', from: 'probably Rome', r: 'writer and judge of good taste',
    k: ['He was Nero’s “arbiter of elegance”, who decided what was stylish at court.', 'He probably wrote the Satyricon, a comic novel that includes the famous dinner party of Trimalchio.', 'Forced to die after a plot, he sent Nero a list of the emperor’s misdeeds.'],
    look: { dress: 'toga', cloth: '#f4e6c0', hair: 'curly', item: 'bowl' } },
  { id: 'paulinus', n: 'Suetonius Paulinus', l: 'Gāius Suētōnius Paulīnus', d: 'active AD 41–69', from: 'Italy', r: 'governor of Britain',
    k: ['He was the first Roman general to cross the Atlas Mountains in Africa.', 'As governor of Britain, he attacked the island of Anglesey, the stronghold of the druids.', 'He defeated Boudica’s huge army in AD 60 or 61.'],
    look: { dress: 'armour', hair: 'short', old: 1, item: 'standard' } },
  { id: 'togidubnus', n: 'Togidubnus', l: 'Tiberius Claudius Togidubnus', d: '1st century AD', from: 'southern Britain', r: 'British king and Roman ally',
    k: ['He was a British king who became a loyal ally of Rome after the invasion of AD 43.', 'An inscription found in Chichester names him as “great king of Britain”.', 'Some think the grand Roman palace at Fishbourne, near Chichester, was his.'],
    look: { dress: 'toga', drape: '#2f6f3a', hair: 'long', hc: '#c8843a', beard: 1, head: 'gold', item: 'house' } },
  { id: 'galba', n: 'Galba', l: 'Servius Sulpicius Galba', d: '3 BC–AD 69', from: 'near Tarracina, in Italy', r: 'emperor AD 68–69',
    k: ['He was the first emperor of the “Year of the Four Emperors”, AD 69.', 'He was old, mean with money and strict, and soon lost the soldiers’ support.', 'Tacitus wrote that everyone would have thought him fit to rule, if only he had never ruled.'],
    look: { dress: 'senator', hair: 'bald', hc: '#b8b2a8', old: 1, head: 'laurel', item: 'coins' } },
  { id: 'otho', n: 'Otho', l: 'Mārcus Salvius Othō', d: 'AD 32–69', from: 'Ferentium, in Italy', r: 'emperor in AD 69',
    k: ['He had been a friend of Nero, and helped to overthrow Galba.', 'He ruled for only about three months.', 'After his army lost a battle, he took his own life to stop the civil war, which surprised people who had thought him a pleasure-lover.'],
    look: { dress: 'senator', hair: 'curly', head: 'laurel', item: 'sword' } },
  { id: 'vitellius', n: 'Vitellius', l: 'Aulus Vitellius', d: 'AD 15–69', from: 'Rome', r: 'emperor in AD 69',
    k: ['The armies on the Rhine proclaimed him emperor, and he defeated Otho.', 'He was famous for his enormous appetite and lavish feasts.', 'He was killed in Rome when Vespasian’s army captured the city.'],
    look: { dress: 'senator', hair: 'short', head: 'laurel', item: 'bowl' } },
  { id: 'statius', n: 'Statius', l: 'Pūblius Papinius Statius', d: 'about AD 45–96', from: 'Naples', r: 'poet',
    k: ['He wrote the Thebaid, an epic poem about the war of the Seven against Thebes.', 'He began the Achilleid, about Achilles hiding on Skyros disguised as a girl.', 'His father was a teacher, and he won poetry competitions at Naples and Alba.'],
    look: { dress: 'toga', hair: 'curly', head: 'laurel', item: 'lyre' } },
  { id: 'phaedrus', n: 'Phaedrus', l: 'Phaedrus', d: 'about 15 BC–AD 50', from: 'Macedonia', r: 'writer of fables',
    k: ['He was a slave, freed by the emperor Augustus.', 'He turned Aesop’s fables into Latin verse, such as the fox and the grapes.', 'He is the first Roman writer of whom whole books of fables survive.'],
    look: { dress: 'tunic', cloth: '#c8a46a', hair: 'short', beard: 1, item: 'turtle' } },
  { id: 'columella', n: 'Columella', l: 'Lūcius Iūnius Moderātus Columella', d: 'AD 4–about 70', from: 'Gades (Cádiz), in Spain', r: 'writer on farming',
    k: ['He wrote twelve books on farming, the longest Roman book on the subject that survives.', 'He gives advice on everything from vines and olives to bees, chickens and farm dogs.', 'He wrote one of the books, on gardens, in verse, to complete Virgil’s poem on farming.'],
    look: { dress: 'tunic', cloth: '#8a6a44', hair: 'short', beard: 1, item: 'vitis' } },
  { id: 'celsus', n: 'Celsus', l: 'Aulus Cornēlius Celsus', d: 'about 25 BC–AD 50', from: 'probably southern Gaul', r: 'writer on medicine',
    k: ['He wrote an encyclopaedia, but only the eight books on medicine survive.', 'He describes operations, such as removing bladder stones, and how to treat wounds.', 'He listed the four signs of inflammation: redness, swelling, heat and pain. Doctors still learn them in Latin.'],
    look: { dress: 'toga', hair: 'short', beard: 1, item: 'bowl' } },
  { id: 'plotina', n: 'Plotina', l: 'Pompēia Plōtīna', d: 'died about AD 121', from: 'Nemausus (Nîmes), in Gaul', r: 'empress, wife of Trajan',
    k: ['As she first entered the palace, she is said to have told the crowd she wanted to leave it the same woman as she entered.', 'She was interested in philosophy and supported the Epicurean school in Athens.', 'She helped Hadrian become Trajan’s heir.'],
    look: { dress: 'stola', cloth: '#7a3a8a', drape: '#e8d4f0', hair: 'bun', f: 1, head: 'diadem', item: 'book' } },
  { id: 'faustina', n: 'Faustina the Younger', l: 'Annia Galeria Faustīna', d: 'about AD 130–175', from: 'Rome', r: 'empress, wife of Marcus Aurelius',
    k: ['She was the daughter of Antoninus Pius and the wife of Marcus Aurelius.', 'She went with her husband on his campaigns, and was called “Mother of the Camp”.', 'She had at least thirteen children, including the future emperor Commodus.'],
    look: { dress: 'stola', cloth: '#5a7a9a', drape: '#e0e8f0', hair: 'bun', f: 1, head: 'diadem', item: 'standard' } },
  { id: 'lucius-verus', n: 'Lucius Verus', l: 'Lūcius Aurēlius Vērus', d: 'AD 130–169', from: 'Rome', r: 'co-emperor with Marcus Aurelius',
    k: ['He was the first emperor to share power equally with another emperor.', 'His armies won a war against the Parthians in the East.', 'He loved chariot racing, and kept a golden statue of his favourite horse, Volucer.'],
    look: { dress: 'armour', hair: 'curly', hc: '#c8843a', beard: 1, head: 'laurel', item: 'chariot' } },
  { id: 'didius', n: 'Didius Julianus', l: 'Mārcus Didius Iūliānus', d: 'AD 133–193', from: 'Mediolanum (Milan)', r: 'emperor who bought the throne',
    k: ['After the emperor Pertinax was murdered, the Praetorian Guard sold the Empire to the highest bidder.', 'Didius Julianus won by promising each soldier 25,000 sesterces.', 'He ruled for only 66 days before he was killed.'],
    look: { dress: 'senator', hair: 'short', old: 1, head: 'laurel', item: 'coins' } },
  { id: 'elagabalus', n: 'Elagabalus', l: 'Mārcus Aurēlius Antōnīnus “Elagabalus”', d: 'about AD 204–222', from: 'Emesa, in Syria', r: 'teenage emperor AD 218–222',
    k: ['He became emperor at about fourteen, and had been a priest of the Syrian sun god Elagabal.', 'A later biography says he once smothered dinner guests under a shower of rose petals.', 'His behaviour shocked the Romans, and he was murdered by the Praetorian Guard.'],
    look: { dress: 'royal', cloth: '#b8352b', drape: '#7a1a12', hair: 'curly', skin: 2, head: 'gold', item: 'rose' } },
  { id: 'julia-maesa', n: 'Julia Maesa', l: 'Iūlia Maesa', d: 'about AD 165–224', from: 'Emesa, in Syria', r: 'grandmother of two emperors',
    k: ['She was the sister of the empress Julia Domna.', 'She used her wealth and cunning to make her grandson Elagabalus emperor.', 'When he became a problem, she arranged for her other grandson, Alexander Severus, to replace him.'],
    look: { dress: 'stola', cloth: '#7a3a8a', drape: '#e8d4f0', hair: 'bun', f: 1, old: 1, skin: 2, item: 'crown' } },
  { id: 'philip-arab', n: 'Philip the Arab', l: 'Mārcus Iūlius Philippus', d: 'about AD 204–249', from: 'Arabia (modern Syria)', r: 'emperor AD 244–249',
    k: ['He came from the Roman province of Arabia.', 'In AD 248 he held huge games to celebrate Rome’s thousandth birthday.', 'He was killed in battle against his own general, Decius.'],
    look: { dress: 'armour', hair: 'short', beard: 1, skin: 2, head: 'laurel', item: 'star' } },
  { id: 'valerian', n: 'Valerian', l: 'Pūblius Licinius Valeriānus', d: 'about AD 200–after 260', from: 'Italy', r: 'emperor AD 253–260',
    k: ['He was the only Roman emperor ever to be captured by an enemy.', 'The Persian king Shapur I took him prisoner in AD 260 and kept him until he died.', 'A huge Persian rock carving shows Shapur on horseback with a Roman emperor kneeling before him.'],
    look: { dress: 'armour', hair: 'short', beard: 1, old: 1, head: 'laurel', item: 'question' } },
  { id: 'postumus', n: 'Postumus', l: 'Mārcus Cassiānius Latīnius Postumus', d: 'died AD 269', from: 'Gaul', r: 'emperor of the Gallic Empire',
    k: ['In AD 260 he broke away from Rome and ruled Gaul, Spain and Britain as a separate empire.', 'He defended the Rhine frontier well against invading tribes.', 'He was killed by his own soldiers when he would not let them plunder a town.'],
    look: { dress: 'armour', hair: 'curly', beard: 1, head: 'laurel', item: 'gate' } },
  { id: 'carausius', n: 'Carausius', l: 'Mārcus Aurēlius Mausaeus Carausius', d: 'died AD 293', from: 'Menapia (modern Belgium)', r: 'emperor in Britain',
    k: ['He commanded the Roman fleet in the English Channel, fighting Saxon and Frankish pirates.', 'In AD 286 he declared himself emperor in Britain and northern Gaul.', 'His coins boast that he restored Britain, and one quotes Virgil’s poems.'],
    look: { dress: 'armour', drape: '#2f6fb0', hair: 'short', beard: 1, head: 'laurel', item: 'ship' } },
  { id: 'constantius', n: 'Constantius Chlorus', l: 'Flāvius Valerius Cōnstantius', d: 'about AD 250–306', from: 'Illyricum, in the Balkans', r: 'emperor AD 293–306',
    k: ['His nickname Chlorus means “the pale”.', 'He won Britain back from the breakaway emperors in AD 296.', 'He died at York, and his son Constantine was proclaimed emperor there.'],
    look: { dress: 'armour', hair: 'short', beard: 1, head: 'laurel', item: 'standard' } },
  { id: 'julian', n: 'Julian', l: 'Flāvius Claudius Iūliānus', d: 'AD 331–363', from: 'Constantinople', r: 'emperor AD 361–363',
    k: ['He was a nephew of Constantine, and loved Greek philosophy.', 'He tried to bring back the worship of the old gods, so Christians called him “the Apostate”.', 'He wrote a funny essay mocking his own beard. He was killed fighting the Persians.'],
    look: { dress: 'armour', hair: 'short', beard: 2, head: 'diadem', item: 'book' } },
  { id: 'stilicho', n: 'Stilicho', l: 'Flāvius Stilichō', d: 'about AD 359–408', from: 'the Roman Empire (his father was a Vandal)', r: 'general who defended the West',
    k: ['His father was a Vandal and his mother a Roman.', 'He was the most powerful man in the Western Empire, and defeated the Goths several times.', 'The emperor Honorius was persuaded that he was a traitor, and had him executed in AD 408.'],
    look: { dress: 'armour', hair: 'short', beard: 1, item: 'aspis' } },
  { id: 'galla-placidia', n: 'Galla Placidia', l: 'Aelia Galla Placidia', d: 'about AD 390–450', from: 'Constantinople', r: 'empress who ruled the West',
    k: ['She was the daughter of Theodosius the Great.', 'She was captured by the Goths when they sacked Rome in 410, and married the Gothic king.', 'Later she ruled the Western Empire for her young son, and the beautiful mosaic building called her mausoleum can be seen in Ravenna.'],
    look: { dress: 'royal', cloth: '#6a2a7a', hair: 'bun', f: 1, head: 'diadem', item: 'star' } },
  { id: 'aetius', n: 'Aetius', l: 'Flāvius Aëtius', d: 'about AD 391–454', from: 'Durostorum, on the Danube', r: 'general, called “the last of the Romans”',
    k: ['As a boy he was a hostage among the Huns, and learned their ways.', 'In AD 451 he defeated Attila the Hun at the battle of the Catalaunian Plains.', 'The Britons are said to have written to him in about 446 begging for help: “the groans of the Britons”.'],
    look: { dress: 'armour', hair: 'short', item: 'bow' } },
  { id: 'romulus-augustulus', n: 'Romulus Augustulus', l: 'Rōmulus Augustulus', d: 'born about AD 461', from: 'Italy', r: 'last emperor in the West',
    k: ['He was made emperor in AD 475 as a boy of about fourteen, by his father, a general.', 'His names were those of Rome’s founder and its first emperor; “Augustulus” means “little Augustus”.', 'In AD 476 the Germanic leader Odoacer deposed him and sent him to live in a villa near Naples.'],
    look: { dress: 'royal', cloth: '#6a2a7a', hair: 'short', head: 'diadem', item: 'crown' } },
  { id: 'ambrose', n: 'St Ambrose', l: 'Aurēlius Ambrosius', d: 'about AD 339–397', from: 'Augusta Treverorum (Trier)', r: 'bishop of Milan',
    k: ['He was a Roman governor when the people of Milan suddenly demanded that he become their bishop.', 'He wrote hymns that are still sung, and helped to convert St Augustine.', 'He made the emperor Theodosius do public penance for a massacre.'],
    look: { dress: 'toga', cloth: '#fbf6ea', drape: '#b8352b', hair: 'short', beard: 1, item: 'bee' } },
  { id: 'patrick', n: 'St Patrick', l: 'Patricius', d: '5th century AD', from: 'Roman Britain', r: 'missionary to Ireland',
    k: ['He was born in Roman Britain, the son of a Christian official.', 'At sixteen he was kidnapped by raiders and taken as a slave to Ireland, but escaped.', 'He returned to Ireland as a missionary, and wrote about his life in Latin, in his Confessio.'],
    look: { dress: 'toga', cloth: '#5a8a3a', drape: '#e4ecd4', hair: 'short', beard: 1, item: 'leaf' } },
  { id: 'alban', n: 'St Alban', l: 'Albānus', d: '3rd or 4th century AD', from: 'Verulamium (St Albans)', r: 'first British Christian martyr',
    k: ['He lived in the Roman town of Verulamium.', 'The story says he hid a Christian priest, swapped cloaks with him and was arrested in his place.', 'The city of St Albans is named after him.'],
    look: { dress: 'tunic', cloth: '#b8352b', drape: '#7a1a12', hair: 'short', item: 'temple' } },
  { id: 'ausonius', n: 'Ausonius', l: 'Decimus Magnus Ausonius', d: 'about AD 310–395', from: 'Burdigala (Bordeaux), in Gaul', r: 'poet and teacher',
    k: ['He taught at Bordeaux for thirty years, and became tutor to the young emperor Gratian.', 'His poem the Mosella describes the River Moselle, its fish and its vineyards.', 'Through his pupil, he became consul in AD 379.'],
    look: { dress: 'toga', hair: 'short', beard: 1, old: 1, item: 'river' } },
  { id: 'ammianus', n: 'Ammianus Marcellinus', l: 'Ammiānus Marcellīnus', d: 'about AD 330–after 391', from: 'Antioch, in Syria', r: 'soldier and historian',
    k: ['He was a Greek-speaking army officer who wrote his history in Latin.', 'He served with the emperor Julian on his Persian campaign.', 'His history describes the Huns and the disastrous Roman defeat at Adrianople in AD 378.'],
    look: { dress: 'armour', hair: 'short', beard: 1, item: 'scroll' } },
  { id: 'justinian', n: 'Justinian', l: 'Flāvius Iūstiniānus', d: 'about AD 482–565', from: 'near Naissus, in the Balkans', r: 'emperor in Constantinople AD 527–565',
    k: ['He ruled the Eastern Roman Empire from Constantinople, and won back Italy and North Africa.', 'He had all of Roman law collected and organised; it still influences laws in Europe today.', 'He built the great church of Hagia Sophia in Constantinople.'],
    look: { dress: 'royal', cloth: '#6a2a7a', hair: 'short', head: 'diadem', item: 'scales' } },
  { id: 'theodora', n: 'Theodora', l: 'Theodōra', d: 'about AD 500–548', from: 'probably Constantinople', r: 'empress, wife of Justinian',
    k: ['She had been an actress before she married the emperor Justinian.', 'During a riot in 532, when Justinian wanted to flee, she persuaded him to stay, saying “Royal purple is a fine burial shroud.”', 'Her portrait in mosaic can still be seen in Ravenna.'],
    look: { dress: 'royal', cloth: '#6a2a7a', hair: 'long', f: 1, head: 'diadem', item: 'crown' } },
  { id: 'tullia', n: 'Tullia', l: 'Tullia', d: 'about 78–45 BC', from: 'Rome', r: 'daughter of Cicero',
    k: ['She was Cicero’s only daughter, and he loved her dearly; he called her “Tulliola”, little Tullia.', 'She was married three times, the last time to Dolabella, a follower of Caesar.', 'When she died young, Cicero was heartbroken and wrote a book to console himself.'],
    look: { dress: 'stola', cloth: '#d86a8a', drape: '#f8d8e0', hair: 'bun', f: 1, item: 'letter' } },
  { id: 'servilia', n: 'Servilia', l: 'Servīlia', d: 'about 100–after 42 BC', from: 'Rome', r: 'mother of Brutus',
    k: ['She was the half-sister of Cato the Younger and the mother of Brutus.', 'She was a close friend of Julius Caesar, who gave her a pearl said to be worth six million sesterces.', 'She was a skilful politician behind the scenes, and chaired a family meeting after Caesar’s murder.'],
    look: { dress: 'stola', cloth: '#5a7a9a', drape: '#e0e8f0', hair: 'bun', f: 1, item: 'gold' } },
  { id: 'sextus-pompey', n: 'Sextus Pompey', l: 'Sextus Pompēius', d: 'about 67–35 BC', from: 'Rome', r: 'admiral and son of Pompey',
    k: ['He was the younger son of Pompey the Great.', 'After the civil wars he controlled Sicily and the sea, and stopped grain reaching Rome.', 'He called himself the son of Neptune, until Agrippa defeated his fleet in 36 BC.'],
    look: { dress: 'armour', drape: '#2f6fb0', hair: 'curly', beard: 1, item: 'wave' } },
  { id: 'pollio', n: 'Asinius Pollio', l: 'Gāius Asinius Polliō', d: '75 BC–AD 4', from: 'Teate, in Italy', r: 'general, writer and founder of a library',
    k: ['He fought for Caesar and Antony, but kept out of the war between Antony and Octavian.', 'He founded the first public library in Rome, in about 39 BC.', 'He started the custom of writers reading their new works aloud to an invited audience.'],
    look: { dress: 'senator', hair: 'short', old: 1, item: 'book' } },
  { id: 'messalla', n: 'Messalla Corvinus', l: 'Mārcus Valerius Messālla Corvīnus', d: '64 BC–AD 8', from: 'Rome', r: 'general and patron of poets',
    k: ['He commanded part of Octavian’s fleet at Actium.', 'He supported a circle of poets, including Tibullus, Sulpicia (his niece) and the young Ovid.', 'He proposed the title “Father of his Country” for Augustus in the Senate in 2 BC.'],
    look: { dress: 'senator', hair: 'short', item: 'lyre' } },
  { id: 'tibullus', n: 'Tibullus', l: 'Albius Tibullus', d: 'about 55–19 BC', from: 'probably near Pedum, in Italy', r: 'poet',
    k: ['He wrote love poems and poems about peaceful life in the countryside.', 'He disliked war and dreamed of a quiet life on his farm.', 'Ovid wrote a famous poem of mourning when he died young.'],
    look: { dress: 'toga', hair: 'curly', item: 'field' } },
  { id: 'propertius', n: 'Propertius', l: 'Sextus Propertius', d: 'about 50–after 16 BC', from: 'Asisium (Assisi), in Umbria', r: 'poet',
    k: ['He wrote four books of love poems, many about a woman he called Cynthia.', 'His first book begins with the word “Cynthia”.', 'Later he wrote poems about the old legends of Rome.'],
    look: { dress: 'toga', hair: 'wavy', item: 'rose' } },
  { id: 'gallus', n: 'Cornelius Gallus', l: 'Gāius Cornēlius Gallus', d: 'about 70–26 BC', from: 'Forum Iulii (Fréjus), in Gaul', r: 'poet and first prefect of Egypt',
    k: ['He was a friend of Virgil, and one of the first Roman love poets.', 'Augustus made him the first governor of Egypt.', 'He boasted too much of his deeds, fell from favour and died. Only a few lines of his poetry survive, found on papyrus in Egypt.'],
    look: { dress: 'armour', hair: 'curly', item: 'pyramid' } },
  { id: 'valerius-maximus', n: 'Valerius Maximus', l: 'Valerius Maximus', d: 'active about AD 30', from: 'Rome', r: 'collector of famous stories',
    k: ['He wrote a book of “Memorable Deeds and Sayings”, sorted under headings like courage and loyalty.', 'It was meant as a handbook of examples for speakers.', 'It was very popular in the Middle Ages, and preserves many stories, like Tuccia’s sieve.'],
    look: { dress: 'toga', hair: 'short', item: 'book' } },
  { id: 'persius', n: 'Persius', l: 'Aulus Persius Flaccus', d: 'AD 34–62', from: 'Volaterrae, in Etruria', r: 'satirical poet',
    k: ['He wrote six satires attacking bad poetry and foolish ways of living.', 'He was a follower of Stoic philosophy.', 'He died at the age of 27, and his teacher Cornutus edited his poems.'],
    look: { dress: 'toga', hair: 'short', item: 'quill' } },
  { id: 'silius', n: 'Silius Italicus', l: 'Tiberius Catius Silius Italicus', d: 'about AD 26–101', from: 'probably Italy', r: 'poet and consul',
    k: ['He wrote the Punica, the longest surviving Latin poem, about the war against Hannibal.', 'He was consul in AD 68, the year Nero died.', 'He was a great admirer of Virgil, and bought land that included Virgil’s tomb.'],
    look: { dress: 'senator', hair: 'short', old: 1, item: 'scroll' } },
  { id: 'britannicus', n: 'Britannicus', l: 'Tiberius Claudius Britannicus', d: 'AD 41–55', from: 'Rome', r: 'son of the emperor Claudius',
    k: ['His name celebrated his father’s conquest of Britain.', 'His stepmother Agrippina made sure that her own son, Nero, became emperor instead of him.', 'He died suddenly at a dinner aged thirteen, and many believed Nero had him poisoned.'],
    look: { dress: 'toga', cloth: '#fbf6ea', hair: 'short', item: 'bowl' } },
  { id: 'corbulo', n: 'Corbulo', l: 'Gnaeus Domitius Corbulō', d: 'about AD 7–67', from: 'Italy', r: 'general',
    k: ['He was a strict general famous for hard training; he made his men dig a canal to keep them busy.', 'He won great victories against the Parthians in Armenia.', 'Nero, jealous and suspicious, ordered him to kill himself.'],
    look: { dress: 'armour', hair: 'short', beard: 1, old: 1, item: 'pickaxe' } },
  { id: 'fronto', n: 'Fronto', l: 'Mārcus Cornēlius Frontō', d: 'about AD 100–170', from: 'Cirta, in North Africa', r: 'teacher of Marcus Aurelius',
    k: ['He was the most famous speaker of his day, and tutor to the young Marcus Aurelius.', 'Their friendly letters to each other were rediscovered in the 19th century, written underneath later writing.', 'In them Marcus tells him about his day, his sore throat and the grape harvest.'],
    look: { dress: 'toga', hair: 'short', beard: 1, skin: 2, old: 1, item: 'letter' } },
  { id: 'gellius', n: 'Aulus Gellius', l: 'Aulus Gellius', d: 'about AD 125–after 180', from: 'probably Rome', r: 'writer and collector of curious facts',
    k: ['He wrote the Attic Nights, so called because he started it during long winter nights in Attica.', 'It is a scrapbook of notes on grammar, history, law and strange stories.', 'It preserves the stories of Androclus and the lion and of the Sibyl’s books.'],
    look: { dress: 'toga', hair: 'short', beard: 1, item: 'lamp' } },
  { id: 'apuleius', n: 'Apuleius', l: 'Lūcius Āpulēius', d: 'about AD 124–after 170', from: 'Madauros, in North Africa', r: 'writer',
    k: ['He wrote The Golden Ass, the only complete Latin novel to survive.', 'In it a young man is accidentally turned into a donkey, and has many adventures.', 'It includes the story of Cupid and Psyche. Apuleius was once put on trial for using magic, and won.'],
    look: { dress: 'toga', hair: 'curly', beard: 1, skin: 2, item: 'question' } },
  { id: 'tertullian', n: 'Tertullian', l: 'Quīntus Septimius Flōrēns Tertulliānus', d: 'about AD 155–220', from: 'Carthage', r: 'Christian writer',
    k: ['He was one of the first Christians to write in Latin.', 'He wrote that “the blood of Christians is seed”, usually quoted as “the blood of the martyrs is the seed of the Church”.', 'His sharp, witty style made him one of the most quoted early Christian writers.'],
    look: { dress: 'toga', hair: 'short', beard: 1, skin: 2, item: 'quill' } },
  { id: 'pertinax', n: 'Pertinax', l: 'Pūblius Helvius Pertinax', d: 'AD 126–193', from: 'Alba Pompeia, in Italy', r: 'emperor in AD 193',
    k: ['He was the son of a freed slave, and became a teacher before joining the army.', 'He rose to be emperor after Commodus was murdered.', 'He tried to make the Praetorian Guard more disciplined, and they killed him after 87 days.'],
    look: { dress: 'senator', hair: 'curly', beard: 1, old: 1, head: 'laurel', item: 'tablet' } },
  { id: 'alexander-severus', n: 'Alexander Severus', l: 'Mārcus Aurēlius Sevērus Alexander', d: 'AD 208–235', from: 'Arca Caesarea, in Phoenicia', r: 'emperor AD 222–235',
    k: ['He became emperor at about thirteen, guided by his mother, Julia Mamaea.', 'A later biography says he kept statues of good men, from Abraham to Orpheus, in his private shrine.', 'He was killed by his own soldiers on the Rhine, which began fifty years of crisis.'],
    look: { dress: 'armour', hair: 'short', skin: 2, head: 'laurel', item: 'temple' } },
  { id: 'maximinus', n: 'Maximinus Thrax', l: 'Gāius Iūlius Vērus Maximīnus', d: 'about AD 173–238', from: 'Thrace', r: 'emperor AD 235–238',
    k: ['He was a shepherd boy who rose through the army; his nickname means “the Thracian”.', 'Later writers say he was a giant, strong enough to pull a cart by himself.', 'He never visited Rome as emperor, and was killed by his own soldiers.'],
    look: { dress: 'armour', hair: 'short', beard: 1, head: 'laurel', item: 'bull' } },
  { id: 'gordian', n: 'Gordian III', l: 'Mārcus Antōnius Gordiānus', d: 'AD 225–244', from: 'Rome', r: 'boy emperor AD 238–244',
    k: ['In AD 238, the “Year of the Six Emperors”, his grandfather and uncle were briefly emperors.', 'He became emperor himself at the age of thirteen.', 'He died on a campaign against the Persians when he was only nineteen.'],
    look: { dress: 'armour', hair: 'short', head: 'laurel', item: 'standard' } },
  { id: 'decius', n: 'Decius', l: 'Gāius Messius Quīntus Decius', d: 'about AD 201–251', from: 'near Sirmium, in the Balkans', r: 'emperor AD 249–251',
    k: ['He ordered everyone in the Empire to sacrifice to the gods and get a certificate to prove it.', 'Christians who refused were punished, and some of these certificates on papyrus survive.', 'He was the first emperor killed in battle against a foreign enemy, the Goths.'],
    look: { dress: 'armour', hair: 'short', beard: 1, old: 1, head: 'laurel', item: 'letter' } },
  { id: 'gallienus', n: 'Gallienus', l: 'Pūblius Licinius Egnātius Galliēnus', d: 'about AD 218–268', from: 'Italy', r: 'emperor AD 253–268',
    k: ['He ruled during the worst years of crisis, when the Empire split into three.', 'He created a fast-moving cavalry army to deal with invasions.', 'He loved Greek culture and was a friend of the philosopher Plotinus.'],
    look: { dress: 'armour', hair: 'curly', beard: 1, head: 'laurel', item: 'horse' } },
  { id: 'claudius-gothicus', n: 'Claudius Gothicus', l: 'Mārcus Aurēlius Claudius', d: 'AD 214–270', from: 'the Balkans', r: 'emperor AD 268–270',
    k: ['He won a great victory over the Goths at Naissus in AD 269.', 'That victory gave him the title “Gothicus”.', 'He died of plague after only two years as emperor.'],
    look: { dress: 'armour', hair: 'short', beard: 1, head: 'laurel', item: 'sword' } },
  { id: 'probus', n: 'Probus', l: 'Mārcus Aurēlius Probus', d: 'AD 232–282', from: 'Sirmium, in the Balkans', r: 'emperor AD 276–282',
    k: ['He was a successful general who drove invaders out of Gaul.', 'He set his soldiers to work planting vineyards along the Rhine and Danube.', 'The soldiers hated the hard work, and later writers say this is why they killed him.'],
    look: { dress: 'armour', hair: 'short', beard: 1, head: 'laurel', item: 'vitis' } },
  { id: 'valentinian', n: 'Valentinian I', l: 'Flāvius Valentiniānus', d: 'AD 321–375', from: 'Cibalae, in Pannonia', r: 'emperor AD 364–375',
    k: ['He was a tough soldier who spent his reign defending the Rhine and Danube.', 'He made his brother Valens emperor of the East.', 'He was famous for his temper, and died of a stroke while shouting at enemy ambassadors.'],
    look: { dress: 'armour', hair: 'short', head: 'diadem', item: 'aspis' } },
  { id: 'valens', n: 'Valens', l: 'Flāvius Iūlius Valēns', d: 'AD 328–378', from: 'Cibalae, in Pannonia', r: 'emperor in the East AD 364–378',
    k: ['He allowed the Goths, fleeing the Huns, to cross the Danube into the Empire in AD 376.', 'Badly treated by Roman officials, the Goths rebelled.', 'Valens was killed when the Goths destroyed his army at Adrianople in AD 378.'],
    look: { dress: 'armour', hair: 'short', head: 'diadem', item: 'river' } },
  { id: 'symmachus', n: 'Symmachus', l: 'Quīntus Aurēlius Symmachus', d: 'about AD 345–402', from: 'Rome', r: 'senator and speaker',
    k: ['He was one of the last great defenders of the old Roman religion.', 'He asked the emperor to put back the Altar of Victory in the Senate House, and lost the argument to St Ambrose.', 'Nearly 900 of his letters survive.'],
    look: { dress: 'senator', hair: 'short', beard: 1, old: 1, item: 'letter' } },
  { id: 'claudian', n: 'Claudian', l: 'Claudius Claudiānus', d: 'about AD 370–404', from: 'Alexandria, in Egypt', r: 'poet',
    k: ['He was a Greek speaker from Egypt who became the last great poet of classical Latin.', 'He wrote poems praising the general Stilicho and the emperor Honorius.', 'He also wrote The Rape of Proserpina, about Pluto carrying off the goddess.'],
    look: { dress: 'toga', hair: 'curly', skin: 2, head: 'laurel', item: 'lyre' } },
  { id: 'macrobius', n: 'Macrobius', l: 'Ambrosius Theodosius Macrobius', d: 'active about AD 430', from: 'probably North Africa', r: 'writer',
    k: ['He wrote the Saturnalia, about a group of learned friends talking during the Saturnalia festival.', 'It is full of jokes and stories, including Augustus and the talking ravens.', 'His book on Cicero’s Dream of Scipio taught people in the Middle Ages about astronomy.'],
    look: { dress: 'toga', hair: 'short', beard: 1, item: 'star' } },
  { id: 'cassiodorus', n: 'Cassiodorus', l: 'Flāvius Magnus Aurēlius Cassiodōrus', d: 'about AD 485–585', from: 'Scylletium, in southern Italy', r: 'statesman and founder of a monastery',
    k: ['He served the Gothic kings of Italy as a minister.', 'In retirement he founded a monastery, the Vivarium, where monks copied ancient books.', 'This helped to save many classical Latin books for later generations.'],
    look: { dress: 'senator', hair: 'bald', hc: '#b8b2a8', beard: 1, old: 1, item: 'quill' } },
  { id: 'belisarius', n: 'Belisarius', l: 'Flāvius Belisārius', d: 'about AD 500–565', from: 'Germania, in Thrace', r: 'general of Justinian',
    k: ['He was the emperor Justinian’s greatest general.', 'He reconquered North Africa from the Vandals and Italy from the Goths.', 'A later legend says he ended his life blind and begging, but this is probably not true.'],
    look: { dress: 'armour', hair: 'short', beard: 1, item: 'horse' } },
  { id: 'vegetius', n: 'Vegetius', l: 'Pūblius Flāvius Vegetius Renātus', d: 'late 4th or 5th century AD', from: 'the Roman Empire', r: 'writer on the army',
    k: ['He wrote a handbook on the Roman army, describing training, weapons and tactics.', 'It contains the advice: “Let him who wants peace prepare for war.”', 'Medieval kings and knights studied his book for over a thousand years.'],
    look: { dress: 'toga', hair: 'short', beard: 1, old: 1, item: 'helmet' } },
  { id: 'mela', n: 'Pomponius Mela', l: 'Pompōnius Mela', d: 'active about AD 43', from: 'Tingentera, in Spain', r: 'geographer',
    k: ['He wrote the oldest surviving book of geography in Latin.', 'He described the world as divided into five zones, from frozen to scorching.', 'He mentions the Orkney Islands, perhaps because they were in the news after the invasion of Britain.'],
    look: { dress: 'toga', hair: 'short', item: 'island' } },
  { id: 'julia-mamaea', n: 'Julia Mamaea', l: 'Iūlia Avīta Mamaea', d: 'died AD 235', from: 'Emesa, in Syria', r: 'mother of Alexander Severus',
    k: ['She guided the empire for her young son, Alexander Severus.', 'She was interested in philosophy and religion, and invited the Christian scholar Origen to talk to her.', 'She went with her son on campaign, and was killed with him by mutinous soldiers.'],
    look: { dress: 'stola', cloth: '#7a3a8a', drape: '#e8d4f0', hair: 'bun', f: 1, skin: 2, head: 'diadem', item: 'book' } },
  { id: 'pelagius', n: 'Pelagius', l: 'Pelagius', d: 'about AD 354–420', from: 'Britain', r: 'British Christian teacher',
    k: ['He was a monk from Britain who taught in Rome.', 'He believed that people could choose to be good by their own efforts.', 'St Augustine strongly disagreed with him, and his teaching was condemned.'],
    look: { dress: 'himation', drape: '#8a6a44', hair: 'short', beard: 1, item: 'scroll' } }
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
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#2f6fb0', hair: 'bun', f: 1, item: 'star' } },
  /* ----- added December 2026 ----- */
  { id: 'lycurgus', n: 'Lycurgus', l: 'Λυκοῦργος', d: 'legendary, perhaps 9th or 8th century BC', from: 'Sparta', r: 'lawgiver of Sparta (from Greek tradition)',
    k: ['The Spartans believed he gave them their laws and their tough way of life.', 'He is said to have banned gold and silver coins and made the Spartans use heavy iron bars as money.', 'Plutarch wrote his life, but even Plutarch admitted that almost nothing about him is certain.'],
    look: { dress: 'himation', drape: '#8a1c1c', hair: 'long', beard: 2, old: 1, item: 'scales' } },
  { id: 'hesiod', n: 'Hesiod', l: 'Ἡσίοδος', d: 'about 700 BC', from: 'Ascra, in Boeotia', r: 'poet',
    k: ['He was a farmer who said the Muses met him while he was looking after sheep and made him a poet.', 'His Theogony tells how the world and the gods began.', 'His Works and Days gives advice on farming and tells the stories of Prometheus and Pandora.'],
    look: { dress: 'himation', drape: '#8a6a44', hair: 'long', beard: 2, item: 'field' } },
  { id: 'draco', n: 'Draco', l: 'Δράκων', d: 'active about 621 BC', from: 'Athens', r: 'first lawgiver of Athens',
    k: ['He wrote down Athens’ laws for the first time, so everyone could know them.', 'His laws were so harsh that even small crimes like stealing a cabbage were said to be punished by death.', 'It was said that his laws were written in blood, not ink. “Draconian” still means very harsh.'],
    look: { dress: 'himation', drape: '#5a4a3a', hair: 'short', beard: 2, old: 1, hc: '#8a8478', item: 'scroll' } },
  { id: 'peisistratus', n: 'Peisistratus', l: 'Πεισίστρατος', d: 'about 600–527 BC', from: 'Athens', r: 'tyrant of Athens',
    k: ['He seized power three times. Once, Herodotus says, he returned with a tall woman dressed as the goddess Athena riding in his chariot.', 'He ruled fairly well, and helped the poor farmers of Attica.', 'He made the Panathenaic festival grander, and tradition says he had Homer’s poems written down.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#7a3a8a', hair: 'curly', beard: 1, item: 'owl' } },
  { id: 'anaximander', n: 'Anaximander', l: 'Ἀναξίμανδρος', d: 'about 610–546 BC', from: 'Miletus', r: 'philosopher and map-maker',
    k: ['He was a pupil of Thales.', 'He is said to have drawn the first map of the whole known world.', 'He suggested that the earth floats freely in space, not resting on anything.'],
    look: { dress: 'himation', drape: '#2f6fb0', hair: 'short', beard: 2, item: 'island' } },
  { id: 'heraclitus', n: 'Heraclitus', l: 'Ἡράκλειτος', d: 'about 535–475 BC', from: 'Ephesus', r: 'philosopher',
    k: ['He taught that everything is always changing.', 'He said: “You cannot step into the same river twice.”', 'His sayings were so puzzling that he was nicknamed “the Obscure”.'],
    look: { dress: 'himation', drape: '#5a4a3a', hair: 'long', beard: 2, item: 'river' } },
  { id: 'simonides', n: 'Simonides', l: 'Σιμωνίδης', d: 'about 556–468 BC', from: 'Ceos', r: 'poet',
    k: ['He wrote poems in honour of the Greeks who fought the Persians.', 'The epitaph for the Spartans at Thermopylae is traditionally said to be his: “Stranger, go tell the Spartans…”', 'Cicero tells a story that he invented a method of remembering things by imagining them in places in a building.'],
    look: { dress: 'himation', drape: '#7a3a8a', hair: 'bald', hc: '#b8b2a8', beard: 2, old: 1, item: 'lyre' } },
  { id: 'pindar', n: 'Pindar', l: 'Πίνδαρος', d: 'about 518–438 BC', from: 'Thebes', r: 'poet of victory songs',
    k: ['He wrote odes to celebrate winners at the Olympic and other games.', 'His poems were sung by choirs and are full of myths and splendid images.', 'When Alexander the Great destroyed Thebes, he spared the house of Pindar.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#d8a84a', hair: 'curly', beard: 1, head: 'laurel', item: 'lyre' } },
  { id: 'parmenides', n: 'Parmenides', l: 'Παρμενίδης', d: 'born about 515 BC', from: 'Elea, in southern Italy', r: 'philosopher',
    k: ['He wrote his philosophy as a poem, in which a goddess reveals the truth to him.', 'He argued that real change and movement are impossible, and that our senses deceive us.', 'Plato wrote a dialogue named after him.'],
    look: { dress: 'himation', drape: '#5a7a9a', hair: 'long', beard: 2, old: 1, hc: '#8a8478', item: 'eye' } },
  { id: 'miltiades', n: 'Miltiades', l: 'Μιλτιάδης', d: 'about 550–489 BC', from: 'Athens', r: 'general who won at Marathon',
    k: ['He persuaded the other Athenian generals to fight the Persians at Marathon in 490 BC.', 'He planned the battle, in which the Athenians and Plataeans defeated a much bigger army.', 'Soon afterwards, he failed in an attack on the island of Paros and died of a wound.'],
    look: { dress: 'hoplite', drape: '#2f6fb0', hair: 'curly', beard: 1, head: 'helmG', crest: '#2f6fb0', item: 'aspis' } },
  { id: 'philippides', n: 'Philippides', l: 'Φιλιππίδης', d: 'active 490 BC', from: 'Athens', r: 'long-distance runner',
    k: ['Herodotus says he ran from Athens to Sparta, about 240 km, in two days, to ask for help against the Persians.', 'On the way, he said, the god Pan spoke to him on a mountain.', 'A later story of a runner from Marathon to Athens inspired the modern marathon race.'],
    look: { dress: 'tunic', cloth: '#fbf6ea', hair: 'short', head: 'band', band: '#2f6fb0', item: 'runner' } },
  { id: 'aristides', n: 'Aristides the Just', l: 'Ἀριστείδης ὁ δίκαιος', d: 'about 530–468 BC', from: 'Athens', r: 'statesman famous for his fairness',
    k: ['He fought at Marathon and at Plataea.', 'Plutarch says that a voter who could not write asked Aristides himself to write “Aristides” on his ostrakon, because he was tired of hearing him called “the Just”.', 'He fixed the payments each city paid to the Delian League so fairly that no one complained.'],
    look: { dress: 'himation', drape: '#5a8a6a', hair: 'short', beard: 1, old: 1, item: 'scales' } },
  { id: 'pausanias-regent', n: 'Pausanias', l: 'Παυσανίας', d: 'died about 470 BC', from: 'Sparta', r: 'Spartan general',
    k: ['He commanded the Greek army that defeated the Persians at Plataea in 479 BC.', 'He grew arrogant and was accused of plotting with the Persians.', 'He took refuge in a temple, and the Spartans walled him in until he was nearly dead from starvation.'],
    look: { dress: 'hoplite', drape: '#8a1c1c', hair: 'long', beard: 1, head: 'helmG', crest: '#b8352b', item: 'phalanx' } },
  { id: 'cimon', n: 'Cimon', l: 'Κίμων', d: 'about 510–450 BC', from: 'Athens', r: 'general and statesman',
    k: ['He was the son of Miltiades, the victor of Marathon.', 'He won a great victory over the Persians at the River Eurymedon in about 466 BC.', 'He was famously generous, and opened his orchards to anyone who wanted fruit.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#2f6fb0', hair: 'curly', beard: 1, item: 'trireme' } },
  { id: 'empedocles', n: 'Empedocles', l: 'Ἐμπεδοκλῆς', d: 'about 494–434 BC', from: 'Acragas, in Sicily', r: 'philosopher, poet and healer',
    k: ['He taught that everything is made of four elements: earth, air, fire and water.', 'He said two forces, Love and Strife, mix the elements together and pull them apart.', 'A legend says he jumped into the crater of Mount Etna, and the volcano threw out one of his bronze sandals.'],
    look: { dress: 'himation', drape: '#7a3a8a', hair: 'long', beard: 2, head: 'gold', item: 'volcano' } },
  { id: 'anaxagoras', n: 'Anaxagoras', l: 'Ἀναξαγόρας', d: 'about 500–428 BC', from: 'Clazomenae, in Ionia', r: 'philosopher and scientist',
    k: ['He was the first philosopher to live in Athens, and a friend of Pericles.', 'He said the sun was a red-hot stone, bigger than the Peloponnese, not a god.', 'He correctly explained that the moon shines by light from the sun.'],
    look: { dress: 'himation', drape: '#5a4a3a', hair: 'bald', hc: '#b8b2a8', beard: 2, old: 1, item: 'moon' } },
  { id: 'protagoras', n: 'Protagoras', l: 'Πρωταγόρας', d: 'about 490–420 BC', from: 'Abdera, in Thrace', r: 'sophist and teacher',
    k: ['He was one of the first “sophists”, teachers who charged fees to train young men to speak well.', 'He said: “Man is the measure of all things.”', 'Pericles asked him to write the laws for a new Athenian colony, Thurii, in Italy.'],
    look: { dress: 'himation', drape: '#d8a84a', hair: 'curly', beard: 2, item: 'scales' } },
  { id: 'democritus', n: 'Democritus', l: 'Δημόκριτος', d: 'about 460–370 BC', from: 'Abdera, in Thrace', r: 'philosopher',
    k: ['With his teacher Leucippus, he taught that everything is made of tiny pieces that cannot be cut: atoms (atomos means “uncuttable”).', 'He was known as “the laughing philosopher”, because he laughed at human foolishness.', 'He wrote on almost everything, from ethics to farming, but only fragments survive.'],
    look: { dress: 'himation', drape: '#5a8a6a', hair: 'curly', beard: 2, item: 'star' } },
  { id: 'gorgias', n: 'Gorgias', l: 'Γοργίας', d: 'about 483–376 BC', from: 'Leontini, in Sicily', r: 'sophist and speaker',
    k: ['He came to Athens as an ambassador in 427 BC and dazzled the Athenians with his speeches.', 'He wrote a famous speech defending Helen of Troy, as a show of his skill.', 'He is said to have lived to over a hundred years old.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#7a3a8a', hair: 'short', beard: 2, old: 1, hc: '#b8b2a8', item: 'scroll' } },
  { id: 'ictinus', n: 'Ictinus', l: 'Ἰκτῖνος', d: 'active about 450–420 BC', from: 'Athens', r: 'architect of the Parthenon',
    k: ['With Callicrates, he designed the Parthenon on the Acropolis, built between 447 and 432 BC.', 'He used clever optical tricks, such as slightly curved lines, to make the temple look perfect.', 'He is also said to have designed the temple of Apollo at Bassae.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#8a6a44', hair: 'short', beard: 1, item: 'temple' } },
  { id: 'myron', n: 'Myron', l: 'Μύρων', d: 'active about 470–440 BC', from: 'Eleutherae, near Athens', r: 'sculptor',
    k: ['He made the Discobolus, the famous statue of an athlete about to throw the discus.', 'His bronze statue of a cow was said to be so lifelike that calves tried to drink from it.', 'His original bronzes are lost; we know them from Roman copies in marble.'],
    look: { dress: 'tunic', cloth: '#c8a46a', hair: 'curly', beard: 1, item: 'athlete' } },
  { id: 'polykleitos', n: 'Polykleitos', l: 'Πολύκλειτος', d: 'active about 450–420 BC', from: 'Argos', r: 'sculptor',
    k: ['He wrote a book, the Canon, about the perfect proportions of the human body.', 'His statue of a spear-carrier, the Doryphoros, showed those perfect proportions.', 'He made a huge gold and ivory statue of the goddess Hera for her temple at Argos.'],
    look: { dress: 'tunic', cloth: '#c8a46a', hair: 'short', beard: 1, item: 'spear' } },
  { id: 'alcibiades', n: 'Alcibiades', l: 'Ἀλκιβιάδης', d: 'about 450–404 BC', from: 'Athens', r: 'brilliant but untrustworthy general',
    k: ['He was handsome, rich and clever, and a friend of Socrates.', 'He persuaded Athens to send a huge expedition to Sicily in 415 BC, then fled to Sparta when he was accused of a crime.', 'He changed sides several times, from Athens to Sparta to Persia and back to Athens.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#b8352b', hair: 'wavy', hc: '#c8843a', item: 'dice' } },
  { id: 'brasidas', n: 'Brasidas', l: 'Βρασίδας', d: 'died 422 BC', from: 'Sparta', r: 'Spartan general',
    k: ['He was one of Sparta’s boldest commanders in the Peloponnesian War.', 'He captured the important Athenian city of Amphipolis in 424 BC.', 'The historian Thucydides, who lost his job as a general because of that defeat, wrote about him with admiration.'],
    look: { dress: 'hoplite', drape: '#8a1c1c', hair: 'long', beard: 1, head: 'helmG', crest: '#b8352b', item: 'gate' } },
  { id: 'lysander', n: 'Lysander', l: 'Λύσανδρος', d: 'died 395 BC', from: 'Sparta', r: 'admiral who defeated Athens',
    k: ['He destroyed the Athenian fleet at Aegospotami in 405 BC.', 'He then besieged Athens and forced it to surrender, ending the Peloponnesian War in 404 BC.', 'He set up the harsh government of the “Thirty Tyrants” in Athens.'],
    look: { dress: 'hoplite', drape: '#8a1c1c', hair: 'long', beard: 2, item: 'trireme' } },
  { id: 'zeuxis', n: 'Zeuxis', l: 'Ζεῦξις', d: 'active about 430–390 BC', from: 'Heraclea, in southern Italy', r: 'painter',
    k: ['He was famous for painting things so realistically that they fooled the eye.', 'Pliny says he painted grapes so lifelike that birds flew down to peck at them.', 'But his rival Parrhasius fooled Zeuxis himself, with a painted curtain that Zeuxis tried to pull aside.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#d86a3a', hair: 'curly', beard: 1, item: 'grapes' } },
  { id: 'agesilaus', n: 'Agesilaus', l: 'Ἀγησίλαος', d: 'about 444–360 BC', from: 'Sparta', r: 'king of Sparta',
    k: ['He was small and lame, but he became one of Sparta’s most famous kings.', 'He fought the Persians in Asia Minor and many Greek enemies at home.', 'His friend, the historian Xenophon, wrote a book in his praise.'],
    look: { dress: 'hoplite', drape: '#8a1c1c', hair: 'short', beard: 2, old: 1, hc: '#8a8478', item: 'aspis' } },
  { id: 'epaminondas', n: 'Epaminondas', l: 'Ἐπαμεινώνδας', d: 'about 418–362 BC', from: 'Thebes', r: 'Theban general',
    k: ['At the battle of Leuctra in 371 BC he defeated the Spartans, ending their power in Greece.', 'He used a new tactic: making one wing of his army extra deep to smash the enemy line.', 'He freed the Messenians, who had been ruled by Sparta for centuries.'],
    look: { dress: 'hoplite', drape: '#2f6f3a', hair: 'short', beard: 1, head: 'helmG', crest: '#2f6f3a', item: 'phalanx' } },
  { id: 'isocrates', n: 'Isocrates', l: 'Ἰσοκράτης', d: '436–338 BC', from: 'Athens', r: 'teacher of speaking',
    k: ['He was too shy and quiet-voiced to speak in public, so he wrote speeches for others to read.', 'He ran a famous school in Athens, rival to Plato’s Academy.', 'He urged the Greeks to stop fighting each other and unite against Persia.'],
    look: { dress: 'himation', drape: '#5a7a9a', hair: 'short', beard: 2, old: 1, hc: '#b8b2a8', item: 'book' } },
  { id: 'praxiteles', n: 'Praxiteles', l: 'Πραξιτέλης', d: 'active about 370–330 BC', from: 'Athens', r: 'sculptor',
    k: ['He made the Aphrodite of Knidos, which people travelled from far away to see.', 'His statues are graceful and relaxed, often leaning in an S-shaped curve.', 'A statue of Hermes holding the baby Dionysus, found at Olympia, may be his own work.'],
    look: { dress: 'tunic', cloth: '#c8a46a', hair: 'curly', beard: 1, item: 'hammer' } },
  { id: 'apelles', n: 'Apelles', l: 'Ἀπελλῆς', d: 'active about 350–300 BC', from: 'Colophon, in Ionia', r: 'painter',
    k: ['He was the most famous painter of the ancient world, and painted Alexander the Great.', 'He is said never to have let a day go by without drawing at least one line.', 'He told a cobbler who criticised a painting’s sandal, but then started on the leg: “Cobbler, stick to your last!”'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#2f6fb0', hair: 'curly', beard: 1, item: 'tablet' } },
  { id: 'lysippus', n: 'Lysippus', l: 'Λύσιππος', d: 'active about 370–310 BC', from: 'Sicyon', r: 'sculptor',
    k: ['He was the only sculptor Alexander the Great allowed to make his portrait.', 'He is said to have made 1,500 works, all in bronze.', 'He made statues more slender and lifelike, with smaller heads, than earlier sculptors.'],
    look: { dress: 'tunic', cloth: '#c8a46a', hair: 'short', beard: 1, item: 'anvil' } },
  { id: 'olympias', n: 'Olympias', l: 'Ὀλυμπιάς', d: 'about 375–316 BC', from: 'Epirus', r: 'queen of Macedon, mother of Alexander',
    k: ['She was a princess of Epirus who married Philip II of Macedon.', 'She was the mother of Alexander the Great, and told him that his real father was Zeus.', 'She was said to keep tame snakes. After Alexander died she fought fiercely for power.'],
    look: { dress: 'royal', cloth: '#7a3a8a', drape: '#3a1a4a', hair: 'long', f: 1, head: 'diadem', item: 'crown' } },
  { id: 'menander', n: 'Menander', l: 'Μένανδρος', d: 'about 342–290 BC', from: 'Athens', r: 'writer of comedies',
    k: ['He wrote over 100 comedies about ordinary families, love and misunderstandings.', 'For centuries his plays were lost, until one, the Dyskolos (“The Grumpy Old Man”), was found on papyrus in Egypt in the 1950s.', 'Roman writers like Terence copied his plots.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#d8a84a', hair: 'curly', item: 'question' } },
  { id: 'theophrastus', n: 'Theophrastus', l: 'Θεόφραστος', d: 'about 371–287 BC', from: 'Eresos, on Lesbos', r: 'philosopher and scientist',
    k: ['He took over Aristotle’s school, the Lyceum, when Aristotle left Athens.', 'He wrote the first books about plants, and is called the father of botany.', 'His Characters gives funny sketches of annoying people, such as the chatterbox and the flatterer.'],
    look: { dress: 'himation', drape: '#5a8a6a', hair: 'short', beard: 2, old: 1, hc: '#8a8478', item: 'leaf' } },
  { id: 'zeno', n: 'Zeno of Citium', l: 'Ζήνων ὁ Κιτιεύς', d: 'about 334–262 BC', from: 'Citium, in Cyprus', r: 'founder of Stoicism',
    k: ['He came to Athens after a shipwreck, and became a philosopher.', 'He taught in the Painted Stoa (Stoa Poikile), so his followers were called Stoics.', 'He taught that we should accept what we cannot change, and live calmly by reason and virtue.'],
    look: { dress: 'himation', drape: '#5a4a3a', hair: 'short', beard: 2, skin: 2, item: 'column' } },
  { id: 'ptolemy-i', n: 'Ptolemy I', l: 'Πτολεμαῖος Σωτήρ', d: '367–282 BC', from: 'Macedon', r: 'general of Alexander and king of Egypt',
    k: ['He was a boyhood friend and general of Alexander the Great.', 'After Alexander died, he took Egypt and became its king, starting a dynasty that ended with Cleopatra.', 'He founded the Museum and the great Library of Alexandria.'],
    look: { dress: 'royal', cloth: '#2f6fb0', drape: '#1a3a6a', hair: 'curly', head: 'diadem', item: 'book' } },
  { id: 'pyrrhus', n: 'Pyrrhus', l: 'Πύρρος', d: '319–272 BC', from: 'Epirus', r: 'king of Epirus',
    k: ['He invaded Italy with war elephants to fight the Romans in 280 BC.', 'He won battles but lost so many men that a “Pyrrhic victory” means one that costs too much.', 'He was killed in a street fight in Argos when a woman threw a roof tile at him.'],
    look: { dress: 'hoplite', drape: '#7a3a8a', hair: 'curly', head: 'helmG', crest: '#f2c14e', item: 'helmet' } },
  { id: 'arsinoe', n: 'Arsinoe II', l: 'Ἀρσινόη', d: 'about 316–270 BC', from: 'Egypt', r: 'queen of Egypt',
    k: ['She was a daughter of Ptolemy I, and became queen of Thrace and then of Egypt.', 'She was one of the first queens to appear on coins in her own right.', 'She was worshipped as a goddess in Egypt after her death.'],
    look: { dress: 'royal', cloth: '#2f6fb0', drape: '#1a3a6a', hair: 'curly', f: 1, head: 'diadem', item: 'coins' } },
  { id: 'aristarchus', n: 'Aristarchus', l: 'Ἀρίσταρχος ὁ Σάμιος', d: 'about 310–230 BC', from: 'Samos', r: 'astronomer',
    k: ['He was the first person we know of to say that the earth goes round the sun.', 'He tried to measure the sizes and distances of the sun and moon.', 'Most people did not accept his idea until Copernicus, about 1,800 years later.'],
    look: { dress: 'himation', drape: '#2f6fb0', hair: 'short', beard: 2, item: 'sun' } },
  { id: 'callimachus', n: 'Callimachus', l: 'Καλλίμαχος', d: 'about 310–240 BC', from: 'Cyrene, in North Africa', r: 'poet and scholar',
    k: ['He worked in the Library of Alexandria.', 'He made the Pinakes, a huge catalogue of all Greek literature, the first library catalogue.', 'He liked short, polished poems and said: “A big book is a big evil.”'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#5a7a9a', hair: 'short', beard: 1, skin: 2, item: 'scroll' } },
  { id: 'apollonius', n: 'Apollonius of Rhodes', l: 'Ἀπολλώνιος ὁ Ῥόδιος', d: '3rd century BC', from: 'Alexandria', r: 'poet',
    k: ['He was head of the Library of Alexandria.', 'He wrote the Argonautica, an epic poem about Jason and the Golden Fleece.', 'His Medea, torn between love and duty, influenced Virgil’s Dido.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#d8a84a', hair: 'curly', beard: 1, item: 'ship' } },
  { id: 'hero', n: 'Hero of Alexandria', l: 'Ἥρων ὁ Ἀλεξανδρεύς', d: 'active about AD 60', from: 'Alexandria', r: 'engineer and inventor',
    k: ['He described the aeolipile, a spinning ball driven by steam: the first known steam engine.', 'He designed a machine that gave out holy water when a coin was dropped in: the first slot machine.', 'He also wrote about automatic temple doors and a theatre of moving puppets.'],
    look: { dress: 'tunic', cloth: '#c8a46a', hair: 'short', beard: 1, item: 'coins' } },
  { id: 'ctesibius', n: 'Ctesibius', l: 'Κτησίβιος', d: 'active about 270 BC', from: 'Alexandria', r: 'inventor',
    k: ['He was the son of a barber, and is called the father of pneumatics, the science of air pressure.', 'He invented a water organ, the hydraulis, and a force pump.', 'He made the most accurate water clock of the ancient world.'],
    look: { dress: 'tunic', cloth: '#c8a46a', hair: 'curly', item: 'hourglass' } },
  { id: 'hipparchus', n: 'Hipparchus', l: 'Ἵππαρχος', d: 'about 190–120 BC', from: 'Nicaea, in Bithynia', r: 'astronomer and mathematician',
    k: ['He made a catalogue of around 850 stars and measured how bright they were.', 'He is called the founder of trigonometry.', 'He discovered that the positions of the stars slowly shift over centuries.'],
    look: { dress: 'himation', drape: '#1a3a6a', hair: 'short', beard: 2, old: 1, item: 'star' } },
  { id: 'polybius', n: 'Polybius', l: 'Πολύβιος', d: 'about 200–118 BC', from: 'Megalopolis, in Arcadia', r: 'historian',
    k: ['He was taken to Rome as a hostage in 167 BC, and became a friend of Scipio Aemilianus.', 'He wrote a history explaining how Rome came to rule the Mediterranean world so quickly.', 'He saw the destruction of Carthage in 146 BC with his own eyes.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#2f6fb0', hair: 'short', beard: 1, old: 1, item: 'book' } },
  { id: 'strabo', n: 'Strabo', l: 'Στράβων', d: 'about 64 BC–AD 24', from: 'Amaseia, in Pontus', r: 'geographer',
    k: ['He wrote the Geography, in 17 books, describing the whole known world.', 'He travelled from Armenia to Italy and up the Nile in Egypt.', 'His book is our best guide to the places of the Roman world in the time of Augustus.'],
    look: { dress: 'himation', drape: '#8a6a44', hair: 'short', beard: 1, item: 'island' } },
  { id: 'epictetus', n: 'Epictetus', l: 'Ἐπίκτητος', d: 'about AD 50–135', from: 'Hierapolis, in Phrygia', r: 'Stoic philosopher',
    k: ['He was born a slave and was lame, but became one of the most famous philosophers of his time.', 'He taught that we should worry only about what is in our power: our own thoughts and choices.', 'His teaching was written down by his pupil Arrian, and the emperor Marcus Aurelius admired it.'],
    look: { dress: 'himation', drape: '#5a4a3a', hair: 'bald', hc: '#8a8478', beard: 2, old: 1, item: 'key' } },
  { id: 'pausanias-writer', n: 'Pausanias the traveller', l: 'Παυσανίας', d: 'about AD 110–180', from: 'Lydia, in Asia Minor', r: 'travel writer',
    k: ['He wrote a Description of Greece in ten books, a guidebook to its temples, statues and stories.', 'He describes Olympia and Delphi in great detail.', 'Archaeologists still use his book to identify the ruins they dig up.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#8a6a44', hair: 'short', beard: 1, head: 'pilos', item: 'road' } },
  { id: 'arrian', n: 'Arrian', l: 'Ἀρριανός', d: 'about AD 86–160', from: 'Nicomedia, in Bithynia', r: 'historian and governor',
    k: ['He was a Greek who became a Roman consul and governor of Cappadocia.', 'His Anabasis of Alexander is the best surviving account of Alexander the Great’s campaigns.', 'He wrote down the teachings of his teacher, the philosopher Epictetus.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#b8352b', hair: 'short', beard: 1, item: 'horse' } },
  { id: 'lucian', n: 'Lucian', l: 'Λουκιανός', d: 'about AD 125–after 180', from: 'Samosata, in Syria', r: 'satirist',
    k: ['He wrote witty, mocking dialogues about gods, philosophers and fools.', 'His A True Story describes a voyage to the moon, and is sometimes called the first science fiction.', 'He wrote that a historian should be fearless and honest.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#7a3a8a', hair: 'curly', beard: 1, skin: 2, item: 'moon' } },
  { id: 'galen', n: 'Galen', l: 'Γαληνός', d: 'AD 129–about 216', from: 'Pergamum, in Asia Minor', r: 'doctor',
    k: ['He began his career as doctor to the gladiators at Pergamum.', 'He became doctor to the emperor Marcus Aurelius, and wrote hundreds of medical works.', 'His ideas about the body were followed by doctors for over 1,300 years.'],
    look: { dress: 'himation', drape: '#5a8a6a', hair: 'curly', beard: 1, item: 'bowl' } },
  { id: 'milo', n: 'Milo of Croton', l: 'Μίλων ὁ Κροτωνιάτης', d: '6th century BC', from: 'Croton, in southern Italy', r: 'wrestler',
    k: ['He won the wrestling at the Olympic Games six times.', 'A later story says he built his strength by carrying a calf every day until it was a full-grown bull.', 'He is said to have carried a whole bull round the stadium at Olympia.'],
    look: { dress: 'tunic', cloth: '#d9a441', hair: 'curly', beard: 1, head: 'band', band: '#5a8a3a', item: 'bull' } },
  { id: 'diagoras', n: 'Diagoras of Rhodes', l: 'Διαγόρας ὁ Ῥόδιος', d: 'active 464 BC', from: 'Ialysos, on Rhodes', r: 'boxer',
    k: ['He won the boxing at the Olympic Games in 464 BC, and Pindar wrote a poem in his honour.', 'His sons and grandsons were also Olympic champions; his daughter Kallipateira sneaked into the Games in disguise.', 'A story says that when two of his sons carried him round the stadium on their shoulders, a spectator shouted: “Die now, Diagoras, for you cannot climb to heaven!”'],
    look: { dress: 'tunic', cloth: '#d9a441', hair: 'short', beard: 1, old: 1, head: 'laurel', item: 'athlete' } },
  { id: 'telesilla', n: 'Telesilla', l: 'Τελέσιλλα', d: 'active about 494 BC', from: 'Argos', r: 'poet and defender of her city',
    k: ['She was a poet who wrote songs for the gods Apollo and Artemis.', 'Pausanias says that when Sparta attacked Argos and many men had been killed, she armed the women and led them in defending the walls.', 'A statue of her was set up in Argos, with her books at her feet.'],
    look: { dress: 'peplos', cloth: '#b8352b', drape: '#f2c14e', hair: 'long', f: 1, head: 'helmG', crest: '#b8352b', item: 'lyre' } },
  { id: 'artemisia', n: 'Artemisia', l: 'Ἀρτεμισία', d: 'active 480 BC', from: 'Halicarnassus, in Caria', r: 'queen and naval commander',
    k: ['She ruled Halicarnassus, Herodotus’ home town, and commanded five ships in Xerxes’ fleet.', 'Herodotus says she was the only one to advise Xerxes not to fight at Salamis.', 'Watching the battle, Xerxes is said to have exclaimed: “My men have become women, and my women men!”'],
    look: { dress: 'royal', cloth: '#2f6fb0', drape: '#1a3a6a', hair: 'long', f: 1, head: 'diadem', item: 'trireme' } },
  { id: 'theano', n: 'Theano', l: 'Θεανώ', d: '6th century BC', from: 'Croton, in southern Italy', r: 'Pythagorean philosopher',
    k: ['She was a follower of Pythagoras, and later writers said she was his wife.', 'She is said to have taught in the Pythagorean school after his death.', 'Some letters and sayings were later written in her name, showing how much she was admired.'],
    look: { dress: 'peplos', cloth: '#fbf6ea', drape: '#5a7a9a', hair: 'bun', f: 1, item: 'hex' } },
  { id: 'corinna', n: 'Corinna', l: 'Κόριννα', d: 'perhaps 5th century BC', from: 'Tanagra, in Boeotia', r: 'poet',
    k: ['She wrote poems about the myths of her home region, Boeotia, in her local dialect.', 'A story says she beat Pindar in a poetry competition and advised him to use myths “with the hand, not the whole sack”.', 'Parts of her poems were found on papyrus in Egypt.'],
    look: { dress: 'peplos', cloth: '#d86a8a', drape: '#f8d8e0', hair: 'bun', f: 1, head: 'band', band: '#f2c14e', item: 'lyre' } },
  { id: 'hipparchia', n: 'Hipparchia', l: 'Ἱππαρχία', d: 'about 350–280 BC', from: 'Maroneia, in Thrace', r: 'Cynic philosopher',
    k: ['She came from a rich family but chose to live as a poor Cynic philosopher, like Diogenes.', 'She married the philosopher Crates and went everywhere with him, which shocked many Greeks.', 'When a man told her to go back to her weaving, she said she had chosen to spend her time on education instead.'],
    look: { dress: 'himation', drape: '#8a6a44', hair: 'long', f: 1, item: 'lamp' } },
  { id: 'pytheas', n: 'Pytheas', l: 'Πυθέας', d: 'active about 320 BC', from: 'Massalia (Marseille)', r: 'explorer',
    k: ['He sailed out of the Mediterranean and all the way round Britain, which he called “Prettanike”.', 'He described a land called Thule, six days’ sail north of Britain, where the sea was frozen.', 'He was one of the first to link the tides to the moon.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#2f6fb0', hair: 'curly', beard: 1, head: 'pilos', item: 'ship' } },
  { id: 'thespis', n: 'Thespis', l: 'Θέσπις', d: 'active about 534 BC', from: 'Icaria, in Attica', r: 'first actor',
    k: ['He is said to have been the first person to step out of the chorus and speak as a character.', 'He won the first competition for tragedy at the Great Dionysia, in about 534 BC.', 'Actors are still called “thespians” after him.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#b8352b', hair: 'curly', beard: 1, head: 'laurel', item: 'question' } },
  { id: 'herophilus', n: 'Herophilus', l: 'Ἡρόφιλος', d: 'about 335–280 BC', from: 'Chalcedon', r: 'doctor and anatomist',
    k: ['He worked in Alexandria, one of the few places in the ancient world where human bodies could be studied.', 'He discovered that the brain, not the heart, is the centre of the nervous system.', 'He was the first to measure the pulse with a water clock.'],
    look: { dress: 'himation', drape: '#5a8a6a', hair: 'short', beard: 1, item: 'hourglass' } },
  { id: 'anyte', n: 'Anyte', l: 'Ἀνύτη', d: 'active about 300 BC', from: 'Tegea, in Arcadia', r: 'poet',
    k: ['She wrote short poems called epigrams, many about the countryside.', 'She was one of the first poets to write epitaphs for pets, such as a dog, a cockerel and a pet locust.', 'Around twenty of her poems survive.'],
    look: { dress: 'peplos', cloth: '#5a8a6a', drape: '#e0efe4', hair: 'bun', f: 1, item: 'dog' } },
  /* ----- second batch, December 2026 ----- */
  { id: 'archilochus', n: 'Archilochus', l: 'Ἀρχίλοχος', d: 'about 680–645 BC', from: 'the island of Paros', r: 'poet and soldier',
    k: ['He was one of the first Greek poets to write about his own life and feelings.', 'In one poem he admits he threw away his shield to save his life, and jokes that he can buy another one just as good.', 'Some ancient writers ranked him alongside Homer.'],
    look: { dress: 'hoplite', cloth: '#8a5a3a', hair: 'curly', hc: '#2a1a10', beard: 1, item: 'aspis' } },
  { id: 'alcaeus', n: 'Alcaeus', l: 'Ἀλκαῖος', d: 'about 625–580 BC', from: 'Mytilene, on the island of Lesbos', r: 'lyric poet',
    k: ['He lived at the same time and in the same place as Sappho.', 'He wrote drinking songs and angry poems against the rulers of his city, and he compared the city in trouble to a ship in a storm.', 'A kind of verse, the Alcaic stanza, is named after him, and the Roman poet Horace used it often.'],
    look: { dress: 'chiton', cloth: '#e8e0cc', drape: '#4a6a9a', hair: 'curly', hc: '#3a2414', beard: 1, item: 'lyre' } },
  { id: 'tyrtaeus', n: 'Tyrtaeus', l: 'Τυρταῖος', d: '7th century BC', from: 'Sparta (some said Athens)', r: 'war poet',
    k: ['He wrote marching songs to give the Spartans courage during a long war against Messenia.', 'A later story says the Athenians, told by an oracle to send Sparta a leader, sent a lame schoolmaster, and that this was Tyrtaeus.', 'Spartan soldiers sang his poems when they were on campaign.'],
    look: { dress: 'hoplite', cloth: '#a8322a', hair: 'long', hc: '#4a2a14', beard: 2, item: 'spear' } },
  { id: 'alcman', n: 'Alcman', l: 'Ἀλκμάν', d: 'later 7th century BC', from: 'Sparta (perhaps born in Sardis)', r: 'choral poet',
    k: ['He wrote songs for choirs of Spartan girls to sing and dance at festivals.', 'The longest piece of his work was found on a papyrus in Egypt in 1855.', 'One famous fragment describes the whole world asleep at night: mountains, valleys, animals and birds.'],
    look: { dress: 'himation', drape: '#c86a4a', hair: 'short', hc: '#3a2414', beard: 1, item: 'lyre' } },
  { id: 'anacreon', n: 'Anacreon', l: 'Ἀνακρέων', d: 'about 570–485 BC', from: 'Teos, in Ionia', r: 'lyric poet',
    k: ['He wrote short, cheerful songs about wine, love and growing old.', 'He worked at the courts of Polycrates of Samos and Hipparchus of Athens.', 'He lived to a great age; a story says he died by choking on a grape pip.'],
    look: { dress: 'himation', drape: '#7a3a6a', hair: 'curly', hc: '#d8d4cc', beard: 2, old: 1, head: 'band', band: '#6a9a4a', item: 'grapes' } },
  { id: 'stesichorus', n: 'Stesichorus', l: 'Στησίχορος', d: 'about 630–555 BC', from: 'Himera, in Sicily', r: 'poet',
    k: ['He told myths in long poems that were sung, and his name means “setter-up of choirs”.', 'A story says he was struck blind after writing badly about Helen of Troy.', 'He then wrote a new poem saying Helen never went to Troy at all, and got his sight back.'],
    look: { dress: 'himation', drape: '#b89a5a', hair: 'long', hc: '#5a3a1a', beard: 2, item: 'lyre' } },
  { id: 'bacchylides', n: 'Bacchylides', l: 'Βακχυλίδης', d: 'about 518–451 BC', from: 'the island of Ceos', r: 'poet',
    k: ['He was the nephew of the poet Simonides.', 'He wrote victory songs for winners at the great games, and was a rival of Pindar.', 'His poems were lost for centuries until a papyrus roll found in Egypt was published in 1897.'],
    look: { dress: 'chiton', cloth: '#f2ead6', drape: '#3a7a6a', hair: 'short', hc: '#2a1a10', beard: 1, head: 'laurel', item: 'wreath' } },
  { id: 'periander', n: 'Periander', l: 'Περίανδρος', d: 'ruled about 627–587 BC', from: 'Corinth', r: 'tyrant of Corinth',
    k: ['He made Corinth rich and powerful, and some counted him among the Seven Sages.', 'The diolkos, a stone track for dragging ships across the Isthmus of Corinth, is often said to date from his time.', 'Herodotus says the singer Arion lived at his court.'],
    look: { dress: 'royal', cloth: '#6a2a4a', hair: 'curly', hc: '#2a1a10', beard: 2, head: 'diadem', item: 'ship' } },
  { id: 'bias', n: 'Bias', l: 'Βίας', d: '6th century BC', from: 'Priene, in Ionia', r: 'one of the Seven Sages',
    k: ['He was famous for speaking up fairly for people in the law courts.', 'When his city was captured, everyone fled carrying their belongings, but he took nothing.', 'He explained: “I carry all my things with me”, meaning his wisdom. Cicero put it in Latin: “omnia mea mecum porto”.'],
    look: { dress: 'himation', drape: '#c8b48a', hair: 'short', hc: '#d8d4cc', beard: 2, old: 1, item: 'scales' } },
  { id: 'pittacus', n: 'Pittacus', l: 'Πιττακός', d: 'about 640–568 BC', from: 'Mytilene, on Lesbos', r: 'ruler and sage',
    k: ['He beat an Athenian general in single combat by catching him in a fishing net.', 'The people of Mytilene chose him to rule for ten years, and then he gave up power.', 'He made crimes done while drunk carry a double punishment, and his saying was “Know the right moment”.'],
    look: { dress: 'himation', drape: '#5a7a9a', hair: 'short', hc: '#8a8478', beard: 2, item: 'scales' } },
  { id: 'chilon', n: 'Chilon', l: 'Χίλων', d: '6th century BC', from: 'Sparta', r: 'ephor and sage',
    k: ['He was an ephor, one of the five officials elected each year to watch over the Spartan kings.', 'He was one of the Seven Sages, and the saying “Know yourself” is sometimes said to be his.', 'A story says he died of joy when his son won the boxing at Olympia.'],
    look: { dress: 'himation', drape: '#a8322a', hair: 'long', hc: '#d8d4cc', beard: 2, old: 1, item: 'wreath' } },
  { id: 'polycrates', n: 'Polycrates', l: 'Πολυκράτης', d: 'ruled about 538–522 BC', from: 'the island of Samos', r: 'tyrant of Samos',
    k: ['He built a great navy and made Samos the strongest sea power in the Aegean.', 'Under him Samos gained a water tunnel through a mountain, a huge temple of Hera and a great harbour wall.', 'Herodotus says he threw his favourite ring into the sea to avoid too much good luck, but it came back inside a fish.'],
    look: { dress: 'royal', cloth: '#2a4a7a', hair: 'curly', hc: '#2a1a10', beard: 1, head: 'diadem', item: 'ship' } },
  { id: 'anaximenes', n: 'Anaximenes', l: 'Ἀναξιμένης', d: 'about 586–526 BC', from: 'Miletus, in Ionia', r: 'philosopher',
    k: ['He was a pupil or friend of Anaximander.', 'He thought everything was made of air: thinned out it becomes fire, and squeezed it becomes wind, cloud, water, earth and stone.', 'He thought the earth was flat and floated on air.'],
    look: { dress: 'himation', drape: '#8aa8c8', hair: 'short', hc: '#8a8478', beard: 2, item: 'wave' } },
  { id: 'xenophanes', n: 'Xenophanes', l: 'Ξενοφάνης', d: 'about 570–475 BC', from: 'Colophon, in Ionia', r: 'poet and philosopher',
    k: ['He criticised Homer and Hesiod for showing the gods stealing and lying.', 'He said that if horses could draw, they would draw their gods looking like horses.', 'He noticed fossil sea creatures in rocks far inland and decided the land had once been under the sea.'],
    look: { dress: 'himation', drape: '#b8a888', hair: 'long', hc: '#d8d4cc', beard: 2, old: 1, item: 'horse' } },
  { id: 'zeno-elea', n: 'Zeno of Elea', l: 'Ζήνων ὁ Ἐλεάτης', d: 'about 490–430 BC', from: 'Elea, in southern Italy', r: 'philosopher',
    k: ['He was a pupil of Parmenides.', 'He invented puzzles called paradoxes, such as the one where swift Achilles can never catch a tortoise.', 'Another says a flying arrow is really standing still at every moment, so how can it move?'],
    look: { dress: 'himation', drape: '#9a8a6a', hair: 'short', hc: '#3a2414', beard: 1, item: 'turtle' } },
  { id: 'leucippus', n: 'Leucippus', l: 'Λεύκιππος', d: '5th century BC', from: 'perhaps Miletus or Abdera', r: 'philosopher',
    k: ['He was the first to say that everything is made of tiny pieces that cannot be cut, called atoms.', 'His pupil Democritus made the idea famous.', 'Only one sentence of his survives: “Nothing happens at random, but everything for a reason and by necessity.”'],
    look: { dress: 'himation', drape: '#7a8a9a', hair: 'curly', hc: '#4a3a2a', beard: 2, item: 'question' } },
  { id: 'hecataeus', n: 'Hecataeus', l: 'Ἑκαταῖος', d: 'about 550–476 BC', from: 'Miletus, in Ionia', r: 'geographer and historian',
    k: ['He improved Anaximander’s map of the world and wrote a guide called “Journey round the World”.', 'He began another book: “The stories of the Greeks are many and, in my view, ridiculous.”', 'Herodotus says he warned the Ionians not to rebel against Persia.'],
    look: { dress: 'himation', drape: '#c8a85a', hair: 'short', hc: '#8a8478', beard: 2, item: 'scroll' } },
  { id: 'eupalinos', n: 'Eupalinos', l: 'Εὐπαλῖνος', d: '6th century BC', from: 'Megara', r: 'engineer',
    k: ['He dug a tunnel more than a kilometre long through a mountain on Samos to bring water to the city.', 'Two teams dug from opposite ends and met in the middle, only a little out of line.', 'Herodotus praised it, and visitors can still walk inside it today.'],
    look: { dress: 'tunic', cloth: '#8a6a4a', hair: 'short', hc: '#3a2414', beard: 1, item: 'pickaxe' } },
  { id: 'phrynichus', n: 'Phrynichus', l: 'Φρύνιχος', d: 'active about 510–476 BC', from: 'Athens', r: 'tragic playwright',
    k: ['He is said to have been the first to bring female characters onto the stage, played by men in masks.', 'His play “The Capture of Miletus” made the audience weep, so the Athenians fined him and banned it.', 'Themistocles paid for one of his plays, about the victory at Salamis.'],
    look: { dress: 'himation', drape: '#6a4a8a', hair: 'curly', hc: '#2a1a10', beard: 1, item: 'scroll' } },
  { id: 'hippias', n: 'Hippias', l: 'Ἱππίας', d: 'ruled 527–510 BC', from: 'Athens', r: 'tyrant of Athens',
    k: ['He was the son of Peisistratus and ruled Athens after him.', 'After his brother Hipparchus was murdered in 514 BC he became harsh, and he was driven out with Spartan help in 510 BC.', 'As an old man he guided the Persians to Marathon, where Herodotus says he sneezed and lost a tooth in the sand.'],
    look: { dress: 'royal', cloth: '#5a3a2a', hair: 'curly', hc: '#d8d4cc', beard: 2, old: 1, head: 'diadem', item: 'coins' } },
  { id: 'eurybiades', n: 'Eurybiades', l: 'Εὐρυβιάδης', d: 'commanded in 480 BC', from: 'Sparta', r: 'admiral',
    k: ['He commanded the Greek fleet against the Persians at Artemisium and Salamis.', 'Plutarch says that in an argument he raised his staff to Themistocles, who replied: “Strike, but listen!”', 'He listened, and agreed to fight at Salamis, where the Greeks won.'],
    look: { dress: 'hoplite', cloth: '#a8322a', hair: 'long', hc: '#3a2414', beard: 2, item: 'trireme' } },
  { id: 'ephialtes', n: 'Ephialtes', l: 'Ἐφιάλτης', d: 'died 461 BC', from: 'Athens', r: 'statesman',
    k: ['In 462 BC he took most of the powers of the Areopagus, an old council of ex-officials, and gave them to the people.', 'This made Athens much more of a democracy.', 'He was murdered the next year, and his ally Pericles carried on his work. (He is not the Ephialtes who betrayed Thermopylae.)'],
    look: { dress: 'himation', drape: '#4a6a4a', hair: 'short', hc: '#2a1a10', beard: 1, item: 'scales' } },
  { id: 'cleon', n: 'Cleon', l: 'Κλέων', d: 'died 422 BC', from: 'Athens', r: 'politician and general',
    k: ['His family owned a leather tannery, and he was a loud, forceful speaker in the Assembly.', 'In 425 BC he captured Spartan soldiers on the island of Sphacteria, which amazed Greece.', 'Aristophanes mocked him in comedies, and he was killed at Amphipolis in the same battle as the Spartan Brasidas.'],
    look: { dress: 'himation', drape: '#8a5a2a', hair: 'curly', hc: '#2a1a10', beard: 1, item: 'coins' } },
  { id: 'nicias', n: 'Nicias', l: 'Νικίας', d: 'about 470–413 BC', from: 'Athens', r: 'general',
    k: ['He made a peace with Sparta in 421 BC that is named after him.', 'He argued against sending a great fleet to Sicily, but was made one of its commanders.', 'In 413 BC an eclipse of the moon made him delay the retreat, and the army was trapped and destroyed.'],
    look: { dress: 'hoplite', cloth: '#5a6a8a', hair: 'short', hc: '#8a8478', beard: 2, head: 'helmG', crest: '#2a2a2a', item: 'moon' } },
  { id: 'thrasybulus', n: 'Thrasybulus', l: 'Θρασύβουλος', d: 'died 388 BC', from: 'Athens', r: 'general and democrat',
    k: ['When the Thirty Tyrants ruled Athens, he seized the fort of Phyle with about seventy men.', 'His growing army won back Athens and brought back democracy in 403 BC.', 'He made the Athenians swear not to take revenge on their old enemies, one of the first amnesties in history.'],
    look: { dress: 'hoplite', cloth: '#3a5a7a', hair: 'curly', hc: '#3a2414', beard: 1, head: 'helmG', crest: '#a8322a', item: 'aspis' } },
  { id: 'hippodamus', n: 'Hippodamus', l: 'Ἱππόδαμος', d: '5th century BC', from: 'Miletus, in Ionia', r: 'town planner',
    k: ['He is famous for planning towns with straight streets crossing at right angles, like a grid.', 'He laid out Piraeus, the port of Athens.', 'Aristotle says he wore long hair, expensive jewellery and the same cheap warm cloak in summer and winter.'],
    look: { dress: 'himation', drape: '#3a3a3a', hair: 'long', hc: '#5a3a1a', beard: 1, item: 'road' } },
  { id: 'callicrates', n: 'Callicrates', l: 'Καλλικράτης', d: '5th century BC', from: 'Athens', r: 'architect',
    k: ['With Ictinus he designed the Parthenon on the Acropolis.', 'He also designed the little temple of Athena Nike, Athena of Victory.', 'He worked on the Long Walls that joined Athens to its port.'],
    look: { dress: 'himation', drape: '#d8c8a0', hair: 'short', hc: '#3a2414', beard: 1, item: 'temple' } },
  { id: 'polygnotus', n: 'Polygnotus', l: 'Πολύγνωτος', d: 'active about 475–447 BC', from: 'the island of Thasos', r: 'painter',
    k: ['He painted the walls of the Painted Stoa in Athens, including the fall of Troy.', 'The Stoics, who met in that stoa, took their name from it.', 'Pliny says he was the first to paint people with open mouths and showing feeling, and Athens made him a citizen.'],
    look: { dress: 'chiton', cloth: '#efe6d2', drape: '#c86a2a', hair: 'curly', hc: '#3a2414', beard: 1, item: 'tablet' } },
  { id: 'meton', n: 'Meton', l: 'Μέτων', d: '5th century BC', from: 'Athens', r: 'astronomer',
    k: ['He worked out that 19 years contain almost exactly 235 months of the moon.', 'This “Metonic cycle” is still used to fix the date of Easter.', 'Aristophanes put him in a comedy, measuring the sky with a ruler.'],
    look: { dress: 'himation', drape: '#2a3a6a', hair: 'short', hc: '#8a8478', beard: 2, item: 'moon' } },
  { id: 'antisthenes', n: 'Antisthenes', l: 'Ἀντισθένης', d: 'about 445–365 BC', from: 'Athens', r: 'philosopher',
    k: ['He was a keen follower of Socrates and walked about seven kilometres each day from Piraeus to hear him.', 'He taught that goodness is all you need to be happy.', 'He is often called the founder of the Cynics, the philosophers of the simple life.'],
    look: { dress: 'himation', drape: '#7a6a5a', hair: 'curly', hc: '#8a8478', beard: 2, item: 'bowl' } },
  { id: 'aristippus', n: 'Aristippus', l: 'Ἀρίστιππος', d: 'about 435–356 BC', from: 'Cyrene, in North Africa', r: 'philosopher',
    k: ['He was a pupil of Socrates, and taught that pleasure was the aim of life.', 'Diogenes, washing lentils, told him that if he lived on lentils he would not need to flatter kings; he replied that if Diogenes knew how to talk to kings, he would not be washing lentils.', 'Shipwrecked on Rhodes, he saw geometry drawn in the sand and said: “There are signs of people here.”'],
    look: { dress: 'himation', drape: '#8a2a5a', hair: 'curly', hc: '#3a2414', beard: 1, item: 'ship' } },
  { id: 'archytas', n: 'Archytas', l: 'Ἀρχύτας', d: 'about 428–347 BC', from: 'Tarentum, in southern Italy', r: 'mathematician and general',
    k: ['He was elected general of his city seven times and was never defeated.', 'He was a friend of Plato and sent a ship to rescue him from the tyrant of Syracuse.', 'He was said to have made a wooden dove that flew, and Aristotle says he invented the baby’s rattle.'],
    look: { dress: 'himation', drape: '#5a7a5a', hair: 'short', hc: '#4a3a2a', beard: 2, item: 'bird' } },
  { id: 'dionysius-i', n: 'Dionysius I', l: 'Διονύσιος', d: 'about 432–367 BC', from: 'Syracuse, in Sicily', r: 'tyrant of Syracuse',
    k: ['His engineers are said to have invented the catapult in 399 BC.', 'Cicero tells how he let the courtier Damocles try being ruler, with a sword hung by a single hair above his head.', 'He wrote plays, and one won a prize at Athens just before he died.'],
    look: { dress: 'royal', cloth: '#5a1a3a', hair: 'short', hc: '#2a1a10', beard: 2, head: 'diadem', item: 'sword' } },
  { id: 'timoleon', n: 'Timoleon', l: 'Τιμολέων', d: 'about 411–337 BC', from: 'Corinth', r: 'general',
    k: ['Corinth sent him in 344 BC to help Syracuse, which was ruled by tyrants and threatened by Carthage.', 'He drove out the tyrants and beat a Carthaginian army at the River Crimisus.', 'Then he gave up power and lived quietly; when he went blind, the Syracusans still brought him to their assemblies.'],
    look: { dress: 'hoplite', cloth: '#5a5a7a', hair: 'short', hc: '#d8d4cc', beard: 2, old: 1, item: 'sword' } },
  { id: 'gelon', n: 'Gelon', l: 'Γέλων', d: 'ruled Syracuse about 485–478 BC', from: 'Gela, in Sicily', r: 'tyrant of Syracuse',
    k: ['He won the chariot race at Olympia in 488 BC.', 'Herodotus says he offered to help the Greeks against Xerxes if he could be commander, and was turned down.', 'He beat a huge Carthaginian army at Himera in 480 BC, said to be on the same day as Salamis.'],
    look: { dress: 'royal', cloth: '#7a4a1a', hair: 'curly', hc: '#2a1a10', beard: 2, head: 'diadem', item: 'chariot' } },
  { id: 'hieron-ii', n: 'Hieron II', l: 'Ἱέρων', d: 'ruled about 270–215 BC', from: 'Syracuse, in Sicily', r: 'king of Syracuse',
    k: ['He was a friend of Archimedes, and asked him to find out if a new crown was pure gold.', 'He had a giant ship called the Syracusia built, then gave it to the king of Egypt.', 'He stayed a loyal friend of Rome for nearly fifty years.'],
    look: { dress: 'royal', cloth: '#8a1a2a', hair: 'short', hc: '#d8d4cc', beard: 0, old: 1, head: 'diadem', item: 'crown' } },
  { id: 'philopoemen', n: 'Philopoemen', l: 'Φιλοποίμην', d: '253–183 BC', from: 'Megalopolis, in Arcadia', r: 'general',
    k: ['He led the Achaean League, an alliance of Greek cities, eight times.', 'Visiting a house in plain clothes, he was mistaken for a servant and cheerfully chopped the firewood.', 'Plutarch says a Roman called him “the last of the Greeks”.'],
    look: { dress: 'hoplite', cloth: '#6a5a3a', hair: 'short', hc: '#5a4a3a', beard: 1, item: 'spear' } },
  { id: 'aratus', n: 'Aratus', l: 'Ἄρατος', d: 'about 315–240 BC', from: 'Soli, in Cilicia', r: 'poet',
    k: ['He wrote a poem called “Phaenomena” about the constellations and weather signs.', 'Cicero translated it into Latin, and it was read for centuries.', 'St Paul quotes a line from it in a speech at Athens: “For we are also his offspring.”'],
    look: { dress: 'himation', drape: '#2a3a6a', hair: 'short', hc: '#4a3a2a', beard: 2, item: 'star' } },
  { id: 'cleomenes', n: 'Cleomenes I', l: 'Κλεομένης', d: 'ruled about 520–490 BC', from: 'Sparta', r: 'king of Sparta',
    k: ['He was the father of Gorgo, who later married Leonidas.', 'He helped drive the tyrant Hippias out of Athens in 510 BC.', 'Herodotus says Gorgo, aged eight or nine, warned him not to take a bribe from a visitor, and he listened.'],
    look: { dress: 'hoplite', cloth: '#a8322a', hair: 'long', hc: '#3a2414', beard: 2, head: 'helmG', crest: '#a8322a', item: 'spear' } },
  { id: 'antigonus', n: 'Antigonus the One-Eyed', l: 'Ἀντίγονος', d: 'about 382–301 BC', from: 'Macedonia', r: 'general and king',
    k: ['He had lost an eye, perhaps in battle, and was one of Alexander’s generals.', 'After Alexander died he ruled much of Asia, and in 306 BC he took the title of king.', 'He was killed at the battle of Ipsus at over eighty years old.'],
    look: { dress: 'armour', cloth: '#6a5a4a', hair: 'short', hc: '#d8d4cc', beard: 2, old: 1, head: 'diadem', item: 'eye' } },
  { id: 'demetrius', n: 'Demetrius the Besieger', l: 'Δημήτριος Πολιορκητής', d: '337–283 BC', from: 'Macedonia', r: 'king',
    k: ['He was the son of Antigonus the One-Eyed.', 'In 305–304 BC he besieged Rhodes with a giant siege tower nine storeys high, but failed.', 'The Rhodians sold the machines he left behind and used the money to build the Colossus.'],
    look: { dress: 'armour', cloth: '#7a2a2a', hair: 'curly', hc: '#c8a050', beard: 0, head: 'diadem', item: 'wall' } },
  { id: 'seleucus', n: 'Seleucus I', l: 'Σέλευκος', d: 'about 358–281 BC', from: 'Macedonia', r: 'king',
    k: ['He was one of Alexander’s officers and founded a huge kingdom stretching from Syria to Afghanistan.', 'He gave land in India to the Indian king Chandragupta in exchange for 500 war elephants.', 'He founded the city of Antioch in Syria.'],
    look: { dress: 'armour', cloth: '#4a4a6a', hair: 'curly', hc: '#5a4a3a', beard: 0, head: 'diadem', item: 'crown' } },
  { id: 'ptolemy-ii', n: 'Ptolemy II', l: 'Πτολεμαῖος', d: '308–246 BC', from: 'the island of Kos', r: 'king of Egypt',
    k: ['He made the Library and the Museum of Alexandria grow into the greatest centre of learning in the world.', 'The Pharos lighthouse was finished in his reign.', 'Tradition says the Hebrew Bible was first translated into Greek for him.'],
    look: { dress: 'royal', cloth: '#1a4a7a', hair: 'curly', hc: '#3a2414', beard: 0, head: 'diadem', item: 'scroll' } },
  { id: 'berenice-ii', n: 'Berenice II', l: 'Βερενίκη', d: 'about 267–221 BC', from: 'Cyrene, in North Africa', r: 'queen of Egypt',
    k: ['She promised a lock of her hair to the gods if her husband came home safe from war.', 'When the hair vanished from the temple, an astronomer said it had become stars: the constellation Coma Berenices, “Berenice’s Hair”.', 'Callimachus wrote a poem about it, and Catullus put it into Latin.'],
    look: { dress: 'peplos', cloth: '#6a2a7a', drape: '#f2c14e', hair: 'long', hc: '#a85a1a', f: 1, head: 'diadem', item: 'star' } },
  { id: 'eumenes-ii', n: 'Eumenes II', l: 'Εὐμένης', d: 'ruled 197–159 BC', from: 'Pergamon, in Asia Minor', r: 'king of Pergamon',
    k: ['He built up a great library at Pergamon to rival Alexandria.', 'A story says Egypt stopped sending papyrus, so Pergamon developed writing on animal skin; our word “parchment” comes from Pergamon.', 'The Great Altar of Pergamon, now in a museum in Berlin, was built in his reign.'],
    look: { dress: 'royal', cloth: '#2a5a3a', hair: 'short', hc: '#4a3a2a', beard: 0, head: 'diadem', item: 'scroll' } },
  { id: 'theocritus', n: 'Theocritus', l: 'Θεόκριτος', d: 'about 300–260 BC', from: 'Syracuse, in Sicily', r: 'poet',
    k: ['He invented pastoral poetry: poems about shepherds singing in the countryside.', 'His poems are called “Idylls”, which means “little pictures”.', 'Virgil copied his style in the Eclogues.'],
    look: { dress: 'tunic', cloth: '#7a8a4a', hair: 'curly', hc: '#3a2414', beard: 1, item: 'tree' } },
  { id: 'apollonius-perga', n: 'Apollonius of Perga', l: 'Ἀπολλώνιος', d: 'about 240–190 BC', from: 'Perga, in Asia Minor', r: 'mathematician',
    k: ['He was known as “the Great Geometer”.', 'He wrote eight books on the curves you get by slicing a cone, and gave them their names: ellipse, parabola and hyperbola.', 'Centuries later Kepler showed that planets travel in ellipses.'],
    look: { dress: 'himation', drape: '#5a5a8a', hair: 'short', hc: '#8a8478', beard: 2, item: 'scroll' } },
  { id: 'aristarchus-samothrace', n: 'Aristarchus of Samothrace', l: 'Ἀρίσταρχος', d: 'about 216–144 BC', from: 'the island of Samothrace', r: 'scholar and librarian',
    k: ['He was head of the Library of Alexandria.', 'He made careful editions of Homer, marking lines he doubted with a sign called an obelus.', 'He was so strict that in English an “aristarch” means a severe critic.'],
    look: { dress: 'himation', drape: '#4a5a6a', hair: 'short', hc: '#d8d4cc', beard: 2, old: 1, item: 'book' } },
  { id: 'dionysius-thrax', n: 'Dionysius Thrax', l: 'Διονύσιος ὁ Θρᾷξ', d: 'about 170–90 BC', from: 'Alexandria (his family came from Thrace)', r: 'grammarian',
    k: ['He wrote “The Art of Grammar”, the first Greek grammar book that survives.', 'He sorted words into eight parts of speech, such as noun, verb, pronoun and preposition.', 'His book was used in schools for well over a thousand years, and Latin grammars followed it.'],
    look: { dress: 'himation', drape: '#7a5a3a', hair: 'short', hc: '#3a2414', beard: 1, item: 'book' } },
  { id: 'diophantus', n: 'Diophantus', l: 'Διόφαντος', d: 'probably 3rd century AD', from: 'Alexandria', r: 'mathematician',
    k: ['He is called “the father of algebra” and wrote a book of number problems called “Arithmetica”.', 'A puzzle about his life says his boyhood lasted a sixth of it, and the answer is that he lived to 84.', 'Fermat scribbled his famous “last theorem” in the margin of a copy of his book.'],
    look: { dress: 'himation', drape: '#3a6a6a', hair: 'short', hc: '#8a8478', beard: 2, item: 'question' } },
  { id: 'posidonius', n: 'Posidonius', l: 'Ποσειδώνιος', d: 'about 135–51 BC', from: 'Apamea, in Syria', r: 'philosopher and scientist',
    k: ['He ran a famous school on Rhodes, where Cicero studied and Pompey came to visit.', 'He tried to measure the size of the Earth.', 'He showed that the tides are linked to the moon.'],
    look: { dress: 'himation', drape: '#2a5a7a', hair: 'short', hc: '#d8d4cc', beard: 2, old: 1, item: 'wave' } },
  { id: 'chrysippus', n: 'Chrysippus', l: 'Χρύσιππος', d: 'about 279–206 BC', from: 'Soli, in Cilicia', r: 'Stoic philosopher',
    k: ['He was the third head of the Stoic school in Athens, and is said to have written over 700 books.', 'People said: “Without Chrysippus, there would be no Stoa.”', 'A story says he died laughing after seeing a donkey eat his figs.'],
    look: { dress: 'himation', drape: '#8a7a5a', hair: 'short', hc: '#8a8478', beard: 2, old: 1, item: 'scroll' } },
  { id: 'cleanthes', n: 'Cleanthes', l: 'Κλεάνθης', d: 'about 330–230 BC', from: 'Assos, in Asia Minor', r: 'Stoic philosopher',
    k: ['He was once a boxer, and came to Athens with almost no money.', 'He drew water from wells at night for gardeners so he could study by day, and was nicknamed “the Well-drawer”.', 'He became the second head of the Stoics, and his Hymn to Zeus survives.'],
    look: { dress: 'tunic', cloth: '#6a5a4a', hair: 'short', hc: '#5a4a3a', beard: 2, item: 'water' } },
  { id: 'carneades', n: 'Carneades', l: 'Καρνεάδης', d: '214–129 BC', from: 'Cyrene, in North Africa', r: 'philosopher',
    k: ['He was head of Plato’s Academy in Athens.', 'In 155 BC he came to Rome as an ambassador and gave a speech for justice one day and against it the next.', 'Cato the Elder was so alarmed that he had the visitors sent home as quickly as possible.'],
    look: { dress: 'himation', drape: '#6a6a4a', hair: 'short', hc: '#d8d4cc', beard: 2, old: 1, item: 'scales' } },
  { id: 'crates', n: 'Crates of Thebes', l: 'Κράτης', d: 'about 365–285 BC', from: 'Thebes', r: 'Cynic philosopher',
    k: ['He gave away a large fortune to live simply as a Cynic.', 'He was so kind and wise that he was nicknamed “the Door-opener”, because people let him in to settle family quarrels.', 'He married the philosopher Hipparchia and taught Zeno, who founded the Stoics.'],
    look: { dress: 'tunic', cloth: '#7a6a5a', hair: 'curly', hc: '#5a4a3a', beard: 2, item: 'key' } },
  { id: 'plotinus', n: 'Plotinus', l: 'Πλωτῖνος', d: 'about 204–270 AD', from: 'Egypt', r: 'philosopher',
    k: ['He taught in Rome and built a new philosophy from the ideas of Plato.', 'His pupil Porphyry says he would not let anyone paint his portrait.', 'He asked the emperor Gallienus to found a city of philosophers called Platonopolis, but it was never built.'],
    look: { dress: 'himation', drape: '#d8d0b8', hair: 'bald', hc: '#8a8478', beard: 2, old: 1, item: 'sun' } },
  { id: 'john-chrysostom', n: 'John Chrysostom', l: 'Ἰωάννης ὁ Χρυσόστομος', d: 'about 347–407 AD', from: 'Antioch, in Syria', r: 'archbishop and preacher',
    k: ['He was such a fine speaker that he was nicknamed “Chrysostom”, “golden-mouthed”.', 'He became archbishop of Constantinople and spoke out against the rich, even the empress.', 'He was sent into exile and died there; he is honoured as a saint.'],
    look: { dress: 'himation', drape: '#e8dcc0', hair: 'bald', hc: '#8a8478', beard: 2, old: 1, item: 'gold' } },
  { id: 'herodes-atticus', n: 'Herodes Atticus', l: 'Ἡρώδης Ἀττικός', d: 'about 101–177 AD', from: 'Marathon, near Athens', r: 'speaker and builder',
    k: ['He was one of the richest men in the Roman Empire and taught Greek speaking to the young Marcus Aurelius.', 'He rebuilt the stadium at Athens in marble.', 'The theatre he built below the Acropolis, the Odeon of Herodes Atticus, is still used for concerts.'],
    look: { dress: 'himation', drape: '#c8b48a', hair: 'curly', hc: '#3a2414', beard: 2, item: 'column' } },
  { id: 'coroebus', n: 'Coroebus', l: 'Κόροιβος', d: 'won in 776 BC', from: 'Elis, near Olympia', r: 'the first Olympic champion',
    k: ['He won the sprint, the stadion, at the first Olympic Games on record, in 776 BC.', 'The race was one length of the stadium, about 192 metres.', 'Ancient writers say he was a cook.'],
    look: { dress: 'tunic', cloth: '#e8e0cc', hair: 'short', hc: '#3a2414', beard: 1, head: 'laurel', item: 'runner' } },
  { id: 'leonidas-rhodes', n: 'Leonidas of Rhodes', l: 'Λεωνίδας ὁ Ῥόδιος', d: 'won 164–152 BC', from: 'the island of Rhodes', r: 'Olympic runner',
    k: ['He won three running races at four Olympic Games in a row: twelve Olympic crowns in all.', 'His races were the short sprint, the double sprint and the race in armour.', 'His record for individual Olympic wins was not beaten for over 2,000 years, until the swimmer Michael Phelps in 2016.'],
    look: { dress: 'tunic', cloth: '#e8e0cc', hair: 'short', hc: '#2a1a10', beard: 0, head: 'laurel', item: 'runner' } },
  { id: 'theagenes', n: 'Theagenes', l: 'Θεαγένης', d: 'won at Olympia in 480 BC', from: 'the island of Thasos', r: 'boxer and wrestler',
    k: ['He won boxing and the all-in fighting called pankration at the great games.', 'Pausanias says he won 1,400 crowns in his career.', 'A story says his statue fell on a man who was whipping it, was thrown into the sea, and was fished out again when the crops failed.'],
    look: { dress: 'tunic', cloth: '#c8a878', hair: 'short', hc: '#2a1a10', beard: 1, head: 'laurel', item: 'athlete' } },
  { id: 'phayllus', n: 'Phayllus', l: 'Φάϋλλος', d: 'early 5th century BC', from: 'Croton, in southern Italy', r: 'athlete and captain',
    k: ['He won three times at the Pythian Games at Delphi.', 'Herodotus says he sailed his own ship to fight at Salamis in 480 BC, the only Greek from Italy who came.', 'Later Greeks told a legend that he long-jumped over fifty feet.'],
    look: { dress: 'tunic', cloth: '#d8c8a8', hair: 'curly', hc: '#3a2414', beard: 1, item: 'ship' } },
  { id: 'glaucus', n: 'Glaucus of Chios', l: 'Γλαῦκος', d: '6th century BC', from: 'the island of Chios', r: 'metalworker',
    k: ['Herodotus says he was the first person to find out how to weld iron.', 'He made a famous iron stand for a great silver bowl given to Delphi by the king of Lydia.', 'Visitors to Delphi admired the stand for hundreds of years.'],
    look: { dress: 'tunic', cloth: '#6a5a4a', hair: 'short', hc: '#2a1a10', beard: 2, item: 'anvil' } },
  { id: 'arion', n: 'Arion', l: 'Ἀρίων', d: 'about 7th century BC', from: 'Methymna, on Lesbos', r: 'singer',
    k: ['He was the most famous singer to the lyre of his day, and lived at the court of Periander of Corinth.', 'Herodotus says sailors robbed him at sea, so he sang one last song and leapt overboard.', 'A dolphin carried him safely to land.'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#2a6a9a', hair: 'long', hc: '#c8a050', beard: 0, head: 'laurel', item: 'dolphin' } },
  { id: 'hippocleides', n: 'Hippocleides', l: 'Ἱπποκλείδης', d: '6th century BC', from: 'Athens', r: 'nobleman',
    k: ['He was the favourite suitor to marry Agariste, daughter of the ruler of Sicyon.', 'At the feast he danced on a table, standing on his head and waving his legs about.', 'Told he had danced away his marriage, he answered: “Hippocleides doesn’t care!”, which became a Greek saying.'],
    look: { dress: 'chiton', cloth: '#f2ead6', drape: '#c8322a', hair: 'curly', hc: '#5a3a1a', beard: 0, item: 'lyre' } },
  { id: 'erinna', n: 'Erinna', l: 'Ἤριννα', d: 'probably 4th century BC', from: 'probably the island of Telos', r: 'poet',
    k: ['Her poem “The Distaff” remembers her childhood games with her friend Baucis, who died young.', 'It was about 300 lines long, and ancient critics compared it to Homer.', 'She is said to have died at only nineteen.'],
    look: { dress: 'peplos', cloth: '#7a6a9a', drape: '#efe6d2', hair: 'long', hc: '#3a2414', f: 1, item: 'scroll' } },
  { id: 'nossis', n: 'Nossis', l: 'Νοσσίς', d: 'about 300 BC', from: 'Locri, in southern Italy', r: 'poet',
    k: ['She saw herself as following in the footsteps of Sappho.', 'She wrote short poems about women’s gifts to the goddess Hera and portraits of her friends.', 'One poem begins: “Nothing is sweeter than love.”'],
    look: { dress: 'chiton', cloth: '#fbf6ea', drape: '#c86a8a', hair: 'bun', hc: '#2a1a10', f: 1, item: 'rose' } },
  { id: 'agnodice', n: 'Agnodice', l: 'Ἀγνοδίκη', d: 'perhaps 4th century BC', from: 'Athens', r: 'doctor (in legend)',
    k: ['The Roman writer Hyginus tells how she dressed as a man to study medicine, which women were not allowed to do.', 'She became a doctor and was popular with the women of Athens.', 'When she was put on trial, the women defended her and the law was changed. Her story may be a legend.'],
    look: { dress: 'chiton', cloth: '#e8e0cc', drape: '#5a7a5a', hair: 'short', hc: '#3a2414', f: 1, item: 'bowl' } },
  { id: 'archidamia', n: 'Archidamia', l: 'Ἀρχιδαμία', d: '3rd century BC', from: 'Sparta', r: 'Spartan queen-mother',
    k: ['When Pyrrhus attacked Sparta in 272 BC, the Spartans planned to send the women away to Crete.', 'Plutarch says she marched into the council with a sword and refused to go.', 'The women stayed and helped dig a great trench to defend the city.'],
    look: { dress: 'peplos', cloth: '#a8322a', drape: '#efe6d2', hair: 'bun', hc: '#d8d4cc', f: 1, old: 1, item: 'sword' } },
  { id: 'arete', n: 'Arete of Cyrene', l: 'Ἀρήτη', d: '4th century BC', from: 'Cyrene, in North Africa', r: 'philosopher',
    k: ['She was the daughter of the philosopher Aristippus.', 'She led his school after him.', 'She taught her own son, who was nicknamed “Mother-taught”.'],
    look: { dress: 'chiton', cloth: '#efe6d2', drape: '#8a2a5a', hair: 'bun', hc: '#2a1a10', f: 1, item: 'scroll' } },
  { id: 'chares', n: 'Chares of Lindos', l: 'Χάρης', d: 'about 300 BC', from: 'Lindos, on Rhodes', r: 'sculptor',
    k: ['He was a pupil of the sculptor Lysippus.', 'He made the Colossus of Rhodes, a bronze statue of the sun god Helios over 30 metres tall.', 'It took about twelve years to build and was one of the Seven Wonders of the World.'],
    look: { dress: 'tunic', cloth: '#8a6a4a', hair: 'curly', hc: '#3a2414', beard: 2, item: 'sun' } },
  { id: 'scopas', n: 'Scopas', l: 'Σκόπας', d: '4th century BC', from: 'the island of Paros', r: 'sculptor and architect',
    k: ['His statues were famous for showing strong feelings on their faces.', 'He carved part of the Mausoleum at Halicarnassus, one of the Seven Wonders of the World.', 'He designed the temple of Athena Alea at Tegea.'],
    look: { dress: 'tunic', cloth: '#a8a8a0', hair: 'curly', hc: '#4a3a2a', beard: 2, item: 'hammer' } },
  { id: 'exekias', n: 'Exekias', l: 'Ἐξηκίας', d: 'active about 550–525 BC', from: 'Athens', r: 'potter and vase-painter',
    k: ['He was one of the greatest painters of black-figure vases, and signed his work.', 'One of his cups shows the god Dionysus sailing on a ship with vines and dolphins.', 'His most famous vase shows Achilles and Ajax playing a board game during the Trojan War.'],
    look: { dress: 'tunic', cloth: '#a8582a', hair: 'short', hc: '#2a1a10', beard: 2, item: 'dice' } },
  { id: 'euphronios', n: 'Euphronios', l: 'Εὐφρόνιος', d: 'active about 520–470 BC', from: 'Athens', r: 'vase-painter and potter',
    k: ['He was a pioneer of red-figure painting, where the figures are left in the red clay colour.', 'His most famous vase shows Sleep and Death carrying away the body of the hero Sarpedon.', 'That vase was in a New York museum until it was returned to Italy in 2008.'],
    look: { dress: 'tunic', cloth: '#c8582a', hair: 'curly', hc: '#2a1a10', beard: 1, item: 'jar' } },
  { id: 'sostratus', n: 'Sostratus of Cnidus', l: 'Σώστρατος', d: '3rd century BC', from: 'Cnidus, in Asia Minor', r: 'architect',
    k: ['He designed the Pharos, the great lighthouse of Alexandria.', 'Lucian says he carved his own name in the stone, then covered it with plaster bearing the king’s name.', 'When the plaster wore away over the years, his name appeared.'],
    look: { dress: 'himation', drape: '#c8b48a', hair: 'short', hc: '#5a4a3a', beard: 2, item: 'fire' } },
  { id: 'dioscorides', n: 'Dioscorides', l: 'Διοσκουρίδης', d: 'about 40–90 AD', from: 'Anazarbus, in Cilicia', r: 'doctor and botanist',
    k: ['He was a doctor with the Roman army in the time of Nero.', 'He wrote a book describing about 600 plants used as medicines.', 'It was copied and used by doctors for about 1,500 years.'],
    look: { dress: 'tunic', cloth: '#5a7a4a', hair: 'short', hc: '#3a2414', beard: 2, item: 'leaf' } },
  { id: 'parmenion', n: 'Parmenion', l: 'Παρμενίων', d: 'about 400–330 BC', from: 'Macedonia', r: 'general',
    k: ['He was the best general of Philip II, and then Alexander’s second-in-command.', 'Plutarch says Philip joked that the Athenians found ten generals every year, but he had found only one: Parmenion.', 'He commanded the left wing in Alexander’s great battles against Persia.'],
    look: { dress: 'armour', cloth: '#6a5a4a', hair: 'short', hc: '#d8d4cc', beard: 2, old: 1, head: 'helmG', crest: '#f2ead6', item: 'helmet' } },
  { id: 'hephaestion', n: 'Hephaestion', l: 'Ἡφαιστίων', d: 'about 356–324 BC', from: 'Pella, in Macedonia', r: 'general',
    k: ['He was Alexander the Great’s closest friend from childhood.', 'When the Persian queen mother mistook him for Alexander and bowed to him, Alexander said: “He too is Alexander.”', 'Alexander was heartbroken when he died, and held enormous funeral games.'],
    look: { dress: 'armour', cloth: '#7a2a2a', hair: 'wavy', hc: '#5a3a1a', beard: 0, item: 'standard' } },
  { id: 'nearchus', n: 'Nearchus', l: 'Νέαρχος', d: 'about 360–300 BC', from: 'Crete', r: 'admiral and explorer',
    k: ['He was Alexander’s admiral, and in 325 BC sailed the fleet from the River Indus to the Persian Gulf.', 'He kept a record of the voyage, which Arrian used for his book on India.', 'When the sailors met whales, they scared them off by blowing trumpets and shouting.'],
    look: { dress: 'tunic', cloth: '#2a4a7a', hair: 'curly', hc: '#2a1a10', beard: 2, item: 'ship' } },
  { id: 'pelopidas', n: 'Pelopidas', l: 'Πελοπίδας', d: 'died 364 BC', from: 'Thebes', r: 'general',
    k: ['In 379 BC he and his friends slipped into Thebes in disguise and freed it from a Spartan garrison.', 'He led the Sacred Band, an elite troop of 300 soldiers, and was Epaminondas’ great friend.', 'He was killed leading a charge at Cynoscephalae in Thessaly.'],
    look: { dress: 'hoplite', cloth: '#3a4a6a', hair: 'curly', hc: '#3a2414', beard: 1, head: 'helmG', crest: '#2a2a2a', item: 'aspis' } },
  { id: 'lysias', n: 'Lysias', l: 'Λυσίας', d: 'about 445–380 BC', from: 'Athens (his father came from Syracuse)', r: 'speech-writer',
    k: ['His family owned a big shield factory, which the Thirty Tyrants seized in 404 BC; he only just escaped.', 'He earned his living writing speeches for people to give in court.', 'He wrote in plain, clear Greek, and his speeches are still read by students today.'],
    look: { dress: 'himation', drape: '#5a6a4a', hair: 'short', hc: '#4a3a2a', beard: 2, item: 'scroll' } },
  { id: 'epimenides', n: 'Epimenides', l: 'Ἐπιμενίδης', d: 'about 600 BC', from: 'Cnossos, in Crete', r: 'seer and poet',
    k: ['Legend says he fell asleep in a cave and woke 57 years later.', 'The Athenians called him in to purify their city after a plague.', 'A line of his, “Cretans are always liars”, is quoted in the New Testament.'],
    look: { dress: 'himation', drape: '#8a7a6a', hair: 'long', hc: '#d8d4cc', beard: 2, old: 1, item: 'hourglass' } },
  { id: 'pappus', n: 'Pappus', l: 'Πάππος', d: 'about 290–350 AD', from: 'Alexandria', r: 'mathematician',
    k: ['He wrote a “Collection” that saved many older Greek discoveries in mathematics.', 'He explained why bees build six-sided cells: the shape holds the most honey for the least wax.', 'He is often called the last great Greek geometer.'],
    look: { dress: 'himation', drape: '#c8a850', hair: 'short', hc: '#8a8478', beard: 2, item: 'bee' } },
  { id: 'theon', n: 'Theon of Alexandria', l: 'Θέων', d: 'about 335–405 AD', from: 'Alexandria', r: 'mathematician and astronomer',
    k: ['He was the father and teacher of Hypatia.', 'His edition of Euclid’s “Elements” was the one most people read until the 1800s.', 'He recorded eclipses of the sun and moon in Alexandria in 364 AD.'],
    look: { dress: 'himation', drape: '#3a4a7a', hair: 'short', hc: '#d8d4cc', beard: 2, old: 1, item: 'moon' } },
  { id: 'paeonius', n: 'Paeonius', l: 'Παιώνιος', d: 'active about 420 BC', from: 'Mende, in Thrace', r: 'sculptor',
    k: ['He carved a statue of Victory (Nike) for Olympia, which stood on a pillar about nine metres high.', 'She seems to swoop down through the air with her clothes blowing around her.', 'The statue survives, though damaged, in the museum at Olympia.'],
    look: { dress: 'tunic', cloth: '#a8a8a0', hair: 'short', hc: '#3a2414', beard: 2, item: 'hammer' } },
  { id: 'kresilas', n: 'Kresilas', l: 'Κρησίλας', d: 'active about 450–420 BC', from: 'Kydonia, in Crete', r: 'sculptor',
    k: ['He made the famous portrait of Pericles wearing a helmet, which we know from Roman copies.', 'Pliny says he entered a competition to carve a wounded Amazon at Ephesus.', 'He came third, behind Polykleitos and Pheidias.'],
    look: { dress: 'tunic', cloth: '#8a8478', hair: 'curly', hc: '#2a1a10', beard: 2, item: 'helmet' } },
  { id: 'philolaus', n: 'Philolaus', l: 'Φιλόλαος', d: 'about 470–385 BC', from: 'Croton, in southern Italy', r: 'philosopher',
    k: ['He was a follower of Pythagoras and the first of them to write a book.', 'He taught that the Earth is not still, but moves around a central fire.', 'Copernicus mentioned him when he argued that the Earth goes round the sun.'],
    look: { dress: 'himation', drape: '#e8dcc0', hair: 'long', hc: '#8a8478', beard: 2, item: 'fire' } },
  { id: 'diodorus', n: 'Diodorus of Sicily', l: 'Διόδωρος', d: 'about 90–30 BC', from: 'Agyrium, in Sicily', r: 'historian',
    k: ['He wrote a history of the world in 40 books called the “Library of History”; fifteen survive complete.', 'He travelled in Egypt, and saw a crowd attack a Roman who had killed a cat by accident.', 'Much of what we know about some periods of Greek history comes only from him.'],
    look: { dress: 'himation', drape: '#7a8a6a', hair: 'short', hc: '#5a4a3a', beard: 2, item: 'book' } },
  { id: 'dionysius-hal', n: 'Dionysius of Halicarnassus', l: 'Διονύσιος', d: 'about 60–after 7 BC', from: 'Halicarnassus, in Asia Minor', r: 'historian and teacher',
    k: ['He moved to Rome in about 30 BC and taught Greek style there.', 'He wrote “Roman Antiquities”, a history of Rome from its beginnings to the First Punic War.', 'He wanted to show the Greeks that the Romans were really Greek in origin.'],
    look: { dress: 'himation', drape: '#c8b48a', hair: 'short', hc: '#8a8478', beard: 1, item: 'scroll' } },
  { id: 'cassius-dio', n: 'Cassius Dio', l: 'Δίων Κάσσιος', d: 'about 165–235 AD', from: 'Nicaea, in Asia Minor', r: 'Roman senator and historian',
    k: ['He was a Greek who became a Roman senator and was consul twice.', 'He wrote a history of Rome in Greek, in 80 books.', 'He says he spent ten years collecting the facts and twelve years writing it.'],
    look: { dress: 'senator', hair: 'short', hc: '#d8d4cc', beard: 2, old: 1, item: 'scroll' } },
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
