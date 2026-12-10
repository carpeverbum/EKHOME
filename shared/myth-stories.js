/* =====================================================================
   STORIES for "Fabula diei" (Latin site) and "Ὁ μῦθος τῆς ἡμέρας" (Greek
   site): a short myth, legend or episode from history each day, which
   pupils read and collect. The code that shows them is in myths.js.

   TO ADD A STORY: copy one of the blocks below. Each block starts with a
   line beginning ## and then, separated by | :
     id | Myth, Legend or History | English title | Latin or Greek title | where the story comes from
   and then 3 or 4 paragraphs, with a blank line between paragraphs.
   Give each story a new id, and never change an id, or pupils who
   collected that story will lose it.
     Myth:    a story about gods, heroes and monsters
     Legend:  a story the Romans or Greeks told as their own history, which
              is probably not true, or not all true
     History: something that really happened, as an ancient writer tells it
   ===================================================================== */
(function (root) {
'use strict';

root.MYTHS_ROMAN = `
## aeneas-troy | Legend | Aeneas escapes from burning Troy | Aenēās Trōiā fugit | Virgil, Aeneid, book 2
On the night the Greeks crept out of the wooden horse, the Trojan prince Aeneas was asleep. In a dream, the ghost of the hero Hector appeared to him, covered in wounds, and warned him: “Troy is lost. Take its gods and flee.” Aeneas woke to the sound of fighting and saw the city on fire.

At first he rushed into battle, but his mother, the goddess Venus, showed him that the gods themselves were tearing Troy down. He ran home. His old father Anchises refused to leave, until a harmless flame flickered on the head of Aeneas’ little son, Ascanius, and a shooting star blazed across the sky. Anchises took these as signs from Jupiter and agreed to go.

Aeneas lifted his father on to his shoulders, and Anchises carried the statues of the household gods. Little Ascanius held his father’s hand, and Aeneas’ wife, Creusa, followed behind. But in the darkness and the smoke Creusa was lost. When Aeneas went back to search for her, her ghost appeared and told him not to grieve: a new home waited for him in the West, beside the River Tiber.

The Romans loved this picture of Aeneas carrying his father, holding his son and saving his gods. To them it showed pietas: duty to your family, your country and the gods. They believed that Aeneas’ descendants founded Rome.

## aeneas-underworld | Myth | Aeneas visits the Underworld | Aenēās apud Īnferōs | Virgil, Aeneid, book 6
When Aeneas reached Italy, he went to Cumae to visit the Sibyl, a priestess of Apollo who lived in a cave with a hundred openings. He wanted to visit his dead father, Anchises, in the Underworld. The Sibyl told him that going down was easy, but coming back was very hard. First he had to find a golden bough, hidden in a dark wood, as a gift for Proserpina, the queen of the dead.

Two doves, the birds of his mother Venus, led Aeneas to the tree, and the golden branch came away in his hand. With the Sibyl as his guide, he passed terrifying shapes at the entrance, and the old ferryman Charon rowed them across the River Styx. The three-headed dog Cerberus snarled at them, until the Sibyl threw him a cake of honey and sleeping herbs, and he fell asleep.

At last, in the green fields of Elysium, Aeneas found Anchises. Three times he tried to hug his father, and three times the ghost slipped through his arms like a breeze. Then Anchises showed him a long line of souls waiting to be born: the great Romans of the future, from Romulus to Julius Caesar and Augustus. Encouraged, Aeneas returned to the world above to carry on his journey.

## hercules-cacus | Myth | Hercules and Cacus | Herculēs et Cācus | Virgil, Aeneid, book 8; Livy, book 1
Long before Rome was built, Hercules came to the banks of the River Tiber, driving a herd of magnificent cattle that he had won in Spain. He let them graze by the river and lay down to rest. In a cave on the Aventine Hill lived Cacus, a monster who breathed smoke and fire, and he decided to steal the finest of the cattle.

Cacus was cunning. He dragged the animals into his cave backwards, by their tails, so that their hoofprints seemed to lead away from the cave and not into it. In the morning, Hercules searched everywhere but could find no trail. As he was leaving, his cattle lowed, and from deep inside the cave one of the stolen cows mooed back.

Furious, Hercules ran to the cave. Cacus had blocked the entrance with a huge rock, so, in Virgil’s version, Hercules tore the top off the hill to let the daylight in. Cacus filled the cave with smoke, but Hercules leapt down through it, seized the monster and squeezed him until he died. The grateful local people, led by King Evander, set up a great altar to Hercules, the Ara Maxima, which the Romans still used for worship many centuries later.

## romulus-remus | Legend | The twins and the she-wolf | Rōmulus et Remus | Livy, book 1
Numitor was the rightful king of Alba Longa, but his wicked brother Amulius stole his throne. To make sure Numitor would have no grandsons to take revenge, Amulius made Numitor’s daughter, Rhea Silvia, a Vestal Virgin, who was not allowed to marry. But the god Mars was the father of her twin baby boys, Romulus and Remus.

Amulius ordered the babies to be drowned in the River Tiber. The river was in flood, so the servants left the basket in shallow water and went away. When the water went down, the basket was left on dry land, and a she-wolf, coming down to drink, heard the babies crying. Instead of harming them, she fed them with her own milk. Later stories add that a woodpecker, the bird of Mars, brought them food.

A shepherd called Faustulus found the boys and brought them up with his wife. They grew into brave young men who protected the shepherds from robbers. When they found out who they really were, they attacked Amulius, killed him, and gave the kingdom back to their grandfather Numitor. Then they set off to build a city of their own, near the place where the she-wolf had found them.

## rome-founded | Legend | The birds decide who will found Rome | Rōma condita | Livy, book 1
Romulus and Remus agreed to build a new city by the Tiber, but they could not agree which of them should name it and rule it. As they were twins, neither was older. So they decided to let the gods choose, by watching the sky for birds, a kind of sign called an augury. Romulus stood on the Palatine Hill and Remus on the Aventine.

Remus saw a sign first: six vultures. But soon after, Romulus saw twelve. Each twin’s supporters cried out that their man had won, one because he saw his birds first, the other because he saw twice as many. The argument turned into a fight.

Livy tells the most famous version of what happened next. Romulus had begun to build a wall round his city on the Palatine. To mock him, Remus jumped over the half-built wall, and the furious Romulus killed him, shouting: “So perish anyone else who leaps over my walls!” Romulus became the first king, and the city was named Roma after him. The Romans celebrated its birthday every year on 21 April, and by their reckoning it was founded in 753 BC.

## sabine-women | Legend | The Sabine women | Sabīnae | Livy, book 1
Rome was growing fast, but it had a problem: nearly all its citizens were men, and the neighbouring peoples refused to let their daughters marry them. So Romulus made a plan. He announced a great festival with games in honour of the god Neptune and invited the nearby towns, including the Sabines, to come and watch with their families.

In the middle of the games, at a signal, the young Romans rushed into the crowd and carried off the unmarried Sabine women to be their wives. The guests fled in fear and anger. Romulus went to each of the women himself and promised them that they would be honoured wives and Roman citizens, and that their children would be Romans too.

The Sabine men, led by their king, Titus Tatius, came to take revenge, and a fierce battle broke out in the valley that later became the Forum. Then the Sabine women ran between the two armies, with their hair loose and their babies in their arms. They begged their fathers and their husbands to stop: “If you must fight, turn your anger on us, for we would rather die than lose either our fathers or our husbands.” The fighting stopped, and the two peoples agreed to become one, with Romulus and Tatius ruling together.

## tarpeia | Legend | Tarpeia’s reward | Tarpēia | Livy, book 1
During the war between Rome and the Sabines, the Romans held the citadel on the Capitoline Hill. Its commander was Spurius Tarpeius, and he had a daughter called Tarpeia. One day, when she went outside the walls to fetch water for a religious ceremony, she met the Sabine soldiers.

The Sabines noticed that she was staring at the heavy gold bracelets they wore on their left arms. They offered her a bargain: if she let them into the citadel, she could have “what they wore on their left arms”. Tarpeia agreed and secretly opened the gate.

But the Sabines despised a traitor, even one who helped them. As they marched in, they threw at her not only their bracelets but also what else they carried on their left arms: their heavy shields. Tarpeia was crushed to death under them. Ever afterwards, the cliff on the Capitoline Hill was called the Tarpeian Rock, and Roman traitors and murderers were thrown from it to their deaths.

## janus-springs | Myth | Janus and the hot springs | Iānus | Ovid, Fasti, book 1; Metamorphoses, book 14
Janus was the Roman god of doorways, gateways and beginnings, and he had two faces, so he could look forwards and backwards at once. The month of January is named after him, because it is the doorway into the new year.

Ovid tells how Janus once helped Rome. During the war with the Sabines, after Tarpeia’s treachery, the goddess Juno quietly unbarred one of the city gates to let the Sabines in. Janus, the god of gates, saw what had happened. He could not shut a gate that another god had opened, so he used his own power instead: he made scalding hot springs, full of sulphur, burst out of the ground right in front of the gate. The Sabine soldiers could not get through the boiling water, and Rome was saved.

To remember this, the Romans built a shrine to Janus on that spot. Its doors were left open whenever Rome was at war, and shut only when there was peace everywhere. Because Rome was nearly always fighting somewhere, the doors were hardly ever closed. The emperor Augustus proudly recorded that they were shut three times while he was in charge.

## numa-shield | Legend | The shield that fell from the sky | Ancīle caelō lāpsum | Ovid, Fasti, book 3
Numa was the second king of Rome, a wise and peaceful man. During his reign, terrible thunderstorms frightened the people, and Numa wanted to know how to calm Jupiter’s anger. With the help of two woodland gods, he called Jupiter himself down from the sky.

Jupiter told him to make a sacrifice: “Cut off a head.” “I will,” said Numa, “the head of an onion from my garden.” “Of a man,” said Jupiter. “You shall have his hair,” replied Numa. “I want a life,” said Jupiter. “The life of a fish,” said Numa. Jupiter laughed at the clever king, accepted these harmless offerings, and promised him a sign of Rome’s power the next day.

At sunrise, in front of all the people, a small bronze shield came floating down from a cloudless sky. It was called the ancile, and the Romans believed that Rome would be safe as long as it was kept. So that no thief could tell which was the real one, Numa had a skilled smith, Mamurius, make eleven perfect copies. Every March, a group of priests called the Salii danced through the streets of Rome, carrying the twelve shields and singing ancient songs.

## horatii | Legend | The Horatii and the Curiatii | Horātiī et Cūriātiī | Livy, book 1
When Tullus Hostilius was king, Rome went to war with Alba Longa, its neighbour. The two armies faced each other, but both sides knew that a long war would leave them weak. So they agreed to let a small fight decide everything. By chance, each army had a set of triplets: the Horatii on the Roman side and the Curiatii on the Alban side. The three brothers from each army would fight, and the side that won would rule the other.

The six young men fought in the space between the two armies. Soon two of the Roman brothers lay dead, and all three Albans were wounded. The Alban army cheered, and the Romans were in despair, for one Roman was left against three.

But the last Horatius was unhurt, and he was clever. He turned and ran. The three Curiatii chased him, but because they were wounded in different ways, they ran at different speeds and became spread out. Horatius turned round and fought each one on his own as he arrived. One by one, he defeated all three. Rome had won, and Alba Longa had to accept Roman rule.

## horatius-bridge | Legend | Horatius at the bridge | Horātius Cocles | Livy, book 2
Soon after the Romans drove out their last king, Lars Porsenna, the Etruscan king of Clusium, marched on Rome with a great army. The only way into the city from his side of the River Tiber was across a wooden bridge, the Pons Sublicius. As the Etruscans charged, the Roman soldiers guarding it panicked and ran.

One soldier, Horatius Cocles, stood his ground. He shouted to the others to cut down the bridge behind him while he held back the enemy. Two brave men, Spurius Lartius and Titus Herminius, stayed with him at first, but when the bridge was nearly down he sent them back. Alone, he faced the whole Etruscan army, insulting them and blocking the narrow way with his shield.

With a great crash, the bridge fell into the river. Horatius prayed: “Father Tiber, receive these weapons and this soldier kindly.” Then he leapt into the river in full armour and swam across to safety, while spears rained down around him. Rome was saved. As a reward he was given as much land as he could plough round in a day, and a statue of him was set up. Many centuries later, the poet Thomas Babington Macaulay retold his story in a famous English poem.

## mucius-scaevola | Legend | Mucius and the fire | Mūcius Scaevola | Livy, book 2
Lars Porsenna and his Etruscan army were besieging Rome, and the people inside were starving. A young Roman called Gaius Mucius decided to end the siege on his own. With the Senate’s permission, he hid a dagger under his clothes, swam across the Tiber and crept into the Etruscan camp.

He found a crowd of soldiers collecting their pay. Two men were sitting on a platform, dressed alike, and Mucius did not know which one was the king. He did not dare to ask, so he guessed, and stabbed the wrong man: the king’s secretary. He was seized and dragged before Porsenna.

The angry king threatened to burn him alive unless he revealed Rome’s plans. Mucius was not afraid. “See how little the body matters to those who have their eyes on glory,” he said, and he thrust his right hand into the fire burning on an altar, holding it there without flinching. Amazed by his courage, Porsenna set him free. Mucius then warned him that three hundred young Romans had sworn to try the same thing. Porsenna soon made peace. Because he had lost the use of his right hand, Mucius was given the name Scaevola, “left-handed”.

## cloelia | Legend | Cloelia’s escape | Cloelia | Livy, book 2
As part of the peace between Rome and the Etruscan king Lars Porsenna, the Romans had to hand over some of their young people as hostages. One of them was a girl called Cloelia. The hostages were kept in the Etruscan camp near the bank of the River Tiber.

Cloelia was determined to escape. One day she led a group of the girls out of the camp, past the guards, and down to the river. Then, while Etruscan spears flew around them, she led them swimming across the Tiber, and brought them all safely home to their families in Rome.

Porsenna was furious, and demanded that Cloelia be sent back, or the peace would be broken. The Romans honourably returned her. But Porsenna admired her courage so much that he set her free, and told her she could choose some of the other hostages to take home with her. She chose the youngest boys, because they were the most at risk. The Romans honoured her with something never given to a woman before: a statue of her on horseback, set up at the top of the Sacred Way.

## sibyl-books | Legend | The Sibyl’s books | Librī Sibyllīnī | Dionysius of Halicarnassus; Aulus Gellius, book 1
One day, a mysterious old woman came to Tarquin, the king of Rome. She carried nine books, which she said were full of prophecies about the future, and she offered to sell them to him. The price she asked was enormous. Tarquin laughed at her and sent her away.

She went off, burned three of the books, and came back. She offered the remaining six to Tarquin, for exactly the same price as before. Again the king laughed and refused, thinking she must be mad. Again she burned three, and came back with the last three books, still asking the same price.

This time Tarquin was puzzled and a little worried. He asked his priests, who told him that he had made a mistake in refusing a gift from the gods, and that he must buy the last books at any price. He paid the full amount, and the woman, who was the Sibyl, a prophetess of Apollo, disappeared and was never seen again. The Sibylline Books were kept in the Temple of Jupiter on the Capitol, and special priests looked in them for advice whenever Rome faced disaster.

## capitol-geese | History | The geese that saved Rome | Ānserēs Capitōlīnī | Livy, book 5
In about 390 BC, an army of Gauls from the north defeated the Romans and captured the city of Rome. The only part still holding out was the citadel on top of the Capitoline Hill, where the Roman defenders were starving.

One dark night, the Gauls found a steep path up the cliff. They climbed in silence, passing their weapons up to one another, so quietly that not even the guard dogs woke up. But on the hill lived the sacred geese of the goddess Juno. Even though the Romans were very hungry, they had not eaten the geese, because they were sacred. Now the geese heard the Gauls and began to cackle and flap their wings.

The noise woke Marcus Manlius, a former consul. He grabbed his weapons, rushed to the edge and knocked the first Gaul back down the cliff, so that he fell on the men below him. Other Romans joined him, and the attack was beaten off. Later, the Gauls agreed to leave in return for a thousand pounds of gold. When the Romans complained that the Gauls’ weights were false, the Gallic leader Brennus threw his sword on to the scales as well, saying: “Vae victis”, “woe to the conquered!”

## camillus-schoolmaster | Legend | Camillus and the treacherous teacher | Camillus et magister | Livy, book 5
In 394 BC the Roman general Marcus Furius Camillus was besieging the town of Falerii. The siege dragged on and it looked as if it would last a long time. Inside the town, a schoolmaster was in charge of teaching the sons of the leading families.

Every day the teacher took the boys outside the walls for exercise and games. One day he led them further and further away, until he walked them straight into the Roman camp. He went to Camillus and said: “I am handing you the children of the most important men in Falerii. With them as hostages, the town will have to surrender.”

Camillus was disgusted. “Rome does not fight wars against children,” he said, “and we have our own laws of war as well as of peace.” He had the teacher stripped, his hands tied behind his back, and he gave the boys sticks to beat their teacher all the way back into the town. The people of Falerii were so impressed by the Romans’ sense of fairness that they surrendered of their own accord, saying that they would rather live under Roman rule than their own.

## coriolanus | Legend | Coriolanus and his mother | Coriolānus | Livy, book 2; Plutarch, Life of Coriolanus
Gnaeus Marcius was a brave Roman soldier who won the name Coriolanus by capturing the town of Corioli. But he was proud and scornful of the ordinary people of Rome. When there was a famine, he argued that they should not be given cheap grain unless they gave up their rights. The people were so angry that he was put on trial and had to leave Rome as an exile.

Burning for revenge, Coriolanus went to the Volsci, Rome’s enemies, and led their army against his own city. They captured town after town and camped only five miles from Rome. The Romans sent messengers and then priests to beg him for peace, but he sent them all away.

Then the women of Rome came up with a plan. A group of them, led by his mother, Veturia, and his wife, Volumnia, with his little sons, walked out to the enemy camp. Coriolanus rushed to hug his mother, but she stopped him and asked whether she had come to a son or to an enemy. Her words broke his anger. He led the Volsci away, and Rome was saved. To honour the women, the Romans built a temple to Fortuna Muliebris, “the Fortune of Women”, on the spot.

## pyrrhus-fabricius | History | Fabricius and King Pyrrhus | Pyrrhus et Fabricius | Plutarch, Life of Pyrrhus
In 280 BC, Pyrrhus, a brilliant Greek general and king of Epirus, invaded Italy with an army that included war elephants, animals the Romans had never seen before. He beat the Romans in two battles, but lost so many of his own soldiers that he said: “If we win one more battle against the Romans, we shall be completely ruined.” We still call a victory that costs too much a “Pyrrhic victory”.

The Romans sent Gaius Fabricius, an honest man who was famously poor, to talk to Pyrrhus. The king offered him a large amount of gold, but Fabricius refused it. The next day, Pyrrhus tried to frighten him instead. He hid his largest elephant behind a curtain. At a signal the curtain was pulled back, and the elephant raised its trunk over Fabricius’ head with a terrifying trumpet. Fabricius calmly turned and smiled: “Your gold did not move me yesterday, and your beast does not move me today.”

Later, Pyrrhus’ own doctor secretly wrote to the Romans, offering to poison the king for a reward. Fabricius, by then a consul, sent the letter straight to Pyrrhus to warn him, saying that Rome wanted to win by fighting, not by treachery. Pyrrhus was so impressed that he set his Roman prisoners free.

## regulus | Legend | The promise of Regulus | Rēgulus | Cicero, On Duties, book 3; Horace, Odes, book 3
During the First Punic War, the Roman consul Marcus Atilius Regulus invaded Africa to attack Carthage. At first he was successful, but in 255 BC his army was defeated and he was taken prisoner.

Some years later, the Carthaginians sent Regulus to Rome with their ambassadors. They wanted to swap prisoners, and they thought Regulus would persuade the Senate to agree, because then he could go home. He promised them on oath that if the swap was refused, he would return to Carthage.

In the Senate, Regulus surprised everyone. He argued against the exchange: the Carthaginian prisoners were young and able to fight, while the Romans held by Carthage were few, and some of them had surrendered without a fight. The senators followed his advice. His friends and family begged him to stay safely in Rome, but Regulus said he had given his word. He went back to Carthage, knowing what was waiting for him, and the story says he was cruelly put to death. Historians today are not sure how much of this is true, but for the Romans, Regulus was the great example of a man who keeps his promise whatever it costs.

## hannibal-alps | History | Hannibal crosses the Alps | Hannibal Alpēs trānsit | Livy, book 21; Polybius, book 3
In 218 BC, the Carthaginian general Hannibal decided to attack Rome in a way no one expected: not by sea, but over land, from Spain, through southern France and across the Alps into Italy. He set out with a large army of foot soldiers, cavalry and around thirty-seven war elephants.

The crossing of the Alps, in the autumn, was terrible. Local tribes attacked from the slopes above, rolling rocks down on the long column of men and animals. Snow fell, the narrow paths were icy, and many men and pack animals slipped over the edge. To cheer up his exhausted soldiers, Hannibal showed them the plains of Italy far below and told them they were climbing over the walls of Rome itself.

On the way down, the army was blocked by a huge rock. According to Livy, Hannibal’s men cut down trees, built a great fire round the rock, and then poured sour wine (vinegar) on to the hot stone to crack it, so they could cut a path. Hannibal reached Italy with only part of his army, but he went on to beat the Romans in three great battles, including Cannae in 216 BC, one of the worst defeats in Roman history.

## archimedes-syracuse | History | Archimedes defends Syracuse | Archimēdēs Syrācūsīs | Plutarch, Life of Marcellus; Livy, book 25
In 214 BC, the Roman general Marcellus attacked the Greek city of Syracuse in Sicily, by land and by sea. He expected to capture it quickly. He had not reckoned with Archimedes, an old mathematician who was the greatest inventor of the ancient world.

Archimedes had built amazing machines to defend the city walls. Catapults hurled huge stones at the attackers. Cranes swung out over the walls, dropping heavy weights on to the Roman ships, or lowering an iron “claw” that grabbed a ship’s front end, lifted it up into the air, and then dropped it so that it sank. The Romans grew so frightened that, as Plutarch tells us, if they saw so much as a rope or a piece of wood poking over the walls, they ran away, crying that Archimedes was about to use another machine on them.

Marcellus had to settle down to a long siege, and the city was finally captured in 212 BC. Marcellus gave orders that Archimedes was not to be harmed, but a Roman soldier found him busy drawing mathematical diagrams in the sand, and killed him. A later story says that his last words were: “Do not disturb my circles!” Marcellus was deeply upset. More than a hundred years later, the Roman writer Cicero found Archimedes’ overgrown tomb, carved with a sphere inside a cylinder, his favourite discovery.

## caesar-pirates | History | Caesar and the pirates | Caesar et pīrātae | Plutarch, Life of Caesar; Suetonius, Julius Caesar
When Julius Caesar was a young man, about twenty-five years old, he sailed to the island of Rhodes to study public speaking. On the way, his ship was captured by pirates, who were a great danger in the Mediterranean at that time. They told him they would let him go for a ransom of twenty talents of silver. Caesar laughed at them. Did they not know who they had caught? He told them to ask for fifty.

While his friends went off to collect the money, Caesar stayed with the pirates for thirty-eight days, with only a doctor and two servants. He behaved as if he were their leader, not their prisoner. When he wanted to sleep, he sent someone to tell them to be quiet. He joined in their games and exercises, and he wrote poems and speeches which he read aloud to them. If they did not admire them, he called them uneducated barbarians to their faces, and he often told them, laughing, that he would have them executed. They thought he was joking.

As soon as the ransom was paid and Caesar was set free, he gathered some ships, sailed straight back, and captured the pirates. He took back his money and carried out his threat, just as he had promised. It was a sign of the ruthless, determined man he would become.

## rubicon | History | Crossing the Rubicon | Rubicō | Suetonius, Julius Caesar; Plutarch, Life of Caesar
In January 49 BC, Julius Caesar was in northern Italy with one legion. He had spent nine years conquering Gaul, and he was hugely popular with his soldiers. But his enemies in the Senate, supported by his great rival Pompey, ordered him to give up his army and come back to Rome as an ordinary citizen. Caesar feared that if he did, he would be put on trial and ruined.

The border between his province and Italy itself was a small river called the Rubicon. By law, a general could not bring his army across it into Italy. Doing so would mean civil war. When Caesar reached the river, he hesitated for a long time, thinking about the terrible consequences either way.

Suetonius says that a mysterious figure of great size and beauty suddenly appeared nearby, playing a reed pipe. He seized a trumpet from one of the soldiers, blew a mighty blast, and crossed the river. “Let us go where the signs of the gods and the injustice of our enemies call us,” said Caesar. “The die is cast!” In Latin, “Alea iacta est”. Today, “crossing the Rubicon” means making a decision that you cannot go back on.

## ides-march | History | The Ides of March | Īdūs Mārtiae | Suetonius, Julius Caesar; Plutarch, Life of Caesar
By 44 BC, Julius Caesar had won the civil war and been made dictator for life. Some senators feared he wanted to become a king, which the Romans hated. A group of about sixty, led by Brutus and Cassius, plotted to kill him.

There were many warnings. A soothsayer named Spurinna told Caesar to beware of a danger that would come no later than the Ides of March, the 15th day of the month. The night before, his wife Calpurnia dreamt that she was holding his murdered body, and she begged him not to go out. Caesar nearly stayed at home, but one of the plotters persuaded him to go to the Senate meeting.

On the way, Caesar passed Spurinna and joked: “The Ides of March have come.” “Yes,” replied the soothsayer, “but they have not gone.” In the meeting hall beside the Theatre of Pompey, the plotters surrounded Caesar and stabbed him twenty-three times, and he fell dead at the foot of Pompey’s statue. Suetonius says that some people reported that, when he saw Brutus, he said in Greek: “You too, my child?” The famous words “Et tu, Brute?” were written much later by William Shakespeare.

## boudica | History | Boudica’s revolt | Boudica | Tacitus, Annals, book 14
Prasutagus was king of the Iceni, a British tribe in what is now Norfolk, and an ally of Rome. When he died, in about AD 60, he left half his kingdom to the emperor Nero, hoping that this would keep his family safe. Instead, Roman officials and soldiers seized everything. His widow, Boudica, was flogged, and her two daughters were cruelly treated.

Boudica raised a huge army of the Iceni and their neighbours, the Trinovantes. The Roman governor, Suetonius Paulinus, was far away, attacking the island of Anglesey in Wales. The Britons stormed Camulodunum (Colchester), the first Roman town in Britain, and burned it to the ground. Then they destroyed Londinium (London) and Verulamium (St Albans). Archaeologists still find a red layer of burnt earth from these fires.

Suetonius Paulinus gathered his army and chose a narrow valley with a forest behind him. Boudica rode in front of her troops in a chariot with her daughters, encouraging them. But the disciplined Roman legions, though greatly outnumbered, won a crushing victory. Tacitus says that Boudica then took poison. Today a bronze statue of her in her chariot stands beside the River Thames, near the Houses of Parliament.

## vesuvius-pliny | History | Pliny and the eruption of Vesuvius | Vesuvius mōns | Pliny the Younger, Letters, book 6
In AD 79, Pliny the Elder was in charge of the Roman fleet at Misenum, on the Bay of Naples. He was a famous scholar who had written an encyclopaedia, and his seventeen-year-old nephew, also called Pliny, was staying with him. One afternoon, the boy’s mother pointed out a strange cloud rising over the bay. It was shaped, the young Pliny later wrote, like an umbrella pine tree: a tall trunk spreading out into branches at the top.

His uncle, curious, ordered a boat to go and see it more closely. Then a message arrived from a friend, Rectina, begging to be rescued from her villa at the foot of the mountain. Pliny the Elder changed his plan and launched the large warships to rescue people from the coast. As ash and burning stones rained down on the ships, the helmsman wanted to turn back. “Fortune favours the brave,” Pliny said, and he sailed on to his friend Pomponianus at Stabiae.

There, to calm everyone, he had a bath, ate dinner and even went to sleep, snoring loudly. But the courtyard was filling with ash, and they had to wake him. They went down to the shore with pillows tied to their heads to protect them from the falling stones, but the sea was too rough. Pliny the Elder lay down on the beach and died, probably overcome by the fumes. His nephew described it all, years later, in a letter to the historian Tacitus.

## androcles-lion | Legend | Androclus and the lion | Androclus et leō | Aulus Gellius, Attic Nights, book 5
Aulus Gellius tells a story which, he says, the writer Apion saw happen with his own eyes. In the Circus Maximus in Rome, a great show was being given with wild animals. One lion was bigger and fiercer than all the rest. A slave called Androclus, who had been condemned to fight the beasts, was sent into the arena.

When the lion saw Androclus, it stopped still. Then it walked slowly up to him, wagging its tail like a friendly dog, and gently licked his hands and feet. Androclus, who had been half dead with fear, looked at the lion and recognised it. The crowd roared in amazement.

The emperor called Androclus over and asked him to explain. Androclus said that he had once run away from a cruel master in Africa and hidden in a cave. A lion had limped in, with a huge thorn in its paw, and held out its paw to him as if asking for help. Androclus pulled out the thorn and cleaned the wound. For three years, he and the lion shared the cave and the lion brought him meat. When he was finally recaptured, he was sent to Rome to die in the arena. The emperor set Androclus free and gave him the lion. Afterwards he led it round the city on a thin lead, and people said: “This is the lion who was a man’s host, and this is the man who was a lion’s doctor.”

## daedalus-icarus | Myth | Daedalus and Icarus | Daedalus et Īcarus | Ovid, Metamorphoses, book 8
Daedalus was the cleverest inventor in the world. He had built the Labyrinth for King Minos of Crete, but now Minos would not let him leave the island. Daedalus longed to go home to Athens with his young son, Icarus. “Minos may rule the land and the sea,” he said, “but he does not rule the sky.”

So he collected feathers, and arranged them in rows, from short to long, like the pipes of a shepherd’s pan-pipes. He tied them together with thread in the middle and fixed them with wax at the ends, then bent them gently into the shape of birds’ wings. Icarus played beside him, chasing feathers that blew away and pressing the soft wax with his thumb.

Before they set off, Daedalus warned his son: “Fly in the middle way. If you fly too low, the sea spray will make your wings heavy; if you fly too high, the sun will burn them.” They took off, and a fisherman, a shepherd and a ploughman looked up in amazement, thinking they were gods. But Icarus loved flying and soared higher and higher. The sun softened the wax, his feathers fell away, and he dropped into the sea, calling his father’s name. That part of the sea is still called the Icarian Sea, and the island where Daedalus buried his son is Icaria.

## midas-gold | Myth | The golden touch | Midās et aurum | Ovid, Metamorphoses, book 11
Midas was the king of Phrygia. One day, some of his people found old Silenus, the companion of the god Bacchus, who had wandered off and got lost. Midas looked after him kindly and returned him to Bacchus. The grateful god offered Midas any reward he wanted.

Midas chose: “Let everything I touch turn to gold.” Bacchus granted the wish, although he was sorry that Midas had not chosen something better. At first, Midas was delighted. He snapped a twig from an oak tree and it turned to gold. He picked up a stone, a clod of earth and an apple, and they all became gold. He touched the doorposts of his palace and they gleamed.

Then his servants brought him dinner. As soon as he touched the bread, it went hard and golden. When he tried to bite into his food, his teeth met solid metal. When he drank wine, molten gold ran into his mouth. Rich but starving, Midas begged Bacchus to take back his gift. The god told him to wash in the source of the River Pactolus. Midas did so, and the golden touch flowed out of him into the water. Ever since, Ovid says, the river’s sand has glittered with gold.

## midas-ears | Myth | King Midas has donkey’s ears | Midās et aurēs asinī | Ovid, Metamorphoses, book 11
After the golden touch, Midas hated riches and went to live in the countryside, where he worshipped Pan, the god of shepherds. Pan was very proud of his music on the reed pipes, and he boasted that he played better than Apollo, the god of music, on his lyre. So a contest was held, with the mountain god Tmolus as judge.

Pan played his rustic tune first, and Midas, who happened to be listening, loved it. Then Apollo played his golden lyre so beautifully that Tmolus at once declared him the winner. Everyone agreed, except Midas, who said loudly that the judgement was unfair. Apollo decided that ears which could not tell good music from bad did not deserve to be human. He stretched Midas’ ears, filled them with grey hair, and made them twitch: they became the ears of a donkey.

Midas was so embarrassed that he hid them under a purple turban. But his barber, who cut his hair, saw them. The barber was bursting to tell someone, but did not dare. So he dug a hole in the ground, whispered into it, “King Midas has donkey’s ears,” and filled it in again. Soon a clump of reeds grew on the spot, and when the wind blew through them, they whispered the secret to everyone.

## arachne | Myth | Arachne’s weaving | Arachnē | Ovid, Metamorphoses, book 6
Arachne was a girl from Lydia who was the most wonderful weaver in the world. Even the nymphs came out of the woods and rivers to watch her spin and weave. People said she must have been taught by Minerva, the goddess of weaving, but Arachne was offended. “Let Minerva compete with me,” she said. “If I lose, she can do what she likes with me.”

Minerva came to her disguised as an old woman with grey hair and a stick, and kindly advised her to ask the goddess’ pardon. Arachne rudely told the old woman to mind her own business. At once Minerva threw off her disguise and the contest began. Minerva wove a picture of her own victory over Neptune for the city of Athens, with the twelve gods sitting in majesty. Arachne wove pictures of the gods behaving badly, tricking people by changing their shapes.

Arachne’s tapestry was perfect: not even Minerva could find a fault in it. But the angry goddess tore it to pieces and struck Arachne with her shuttle. Arachne was in despair. Then Minerva sprinkled her with the juice of a magic herb. Her hair fell out, her head shrank, her body became tiny, and her fingers became thin legs. She had become a spider, still spinning and weaving. That is why scientists call spiders arachnids.

## baucis-philemon | Myth | Baucis and Philemon | Baucis et Philēmōn | Ovid, Metamorphoses, book 8
Jupiter and Mercury once disguised themselves as poor travellers and visited the land of Phrygia. They knocked on a thousand doors, asking for somewhere to rest, and a thousand doors were shut in their faces. At last they came to a tiny cottage with a roof of straw and reeds, where an old couple, Baucis and Philemon, had lived together happily all their lives.

The old couple welcomed the strangers in. Baucis blew on the embers to light a fire, and they cooked a simple meal of cabbage, a little bacon, olives, radishes, cheese and eggs, with nuts, figs and apples to follow. Then Baucis and Philemon noticed something strange: however much wine they poured, the mixing bowl kept filling up again by itself. Terrified, they realised that their guests were gods, and they tried to catch their only goose to cook for them. The goose ran to the gods for protection, and the gods told them to spare it.

The gods led the couple up a hill and sent a flood to drown their unkind neighbours. The cottage became a marble temple with a golden roof. Jupiter offered them anything they wanted, and they asked to be the temple’s priests, and to die at the same moment, so that neither would have to live without the other. Many years later, as they stood in front of the temple, they saw leaves sprouting from each other. Baucis became a lime tree and Philemon an oak, growing side by side.

## phaethon | Myth | Phaethon and the chariot of the Sun | Phaëthōn | Ovid, Metamorphoses, books 1 and 2
Phaethon’s friends laughed at him when he said his father was the Sun god. To prove it, he travelled east to the Sun’s glittering palace. His father welcomed him, and to show that Phaethon really was his son, he swore by the River Styx, an oath that even gods cannot break, that he would give him anything he asked for.

Phaethon asked to drive the chariot of the Sun across the sky for one day. His father was horrified. Not even Jupiter could control those fire-breathing horses, he said, and the path was steep and dangerous. But Phaethon would not change his mind, and the oath could not be broken. So the Sun covered his son’s face with a magic ointment to protect him from the flames, gave him a crown of rays and begged him to hold the reins tightly.

The horses felt how light the chariot was without their master, and they bolted. They left their path and ran wild, too high and then too low. Rivers boiled, forests caught fire and the earth cracked. To save the world, Jupiter hurled a thunderbolt at Phaethon, who fell, blazing like a shooting star, into the River Eridanus, which we call the Po. His sisters wept for him so long on the river bank that they turned into poplar trees, and their tears hardened into amber.

## orpheus-eurydice | Myth | Orpheus and Eurydice | Orpheus et Eurydicē | Virgil, Georgics, book 4; Ovid, Metamorphoses, book 10
Orpheus was the greatest musician who ever lived. When he sang and played his lyre, wild animals came to listen, trees bent their branches towards him and even rocks moved. He married a beautiful nymph called Eurydice, but soon after their wedding, as she walked through a meadow, she was bitten by a snake and died.

Orpheus was heartbroken. He dared to go down into the Underworld, where no living person was allowed, to ask for her back. He stood before Pluto and Proserpina, the king and queen of the dead, and sang of his grief. His song was so beautiful that the ghosts wept. Tantalus stopped trying to reach the water that always slipped away from him, and Sisyphus sat down on the rock he had to push up a hill for ever.

Pluto and Proserpina agreed to let Eurydice go, on one condition: Orpheus must lead her up to the world of the living without looking back at her until they were out. They climbed the steep, dark, silent path. Near the top, Orpheus became afraid that she was not following, and longed to see her. He turned round, and at once Eurydice slipped back into the darkness, whispering a last farewell. He had lost her a second time, and this time for ever.
`;

root.MYTHS_GREEK = `
## kronos-stone | Myth | Zeus and the stone | Κρόνος καὶ ὁ λίθος | Hesiod, Theogony
Long before the Olympian gods, the world was ruled by the Titans, and their king was Kronos. He had been warned that one of his own children would overthrow him, just as he had overthrown his father. So every time his wife Rhea gave birth, Kronos swallowed the baby whole: Hestia, Demeter, Hera, Hades and Poseidon all disappeared inside him.

When Rhea was about to have her sixth child, she was determined to save him. She went secretly to the island of Crete, and there she gave birth to Zeus and hid him in a cave. Then she wrapped a large stone in baby clothes and gave it to Kronos. Without looking, he gulped it down, thinking he had swallowed his son. Later writers say that in Crete the baby was fed with the milk of a goat, and that young warriors clashed their spears on their shields outside the cave so that Kronos would not hear him crying.

When Zeus grew up, he tricked Kronos into vomiting up all the children he had swallowed, and the stone came out first. Zeus and his brothers and sisters then fought a long war against the Titans, and won. Zeus set up the stone at Delphi, as a sign for people to wonder at, and visitors to Delphi were later shown a sacred stone said to be the very one.

## prometheus-fire | Myth | Prometheus steals fire | Προμηθεύς | Hesiod, Theogony and Works and Days
Prometheus was a Titan who was clever and cunning, and he was a friend to human beings. Once, when gods and humans met to decide how sacrifices should be shared, Prometheus killed an ox and divided it into two piles. In one he hid the good meat inside the ox’s stomach, which looked disgusting. In the other he wrapped the bare bones in shiny fat, so that they looked delicious. He told Zeus to choose.

Zeus chose the bones wrapped in fat, and ever since then, the Greeks said, people have burned the bones for the gods and kept the meat to eat themselves. Zeus was furious at the trick, and to punish humans he hid fire from them. Without fire, they could not cook, keep warm or make tools.

But Prometheus climbed up to heaven, and stole a spark of fire. He hid it inside the hollow stalk of a giant fennel plant and carried it down to earth. When Zeus saw the glow of fires shining in people’s houses, he was enraged. He had Prometheus chained to a rock, and every day an eagle came and ate his liver, which grew back again each night. Many years later, the hero Heracles shot the eagle and set Prometheus free.

## pandora | Myth | Pandora’s jar | Πανδώρα | Hesiod, Works and Days
After Prometheus stole fire, Zeus planned a new punishment for human beings. He ordered Hephaestus, the craftsman god, to mix earth and water and make a woman, as beautiful as a goddess. Athena taught her to weave and dressed her in fine clothes, Aphrodite gave her charm and Hermes gave her a clever tongue. She was named Pandora, which means “all gifts”, because all the gods gave her presents.

Hermes took Pandora to Prometheus’ brother, Epimetheus. Prometheus had warned his brother never to accept a gift from Zeus, but Epimetheus forgot, and welcomed her. In the house there was a large storage jar with a lid. Nobody knew what was inside.

Pandora lifted the lid. Out flew all the evils that trouble human beings: illness, hard work, sorrow and countless other troubles, which spread across the whole world. Before then, people had lived without them. Pandora slammed the lid back on, but it was too late. Only one thing remained inside, under the rim of the jar: Hope. In Hesiod’s story it was a large jar, a pithos. It only became a “box” because of a mistake in a translation many centuries later.

## persephone | Myth | Demeter and Persephone | Περσεφόνη | Homeric Hymn to Demeter
Persephone, the daughter of Demeter, goddess of the harvest, was picking flowers in a meadow with her friends. She reached for a wonderful narcissus flower, and as she did, the earth split open. Hades, the king of the Underworld, burst out in his golden chariot, seized her and carried her down to his kingdom to be his queen.

Demeter heard her daughter’s cry and searched the whole earth for nine days, carrying flaming torches. At last Helios, the Sun, who sees everything, told her what had happened and that Zeus had agreed to it. In grief and anger, Demeter left the gods and wandered among humans, disguised as an old woman. She refused to let anything grow. Crops failed and people starved, and the gods received no more sacrifices.

Zeus finally sent Hermes to bring Persephone back. Hades let her go, but first he gave her a pomegranate seed to eat. Anyone who has eaten the food of the dead must return to them. So Persephone had to spend a third of every year in the Underworld with Hades, and the rest with her mother. The Greeks said that when Persephone is below the earth, Demeter mourns and nothing grows; when she returns, it is spring.

## hermes-cattle | Myth | Baby Hermes steals Apollo’s cattle | Ἑρμῆς καὶ αἱ βόες | Homeric Hymn to Hermes
Hermes was born at dawn in a cave on Mount Kyllene in Arcadia. By midday he had climbed out of his cradle. Outside the cave he found a tortoise, and he had a brilliant idea: he used its shell to make the first lyre, and sat down to sing a song about himself.

In the evening he set off to find something to eat, and came upon the cattle of his big brother Apollo grazing in a meadow. He stole fifty cows. To fool anyone who followed, he drove them backwards, so their hoofprints pointed the wrong way, and he made himself huge sandals out of twigs to hide his own footprints. He hid the cows in a cave, and then crept back to his cradle and wrapped himself up as if he were an innocent baby.

Apollo soon worked out who the thief was and stormed into the cave. Hermes swore he was only a newborn baby who knew nothing about cows. Apollo dragged him off to Zeus, who laughed so much at the clever little thief that he told the brothers to make friends. Hermes gave Apollo the lyre, and Apollo was so delighted with it that he let Hermes keep the cattle. That is why Apollo became the god of music, and Hermes the god of thieves, tricks and travellers.

## athena-poseidon | Myth | The contest for Athens | Ἀθηνᾶ καὶ Ποσειδῶν | Apollodorus, Library, book 3; Herodotus, book 8
In the days of Cecrops, the first king of Athens, two gods both wanted to be the protector of the city: Poseidon, god of the sea, and Athena, goddess of wisdom. They agreed to a contest, and each would give the city a gift.

Poseidon struck the rock of the Acropolis with his trident, and a spring of water gushed out. But it was salt water, like the sea, which nobody could drink. Then Athena planted an olive tree. It would give the people food, oil for cooking and for their lamps, and wood. The gods judged that Athena’s gift was the better one, so the city was named Athens after her. Angry at losing, Poseidon flooded the plain nearby.

The Athenians showed visitors the marks of the contest on the Acropolis for centuries: the marks of the trident in the rock, and Athena’s sacred olive tree. Herodotus says that when the Persians captured Athens in 480 BC, they burned the olive tree. But the very next day, a new shoot had grown from the burnt stump. The Athenians took it as a sign that their city would survive. An olive tree still grows on that spot today.

## perseus-medusa | Myth | Perseus and Medusa | Περσεὺς καὶ ἡ Μέδουσα | Apollodorus, Library, book 2
Perseus lived with his mother, Danaë, on the island of Seriphos. The king of the island, Polydectes, wanted to get rid of Perseus, so he tricked the young man into promising to bring him the head of Medusa, a Gorgon. Medusa had snakes for hair, and anyone who looked at her face was turned to stone.

The gods Athena and Hermes helped Perseus. First he visited the Graiai, three old sisters who shared one eye and one tooth between them. He snatched the eye as they passed it from one to another, and would not give it back until they told him the way to the nymphs. The nymphs lent him winged sandals, a special bag and a cap that made him invisible, and Hermes gave him a sickle of unbreakable metal.

Perseus flew to the edge of the world, where the Gorgons lay asleep. So that he did not look at Medusa directly, he looked at her reflection in his polished bronze shield, while Athena guided his hand, and he cut off her head. From her neck sprang the winged horse Pegasus. Perseus put the head in his bag and escaped invisibly from the other Gorgons. On the way home he rescued the princess Andromeda from a sea monster. Back on Seriphos, he held up Medusa’s head and turned Polydectes and his friends to stone.

## theseus-minotaur | Myth | Theseus and the Minotaur | Θησεὺς καὶ ὁ Μινώταυρος | Plutarch, Life of Theseus; Apollodorus
King Minos of Crete had defeated Athens in war, and every nine years he forced the Athenians to send seven young men and seven young women to Crete. There they were shut in the Labyrinth, a maze built by Daedalus, where the Minotaur lived: a monster with the body of a man and the head of a bull, which ate them.

Theseus, son of King Aegeus of Athens, volunteered to go as one of the fourteen. The ship sailed with black sails, as a sign of mourning. Theseus promised his father that if he killed the Minotaur, he would change them to white sails on the way home.

In Crete, Minos’ daughter Ariadne fell in love with Theseus. She gave him a ball of thread, a trick she had learnt from Daedalus. Theseus tied one end to the entrance, unwound it as he went deep into the maze, killed the Minotaur, and followed the thread back out. He sailed away with Ariadne and the young Athenians, but he left Ariadne on the island of Naxos, where the god Dionysus found her and married her. And Theseus forgot to change the sails. Aegeus, watching from the cliffs, saw the black sails, thought his son was dead and threw himself into the sea. That is why it is called the Aegean Sea.

## nemean-lion | Myth | Heracles and the Nemean lion | ὁ Νεμεαῖος λέων | Apollodorus, Library, book 2
The goddess Hera hated Heracles, and she sent a madness on him in which he did a terrible thing. To make up for it, the oracle at Delphi told him that he must serve his cousin Eurystheus, king of Tiryns, and carry out the tasks he set. These became the famous Twelve Labours.

The first task was to kill the lion of Nemea and bring back its skin. This was no ordinary lion. Its skin could not be pierced by any weapon. Heracles shot arrows at it, but they bounced off. He hit it with his great club of olive wood, but the lion simply went back into its cave.

The cave had two entrances. Heracles blocked one of them, went in through the other, and wrestled the lion with his bare hands. He wrapped his arms round its neck and squeezed until it died. Then he carried it back to Tiryns. When Eurystheus saw the dead lion, he was so terrified of Heracles’ strength that he ordered him never to enter the city again, but to show his trophies outside the gates. He even had a bronze jar made and hidden under the ground, so he could hide in it. Afterwards, Heracles wore the lion’s skin as armour, with its head as a helmet, and that is how he is shown in Greek art.

## augean-stables | Myth | Heracles and the Augean stables | Ἡρακλῆς καὶ Αὐγείας | Apollodorus, Library, book 2
For one of his labours, Eurystheus set Heracles a task that was meant to be humiliating as well as impossible. King Augeas of Elis owned enormous herds of cattle, and their stables had not been cleaned for many years. Heracles had to clear out all the dung in one single day.

Heracles did not tell Augeas that this was one of his labours. Instead, he offered to clean the stables in a day if the king would give him a tenth of his cattle as payment. Augeas laughed and agreed, sure that it could not be done.

Heracles did not pick up a shovel. He made a hole in the wall of the stable yard, and another hole on the other side. Then he dug channels to change the course of two nearby rivers, the Alpheus and the Peneus, so that they flowed straight through the stables and washed all the dung away. When Augeas found out that Heracles had been ordered to do it anyway, he refused to pay. And Eurystheus refused to count the labour, because Heracles had done it for a reward. Today, an untidy mess that needs a huge clean-up is sometimes called an “Augean stable”.

## jason-fleece | Myth | Jason and the Golden Fleece | Ἰάσων καὶ τὸ χρυσόμαλλον δέρας | Apollonius of Rhodes, Argonautica; Apollodorus
Jason’s uncle Pelias had stolen the throne of Iolcus from Jason’s father. When Jason grew up and claimed it back, Pelias agreed, but only if Jason first brought him the Golden Fleece, the wool of a magical golden ram, which hung in a grove far away in Colchis, at the eastern end of the Black Sea, guarded by a dragon that never slept.

Jason had a ship built, the Argo, and gathered a crew of heroes called the Argonauts, including Heracles, Orpheus and the twins Castor and Polydeuces. After many adventures, they reached Colchis. King Aeetes said Jason could have the fleece if he yoked two fire-breathing bulls with bronze hooves, ploughed a field and sowed it with dragon’s teeth.

The king’s daughter, Medea, who had magic powers, fell in love with Jason. She gave him an ointment that protected him from fire. He yoked the bulls and ploughed the field. When he sowed the dragon’s teeth, armed warriors sprang up out of the ground, but Jason threw a stone into the middle of them, and they began to fight each other. That night, Medea used her magic to put the dragon to sleep, Jason took the fleece, and they sailed away with the Argonauts.

## bellerophon | Myth | Bellerophon and the Chimaera | Βελλεροφόντης καὶ Πήγασος | Homer, Iliad, book 6; Pindar
Bellerophon was a brave and handsome young hero. He was staying at the court of King Proetus, when the queen told lies about him. Proetus believed her, but did not want to kill a guest himself. So he sent Bellerophon to the king of Lycia, his father-in-law, carrying a folded tablet. Inside were secret signs telling the king to kill the person who brought the message. This is the only time writing is mentioned in Homer’s poems.

The king of Lycia did not want to kill a guest either, so he sent Bellerophon to fight the Chimaera, a fire-breathing monster that was a lion in front, a snake behind and a goat in the middle. Surely, the king thought, it would kill him.

Pindar tells how the goddess Athena gave Bellerophon a golden bridle, so that he could tame the winged horse Pegasus. Riding Pegasus high above the Chimaera, out of reach of its flames, Bellerophon shot it with arrows and killed it. He survived every other deadly task the king gave him, and the king finally realised that he must be favoured by the gods. He gave Bellerophon his daughter in marriage and half his kingdom. But later, Bellerophon grew too proud and tried to fly Pegasus up to Mount Olympus. Zeus sent a gadfly to sting the horse, and Bellerophon fell back to earth.

## sphinx-riddle | Myth | The riddle of the Sphinx | Οἰδίπους καὶ ἡ Σφίγξ | Apollodorus, Library, book 3; Sophocles, Oedipus the King
The city of Thebes was terrorised by the Sphinx, a monster with the body of a lion, the wings of a bird and the face of a woman. She sat on a rock near the city and asked everyone who passed a riddle. If they could not answer it, she killed them. Many Thebans had tried and failed.

The riddle was this: “What is it that has one voice, and walks on four feet, then on two feet, and then on three?” Later storytellers put it as four feet in the morning, two at midday and three in the evening. Nobody could work it out, until a young stranger arrived called Oedipus.

Oedipus thought about it and answered: “A human being. As a baby, in the morning of life, a person crawls on hands and knees. As an adult, in the middle of life, they walk on two feet. And in old age, the evening of life, they walk with a stick, which is a third foot.” He was right. The Sphinx was so furious that she threw herself off her rock, and Thebes was free. The grateful Thebans made Oedipus their king. But his story did not end happily, and the playwright Sophocles turned it into one of the most famous tragedies ever written.

## trojan-horse | Myth | The wooden horse | ὁ δούρειος ἵππος | Homer, Odyssey, books 4 and 8; Virgil, Aeneid, book 2
For ten years the Greeks besieged Troy, but they could not break through its walls. Then cunning Odysseus had an idea. With the help of the goddess Athena, a craftsman called Epeius built an enormous wooden horse, hollow inside. Odysseus and the best Greek warriors climbed into its belly. The rest of the Greeks burned their camp and sailed away, but only as far as a nearby island, where they hid.

The Trojans came out and found the horse standing on the beach. They argued about what to do with it: should they break it open, throw it off a cliff, or keep it as a gift to the gods? In the end they dragged it into the city, celebrating, because they thought the war was over.

The Odyssey tells how Helen came and walked round the horse that evening, calling out the names of the Greek leaders and imitating the voices of their wives. The men inside longed to answer. One of them, Anticlus, was about to call out, but Odysseus clamped his hand over his mouth until she went away. In the night, the Greeks climbed out, opened the gates to their army, which had sailed back in the dark, and Troy fell. We still say “Trojan horse” for a trick that gets an enemy inside, including a kind of computer virus.

## priam-achilles | Myth | Priam and Achilles | Πρίαμος καὶ Ἀχιλλεύς | Homer, Iliad, book 24
Achilles, the greatest Greek warrior at Troy, had killed the Trojan prince Hector in revenge for the death of his best friend, Patroclus. Still raging with grief, he would not let Hector be buried, but dragged his body behind his chariot. Hector’s old father, King Priam, was heartbroken.

The gods took pity on Priam. Guided by the god Hermes, the old king drove a wagon full of treasure out of Troy at night, straight through the Greek camp, and into Achilles’ hut. Before anyone could stop him, he knelt and kissed the hands of the man who had killed his son. He asked Achilles to think of his own father, Peleus, an old man far away who longed for his son to come home.

Achilles was deeply moved. He thought of his father, whom he knew he would never see again, and of Patroclus, and he wept. Priam wept too, for Hector. Then Achilles gently raised the old man up. He gave back Hector’s body, and promised to hold off the Greek army for eleven days, so that the Trojans could mourn and bury him. The Iliad, the greatest war poem ever written, ends not with a battle but with Hector’s funeral.

## odysseus-cyclops | Myth | Odysseus and the Cyclops | ὁ Κύκλωψ | Homer, Odyssey, book 9
On his way home from Troy, Odysseus landed on an island and went exploring with twelve of his men. They found a huge cave full of cheeses and lambs, and waited inside for the owner. He was Polyphemus, a giant Cyclops with one eye in the middle of his forehead, and a son of the sea god Poseidon. He drove his sheep into the cave, rolled an enormous stone across the entrance and, when he saw the Greeks, snatched two of them and ate them.

Odysseus made a plan. He gave Polyphemus some very strong wine. The Cyclops liked it, asked for more, and asked Odysseus his name. “My name is Nobody,” said Odysseus. When the giant fell into a drunken sleep, Odysseus and his men heated a sharpened olive-wood stake in the fire and drove it into his eye. Polyphemus screamed for help, and the other Cyclopes came running. “Who is hurting you?” they shouted. “Nobody is hurting me!” he roared. So they went away.

In the morning, the blinded Cyclops rolled back the stone to let his sheep out, feeling their backs as they passed. But Odysseus had tied each of his men under the bellies of the sheep, and he clung on underneath the biggest ram himself. They escaped to their ship. As they sailed off, Odysseus could not resist shouting out his real name, and Polyphemus prayed to his father Poseidon, who made sure that Odysseus’ journey home took ten long years.

## sirens | Myth | Odysseus and the Sirens | αἱ Σειρῆνες | Homer, Odyssey, book 12
The witch-goddess Circe warned Odysseus about the next danger on his journey: the Sirens. They sat in a meadow by the sea, singing so beautifully that any sailor who heard them steered towards them and never came home again. Around them lay heaps of bones.

Circe told Odysseus what to do. When the ship came near the Sirens’ island, the wind dropped and the sea went calm, so the crew took to their oars. Odysseus cut up a large round of beeswax, softened it in his hands and pressed it into the ears of all his men, so that they could hear nothing. But Odysseus wanted to hear the song himself. So he told his men to tie him tightly to the mast, and if he begged to be untied, to tie him even tighter.

As they rowed past, the Sirens sang to him, promising that they knew everything that had happened at Troy, and everything that happens on earth, and that anyone who listened would go home wiser. Odysseus longed to go to them, and signalled to his men with his eyebrows to set him free. But two of his crew, Perimedes and Eurylochus, got up and tied him with even more rope. They rowed on until the song faded away, and only then took the wax out of their ears and untied him.

## argos-dog | Myth | Argos, the faithful dog | Ἄργος ὁ κύων | Homer, Odyssey, book 17
After twenty years away, ten fighting at Troy and ten trying to get home, Odysseus finally reached his island of Ithaca. But his palace was full of greedy men who wanted to marry his wife, Penelope, and take his kingdom. So the goddess Athena disguised him as a ragged old beggar, so that nobody would recognise him.

Odysseus walked towards his palace with his loyal swineherd, Eumaeus, who did not know who he was. Outside the gate, lying on a heap of dung, was an old dog, neglected and covered in fleas. His name was Argos. Odysseus had raised him as a puppy, just before he left for Troy. Argos had once been a swift hunting dog that no animal could escape.

As Odysseus came near, Argos recognised his master, even after twenty years and even in disguise. He wagged his tail and dropped his ears, but he was too weak to get up and go to him. Odysseus could not greet his dog, or his disguise would be discovered. He turned his head away and secretly wiped away a tear. And as soon as Argos had seen his master once again, he died.

## odysseus-bow | Myth | The test of the bow | τὸ τόξον τοῦ Ὀδυσσέως | Homer, Odyssey, books 2 and 21
While Odysseus was away, more than a hundred suitors crowded into his palace, eating his food and demanding that his wife Penelope choose one of them to marry. Penelope was clever. She said she would choose once she had finished weaving a burial cloth for Odysseus’ old father. Every day she wove, and every night she secretly unpicked what she had woven. She fooled the suitors for three years, until a servant gave her away.

At last, Penelope announced a contest. She brought out the great bow that had belonged to Odysseus. Whoever could string it, and shoot an arrow through the holes of twelve axe heads set up in a row, would become her husband. One by one, the suitors tried to bend the bow to string it, but none of them was strong enough. They even warmed it by the fire and rubbed it with fat, but it was no use.

Then the old beggar in the corner asked if he could try. The suitors jeered, but the beggar was Odysseus in disguise. He picked up the bow and strung it as easily as a musician fits a new string to his lyre. He plucked the string, and it sang like a swallow. Zeus sent a clap of thunder as a sign. Odysseus shot the arrow cleanly through all twelve axes, and then turned his bow on the suitors.

## arion-dolphin | Legend | Arion and the dolphin | Ἀρίων καὶ ὁ δελφίς | Herodotus, book 1
Herodotus tells a story that he heard from the people of Corinth. Arion was the finest singer and lyre player of his day, and he lived at the court of Periander, ruler of Corinth. He travelled to Italy and Sicily, where he earned a fortune from his music, and then hired a Corinthian ship to sail home.

Out at sea, the sailors decided to throw him overboard and keep his money. Arion begged them to take the money and spare his life, but they refused. So he asked for one last favour: to sing one final song, dressed in his full costume. The sailors agreed, pleased to hear the best singer in the world for free. Arion put on his robes, stood on the deck and sang. Then he leapt into the sea.

The sailors sailed on to Corinth. But a dolphin had picked Arion up on its back and carried him all the way to Cape Taenarum in southern Greece. From there he went to Corinth and told Periander everything. Periander did not believe him and kept him under guard until the ship arrived. When the sailors came, he asked them where Arion was. They said he was safe and well in Italy. At that moment, Arion appeared, dressed exactly as he was when he jumped, and the sailors could deny it no longer.

## croesus-solon | History | Croesus and Solon | Κροῖσος καὶ Σόλων | Herodotus, book 1
Croesus, king of Lydia, was the richest man in the world. When the wise Athenian lawmaker Solon visited him, Croesus showed him round his treasure houses, and then asked him: “Who is the happiest man you have ever seen?” He was sure Solon would say “You”.

Instead, Solon named Tellus, an ordinary Athenian, who lived in a prosperous city, saw his children and grandchildren grow up, and died bravely fighting for his country. In second place, he named two brothers, Cleobis and Biton, who pulled their mother’s cart several miles to a festival when the oxen were late, and then died peacefully in their sleep in the temple, honoured by everyone. Croesus was annoyed. Solon explained: “Nobody can be called happy until they have died, because nobody knows what the future will bring.”

Years later, Croesus’ kingdom was conquered by Cyrus, king of Persia, and Croesus was placed on a huge pile of wood to be burned. Remembering Solon’s words, he groaned his name three times: “Solon! Solon! Solon!” Cyrus asked what he meant, and when he heard the story, he changed his mind and ordered the fire to be put out. But the flames had already caught. According to Herodotus, Croesus prayed to Apollo, and a sudden rainstorm put the fire out.

## croesus-oracle | History | Croesus tests the oracles | Κροῖσος καὶ τὸ μαντεῖον | Herodotus, book 1
Croesus, king of Lydia, was worried about the growing power of Persia, and he wanted to ask the gods whether he should attack. But first he needed to know which oracle he could trust. So he set a test. He sent messengers to seven oracles. On the hundredth day after leaving, each messenger was to ask: “What is King Croesus doing today?”

On that day, Croesus did something nobody could guess. He chopped up a tortoise and a lamb and boiled them together in a bronze cauldron with a bronze lid. The oracle at Delphi answered in verse, describing the smell of a tortoise cooking with lamb’s meat in bronze. Croesus was amazed. He sent Delphi gifts of gold and silver.

Then he asked his real question: should he go to war with Persia? The oracle replied: “If Croesus attacks the Persians, he will destroy a great empire.” Delighted, Croesus attacked. But he was defeated, and his capital, Sardis, was captured. The great empire he destroyed was his own. When he complained, the oracle answered that he should have asked which empire it meant. Today we still call a puzzling answer that can be taken two ways “Delphic”.

## polycrates-ring | History | The ring of Polycrates | ὁ δακτύλιος τοῦ Πολυκράτους | Herodotus, book 3
Polycrates, who ruled the island of Samos, was astonishingly lucky. Everything he did went well: he won every war, and his fleet ruled the sea. His friend Amasis, king of Egypt, grew worried. He wrote to Polycrates that the gods are jealous of anyone too fortunate, and advised him to throw away whatever he valued most, so that his luck would be balanced by a loss.

Polycrates thought this was good advice. His most precious possession was a ring set with an emerald, made by a famous craftsman, Theodorus of Samos. He sailed out to sea in a warship and, in front of all his crew, threw the ring into the water. Then he went home and was sad about his loss.

A few days later, a fisherman caught a magnificent large fish, and thought it was too fine to sell, so he brought it to Polycrates as a gift. When the cooks cut it open, there inside was the ring. Polycrates wrote to Amasis to tell him what had happened. But Amasis realised that nobody can escape what fate has in store, and he broke off his friendship, so that he would not have to grieve when disaster came. Some years later, Polycrates was tricked and killed by a Persian governor.

## marathon | History | The battle of Marathon | Μαραθών | Herodotus, book 6
In 490 BC, a Persian army sent by King Darius landed at the bay of Marathon, about twenty-five miles from Athens. The Persians had come to punish Athens for helping Greek cities that had rebelled against them. The Athenians sent a runner, Philippides, to ask Sparta for help. Herodotus says he ran about 150 miles and reached Sparta the next day. On the way, he said, the god Pan spoke to him on a mountainside.

The Spartans agreed to help, but they could not set out until the full moon, because of a religious festival. So the Athenians marched to Marathon with only their allies from the little town of Plataea. They were heavily outnumbered. One of their generals, Miltiades, persuaded the others to attack.

The Greek hoplites charged at a run across the plain. Their centre was pushed back, but their two wings were strong, and they defeated the Persians on each side, then turned inwards and attacked the Persian centre. The Persians fled to their ships. Herodotus records that about 6,400 Persians died, and only 192 Athenians. A much later story says a messenger ran all the way from Marathon to Athens, announced the victory and then collapsed and died. That story is the origin of the modern marathon race.

## thermopylae | History | Leonidas at Thermopylae | Θερμοπύλαι | Herodotus, book 7; Plutarch, Sayings of Spartans
In 480 BC, the Persian king Xerxes invaded Greece with a vast army. A small Greek force under the Spartan king Leonidas went to block the narrow pass of Thermopylae, between steep mountains and the sea, where only a few men could fight at a time.

Before the battle, Xerxes sent a messenger telling the Greeks to hand over their weapons. A later writer, Plutarch, says Leonidas replied in two words: “Molōn labe”, “Come and take them.” Herodotus tells how someone warned a Spartan called Dieneces that the Persian archers were so many that their arrows would blot out the sun. “Good,” said Dieneces. “Then we shall fight in the shade.”

For two days, the Greeks held the pass against wave after wave of Persians, even against Xerxes’ best soldiers, the Immortals. Then a local man, Ephialtes, betrayed them by showing the Persians a mountain path round behind the Greek position. Leonidas sent most of the Greek army away to safety, but he and his three hundred Spartans stayed, together with soldiers from Thespiae and Thebes. They fought to the last man. Later, a stone was set up on the spot, which said: “Stranger, go tell the Spartans that we lie here, obedient to their orders.”

## salamis | History | The wooden walls of Salamis | Σαλαμίς | Herodotus, books 7 and 8
As the Persian army marched towards Athens in 480 BC, the Athenians asked the oracle at Delphi what they should do. The answer was terrifying, but it contained a puzzling promise: Zeus would grant Athens “a wooden wall” that would not be taken, and the oracle ended: “Divine Salamis, you will bring death to the sons of women.”

Some old men thought the “wooden wall” meant the wooden fence round the Acropolis. But Themistocles, the leading Athenian politician, argued that it meant their wooden ships. He persuaded the Athenians to leave their city, send their families to safety and fight at sea. The Persians captured Athens and burned it.

The Greek fleet gathered near the island of Salamis, in a narrow stretch of water. Themistocles sent a slave secretly to Xerxes with a message: the Greeks were about to run away, so he should attack at once. Xerxes believed him and sent his fleet into the narrow strait, where his many ships could not move freely. The Greek triremes rammed them, and the Persian fleet was crushed. Xerxes watched the whole battle from a throne on the mountainside above, and soon afterwards he returned to Asia.

## socrates-trial | History | The trial of Socrates | Σωκράτης | Plato, Apology and Phaedo
Socrates was an Athenian philosopher who wrote nothing down. He spent his days in the Agora asking people questions about what is right, what is brave, what is good, and showing them that they did not really know the answers. A friend of his once asked the oracle at Delphi if anyone was wiser than Socrates, and the answer was no. Socrates decided this meant that he was wise only because he knew that he knew nothing.

Many young people loved to follow him and listen, but powerful Athenians found him annoying. In 399 BC he was put on trial, accused of not believing in the city’s gods and of corrupting the young. A jury of 501 citizens found him guilty by a small majority, and the prosecutors demanded the death penalty.

In Athens, the person found guilty could suggest a different punishment. Socrates said that he deserved, not a punishment, but free dinners for life at the city’s expense, like an Olympic champion. This made the jury angry, and they condemned him to death. His friends offered to help him escape from prison, but he refused, saying a good citizen must obey the laws. He spent his last day talking calmly with his friends, then drank a cup of poisonous hemlock. His pupil Plato wrote down his last words: “Crito, we owe a cockerel to Asclepius.”

## kallipateira | History | Kallipateira at the Olympic Games | Καλλιπάτειρα | Pausanias, Description of Greece, book 5
At the Olympic Games, married women were not allowed even to watch. Pausanias says that any woman caught there was meant to be thrown off a nearby mountain. But one woman broke the rule. Her name was Kallipateira, and she came from a famous family of athletes on the island of Rhodes: her father, Diagoras, was a great Olympic boxing champion, and her brothers were Olympic champions too.

Kallipateira’s husband had died, and when their son, Peisirodos, went to compete as a boxer at Olympia, she was determined to see him. So she disguised herself as a man, pretending to be his trainer, and went into the area where the trainers stood.

Peisirodos won. In her excitement, Kallipateira jumped over the fence round the trainers’ area, and her disguise slipped, showing that she was a woman. The judges had to decide what to do with her. In the end, they let her go unpunished, out of respect for her father, her brothers and her son, who had all won at Olympia. But they made a new rule: from then on, trainers had to come to the Games without any clothes, just like the athletes, so that nobody could be in disguise.

## spartan-boy | Legend | The Spartan boy and the fox | ὁ Λάκων παῖς καὶ ἡ ἀλώπηξ | Plutarch, Life of Lycurgus
In Sparta, boys left home at the age of seven to be trained as soldiers. Their training, called the agoge, was famously tough. They went barefoot, wore one cloak all year round, slept on beds of reeds they had picked themselves, and were given very little to eat.

To make up for it, the boys were encouraged to steal extra food. This was meant to make them bold and cunning, like soldiers on a raid. But if a boy was caught stealing, he was beaten: not for stealing, but for being clumsy enough to be caught.

Plutarch tells a story of one Spartan boy who stole a young fox and hid it under his cloak. When he was stopped and questioned, he stood quite still and answered calmly, while the fox, trapped under his cloak, scratched and bit at his stomach. He would rather suffer in silence than be found out, and the story says that he died from his wounds. The Spartans told this story with pride, as an example of self-control. Many other Greeks, and many readers today, have thought that it shows something rather different about Sparta.

## thales | History | Thales, the first philosopher | Θαλῆς | Plato, Theaetetus; Aristotle, Politics; Herodotus, book 1
Thales lived in Miletus, a Greek city on the coast of what is now Turkey, about 2,600 years ago. He is often called the first philosopher, because he tried to explain the world without stories about gods. He thought that everything was made, in the end, from water. Herodotus says that he predicted an eclipse of the sun, which happened in the middle of a battle. Astronomers today date it to 585 BC.

But people also laughed at him. Plato tells a story that Thales was walking along one night, gazing up at the stars, and fell into a well. A servant girl who saw it laughed and teased him, saying that he was so eager to know what was happening in the sky that he could not see what was right in front of his feet.

People also mocked Thales for being poor: what use was all his thinking? So, Aristotle says, he decided to show them. Using his knowledge of the stars and weather, he worked out during the winter that there would be a huge olive harvest the next year. He paid small deposits to hire every olive press in Miletus and nearby Chios, cheaply, as no one else wanted them. When the harvest came, everyone needed a press at once, and Thales rented them out at whatever price he chose, making a fortune. He had proved that philosophers could easily be rich if they wanted to, but that it was not what they cared about.

## demosthenes | History | Demosthenes and the pebbles | Δημοσθένης | Plutarch, Life of Demosthenes; Cicero, On the Orator
Demosthenes became the greatest speaker in the history of Athens, but he did not start out that way. As a boy he was thin and sickly, and when he first spoke in the Assembly, people laughed at him. He had a weak voice, he stammered, he ran out of breath in the middle of sentences, and his speeches were muddled.

Demosthenes was determined to get better. Plutarch says he built an underground room where he could practise his voice every day, sometimes for two or three months at a time. To make sure that he would not be tempted to go out, he shaved one side of his head, so that he would be too embarrassed to be seen in public.

He also practised speaking with pebbles in his mouth, to make himself pronounce every word clearly. To strengthen his voice and his breathing, he recited speeches and poetry while running uphill, and he practised speaking over the roar of the waves on the seashore. He even stood in front of a large mirror to practise his movements. In the end, his speeches were so powerful that later Greeks and Romans studied them as the finest examples of how to speak, and the Roman orator Cicero tried to copy him.

## thalatta | History | “The sea! The sea!” | θάλαττα, θάλαττα | Xenophon, Anabasis, book 4
In 401 BC, about ten thousand Greek soldiers were hired by a Persian prince, Cyrus, to help him seize the throne from his brother. They marched deep into the Persian Empire, as far as Babylon. But Cyrus was killed in battle, and soon afterwards the Greek generals were tricked and murdered. The Greeks were stranded, more than a thousand miles from home, surrounded by enemies.

The soldiers chose new leaders, including a young Athenian called Xenophon, who later wrote the story of their journey. They decided to march north, over the snowy mountains of what is now Kurdistan and Armenia, to reach the Black Sea, where there were Greek cities. The march lasted months. They fought hostile tribes, waded freezing rivers, and many died of cold and hunger.

One day, the soldiers at the front reached the top of a mountain and began to shout. Xenophon, at the back, thought that enemies were attacking, and rode forward with his cavalry. As each group reached the top, the shouting grew louder, until he could hear what they were crying: “Thalatta! Thalatta!” “The sea! The sea!” Far away, they could see the Black Sea. The soldiers hugged each other and their officers, with tears in their eyes, and they piled up a huge mound of stones on the mountain top to celebrate.

## bucephalus | History | Alexander and Bucephalas | Βουκεφάλας | Plutarch, Life of Alexander
A horse dealer from Thessaly brought a magnificent black horse to King Philip of Macedon, offering to sell it for thirteen talents, an enormous price. The horse was called Bucephalas, which means “ox-head”. But when Philip’s grooms tried to ride him, he reared up and kicked, and would let nobody on to his back. Philip angrily told them to take the wild animal away.

Philip’s young son, Alexander, protested that they were losing a wonderful horse just because they did not know how to handle him. Philip asked if he thought he knew better than his elders, and Alexander bet him the price of the horse that he could ride it. Everyone laughed.

Alexander had noticed something that the others had missed: the horse was frightened of its own shadow, moving on the ground in front of it. He took the bridle and turned the horse to face the sun, so that its shadow fell behind it. He stroked it gently, and when it was calm, he leapt on to its back and galloped away. When he came back, Philip wept with pride and said: “My son, find a kingdom big enough for you. Macedonia is too small.” Bucephalas carried Alexander all the way to India, and when the horse died there, Alexander founded a city named after him.

## gordian-knot | History | The Gordian knot | ὁ Γόρδιος δεσμός | Arrian, Anabasis, book 2
In 333 BC, Alexander the Great and his army reached the city of Gordium, in Phrygia. In the palace there stood an ancient wagon. It was said to have belonged to Gordius, a poor farmer who had become king, and his son Midas had dedicated it to Zeus.

The wagon’s yoke was tied to its pole with a knot made of the bark of the cornel tree, so tangled and complicated that nobody could see where it began or ended. The local people said that, according to an oracle, whoever could undo the knot would become ruler of all Asia. Many had tried and failed.

Alexander was determined to undo it, because he wanted to rule Asia. But he could not find the ends. Arrian, who wrote the history of Alexander, says that there are two versions of what happened next. In the famous version, Alexander drew his sword, sliced through the knot, and said that it was now undone. In the other, he pulled out the wooden peg that held the knot to the pole, and so freed the yoke. Either way, Alexander went on to conquer the Persian Empire. Today, “cutting the Gordian knot” means solving a difficult problem in a bold, simple way.

## diogenes-alexander | History | Diogenes and Alexander | Διογένης καὶ Ἀλέξανδρος | Plutarch, Life of Alexander; Diogenes Laertius
Diogenes was one of the strangest philosophers in Greece. He believed that people should live simply, like animals, without caring about money, fame or good manners. He owned almost nothing and is said to have lived in a large clay storage jar. Once, it is said, he saw a child drinking water from his cupped hands, and threw away his own cup, because even that was more than he needed. People called him and his followers “Cynics”, from the Greek word for “dog”.

When Alexander the Great was in Corinth, many important people came to congratulate him, but Diogenes did not. So Alexander went to find him. He found him lying in the sun. Diogenes sat up a little when he saw the crowd coming, and looked at Alexander.

The young king greeted him and asked if there was anything he wanted, anything at all that Alexander could do for him. Diogenes answered: “Yes. Stand a little out of my sun.” Alexander’s companions laughed and mocked the philosopher as they walked away. But Alexander was so impressed by the man who wanted nothing that he said: “If I were not Alexander, I would wish to be Diogenes.”

## archimedes-eureka | History | Archimedes and the golden crown | εὕρηκα | Vitruvius, On Architecture, book 9
Hiero, king of Syracuse in Sicily, gave a goldsmith a lump of gold and asked him to make a wreath-shaped crown to dedicate to the gods. The finished crown was beautiful and weighed exactly the same as the gold he had handed over. But Hiero heard a rumour that the goldsmith had kept some of the gold for himself and mixed in cheaper silver instead. How could he find out without damaging the crown? He asked the great mathematician Archimedes.

Archimedes thought about the problem for a long time. Then one day he climbed into a full bath at the public baths, and noticed that the more of his body went under, the more water spilled over the side. He suddenly saw the answer. He was so excited that he jumped out and ran home naked through the streets, shouting “Heurēka! Heurēka!”, which means “I have found it!”

Silver is lighter than gold, so a lump of silver takes up more space than a lump of gold of the same weight. Archimedes put a lump of pure gold, weighing the same as the crown, into a vessel full of water and measured how much spilled out. Then he did the same with the crown. The crown made more water spill out than the gold did, so it must have had silver mixed in. The goldsmith had cheated. Today we still say “Eureka!” when we suddenly discover something.
`;
})(typeof window !== 'undefined' ? window : this);
