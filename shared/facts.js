/* =====================================================================
   FACTS about Roman and Greek life, history and myth, for the Daily
   Challenge (and any other game that wants them). Each row:
     question | right answer | wrong | wrong | wrong | a sentence to explain | e
   "e" at the end marks an easier fact, used for Year 5, Year 6 and Greek
   Level 1 (they also get the others now and then).
   ===================================================================== */
(function (root) {
'use strict';
const rows = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim())).filter(r => r.length >= 6)
  .map(r => ({ q: r[0], a: r[1], wrong: [r[2], r[3], r[4]], explain: r[5], easy: r[6] === 'e' }));

const ROMAN = rows(`
According to legend, who founded Rome?|Romulus|Aeneas|Julius Caesar|Augustus|Romulus and his twin Remus were raised by a she-wolf; Romulus founded Rome in 753 BC.|e
In which year, by tradition, was Rome founded?|753 BC|509 BC|44 BC|AD 79|The Romans counted years ab urbe condita, “from the founding of the city” in 753 BC.|e
What did Romans call the long white garment worn by citizens?|toga|tunic|stola|palla|Only Roman citizens could wear the toga; women wore the stola.|e
Which volcano destroyed Pompeii in AD 79?|Vesuvius|Etna|Stromboli|Olympus|Vesuvius erupted in AD 79 and buried Pompeii and Herculaneum in ash.|e
What was the Colosseum mainly used for?|gladiator fights and shows|chariot races|meetings of the senate|plays and poetry|Chariot races were held in the Circus Maximus, not the Colosseum.|e
Where in Rome were chariot races held?|the Circus Maximus|the Colosseum|the Forum|the Pantheon|The Circus Maximus could hold about 150,000 spectators.|e
What was the main square and meeting place of Rome called?|the Forum|the Circus|the Capitol|the Campus Martius|The Forum held temples, law courts and the senate house.|e
Who was the king of the Roman gods?|Jupiter|Mars|Neptune|Apollo|Jupiter was the Roman equivalent of the Greek Zeus.|e
Who was the Roman god of war?|Mars|Mercury|Vulcan|Jupiter|The month of March (Martius) is named after Mars.|e
Who was the Roman god of the sea?|Neptune|Pluto|Mercury|Saturn|Neptune was the Roman equivalent of the Greek Poseidon.|e
Who was the Roman goddess of love?|Venus|Minerva|Juno|Diana|Venus was the Roman equivalent of the Greek Aphrodite.|e
Who was the Roman goddess of wisdom?|Minerva|Venus|Ceres|Vesta|Minerva was the Roman equivalent of the Greek Athena.|e
What was a Roman soldier's short sword called?|gladius|pilum|scutum|galea|The pilum was a javelin, the scutum a shield and the galea a helmet.|e
What was a Roman soldier's large curved shield called?|scutum|gladius|pilum|lorica|The scutum was curved to protect the body, and soldiers could lock shields together.|e
How many soldiers did a centurion command, roughly?|80|10|500|5,000|A century was originally 100 men, but by the late Republic it was usually 80.|e
What was the Roman army formation where soldiers locked shields over their heads?|the testudo (tortoise)|the phalanx|the cuneus (wedge)|the orbis (circle)|The testudo protected soldiers from arrows and stones as they approached walls.|e
Which wall did the Romans build across northern Britain?|Hadrian's Wall|the Antonine Wall only|the Servian Wall|the Aurelian Wall|Hadrian's Wall was begun in AD 122; the Antonine Wall was built further north later.|e
What was the Roman name for London?|Londinium|Eboracum|Aquae Sulis|Camulodunum|Eboracum was York, Aquae Sulis was Bath and Camulodunum was Colchester.|e
What was the Roman name for Bath?|Aquae Sulis|Deva|Eboracum|Verulamium|Aquae Sulis means “the waters of Sulis”, a local goddess linked with Minerva.|e
Which queen of the Iceni led a revolt against the Romans in Britain?|Boudica|Cleopatra|Cartimandua|Dido|Boudica burnt Camulodunum, Londinium and Verulamium in AD 60 or 61.|e
What were Roman public baths called?|thermae|insulae|villae|tabernae|Romans visited the baths to wash, exercise and meet friends.|e
In the baths, what was the hot room called?|caldarium|frigidarium|tepidarium|apodyterium|The frigidarium was cold, the tepidarium warm and the apodyterium the changing room.|e
What was a block of flats in Rome called?|insula|domus|villa|atrium|Most Romans lived in insulae; a rich family lived in a domus.|e
What did Romans use to write on wax tablets?|a stilus|a quill|a pencil|a brush|The pointed end of the stilus wrote and the flat end rubbed out.|e
What was the main room at the front of a Roman house, with a pool in the middle?|the atrium|the triclinium|the peristylium|the culina|The pool (impluvium) caught rainwater from an opening in the roof.|e
What was the Roman dining room called?|triclinium|atrium|tablinum|culina|Romans ate lying on couches arranged on three sides of a table.|e
What was a bulla?|a charm worn by a freeborn boy|a coin given to a bride|a belt worn by a soldier|a bread roll eaten at festivals|A boy wore his bulla until he became a man and put on the toga virilis.|e
Who was the Roman goddess of the hearth, whose fire was kept by six priestesses?|Vesta|Venus|Juno|Ceres|The Vestal Virgins kept the sacred fire of Vesta burning in the Forum.|e
Which Trojan hero escaped from Troy and, in Virgil's poem, travelled to Italy?|Aeneas|Odysseus|Hector|Achilles|Virgil's Aeneid tells how Aeneas founded the Roman race.|e
Which two-faced god gave his name to January?|Janus|Jupiter|Juno|Saturn|Janus, god of doorways and beginnings, looked both forwards and backwards.|e
Which month was named after Julius Caesar?|July|June|August|March|Quintilis was renamed Iulius in his honour.|e
Which month was named after Augustus?|August|July|September|October|Sextilis was renamed Augustus in 8 BC.|e
What did the Romans call the gods of the household?|Lares and Penates|Muses and Graces|Fates and Furies|Titans and Giants|Families made offerings at the lararium, a household shrine.|e
What is SPQR short for?|Senatus Populusque Romanus|Sumus Populi Romani|Senatus Pax Quies Roma|Salve, Populus Quirinus Romae|It means “the Senate and People of Rome”.|
Who was the first Roman emperor?|Augustus|Julius Caesar|Nero|Romulus|Julius Caesar was dictator; his heir Octavian became the first emperor, Augustus, in 27 BC.|
On what date was Julius Caesar murdered?|the Ides of March, 44 BC|the Kalends of January, 44 BC|the Nones of March, 50 BC|the Ides of May, 31 BC|He was stabbed by a group of senators including Brutus and Cassius.|
In which year did the Romans drive out their last king and set up the Republic?|509 BC|753 BC|264 BC|27 BC|The last king was Tarquinius Superbus, “Tarquin the Proud”.|
Who were the two consuls?|the two chief magistrates elected each year|two generals of the Praetorian Guard|the emperor's two sons|two priests of Jupiter|Having two consuls who served for one year stopped any one man becoming a king.|
What was the order of the cursus honorum, from first to last?|quaestor, aedile, praetor, consul|consul, praetor, aedile, quaestor|aedile, quaestor, consul, praetor|praetor, quaestor, consul, aedile|The cursus honorum was the ladder of offices in a Roman political career.|
Which Carthaginian general crossed the Alps with elephants?|Hannibal|Hamilcar|Scipio|Spartacus|Hannibal invaded Italy in 218 BC during the Second Punic War.|
Which Roman general finally defeated Hannibal at Zama in 202 BC?|Scipio Africanus|Fabius Maximus|Julius Caesar|Marius|Scipio was given the name Africanus after his victory in Africa.|
Who led a great revolt of slaves and gladiators in 73 to 71 BC?|Spartacus|Hannibal|Vercingetorix|Catiline|Spartacus was a Thracian gladiator who escaped from a school at Capua.|
Which river did Caesar cross in 49 BC, starting a civil war?|the Rubicon|the Tiber|the Rhine|the Thames|He is said to have said “alea iacta est”, “the die is cast”.|
Which emperor, according to story, “fiddled while Rome burned” in AD 64?|Nero|Caligula|Claudius|Tiberius|Nero was not in Rome when the fire began, but the story stuck.|
Under which emperor did the Romans invade Britain in AD 43?|Claudius|Augustus|Hadrian|Nero|Caesar had visited Britain in 55 and 54 BC, but Claudius conquered it.|
Which emperor made his horse Incitatus a priest, and was said to plan to make it consul?|Caligula|Nero|Domitian|Commodus|The stories may be exaggerated by writers who hated him.|
Who wrote the Aeneid?|Virgil|Ovid|Horace|Cicero|Virgil wrote it for the age of Augustus; it was left unfinished when he died in 19 BC.|
Who wrote the Metamorphoses, a poem of myths about changes of shape?|Ovid|Virgil|Livy|Catullus|Ovid was later exiled by Augustus to the Black Sea.|
Which great orator, the consul of 63 BC, exposed the plot of Catiline?|Cicero|Cato|Pompey|Crassus|Cicero was later killed in 43 BC on Mark Antony's orders.|
Which Roman writer died near Vesuvius in AD 79 trying to rescue people by ship?|Pliny the Elder|Pliny the Younger|Seneca|Tacitus|His nephew, Pliny the Younger, described the eruption in two letters to Tacitus.|
Which three men formed the First Triumvirate?|Caesar, Pompey and Crassus|Caesar, Antony and Octavian|Octavian, Antony and Lepidus|Cicero, Cato and Brutus|The Second Triumvirate was Octavian, Antony and Lepidus.|
At which battle did Octavian defeat Antony and Cleopatra in 31 BC?|Actium|Pharsalus|Philippi|Cannae|Antony and Cleopatra fled to Egypt and killed themselves the next year.|
At which battle did Hannibal destroy a huge Roman army in 216 BC?|Cannae|Zama|Actium|Lake Trasimene|At Cannae Hannibal surrounded the Romans with a famous pincer movement.|
In which battle in AD 9 were three Roman legions destroyed in Germany?|the Teutoburg Forest|Cannae|Alesia|Mons Graupius|Augustus is said to have cried, “Varus, give me back my legions!”|
Which Gallic leader surrendered to Caesar after the siege of Alesia in 52 BC?|Vercingetorix|Boudica|Caratacus|Arminius|Caesar told the story in his Gallic War.|
What did a Roman general celebrate after a great victory, riding through Rome in a chariot?|a triumph|an ovation of the senate|a lustrum|a census|A slave in the chariot whispered that he was only mortal.|
What was the Praetorian Guard?|the emperor's bodyguard in Rome|the fleet of the Mediterranean|the priests of Mars|the city's fire brigade|The fire brigade was the vigiles.|
How many legions were there under Augustus, roughly?|28|8|100|280|Each legion had about 5,000 citizen soldiers.|
What was the highest-ranking centurion in a legion called?|primus pilus|optio|aquilifer|signifer|The aquilifer carried the legion's eagle (aquila).|
What did the aquilifer carry?|the legion's eagle|the general's shield|the pay chest|the trumpet|Losing the eagle was the greatest disgrace a legion could suffer.|
Who was the chief priest of Rome?|the pontifex maximus|the flamen Dialis|the augur|the haruspex|Julius Caesar and later the emperors held this office.|
What did an augur do?|read the will of the gods from birds|guard the city gates at night|collect taxes from the provinces|train gladiators for the games|Nothing important was done without first “taking the auspices”.|
What was the Roman festival in December when slaves and masters swapped places?|Saturnalia|Lupercalia|Floralia|Parentalia|Saturnalia was a time of feasting and present-giving.|
What was garum?|a fish sauce|a type of bread|a gladiator's net|a wine jar|Romans used garum the way we use salt or ketchup.|
Which road, the “queen of roads”, ran from Rome to the south of Italy?|the Via Appia|the Via Flaminia|the Via Sacra|Watling Street|It was begun in 312 BC by Appius Claudius.|
What was an amphora used for?|storing and carrying wine or oil|lighting a room after dark|writing letters and accounts|baking bread in the oven|Amphorae had two handles and a pointed base.|
What was the Roman name for York?|Eboracum|Londinium|Deva|Isca|The emperor Constantine was proclaimed emperor at Eboracum in AD 306.|
What were the Roman numerals for 1,000 and 500?|M and D|C and L|D and M|X and V|C is 100, L is 50, X is 10 and V is 5.|e
What does the Latin phrase “veni, vidi, vici” mean?|I came, I saw, I conquered|I saw, I came, I won|we came, we saw, we left|come, see, conquer|Julius Caesar said it after a very quick victory in 47 BC.|e
`);

const GREEK = rows(`
Who was the king of the Greek gods?|Zeus|Poseidon|Hades|Apollo|Zeus ruled from Mount Olympus and threw thunderbolts.|e
Who was the Greek god of the sea?|Poseidon|Zeus|Hermes|Ares|Poseidon carried a trident and caused earthquakes.|e
Who was the Greek god of the underworld?|Hades|Hermes|Hephaestus|Dionysus|Hades ruled the dead with Persephone.|e
Who was the Greek goddess of wisdom, patron of Athens?|Athena|Hera|Aphrodite|Artemis|Athena won Athens by giving the olive tree.|e
Who was the messenger of the gods, with winged sandals?|Hermes|Apollo|Ares|Hephaestus|Hermes also guided the souls of the dead to the underworld.|e
Who was the Greek god of war?|Ares|Apollo|Hephaestus|Hermes|The Romans called him Mars.|e
Who was the blacksmith god, who made armour for the gods?|Hephaestus|Ares|Hermes|Dionysus|His forge was said to be under a volcano.|e
Who was the goddess of the hunt and the moon?|Artemis|Athena|Hera|Demeter|Artemis was the twin sister of Apollo.|e
Who was the god of wine and the theatre?|Dionysus|Apollo|Hermes|Pan|Plays in Athens were performed at his festival, the Dionysia.|e
On which mountain did the gods live?|Olympus|Parnassus|Ida|Etna|Mount Olympus is the highest mountain in Greece.|e
Which hero killed the Minotaur?|Theseus|Heracles|Perseus|Jason|Ariadne gave Theseus a ball of thread to find his way out of the labyrinth.|e
Which hero cut off the head of Medusa?|Perseus|Theseus|Achilles|Odysseus|He used a polished shield so he did not look at her directly.|e
Which hero performed twelve labours?|Heracles|Theseus|Jason|Perseus|The Romans called him Hercules.|e
Who led the Argonauts to find the Golden Fleece?|Jason|Odysseus|Theseus|Achilles|Their ship was the Argo.|e
How many years did the Greeks besiege Troy?|ten|three|seven|twenty|The war ended with the trick of the wooden horse.|e
How did the Greeks finally get into Troy?|by hiding soldiers in a wooden horse|by digging a tunnel|by bribing the king|by climbing the walls at night|The Trojans pulled the horse into their city themselves.|e
Who wrote the Iliad and the Odyssey?|Homer|Herodotus|Sophocles|Plato|The poems were composed long before they were written down.|e
How many years did it take Odysseus to get home after the Trojan War?|ten|one|three|twenty|He was away from Ithaca for twenty years in all: ten at Troy and ten on the way home.|e
What was the name of Odysseus's island home?|Ithaca|Crete|Rhodes|Delos|His wife Penelope waited for him there.|e
Which one-eyed giant did Odysseus blind?|Polyphemus|Cerberus|Argus|Typhon|Odysseus told him his name was “Nobody” (Οὖτις).|e
What was the agora?|the market place and meeting place of a city|a temple on the top of a hill|a running race at the Olympic Games|a warship with a bronze ram|The word survives in “agoraphobia”.|e
What was a hoplite?|a heavily armed foot soldier|a rower in a warship|a priest of Apollo|a slave who taught children|Hoplites fought in a close formation called the phalanx.|e
What was a trireme?|a warship with three banks of oars|a three-headed dog guarding the Underworld|a temple with three rows of columns|a festival lasting three days|Triremes won the battle of Salamis for Athens.|e
Where were the ancient Olympic Games held?|Olympia|Athens|Mount Olympus|Delphi|They were held every four years in honour of Zeus.|e
Where was the famous oracle of Apollo?|Delphi|Olympia|Dodona|Corinth|The priestess there was called the Pythia.|e
What was the Parthenon?|the temple of Athena on the Acropolis|the theatre of Dionysus|the market place of Athens|the palace of the king of Sparta|It was built in the 5th century BC under Pericles.|e
Which city was famous for its tough soldiers and strict training of boys?|Sparta|Athens|Corinth|Thebes|Spartan boys began their training at the age of seven.|e
Who were the Persian kings who invaded Greece?|Darius and Xerxes|Philip and Alexander|Priam and Hector|Croesus and Midas|Darius was beaten at Marathon in 490 BC and Xerxes at Salamis in 480 BC.|
At which battle in 490 BC did the Athenians defeat the Persians?|Marathon|Salamis|Thermopylae|Plataea|A runner is said to have carried the news to Athens.|
Which Spartan king held the pass at Thermopylae with 300 Spartans?|Leonidas|Pericles|Agamemnon|Lysander|They held the Persians for three days in 480 BC.|
At which sea battle in 480 BC did the Greeks defeat Xerxes's fleet?|Salamis|Marathon|Actium|Plataea|The Athenian general Themistocles lured the Persians into the narrow straits.|
Which Athenian leader built the Parthenon and led Athens in its golden age?|Pericles|Themistocles|Solon|Cleisthenes|Pericles died of the plague in 429 BC.|
Which war did Athens and Sparta fight from 431 to 404 BC?|the Peloponnesian War|the Persian Wars|the Trojan War|the Punic Wars|The historian Thucydides wrote its history.|
Which philosopher was put to death in Athens in 399 BC by drinking hemlock?|Socrates|Plato|Aristotle|Diogenes|His pupil Plato wrote about his trial and death.|
Who was the teacher of Alexander the Great?|Aristotle|Plato|Socrates|Homer|Aristotle was himself a pupil of Plato.|
Who conquered the Persian Empire and reached India?|Alexander the Great|Philip of Macedon|Xerxes|Pericles|He died in Babylon in 323 BC, aged 32.|
Which historian is called “the father of history”?|Herodotus|Thucydides|Xenophon|Homer|Herodotus wrote about the Persian Wars.|
What does “democracy” mean in Greek?|rule by the people|rule by the best|rule by one man|rule by the few|It comes from δῆμος (people) and κράτος (power).|
How were some Athenians sent away from the city for ten years by vote?|ostracism|exile by lot|a trial by jury|the ordeal|Citizens scratched names on pieces of pottery called ὄστρακα.|
Who wrote the tragedy Oedipus the King?|Sophocles|Euripides|Aeschylus|Aristophanes|Aristophanes wrote comedies.|
What was the chorus in a Greek play?|a group who sang and danced and commented on the story|the main actor, who played the hero|the audience sitting on the hillside|the painted scenery at the back of the stage|In tragedy the chorus usually had twelve or fifteen members.|
What did Greek actors wear on their faces?|masks|face paint only|veils|helmets|All the actors were men, and masks let them play women and gods too.|e
Who opened a jar and let all the evils out into the world?|Pandora|Persephone|Penelope|Psyche|Only hope was left inside.|e
Who stole fire from the gods and gave it to humans?|Prometheus|Epimetheus|Atlas|Hermes|Zeus chained him to a rock as a punishment.|e
Which three-headed dog guarded the underworld?|Cerberus|Orthrus|the Hydra|Ladon|Heracles dragged him up to the world above as his last labour.|e
Who flew too near the sun on wings of feathers and wax?|Icarus|Daedalus|Phaethon|Bellerophon|His father Daedalus had made the wings to escape from Crete.|e
Which winged horse did Bellerophon ride?|Pegasus|Arion|Chiron|Xanthus|Pegasus sprang from the neck of Medusa.|e
What was the Greek word for a city-state?|πόλις|δῆμος|ἀγορά|οἶκος|Each πόλις had its own laws, army and gods.|
What was the name for a Greek drinking party?|symposium|gymnasium|stadium|odeum|Guests drank wine mixed with water and talked, sang and played games.|
How long was a stadion, the sprint race at Olympia?|about 200 metres|about 100 metres|about 400 metres|about 1,500 metres|Our word “stadium” comes from it.|
What prize did a winner at the Olympic Games receive at Olympia?|a crown of olive leaves|a gold medal on a ribbon|a bag of silver coins|a bronze statue of himself|Their home cities often gave them rich rewards as well.|e
Which letters did the Greeks use for numbers?|the letters of their alphabet|Roman numerals|special number signs only|dots and lines|α΄ was 1, β΄ 2, ι΄ 10 and ρ΄ 100.|
`);

root.FACTS = { la: ROMAN, gk: GREEK };
})(typeof window !== 'undefined' ? window : globalThis);
