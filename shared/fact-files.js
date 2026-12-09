/* =====================================================================
   FACT FILES for the legion standards (Latin) and the cities (Greek)
   that pupils win for mastering a grammar point.
   - Hover over (or tap) a standard or a city anywhere on the site to see
     a short note about it (tip).
   - When one is won, a scroll unrolls with its fact file (file). If the
     pupil is in the middle of a game, the scroll waits until the game is
     over (or until they next open the homepage or the Forum/Agora).
   - Click a standard or city already won to read its scroll again.
   To change the words, edit the lists below. The names must match the
   names in progress.js (STANDARDS).
   ===================================================================== */
(function (root) {
'use strict';
if (root.FactFiles) return;
const GREEK = /\/greek\//.test(location.pathname);
const PENDING = GREEK ? 'greekGames-scrolls-v1' : 'latinGames-scrolls-v1';
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* [ tip (1–2 sentences), fact file (5–6 sentences) ] */
const LEGIONS = {
  'II Augusta': ['The legion of Caerleon, in South Wales. It helped to conquer Britain in AD 43.',
    ['Its title, Augusta, comes from the emperor Augustus.', 'In AD 43 it invaded Britain under the future emperor Vespasian, who captured more than twenty hillforts in the south-west.', 'From about AD 75 its fortress was Isca, now Caerleon in South Wales, where you can still see its amphitheatre and barracks.', 'Its emblems were the Capricorn and the winged horse Pegasus.', 'In AD 60 or 61 its camp prefect refused to bring the legion to fight Boudica, and afterwards killed himself in shame.', 'Its soldiers helped to build both Hadrian’s Wall and the Antonine Wall in Scotland.']],
  'IX Hispana': ['The famous “lost legion” of Britain, which built the first fortress at York.',
    ['Its name, “Spanish”, comes from its service in Spain under Augustus.', 'It came to Britain in the invasion of AD 43.', 'During Boudica’s revolt in AD 60 or 61, its infantry marching to help Colchester were cut to pieces.', 'In about AD 71 it built the fortress of Eboracum, which grew into the city of York.', 'The last record of it in Britain is an inscription at York from AD 108, and nobody knows for certain what happened to it next.', 'Its mysterious disappearance inspired Rosemary Sutcliff’s novel The Eagle of the Ninth.']],
  'XX Valeria Victrix': ['The legion of Chester, whose emblem was a charging boar.',
    ['Its titles mean “valiant and victorious”, perhaps won in the Pannonian revolt of AD 6–9 or against Boudica.', 'It came to Britain in AD 43 and was first based at Colchester.', 'Together with the Fourteenth, it defeated Boudica’s huge army in AD 60 or 61.', 'Agricola, later governor of Britain, commanded it in the early 70s AD.', 'From about AD 88 its fortress was Deva, now Chester, where it stayed for some two hundred years.', 'Its emblem, a running boar, appears on many stones it set up along Hadrian’s Wall.']],
  'XIV Gemina': ['The legion that defeated Boudica’s enormous army in AD 60 or 61.',
    ['“Gemina” means “twin”: it was made by joining two legions together.', 'It took part in the invasion of Britain in AD 43.', 'With the Twentieth, under the governor Suetonius Paulinus, it defeated Boudica’s rebels despite being heavily outnumbered.', 'Nero rewarded it with the extra titles Martia Victrix, “warlike and victorious”.', 'It left Britain soon afterwards, and returned only briefly.', 'For centuries it was based at Carnuntum on the River Danube, near modern Vienna.']],
  'VI Victrix': ['The legion that came to Britain with Hadrian and helped to build his Wall.',
    ['It was raised by Octavian, later Augustus, and its title means “victorious”.', 'It served for many years in Spain, and then on the River Rhine.', 'It came to Britain in about AD 122, probably with the emperor Hadrian himself.', 'Inscriptions show that its soldiers built stretches of Hadrian’s Wall.', 'It took over the fortress at York from the Ninth, and stayed there until the end of Roman Britain.', 'The emperor Septimius Severus died at York in AD 211, and Constantine was proclaimed emperor there in AD 306.']],
  'I Germanica': ['A legion on the Rhine, named for its wars against the Germans.',
    ['Its title “Germanica” comes from its campaigns in Germany.', 'Its fortress was at Bonna, now Bonn.', 'When Augustus died in AD 14, its soldiers mutinied, and Germanicus had to calm them.', 'In AD 69 it supported Vitellius in his bid to become emperor.', 'During the Batavian revolt it surrendered to the rebels.', 'In AD 70 Vespasian disbanded it in disgrace.']],
  'I Italica': ['Probably the legion Nero raised from Italian recruits who were all six feet tall.',
    ['“Italica” means it was raised in Italy.', 'Suetonius says Nero raised a legion of men all six feet tall and called it the “phalanx of Alexander the Great”; this is probably the First Italica.', 'In AD 69 it fought for Vitellius at the battle of Bedriacum.', 'It was then sent to the River Danube.', 'For centuries its fortress was Novae, near Svishtov in modern Bulgaria.', 'Archaeologists have dug up its hospital and headquarters there.']],
  'I Minervia': ['Raised by the emperor Domitian and named after his favourite goddess, Minerva.',
    ['Domitian raised it in AD 82, for his war against the Chatti, a German tribe.', 'It was named after Minerva, goddess of wisdom and war, whom Domitian especially worshipped.', 'For over two hundred years its fortress was at Bonna, now Bonn.', 'It fought in Trajan’s wars against the Dacians.', 'It later fought in Marcus Aurelius’ wars on the Danube.', 'Many of its soldiers’ tombstones and altars survive in the Rhineland.']],
  'I Adiutrix': ['A legion raised from sailors of the fleet. “Adiutrix” means “helper”.',
    ['It was raised in AD 68 from marines of the Roman fleet at Misenum.', 'Its name, Adiutrix, means “the helper”, because it was raised to help in an emergency.', 'In the civil war of AD 69 it fought for Otho.', 'It fought in Trajan’s Dacian wars.', 'Its later fortress was Brigetio, beside the Danube in modern Hungary.', 'Its emblems were the Capricorn and Pegasus.']],
  'I Parthica': ['Raised by Septimius Severus to fight the Parthians, in modern Iraq.',
    ['Septimius Severus raised it around AD 197 for his war against the Parthian Empire.', 'Its name, Parthica, comes from that war.', 'After the war it guarded the new province of Mesopotamia.', 'Its base was Singara, in what is now northern Iraq.', 'It was one of the legions furthest from Rome.', 'It was still guarding the eastern frontier in the 4th century AD.']],
  'II Adiutrix': ['Raised from sailors of the Ravenna fleet. It built the first fortress at Chester.',
    ['Vespasian raised it in AD 70 from marines of the fleet at Ravenna.', 'It came to Britain in AD 71.', 'It was based first at Lincoln, then built the first fortress at Chester.', 'In the mid-80s AD it was taken from Britain to fight on the Danube.', 'Its new home was Aquincum, which is now Budapest.', 'It stayed there for centuries.']],
  'II Italica': ['Raised by Marcus Aurelius for his wars on the River Danube.',
    ['Marcus Aurelius raised it in about AD 165, when Germanic tribes were threatening the Empire.', 'It fought in his long Marcomannic Wars.', 'Its fortress was Lauriacum, now Enns in Austria.', 'Its soldiers built a large stone fortress there.', 'It guarded that stretch of the Danube for over two hundred years.', 'Its name tells us that it was first recruited in Italy.']],
  'II Parthica': ['The first legion to be based permanently in Italy, near Rome.',
    ['Septimius Severus raised it around AD 197 for his war against the Parthians.', 'Afterwards he stationed it at Albanum, in the Alban Hills just outside Rome.', 'Before this, no legion had been kept in Italy.', 'It was a reserve army that the emperor could take on campaign.', 'It went with several emperors to fight in the East.', 'Parts of its camp can still be seen in the town of Albano Laziale.']],
  'II Traiana Fortis': ['Raised by Trajan. It guarded Egypt for centuries.',
    ['Trajan raised it in about AD 105.', 'Its titles mean “Trajan’s” and “brave”.', 'It probably fought in Trajan’s wars against the Dacians and the Parthians.', 'It was then sent to Egypt.', 'Its fortress was at Nicopolis, near Alexandria.', 'It was still in Egypt in the 4th century AD.']],
  'III Augusta': ['The legion that guarded Roman Africa for nearly 300 years.',
    ['For a very long time it was the only legion in Roman Africa.', 'Its fortress was at Lambaesis, in modern Algeria.', 'In AD 128 the emperor Hadrian watched it training, and his speech praising it was carved on a column.', 'In AD 238 it crushed a rebellion of two emperors, Gordian I and Gordian II.', 'To punish it, the next emperor, Gordian III, disbanded it.', 'It was re-formed about fifteen years later and went back to Lambaesis.']],
  'III Cyrenaica': ['A legion of Egypt and Arabia, named after Cyrenaica in Libya.',
    ['Its name probably comes from early service in Cyrenaica, in modern Libya.', 'It was first based in Egypt, near Alexandria.', 'In AD 70 it sent soldiers to the siege of Jerusalem.', 'When Trajan made Arabia a province in AD 106, it moved there.', 'Its new base was Bostra, in southern Syria.', 'Its soldiers built roads across the desert.']],
  'III Gallica': ['A legion of Syria whose soldiers saluted the rising sun before battle.',
    ['It was one of Julius Caesar’s legions, and its name means “Gallic”.', 'It fought for Mark Antony against the Parthians.', 'For a long time it was stationed in Syria.', 'Tacitus says that at a battle in Italy in AD 69 its soldiers saluted the rising sun, as was the custom in Syria.', 'Its base was Raphanaea, in Syria.', 'In AD 219 the emperor Elagabalus disbanded it, but it was later re-formed.']],
  'III Italica': ['Raised by Marcus Aurelius. Its fortress became the city of Regensburg.',
    ['Marcus Aurelius raised it in about AD 165.', 'It fought in his Marcomannic Wars against German tribes.', 'Its fortress, Castra Regina, was finished in AD 179.', 'The inscription from the fortress gate, recording its building, still survives.', 'Castra Regina grew into the city of Regensburg in Germany.', 'Parts of the fortress walls can still be seen there.']],
  'III Parthica': ['Raised by Septimius Severus to guard the new province of Mesopotamia.',
    ['Septimius Severus raised it around AD 197.', 'It was raised for his war against the Parthians.', 'After the war it stayed to guard Mesopotamia.', 'Its base was at Resaina, near the border of modern Syria and Turkey.', 'It fought against the Persians many times.', 'It was still on the eastern frontier in the 4th century.']],
  'IV Flavia Felix': ['Vespasian’s “lucky” legion, stationed at Belgrade.',
    ['Vespasian raised it in AD 70, from soldiers of the disbanded Fourth Macedonica.', '“Flavia” comes from Vespasian’s family name, and “Felix” means lucky.', 'Its emblem was a lion.', 'It fought in Trajan’s wars against the Dacians.', 'For centuries its fortress was Singidunum, now Belgrade in Serbia.', 'It also helped to guard Dacia for a time.']],
  'IV Macedonica': ['One of Julius Caesar’s legions, named for its service in Macedonia.',
    ['Julius Caesar raised it in 48 BC.', 'Its name comes from service in Macedonia.', 'Under Augustus it fought in the Cantabrian Wars in northern Spain.', 'It was then moved to Mogontiacum, now Mainz, on the Rhine.', 'In AD 70 Vespasian disbanded it after the Batavian revolt.', 'Many of its soldiers joined his new legion, the Fourth Flavia Felix.']],
  'IV Scythica': ['A legion that guarded the River Euphrates in Syria.',
    ['It was probably raised by Mark Antony.', 'Its name may come from fighting the Scythians near the Black Sea.', 'It later moved to Syria.', 'Its base was Zeugma, a city on the River Euphrates.', 'Zeugma is famous for its mosaics, rescued before a dam flooded the site.', 'It guarded that river crossing for about two hundred years.']],
  'V Alaudae': ['Julius Caesar’s “Larks”, the first legion of men from outside Italy.',
    ['Julius Caesar raised it in 52 BC from men of Gaul, at his own expense.', 'It was the first legion recruited from non-citizens, who were later given Roman citizenship.', '“Alaudae” means “larks”: its soldiers had crests on their helmets like the crested lark.', 'It won an elephant emblem for standing firm against war elephants at the battle of Thapsus in 46 BC.', 'It later served on the Rhine and then the Danube.', 'It was probably destroyed in Domitian’s wars on the Danube, in AD 86 or 92.']],
  'V Macedonica': ['A legion that lasted more than 600 years, from Augustus to the 7th century.',
    ['Its name comes from long service in Macedonia.', 'It was stationed on the lower Danube, at Oescus in modern Bulgaria.', 'It fought in Trajan’s Dacian wars.', 'After Marcus Aurelius’ time it was based at Potaissa, now Turda in Romania.', 'It later moved to Egypt.', 'It is still recorded there in the 7th century AD, one of the longest-lasting of all Roman legions.']],
  'VI Ferrata': ['The “Ironclad” legion, which fought for Caesar and later guarded Judaea.',
    ['Its title, Ferrata, means “ironclad”.', 'It was one of Julius Caesar’s legions.', 'It fought with him at the battle of Zela in 47 BC, after which Caesar wrote “veni, vidi, vici”.', 'It later served in Syria.', 'In the 2nd century AD it was based in Judaea, near Megiddo.', 'The Arab village of Lajjun near its camp took its name from the Latin word legio.']],
  'VII Claudia': ['One of Caesar’s legions that landed in Britain in 55 BC.',
    ['It was one of Julius Caesar’s legions in Gaul.', 'It crossed to Britain with him in 55 BC and in 54 BC.', 'In AD 42 it stayed loyal to the emperor Claudius when a governor rebelled.', 'Claudius rewarded it with the titles Claudia Pia Fidelis: “Claudius’ own, loyal and faithful”.', 'Its fortress was Viminacium, in modern Serbia.', 'It guarded the Danube for centuries.']],
  'VII Gemina': ['The legion whose fortress gave the Spanish city of León its name.',
    ['It was raised in Spain in AD 68 by Galba, who soon became emperor.', 'Vespasian re-formed it as “Gemina”, the twin.', 'From AD 74 its fortress was in northern Spain.', 'The camp was simply called Legio, “the legion”.', 'That name became León, a city in Spain today.', 'It was the only legion in Spain for centuries.']],
  'VIII Augusta': ['A legion that guarded the Rhine at Strasbourg for about 200 years.',
    ['It was one of Julius Caesar’s legions.', 'Augustus later gave it the title Augusta.', 'It fought in the Balkans and on the Danube.', 'From around AD 90 its fortress was Argentoratum.', 'Argentoratum is now the city of Strasbourg in France.', 'It stayed there for about two hundred years.']],
  'X Equestris': ['Julius Caesar’s favourite legion, the famous Tenth.',
    ['It was Julius Caesar’s favourite and most trusted legion.', 'In 58 BC, before meeting the German king Ariovistus, Caesar mounted its men on horses as his bodyguard.', 'A soldier joked that Caesar was making them knights (equites), which gave the legion its name, Equestris.', 'In 55 BC, landing in Britain, its eagle-bearer leapt into the sea and shouted to his comrades to follow him.', 'It fought in many of Caesar’s great battles.', 'Augustus later merged it with another legion to make the Tenth Gemina.']],
  'X Fretensis': ['The legion that captured Jerusalem in AD 70 and besieged Masada.',
    ['Its name comes from the Fretum Siculum, the Strait of Messina, where Octavian’s fleet fought Sextus Pompeius in 36 BC.', 'Its emblems included a boar and a warship.', 'It helped to capture Jerusalem in AD 70.', 'It then besieged the mountain fortress of Masada.', 'Its siege ramp can still be seen there.', 'It stayed as the garrison of Jerusalem for about two hundred years.']],
  'X Gemina': ['The descendant of Caesar’s Tenth, whose fortress grew into Vienna.',
    ['Augustus formed it by joining Caesar’s Tenth with another legion, so it was called Gemina, “twin”.', 'It served for many years in Spain.', 'It then moved to Noviomagus, now Nijmegen in the Netherlands.', 'In the early 2nd century AD it moved to the Danube.', 'Its fortress there was Vindobona.', 'Vindobona grew into the city of Vienna.']],
  'XI Claudia': ['A legion that stayed loyal to Claudius, later based in Bulgaria.',
    ['It was one of Augustus’ legions.', 'In AD 42 it stayed loyal to Claudius when a governor rebelled.', 'Like the Seventh, it was given the titles Claudia Pia Fidelis.', 'It was based for a time at Vindonissa, in modern Switzerland.', 'Its later fortress was Durostorum, now Silistra in Bulgaria.', 'It guarded the lower Danube for centuries.']],
  'XII Fulminata': ['The “Thunderbolt” legion, which guarded the east of Asia Minor.',
    ['Its title, Fulminata, means “armed with the thunderbolt”.', 'Its emblem was Jupiter’s thunderbolt.', 'In AD 66 it is said to have lost its eagle in an ambush during the Jewish revolt.', 'Its fortress was Melitene, now Malatya in Turkey.', 'Christian writers linked it to a “rain miracle” that saved Marcus Aurelius’ army from thirst.', 'For this it was nicknamed the “Thundering Legion”.']],
  'XIII Gemina': ['The legion that crossed the Rubicon with Julius Caesar in 49 BC.',
    ['Julius Caesar crossed the River Rubicon in 49 BC with the Thirteenth, starting a civil war.', 'Augustus later re-formed it as Gemina, the “twin”.', 'It served on the Rhine and the Danube.', 'It fought in Trajan’s wars against the Dacians.', 'Afterwards it was based at Apulum, now Alba Iulia in Romania.', 'It stayed there for about 150 years.']],
  'XV Apollinaris': ['Named after Apollo, the god Augustus thought of as his protector.',
    ['Its name, Apollinaris, honours the god Apollo.', 'Augustus believed Apollo had helped him win the battle of Actium.', 'It was based at Carnuntum on the Danube.', 'It went east and helped to capture Jerusalem in AD 70.', 'Later its fortress was Satala, in modern Turkey.', 'It guarded the frontier with Armenia.']],
  'XV Primigenia': ['A short-lived legion named after the goddess of good fortune.',
    ['It was raised around AD 39, under Caligula or Claudius.', 'Its name honours Fortuna Primigenia, the goddess of good luck.', 'It was stationed on the Rhine.', 'In the Batavian revolt of AD 69–70 it was besieged at Vetera, near Xanten.', 'Starving, it surrendered to the rebels.', 'Vespasian then disbanded it.']],
  'XVI Flavia Firma': ['Vespasian’s “steadfast” legion, which guarded the Euphrates.',
    ['Vespasian raised it in AD 70 to replace the disbanded Sixteenth Gallica.', '“Flavia” comes from his family name, and “Firma” means “steadfast”.', 'It was first stationed at Satala in modern Turkey.', 'It later moved to Samosata on the River Euphrates.', 'Samosata is now under the waters of a dam.', 'It fought in several wars against Parthia.']],
  'XVI Gallica': ['A Rhine legion disbanded after the Batavian revolt.',
    ['It was raised by Augustus.', 'Its name, Gallica, means “Gallic”.', 'It was stationed on the Rhine, at Mainz and later at Neuss.', 'In the Batavian revolt of AD 69–70 it surrendered to the rebels.', 'Vespasian disbanded it in disgrace.', 'He then raised a new legion, the Sixteenth Flavia Firma, in its place.']],
  'XXI Rapax': ['The “Predator” legion, probably wiped out on the Danube.',
    ['Its title, Rapax, means “grasping”: the predator.', 'It was based at Vetera, then at Vindonissa in Switzerland, and then at Bonn.', 'In AD 89 it joined the revolt of Saturninus against Domitian.', 'The revolt failed and it was moved to the Danube.', 'It was probably destroyed by the Sarmatians in AD 92.', 'Its number was never used again.']],
  'XXII Deiotariana': ['A legion made from the army of a king of Galatia, in modern Turkey.',
    ['It is named after Deiotarus, king of Galatia, whose army was trained in the Roman way.', 'When Galatia became a Roman province in 25 BC, his soldiers became a Roman legion.', 'It was stationed in Egypt.', 'Its base was near Alexandria.', 'It disappears from the records in the early 2nd century AD.', 'It may have been destroyed in a Jewish revolt, but nobody knows for sure.']],
  'XXII Primigenia': ['The legion of Mainz, on the Rhine, for about 300 years.',
    ['It was raised around AD 39, probably by Caligula.', 'Its name honours Fortuna Primigenia, the goddess of good luck.', 'Its fortress was Mogontiacum, now Mainz in Germany.', 'It stayed there for about three hundred years.', 'Many of its soldiers’ tombstones are in the museum at Mainz.', 'It also helped to build the frontier wall in Germany.']],
  'XXX Ulpia Victrix': ['Trajan’s victorious legion, numbered thirty because it made thirty legions.',
    ['Trajan raised it in about AD 105, for his wars against the Dacians.', '“Ulpia” comes from his family name, Ulpius, and “Victrix” means “victorious”.', 'It was probably numbered thirty because it made the total thirty legions.', 'Its fortress was Vetera, near Xanten in Germany.', 'It stayed there for centuries.', 'You can visit a reconstructed Roman town at Xanten today.']],
  'IV Italica': ['One of the last legions of the 3rd century, about which very little is known.',
    ['It was probably raised by the emperor Severus Alexander, around AD 231.', 'He needed it for his war against the Sasanian Persians.', 'Its name tells us it was first recruited in Italy.', 'Very few records of it survive.', 'It may have served in the East and later in Italy.', 'It shows how much about the Roman army is still a puzzle for historians.']],
  'VI Hispana': ['A mystery legion known from only a handful of inscriptions.',
    ['Its name means “Spanish”.', 'We know of it from only a few inscriptions.', 'Historians are not sure who raised it or when.', 'Some think it was raised in the late 2nd century AD.', 'It may have served on the Danube.', 'It reminds us that some legions left almost no trace.']],
  'I Macriana': ['A legion raised by a rebel governor of Africa in AD 68.',
    ['It was raised by Lucius Clodius Macer, governor of Africa, who rebelled against Nero in AD 68.', 'Its full name was I Macriana Liberatrix: “Macer’s First, the Liberator”.', 'Macer even struck his own coins showing his legion.', 'He cut off grain supplies to Rome.', 'Galba, the new emperor, had Macer killed.', 'The legion was disbanded soon afterwards.']],
  'XVII': ['One of the three legions lost in the Teutoburg Forest in AD 9.',
    ['In AD 9 the Seventeenth, Eighteenth and Nineteenth legions marched into Germany under Publius Quinctilius Varus.', 'They were ambushed in the Teutoburg Forest by German tribes led by Arminius, who had served in the Roman army.', 'Almost all of them were killed.', 'Augustus is said to have cried out: “Quinctilius Varus, give me back my legions!”', 'The numbers seventeen, eighteen and nineteen were never used for legions again.', 'Since 1987 archaeologists have found the battlefield at Kalkriese, in Germany.']],
  'XVIII': ['Lost in the Teutoburg Forest in AD 9. A centurion’s tombstone survives.',
    ['The Eighteenth was one of Varus’ three legions destroyed in AD 9.', 'The Germans under Arminius ambushed them in forest and marsh.', 'The tombstone of Marcus Caelius, a centurion of the Eighteenth who died in the battle, survives.', 'It shows him in his armour, with his military decorations.', 'It is now in a museum in Bonn.', 'The number eighteen was never used for a legion again.']],
  'XIX': ['Lost in the Teutoburg Forest in AD 9. Its eagle was recovered six years later.',
    ['The Nineteenth was one of Varus’ three legions destroyed in AD 9.', 'The Germans captured all three legions’ eagles.', 'In AD 15 Roman soldiers found the eagle of the Nineteenth among the Bructeri tribe.', 'That year, Germanicus visited the battlefield and buried the bones of the dead.', 'The other two eagles were recovered in AD 16 and in AD 41.', 'The number nineteen was never used for a legion again.']]
};

const CITIES = {
  'Ἀθῆναι': ['Athens', 'The city of Athena, birthplace of democracy and home of the Parthenon.',
    ['Athens was named after its patron goddess, Athena, who won the city in a contest with Poseidon by giving it the olive tree.', 'In about 508 BC it became the first democracy, where citizens voted on laws in the Assembly.', 'Its fleet led the Greeks to victory over the Persians at Salamis in 480 BC.', 'Under Pericles it built the Parthenon on the Acropolis.', 'It was home to Socrates, Plato, Sophocles and many other great thinkers and writers.', 'It is the capital of Greece today.']],
  'Σπάρτη': ['Sparta', 'The toughest city in Greece, famous for its soldiers.',
    ['Sparta lay in the valley of the River Eurotas, in the southern Peloponnese.', 'Its boys left home at seven for the agoge, a hard training to make them soldiers.', 'Unusually, it had two kings at once.', 'Spartan girls exercised and ran races too.', 'King Leonidas and his 300 Spartans fought to the death at Thermopylae in 480 BC.', 'Sparta defeated Athens in the Peloponnesian War, which ended in 404 BC.']],
  'Κόρινθος': ['Corinth', 'A rich trading city on the narrow neck of land joining the Peloponnese to the rest of Greece.',
    ['Corinth stood on the Isthmus, the narrow strip of land between two seas.', 'Ships were dragged across the Isthmus on a stone track called the diolkos.', 'Its painted pottery was sold all over the Mediterranean.', 'It held the Isthmian Games, in honour of Poseidon.', 'The Romans destroyed it in 146 BC, and Julius Caesar refounded it as a Roman colony.', 'Saint Paul later wrote letters to its Christians.']],
  'Θῆβαι': ['Thebes', 'The city of Oedipus, which for a time was the strongest in Greece.',
    ['Myth says Thebes was founded by Cadmus, who sowed a dragon’s teeth and saw armed men spring up.', 'It is the setting of many tragedies, such as Sophocles’ Oedipus the King and Antigone.', 'Its Sacred Band was an elite troop of 300 soldiers.', 'In 371 BC, under Epaminondas, it defeated Sparta at the battle of Leuctra.', 'For a few years Thebes was the leading city of Greece.', 'Alexander the Great destroyed it in 335 BC as a warning to the other Greeks.']],
  'Ἄργος': ['Argos', 'One of the oldest cities in Greece, sacred to the goddess Hera.',
    ['Argos is one of the oldest continuously inhabited towns in Europe.', 'In Homer, the Greeks are often called “Argives”, after Argos.', 'It had a great sanctuary of Hera, its patron goddess.', 'It was often a rival of nearby Sparta.', 'Its theatre, cut into the hillside, could seat about 20,000 people.', 'In myth, Perseus and Diomedes were among its heroes.']],
  'Δελφοί': ['Delphi', 'Home of Apollo’s oracle, the most famous in the Greek world.',
    ['Delphi lies on the slopes of Mount Parnassus.', 'The Greeks believed it was the centre of the world, marked by a stone called the omphalos, the “navel”.', 'People came from everywhere to ask Apollo’s priestess, the Pythia, questions about the future.', 'Her answers were famous for being hard to understand.', 'Every four years it held the Pythian Games, with music as well as sport.', 'Cities built little treasuries there to show off their wealth and thank the god.']],
  'Ὀλυμπία': ['Olympia', 'The sanctuary of Zeus, where the Olympic Games were held.',
    ['Olympia was not a city, but a sanctuary of Zeus in the western Peloponnese.', 'By tradition the first Olympic Games were held there in 776 BC.', 'Winners received a crown of wild olive.', 'Its temple held Pheidias’ huge statue of Zeus, one of the Seven Wonders of the World.', 'The Olympic flame for the modern Games is still lit there, using the sun’s rays.', 'You can still walk through the tunnel into its stadium.']],
  'Μυκῆναι': ['Mycenae', 'The city of King Agamemnon, who led the Greeks to Troy.',
    ['In myth, Mycenae was the city of Agamemnon, leader of the Greeks in the Trojan War.', 'Its huge walls were so big that later Greeks thought they had been built by giants, the Cyclopes.', 'Visitors enter through the Lion Gate, carved with two lionesses.', 'In 1876 Heinrich Schliemann found graves full of gold there.', 'One gold mask is called the “Mask of Agamemnon”, though it is older than the Trojan War.', 'It gives its name to the Mycenaean civilisation of Bronze Age Greece.']],
  'Κνωσός': ['Knossos', 'The great Bronze Age palace in Crete, linked with King Minos and the Minotaur.',
    ['Knossos was the largest palace of the Minoans, on the island of Crete.', 'Myth says King Minos kept the Minotaur in a labyrinth there, built by Daedalus.', 'Its many rooms and corridors may have inspired the labyrinth story.', 'Its wall paintings show dolphins, flowers and young people leaping over bulls.', 'Clay tablets found there are written in Linear B, an early form of Greek.', 'It was excavated by Arthur Evans from 1900.']],
  'Μίλητος': ['Miletus', 'A great Ionian city, home of the first Greek philosophers.',
    ['Miletus stood on the west coast of what is now Turkey.', 'Thales, often called the first philosopher, came from there.', 'It founded many colonies around the Black Sea.', 'It led the Ionian Revolt against Persia, and was destroyed by the Persians in 494 BC.', 'When it was rebuilt, its streets were laid out in a grid.', 'Its harbour later silted up, and the ruins are now well inland.']],
  'Ἔφεσος': ['Ephesus', 'A great city of Ionia, home of the Temple of Artemis.',
    ['Ephesus was on the west coast of what is now Turkey.', 'Its Temple of Artemis was one of the Seven Wonders of the Ancient World.', 'In 356 BC a man burned the temple down just to make himself famous.', 'Under the Romans it became one of the biggest cities in the East.', 'Its Library of Celsus has been rebuilt and still stands.', 'Its theatre held about 25,000 people.']],
  'Σάμος': ['Samos', 'An island famous for its tunnel, its temple of Hera and Pythagoras.',
    ['Samos is an island in the eastern Aegean.', 'Pythagoras was born there.', 'Its great temple of Hera was one of the largest in Greece.', 'The engineer Eupalinos dug a water tunnel over 1 km long through a mountain, starting from both ends at once.', 'The two teams met in the middle, almost perfectly.', 'Under the tyrant Polycrates it had a powerful navy.']],
  'Χίος': ['Chios', 'An island that claimed to be Homer’s birthplace.',
    ['Chios is a large island in the eastern Aegean, close to Turkey.', 'It was one of the places that claimed Homer was born there.', 'A family of singers there called themselves the Homeridae, “sons of Homer”.', 'It was famous for its wine.', 'It also produced mastic, a resin used as chewing gum and medicine, and still does.', 'It was a member of the Athenian alliance.']],
  'Λέσβος': ['Lesbos', 'An island of poets, home of Sappho.',
    ['Lesbos is a large island in the north-eastern Aegean.', 'The great poet Sappho lived there, around 600 BC.', 'The poet Alcaeus also came from Lesbos.', 'Its main city was Mytilene.', 'In 427 BC Athens voted to kill all the men of Mytilene, but changed its mind the next day.', 'A second ship raced across the sea and arrived just in time.']],
  'Ῥόδος': ['Rhodes', 'An island of traders, famous for the Colossus.',
    ['Rhodes is an island near the south-west coast of Turkey.', 'Its three old cities joined together to found the city of Rhodes in 408 BC.', 'It grew rich from trade and had a strong navy.', 'After surviving a great siege in 305–304 BC, it built the Colossus, a bronze statue of the sun god Helios.', 'The Colossus was one of the Seven Wonders of the World.', 'An earthquake knocked it down about 54 years after it was finished.']],
  'Συρακοῦσαι': ['Syracuse', 'The greatest Greek city in Sicily, home of Archimedes.',
    ['Syracuse was founded by settlers from Corinth in about 733 BC.', 'It became the largest Greek city in Sicily.', 'In 415–413 BC it defeated a huge Athenian invasion.', 'Many Athenian prisoners were kept in its stone quarries.', 'Archimedes lived there and invented machines to defend it against the Romans.', 'The Romans captured it in 212 BC.']],
  'Μέγαρα': ['Megara', 'A city between Athens and Corinth, which founded Byzantium.',
    ['Megara lay between Athens and Corinth.', 'It was often at war with its neighbour Athens.', 'Its colonists founded Byzantium, which later became Constantinople and Istanbul.', 'It also founded Megara Hyblaea, in Sicily.', 'In 432 BC Athens banned Megarian traders from its markets and ports.', 'This ban was one of the causes of the Peloponnesian War.']],
  'Αἴγινα': ['Aegina', 'An island near Athens, the first Greek state to make its own coins.',
    ['Aegina is an island in the Saronic Gulf, close to Athens.', 'It was one of the first Greek states to make coins, with a turtle on them.', 'Its ships fought bravely at Salamis in 480 BC.', 'Its temple of Aphaia still stands on a hilltop.', 'Pericles called it “the eyesore of the Piraeus”.', 'In 431 BC Athens drove out its people.']],
  'Ἐρέτρια': ['Eretria', 'A city in Euboea that helped the Ionians against Persia.',
    ['Eretria was a city on the island of Euboea.', 'In the 8th century BC it was one of the first Greek cities to send out colonies.', 'It sent five ships to help the Ionian Greeks rebel against Persia in 499 BC.', 'To punish it, the Persians captured and burned it in 490 BC.', 'Its people were taken off to Persia.', 'The Persians then sailed on to Marathon.']],
  'Χαλκίς': ['Chalcis', 'A city of Euboea that sent colonies all over the Greek world.',
    ['Chalcis was on the island of Euboea, at the narrowest point of the strait facing the mainland.', 'Its name may come from chalkos, “copper” or “bronze”.', 'It founded many colonies, in Sicily, southern Italy and northern Greece.', 'The Chalcidice peninsula in northern Greece is named after it.', 'Aristotle spent the last year of his life there.', 'The strait there, the Euripus, is famous for its strange, changing currents.']],
  'Πλαταιαί': ['Plataea', 'A small city where the Greeks finally defeated the Persian army in 479 BC.',
    ['Plataea was a small city in Boeotia.', 'It was the only city that sent soldiers to help Athens at Marathon in 490 BC.', 'In 479 BC the Greeks defeated the Persian army near Plataea.', 'This victory ended the Persian invasion of Greece.', 'The victors set up the Serpent Column at Delphi to celebrate.', 'Part of the Serpent Column still stands in Istanbul.']],
  'Μαραθών': ['Marathon', 'Where the Athenians beat the Persians in 490 BC.',
    ['Marathon is a plain on the coast north-east of Athens.', 'In 490 BC the Athenians and Plataeans defeated the Persian army there.', 'The Athenians lost only 192 men, according to Herodotus.', 'They were buried under a mound, which can still be seen.', 'The playwright Aeschylus fought in the battle.', 'The modern marathon race is named after a legend of a runner who brought the news to Athens.']],
  'Σαλαμίς': ['Salamis', 'The island where the Greek fleet beat the Persians in 480 BC.',
    ['Salamis is an island close to Athens.', 'In 480 BC the Greek fleet, led by Themistocles, defeated the Persian fleet in the narrow strait beside it.', 'The Persian king Xerxes watched the battle from a throne on the shore.', 'The Athenians had left their city, and many families sheltered on Salamis.', 'Aeschylus wrote a play about the battle, The Persians.', 'In myth, Salamis was the home of the hero Ajax.']],
  'Ἐλευσίς': ['Eleusis', 'Home of the secret Mysteries of Demeter and Persephone.',
    ['Eleusis is a town about 20 km west of Athens.', 'It was sacred to Demeter, goddess of the harvest, and her daughter Persephone.', 'Every year a great procession walked there from Athens.', 'People were initiated into the Eleusinian Mysteries.', 'They swore never to reveal what happened, and the secret has been kept.', 'The playwright Aeschylus was born there.']],
  'Δῆλος': ['Delos', 'A tiny sacred island, birthplace of Apollo and Artemis.',
    ['Delos is a small island in the middle of the Cyclades.', 'Myth says Apollo and Artemis were born there.', 'Its Terrace of the Lions is lined with marble lions.', 'The Delian League, the alliance led by Athens, first kept its treasury there.', 'Nobody was allowed to be born or to die on the island, to keep it pure.', 'Later it became a busy free port.']],
  'Νάξος': ['Naxos', 'The largest island of the Cyclades, where Theseus left Ariadne.',
    ['Naxos is the largest island of the Cyclades.', 'Myth says Theseus abandoned Ariadne there after killing the Minotaur.', 'The god Dionysus found her and married her.', 'A huge marble doorway of an unfinished temple, the Portara, still stands by the harbour.', 'Its marble was used for statues, such as the lions of Delos.', 'It was the first ally to try to leave the Athenian alliance, and was forced back.']],
  'Ἰθάκη': ['Ithaca', 'The island home of Odysseus.',
    ['Ithaca is a small island in the Ionian Sea, off western Greece.', 'In Homer’s Odyssey it is the home of Odysseus.', 'His wife Penelope and son Telemachus waited twenty years for him there.', 'She kept her suitors away by weaving a shroud by day and unpicking it at night.', 'Odysseus came home disguised as a beggar, and only his old dog Argus knew him.', 'Scholars still argue about whether Homer’s Ithaca is the modern island.']],
  'Τροία': ['Troy', 'The city of King Priam, besieged by the Greeks for ten years.',
    ['Troy was near the entrance to the Dardanelles, in modern Turkey.', 'In myth, the Greeks besieged it for ten years to get back Helen.', 'They finally captured it with the trick of the Wooden Horse.', 'Homer’s Iliad tells part of the story of the war.', 'Heinrich Schliemann began digging there in 1870.', 'The site has nine cities built one on top of another.']],
  'Βυζάντιον': ['Byzantium', 'A colony of Megara that became Constantinople, and then Istanbul.',
    ['Byzantium was founded by settlers from Megara in the 7th century BC.', 'It stood on the Bosporus, the strait between Europe and Asia.', 'It grew rich by controlling ships carrying grain from the Black Sea.', 'In AD 330 the emperor Constantine made it his new capital, Constantinople.', 'It was the capital of the Eastern Roman Empire for over a thousand years.', 'Today it is Istanbul.']],
  'Πέλλα': ['Pella', 'The capital of Macedon, birthplace of Alexander the Great.',
    ['Pella was the capital of the kingdom of Macedon.', 'Alexander the Great was born there in 356 BC.', 'His father, Philip II, made Macedon the strongest power in Greece.', 'Its houses had beautiful pebble mosaics.', 'One mosaic shows a lion hunt, and another a stag hunt.', 'The Romans captured it in 168 BC.']],
  'Ἐπίδαυρος': ['Epidaurus', 'The sanctuary of Asclepius, god of healing, with its famous theatre.',
    ['Epidaurus was the home of a great sanctuary of Asclepius, the god of healing.', 'Sick people slept there, hoping the god would cure them in a dream.', 'Stone tablets record the cures people believed they had received.', 'Its theatre, built in the 4th century BC, held about 14,000 people.', 'Its sound is so good that a whisper on the stage can be heard in the back rows.', 'Plays are still performed there every summer.']],
  'Πύλος': ['Pylos', 'The home of wise old King Nestor in Homer.',
    ['In Homer, Pylos was ruled by Nestor, the oldest and wisest of the Greek kings at Troy.', 'Archaeologists found a Bronze Age palace there, known as the “Palace of Nestor”.', 'Hundreds of clay tablets in Linear B were found in it.', 'They were baked hard when the palace burned down.', 'In 425 BC, in the Peloponnesian War, Athens captured Spartan soldiers on the nearby island of Sphacteria.', 'Spartans had rarely surrendered before.']],
  'Κυρήνη': ['Cyrene', 'A Greek city in North Africa, home of Eratosthenes.',
    ['Cyrene was founded in about 631 BC by settlers from the island of Thera.', 'It is in modern Libya.', 'It grew rich from a plant called silphium, used as medicine and seasoning.', 'Silphium was so valuable that it was shown on Cyrene’s coins.', 'It was picked so much that it seems to have died out.', 'The scientist Eratosthenes was born there.']],
  'Μασσαλία': ['Massalia', 'A Greek colony in France, which became the city of Marseille.',
    ['Massalia was founded by Greeks from Phocaea around 600 BC.', 'It is now Marseille, in southern France.', 'It traded wine and olive oil with the peoples of Gaul.', 'The explorer Pytheas sailed from there to Britain and the far north, around 325 BC.', 'He was one of the first Greeks to describe Britain.', 'It was besieged by Julius Caesar in 49 BC.']],
  'Τάρας': ['Taras', 'The only colony founded by Sparta, now Taranto in Italy.',
    ['Taras was founded by Spartans in about 706 BC.', 'It was Sparta’s only colony.', 'It is now Taranto, in southern Italy.', 'Its coins show a young man riding a dolphin: Taras, the city’s mythical founder.', 'It asked King Pyrrhus of Epirus to help it fight Rome.', 'He won such costly victories that we still talk of a “Pyrrhic victory”.']],
  'Ἀκράγας': ['Akragas', 'A rich Greek city in Sicily with a valley of great temples.',
    ['Akragas was founded around 580 BC on the south coast of Sicily.', 'It is now Agrigento.', 'Its Valley of the Temples has some of the best-preserved Greek temples in the world.', 'The philosopher Empedocles came from there.', 'He taught that everything is made of four elements: earth, air, fire and water.', 'The Carthaginians sacked it in 406 BC.']],
  'Ἀλεξάνδρεια': ['Alexandria', 'The city founded by Alexander the Great in Egypt, with its Library and Lighthouse.',
    ['Alexander the Great founded Alexandria in Egypt in 331 BC.', 'The Ptolemies, Greek kings of Egypt, made it their capital.', 'Its Library tried to collect every book in the world.', 'Its Lighthouse, on the island of Pharos, was one of the Seven Wonders.', 'Euclid, Eratosthenes, Hypatia and Cleopatra all lived there.', 'It is still one of the largest cities in Egypt.']]
};

/* ---------------- looking things up ---------------- */
function info(short) {
  short = String(short || '').replace(/^Legio /, '');
  if (GREEK) { const c = CITIES[short]; return c ? { short, name: short, en: c[0], tip: c[1], file: c[2] } : null; }
  const l = LEGIONS[short]; return l ? { short, name: 'Legio ' + short, en: '', tip: l[0], file: l[1] } : null;
}
function title(i) { return GREEK ? `${i.name} (${i.en})` : i.name; }

/* ---------------- the tooltip ---------------- */
let tipEl = null, tipFor = null;
function hideTip() { if (tipEl) { tipEl.remove(); tipEl = null; tipFor = null; } }
function showTip(el, x, y) {
  const i = info(el.getAttribute('data-ff')); if (!i) return;
  const won = el.hasAttribute('data-won') || el.classList.contains('won') || !!el.closest('.won');
  if (root.Famous) root.Famous.addCSS();
  if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'fx-tip'; tipEl.setAttribute('role', 'tooltip'); document.body.appendChild(tipEl); }
  tipFor = el;
  tipEl.innerHTML = `<b>${esc(title(i))}</b>${esc(i.tip)}<i>${won ? 'Click to read its fact file' : (GREEK ? 'Win this city to read its fact file' : 'Win this standard to read its fact file')}</i>`;
  const r = el.getBoundingClientRect();
  const px = x != null ? x : r.left + r.width / 2, py = y != null ? y : r.bottom;
  const w = tipEl.offsetWidth, h = tipEl.offsetHeight;
  let left = Math.min(window.innerWidth - w - 8, Math.max(8, px + 14)), top = py + 18;
  if (top + h > window.innerHeight - 8) top = Math.max(8, (y != null ? y : r.top) - h - 12);
  tipEl.style.left = left + 'px'; tipEl.style.top = top + 'px';
}
document.addEventListener('mouseover', e => { const el = e.target.closest && e.target.closest('[data-ff]'); if (el) showTip(el, e.clientX, e.clientY); else if (tipEl) hideTip(); });
document.addEventListener('mousemove', e => { if (tipFor && e.target.closest && e.target.closest('[data-ff]') === tipFor) showTip(tipFor, e.clientX, e.clientY); });
document.addEventListener('focusin', e => { const el = e.target.closest && e.target.closest('[data-ff]'); if (el) showTip(el); else hideTip(); });
document.addEventListener('scroll', hideTip, true);

/* ---------------- the scroll ---------------- */
function badge(i) {
  const EK = root.EK, P = root.Progress;
  let idx;
  if (P && P.BADGES) { const tops = P.BADGES.standardTopics(); idx = tops.findIndex(t => P.BADGES.standardFor(t.id).short === i.short); }
  return EK && EK.std ? EK.std({ name: i.name, short: i.short, kind: 'std' }, true, idx >= 0 ? idx : undefined) : '';
}
function open(short, justWon, forWhat) {
  const i = info(short); if (!i) return false;
  if (!root.Famous) return false;
  hideTip();
  root.Famous.openScroll(`${justWon ? `<p class="fx-won">${GREEK ? '★ Νέα πόλις! A new city is yours ★' : '★ Signum novum! A new standard is yours ★'}</p>` : ''}
    <div class="fx-head"><span class="fx-badge">${badge(i)}</span><div><h2>${esc(i.name)}</h2>${GREEK ? `<p class="fx-sub">${esc(i.en)}</p>` : ''}<p class="fx-sub" style="font-style:normal">${esc(i.tip)}</p>${forWhat ? `<p class="fx-sub" style="font-style:normal">Won for mastering <b>${esc(forWhat)}</b></p>` : ''}</div></div>
    <h3>${GREEK ? 'Fact file' : 'Fact file'}</h3>${i.file.map(x => `<p class="fx-file">${esc(x)}</p>`).join('')}
    <div class="fx-btns"><button type="button" class="fx-btn plain" data-fx-close>${GREEK ? 'Χαῖρε' : 'Valē'}: close</button></div>`, i.name);
  return true;
}

/* standards and cities won, waiting for their scroll to be shown */
function pending() { try { return JSON.parse(localStorage.getItem(PENDING) || '[]') || []; } catch (e) { return []; } }
function setPending(a) { try { localStorage.setItem(PENDING, JSON.stringify(a)); } catch (e) {} }
function queue(short, label) { const a = pending(); if (!a.some(x => x.s === short)) a.push({ s: short, l: label || '' }); setPending(a); }
function showPending() {
  if (document.querySelector('.fx-ov')) return false;
  const a = pending(); if (!a.length || !root.Famous) return false;
  const x = a.shift(); setPending(a);
  if (!open(x.s, true, x.l)) return showPending();
  /* more than one waiting: show the next when this one closes */
  if (a.length) { const mo = new MutationObserver(() => { if (!document.querySelector('.fx-ov')) { mo.disconnect(); setTimeout(showPending, 300); } }); mo.observe(document.body, { childList: true }); }
  return true;
}
function openWon(short, label) {
  const a = pending().filter(x => x.s !== short); setPending(a);
  return open(short, true, label);
}

/* click a standard or city already won to read its scroll again */
document.addEventListener('click', e => {
  const el = e.target.closest && e.target.closest('[data-ff]'); if (!el) return;
  const won = el.hasAttribute('data-won') || el.classList.contains('won') || !!el.closest('.won');
  if (won) { e.preventDefault(); e.stopPropagation(); open(el.getAttribute('data-ff'), false, el.getAttribute('data-ff-for') || ''); }
  else showTip(el);
}, true);

/* famous.js holds the scroll's styles and drawing: load it on pages that do not have it */
function needFamous(cb) {
  if (root.Famous) { cb(); return; }
  const me = document.querySelector('script[src*="fact-files.js"]');
  if (!me) return;
  let s = document.querySelector('script[src*="famous.js"]');
  if (!s) { s = document.createElement('script'); s.src = new URL('famous.js', me.src).href; document.head.appendChild(s); }
  s.addEventListener('load', cb);
}
/* on the homepage and in the Forum or Agora, show any scroll still waiting */
function startPage() {
  if (document.getElementById('pmHome') || document.querySelector('main.forum')) needFamous(() => setTimeout(showPending, 600));
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startPage); else startPage();

root.FactFiles = { LEGIONS, CITIES, info, open, queue, showPending, openWon, needFamous, pending };
})(typeof window !== 'undefined' ? window : this);
