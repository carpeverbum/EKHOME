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

## pygmalion | Myth | Pygmalion and the statue | Pygmaliōn | Ovid, Metamorphoses, book 10
Pygmalion was a sculptor who lived on the island of Cyprus. He did not want to marry anyone, but he spent his days carving a statue of a young woman out of gleaming ivory. It was so beautiful and so lifelike that it seemed she might move at any moment, if only she were not too shy.

Pygmalion fell in love with his own statue. He stroked it to check that it was not real skin, brought it presents of shells, flowers, little birds and amber beads, dressed it in fine clothes and gave it a soft pillow to rest its head on. He knew it was only ivory, but he could not help himself.

When the festival of Venus came, Pygmalion went to her altar and nervously prayed for a wife “like my ivory girl”. He did not dare to say “the girl herself”. Venus understood. When he got home and kissed the statue, the ivory felt warm. It grew soft under his fingers, like wax warming in the sun, and he could feel a pulse beating. The statue had come to life. She opened her eyes and saw the sky and her lover at the same moment. Venus herself came to their wedding.

## echo-narcissus | Myth | Echo and Narcissus | Ēchō et Narcissus | Ovid, Metamorphoses, book 3
Echo was a nymph who loved to chatter. When the goddess Juno was trying to catch her husband Jupiter with the other nymphs, Echo kept her talking until they had escaped. Juno was furious, and punished her: from then on, Echo could never speak first, but only repeat the last words she heard.

Echo fell in love with a beautiful young hunter called Narcissus, but he scorned everyone who loved him. One day he was lost in the woods and shouted: “Is anyone here?” “Here!” answered Echo. “Come!” he called. “Come!” she called back. When she ran out to hug him, he pushed her away. Heartbroken, Echo hid in caves and faded away until only her voice was left, which still answers people in lonely places.

Narcissus was punished too. Hot and thirsty after hunting, he bent down to drink from a clear pool, and saw his own reflection. He fell in love with it at once. He tried to kiss and hold the beautiful boy in the water, but every time, the reflection rippled away. He could not leave the pool, and he slowly wasted away beside it. When the nymphs came to bury him, his body had gone. In its place was a yellow and white flower: the narcissus.

## atalanta | Myth | Atalanta’s race | Atalanta | Ovid, Metamorphoses, book 10
Atalanta could run faster than any man. An oracle had warned her not to marry, so she made a rule for anyone who wanted to be her husband: they must race against her. If they won, they could marry her; if they lost, they would be put to death. Even so, many young men tried, and all of them lost.

A young man called Hippomenes came to watch, thinking these suitors were fools. But when he saw Atalanta run, he decided to race her himself. He prayed to Venus, the goddess of love, for help. Venus gave him three golden apples from a magical tree in Cyprus, and told him how to use them.

The race began. Whenever Atalanta was about to overtake him, Hippomenes rolled one of the golden apples to the side of the track. Atalanta could not resist it. She swerved to pick it up, and he pulled ahead. Twice more he did this, and the third apple, thrown far out of her way, slowed her down just enough. Hippomenes won the race and married Atalanta. Ovid adds that he then forgot to thank Venus, who made sure that the couple were later turned into lions, who pulled the chariot of the goddess Cybele.

## deucalion-pyrrha | Myth | The great flood | Deucaliōn et Pyrrha | Ovid, Metamorphoses, book 1
Ovid tells how human beings once became so wicked that Jupiter decided to destroy them all. He sent a great flood. The rain poured down, rivers burst their banks and Neptune struck the earth with his trident to let the seas pour in. Soon everything was under water, and dolphins swam among the treetops.

Only one boat survived, carrying two people: Deucalion and his wife Pyrrha, the most good and honest people in the world. Their boat came to rest on the top of Mount Parnassus. Seeing that they were good, Jupiter let the waters go down. But Deucalion and Pyrrha were all alone in an empty world.

They went to a temple and prayed for help. The goddess answered: “Cover your heads and throw behind you the bones of your great mother.” Pyrrha was horrified, but Deucalion worked out what it meant. Their great mother was the earth, and her bones were the stones. So they walked along, throwing stones over their shoulders. Slowly the stones grew soft and took on the shape of people. The stones thrown by Deucalion became men, and those thrown by Pyrrha became women. That is why, says Ovid, human beings are a tough, hard-working race.

## apollo-daphne | Myth | Apollo and Daphne | Apollō et Daphnē | Ovid, Metamorphoses, book 1
After killing a huge serpent with his arrows, the god Apollo was feeling very pleased with himself. He saw Cupid, the little god of love, playing with his own bow, and mocked him: what was a boy doing with a warrior’s weapon? Cupid was annoyed. He took two arrows from his quiver. One, with a sharp golden tip, made people fall in love. The other, blunt and tipped with lead, made people run away from love.

Cupid shot Apollo with the golden arrow, and he fell madly in love with Daphne, a nymph who loved hunting in the woods and wanted never to marry. Then Cupid shot Daphne with the lead arrow, so she could not bear the thought of love.

Apollo chased her through the woods, calling out that he was a god, not a shepherd or a robber. Daphne ran even faster. When she was exhausted and Apollo was almost upon her, she prayed to her father, the river god Peneus, to change her shape. At once her legs became rooted to the ground, bark closed over her body, her hair turned into leaves and her arms into branches. She had become a laurel tree. Apollo still loved her, and declared that the laurel would be his sacred tree. That is why victors and poets were crowned with laurel wreaths.

## io-argus | Myth | Io and hundred-eyed Argus | Īō et Argus | Ovid, Metamorphoses, book 1
Jupiter fell in love with Io, the daughter of a river god. When his wife Juno came looking for him, he quickly turned Io into a beautiful white cow. Juno was suspicious. She asked for the cow as a present, and Jupiter could not refuse without giving himself away.

Juno set a guard over the cow: Argus, a giant with a hundred eyes. He only ever closed two of them at a time to sleep, so he was always watching. Poor Io could not even tell her own father who she was. When she tried to speak, she could only moo. In the end she scratched her name in the dust with her hoof.

Jupiter could not bear her suffering, and sent his son Mercury to rescue her. Mercury disguised himself as a shepherd and sat down beside Argus, playing on his reed pipes and telling a long, slow story. One by one, Argus’ eyes grew heavy and closed, until all hundred were asleep. Then Mercury killed him. Juno took Argus’ hundred eyes and set them in the tail feathers of her favourite bird, the peacock, where you can still see them today.

## perseus-atlas | Myth | Perseus and Atlas | Perseus et Atlās | Ovid, Metamorphoses, book 4
After killing the Gorgon Medusa, the hero Perseus flew west on his winged sandals, carrying her terrible head in a bag. Night was falling, so he landed in the kingdom of Atlas, a giant Titan who ruled the land at the edge of the world. Atlas owned a famous orchard where the trees had golden leaves and golden apples.

Perseus asked Atlas for a place to rest for the night, telling him proudly that he was a son of Jupiter. But Atlas remembered an old prophecy: a son of Jupiter would one day come and steal his golden apples. He refused to let Perseus stay, and tried to throw him out by force.

Perseus was no match for the giant’s strength. “Since you value my friendship so little,” he said, “take this gift.” He turned his own face away and held up the head of Medusa. Atlas became a mountain, as big as he had been as a giant. His beard and hair became forests, his shoulders and hands became ridges, his head became the peak, and his bones turned to stone. The mountain grew so tall that the sky and all its stars rested on it. The Atlas Mountains in North Africa still bear his name.

## latona-frogs | Myth | Latona and the frogs | Lātōna et rānae | Ovid, Metamorphoses, book 6
The goddess Latona, mother of the twin gods Apollo and Diana, was forced to wander the earth, because Juno hated her. One hot day, carrying her two babies, she came to the land of Lycia. She was desperately thirsty, and she saw a pool of fresh water where some local farmers were cutting reeds.

Latona knelt down to drink, but the farmers stopped her. She begged them kindly: “Water belongs to everyone. I only want a drink, and my babies are thirsty too.” The rude farmers would not listen. They shouted at her, and then they jumped into the pool and stirred up the mud with their hands and feet, so that the water was too dirty to drink.

Latona’s patience ran out. She raised her hands to the sky and said: “May you live in that pool for ever!” At once the farmers began to change. Their necks disappeared, their backs turned green, their bellies went white, and their mouths grew wide. They had become frogs. Even now, Ovid says, they love to argue, and although they are under water, they still try to shout insults: “Brekeke-kex, koax!”

## ceyx-alcyone | Myth | Ceyx and Alcyone | Cēyx et Alcyonē | Ovid, Metamorphoses, book 11
Ceyx, king of Trachis, and his wife Alcyone loved each other deeply. One day Ceyx decided to sail across the sea to visit an oracle. Alcyone, the daughter of Aeolus, the god of the winds, knew how dangerous the winds could be, and begged him not to go. But he promised to come back within two months, and set sail.

On the voyage, a terrible storm struck the ship. The waves smashed it to pieces, and Ceyx drowned, with Alcyone’s name on his lips. At home, Alcyone did not know. Every day she prayed to Juno for her husband’s safe return. Juno pitied her and sent the god of sleep to show her the truth in a dream. Alcyone saw Ceyx standing by her bed, pale and dripping with sea water.

In the morning she ran down to the shore and saw his body floating towards her on the waves. She leapt from the sea wall, and as she leapt, she grew wings and flew over the water as a bird. When she reached Ceyx and kissed him, he too became a bird. They became halcyons, which we call kingfishers. Every winter, for seven calm days while the halcyon sits on her nest on the sea, her father Aeolus keeps the winds locked up. We still call a time of peace and happiness “halcyon days”.

## mercury-battus | Myth | Mercury and the old man who could not keep a secret | Mercurius et Battus | Ovid, Metamorphoses, book 2
One day, while Apollo was busy and not paying attention, the young god Mercury, who loved tricks, stole some of his cattle and drove them off into the woods. Nobody saw him, except one old man, called Battus, who looked after the horses of a rich man nearby.

Mercury was worried that Battus would tell. So he took him aside, gave him a fine cow as a present, and said: “If anyone asks about these cattle, say you have not seen them.” Battus pointed to a stone and promised: “That stone will tell of your theft before I do.”

Mercury went away, but he did not trust the old man. Soon he came back, disguised, with a different face and voice. “Have you seen any cattle pass this way?” he asked. “Help me find them, and I will give you a cow and a bull as a reward.” The greedy old man could not resist a double reward. “They’re over there, under that hill,” he said. Mercury laughed. “You traitor! Would you betray me to me?” And he turned Battus into a hard stone, the kind called a touchstone, which, Ovid says, is still used to test gold and still has the name of a tell-tale.

## cupid-psyche | Myth | Cupid and Psyche | Cupīdō et Psȳchē | Apuleius, The Golden Ass, books 4 to 6
Psyche was a princess so beautiful that people stopped worshipping Venus and worshipped her instead. Venus was jealous, and sent her son Cupid to make Psyche fall in love with some horrible creature. But when Cupid saw Psyche, he scratched himself with his own arrow by mistake and fell in love with her himself.

Psyche was carried by the West Wind to a magnificent palace, where invisible servants looked after her. Every night her husband came to her in the dark, but she was never allowed to see his face. Her jealous sisters told her that he must be a monster, so one night she lit a lamp to look at him while he slept. She saw the beautiful god Cupid, but a drop of hot oil fell from the lamp and woke him. Because she had broken her promise, he flew away.

Psyche wandered the earth searching for him, and Venus set her impossible tasks. She had to sort a huge heap of mixed grains in one night, and ants came to help her. She had to collect golden wool from dangerous sheep, and a whispering reed told her how. She even had to go down to the Underworld, and a talking tower advised her how to return. At last Cupid, healed of his burn, went to Jupiter, who made Psyche immortal so that they could marry. “Psyche” is the Greek word for the soul.

## dido-oxhide | Legend | Dido and the ox-hide | Dīdō | Virgil, Aeneid, book 1, and later writers
Dido was a princess of Tyre, a city in Phoenicia. Her brother, King Pygmalion, was so greedy for gold that he secretly murdered her husband, Sychaeus. The ghost of Sychaeus appeared to Dido in a dream, told her the truth, and showed her where an ancient treasure was buried. Dido gathered a group of loyal friends, loaded ships with the treasure, and fled across the sea.

They landed on the coast of North Africa. Dido asked the local king for some land to build a new home. The story says he agreed to sell her only as much land as could be covered by the hide of a single ox, thinking that would be a tiny patch.

But Dido was clever. She had the ox-hide cut into very thin strips, and laid them end to end in a great circle round a hill. In this way she claimed enough land to build a citadel, which was called Byrsa, a word like the Greek for “ox-hide”. Around it grew the city of Carthage, which became rich and powerful, and later fought three great wars against Rome. When Aeneas was shipwrecked nearby, Virgil says, he found Dido’s people busily building walls, harbours and a theatre, “like bees in early summer”.

## harpies-tables | Myth | The Harpies and the eaten tables | Harpyiae | Virgil, Aeneid, books 3 and 7
On their long voyage to find a new home, Aeneas and the Trojans landed on the islands of the Strophades. They found herds of cattle and goats grazing with nobody to guard them, so they killed some and sat down to a feast.

Suddenly, with a horrible screech and a clatter of wings, the Harpies swooped down from the mountains. They were monstrous birds with the pale faces of women, hooked claws and a terrible smell. They snatched the food and spoiled everything they touched. The Trojans tried to fight them off with swords, but their feathers could not be cut.

Celaeno, the leader of the Harpies, perched on a rock and made a grim prophecy. The Trojans would reach Italy, she said, but they would not build their city until they were so hungry that they had eaten their own tables. The Trojans were terrified. Years later, when they had landed in Italy, they sat down to a picnic and put their food on flat cakes of bread. When they had finished, they were still hungry, so they ate the bread “plates” too. Aeneas’ young son Ascanius laughed: “Look, we’re even eating our tables!” Aeneas realised that the prophecy had come true harmlessly, and that they had reached their new home.

## boat-race | Myth | The boat race | Certāmen nāvāle | Virgil, Aeneid, book 5
A year after the death of his father, Anchises, Aeneas held funeral games in his honour in Sicily, with prizes for the winners. The first contest was a race between four ships, rowing out to a rock in the sea, round it, and back.

The captain of the ship Chimaera was Gyas, and his helmsman was an old sailor called Menoetes. Gyas was in the lead, but as they came near the rock, Menoetes was afraid of hidden reefs and steered too wide. Another ship, the Scylla, slipped through on the inside and overtook them. Gyas was so furious that he threw old Menoetes straight overboard into the sea. Menoetes came up spluttering, climbed on to a rock, and sat there spitting out salt water, while everyone on the shore roared with laughter.

Then another captain, Sergestus, tried to cut too close to the rock and ran his ship aground, smashing his oars. The race was finally between Mnestheus in the Pristis and Cloanthus in the Scylla. Mnestheus’ rowers pulled with all their strength and nearly caught up, but Cloanthus prayed to the gods of the sea, and they pushed his ship to the finish. Aeneas gave prizes to everyone, even to Sergestus, who limped home last with his broken ship.

## foot-race | Myth | The foot race | Cursus | Virgil, Aeneid, book 5
At the funeral games for Anchises, Aeneas held a running race. Among the runners were two close friends, Nisus and the young Euryalus. Nisus was in the lead and well ahead of everyone, with Salius second and Euryalus third.

Near the finish, at a spot where animals had been sacrificed, the ground was slippery with blood. Nisus stepped in it, his feet shot from under him, and he fell flat on his face. But even as he lay there, he did not forget his friend. He rose up just in front of Salius, who tripped over him and went sprawling in the dust. Euryalus raced past them both and won, with another runner second.

Salius protested loudly to the crowd that he had been cheated of the prize. But the crowd liked Euryalus, and Aeneas did not want anyone to be unhappy. He gave the first prize to Euryalus, as he had won, and a lion skin with golden claws to Salius as a consolation. Then Nisus held up his hands, covered in mud: “If you give prizes to people who fall over, what about me? I would have won if I had not slipped.” Aeneas laughed and gave him a splendid shield as well.

## camilla | Myth | Camilla, the warrior girl | Camilla | Virgil, Aeneid, books 7 and 11
Camilla was a warrior princess of the Volsci, a people of Italy, who fought against Aeneas and the Trojans. Virgil says she was so fast that she could run over a field of wheat without bending the stalks, or over the waves of the sea without wetting her feet.

When she was a baby, her father, King Metabus, was driven out of his city by his own people. As he fled with her in his arms, his enemies close behind, he came to a river in flood. He could not swim across with her. So he tied the baby to his great spear with strips of bark, prayed to the goddess Diana, promising that the girl would serve her, and hurled the spear across the river. The spear landed safely on the far bank, and then he swam across to collect her.

Camilla grew up in the wild woods, dressed in a tiger skin, and fed on mare’s milk. As a small child she was already throwing javelins and shooting arrows, and bringing down cranes and swans with her sling. Many mothers in Italy wanted her as a daughter-in-law, but she loved only hunting and fighting. In the war in Italy, she led a troop of warrior women on horseback, and was one of the bravest fighters on either side.

## laocoon | Myth | Laocoön and the serpents | Lāocoōn | Virgil, Aeneid, book 2
When the Trojans found the great wooden horse on the beach, they argued about what to do with it. Laocoön, a priest of Neptune, came running down from the city. “Are you mad?” he shouted. “Do you think the Greeks have really gone? Whatever this is, I fear the Greeks, even when they bring gifts.” He hurled his spear at the horse’s side, and it stuck there quivering, making a hollow, booming sound.

Then the Trojans were distracted by shepherds dragging in a Greek prisoner called Sinon, who told them a clever story to persuade them to take the horse into the city. While they listened, Laocoön went to the shore to sacrifice a bull to Neptune.

Suddenly two enormous sea serpents came swimming across the calm sea from the island of Tenedos, their eyes blazing. They made straight for Laocoön and his two young sons, and wrapped them in their coils. Laocoön struggled to pull them off, but it was no use. Then the serpents glided away to the temple of Minerva, and hid under the goddess’ shield. The Trojans believed that Laocoön had been punished for striking the sacred horse, and they dragged it into the city. A famous marble statue of Laocoön and his sons, found in Rome in 1506, is now in the Vatican Museums.

## sinon | Myth | Sinon’s lie | Sinōn | Virgil, Aeneid, book 2
As the Trojans stood round the wooden horse, some shepherds dragged in a young Greek with his hands tied behind his back. He said his name was Sinon. He pretended to be terrified, and told the Trojans that the Greeks had been about to sacrifice him to the gods to get a good wind for their voyage home, but he had escaped and hidden in a marsh.

King Priam felt sorry for him and ordered him to be untied. Then he asked what the horse was for. Sinon swore by the gods that he would tell the truth. The goddess Minerva, he said, was angry with the Greeks, because they had stolen her sacred statue from Troy. The horse was a gift to calm her anger. The Greeks had made it huge on purpose, so that the Trojans could not get it through their gates. If the Trojans harmed it, Troy would be destroyed; but if they took it into their city, Troy would one day conquer Greece.

It was all lies. But Sinon was so convincing, and the death of Laocoön seemed such a clear sign, that the Trojans believed him. They broke down part of their own walls and dragged the horse inside. That night, while the city slept, Sinon secretly opened the horse and let the Greek warriors out.

## polydorus | Myth | The bleeding bush | Polydōrus | Virgil, Aeneid, book 3
When Aeneas and the Trojans first set sail after the fall of Troy, they landed in Thrace, a country that had been friendly to Troy. Aeneas decided to found a city there, and prepared to make a sacrifice to the gods. Nearby was a mound covered with thick bushes of cornel and myrtle. He wanted some green branches to decorate the altar, so he tugged at a bush.

As the roots came out of the ground, dark drops of blood oozed from them and dripped on to the earth. Aeneas shivered with horror. He pulled at a second bush, and again blood flowed. When he pulled at a third, a groan came from deep in the mound, and a voice cried: “Why are you tearing at me, Aeneas? Spare a dead man. I am Polydorus.”

Polydorus was a young son of King Priam. During the war, Priam had sent him to the king of Thrace for safety, with a great deal of gold. But when Troy began to lose, the greedy king murdered Polydorus and took the gold. The spears that killed him had taken root and grown into the bushes. The horrified Trojans gave Polydorus a proper funeral, and then they sailed away from that wicked land as fast as they could.

## romulus-quirinus | Legend | Romulus disappears | Rōmulus Quirīnus | Livy, book 1
After ruling Rome for many years, King Romulus was holding a review of his army on the Campus Martius, a field outside the city. Suddenly a violent storm broke, with thunder and lightning, and a thick cloud wrapped round the king, hiding him from everyone’s sight. When the cloud cleared, Romulus had vanished. His throne was empty.

The Roman people were frightened and grief-stricken. Some of them whispered that the senators, who had grown tired of the king, had secretly killed him and torn his body to pieces. But most people believed that he had been carried up to heaven by the gods.

Then a respected Roman called Proculus Julius came before the people with an amazing story. At dawn that morning, he said, Romulus had come down from the sky and appeared to him. Proculus had been terrified, but Romulus told him: “Go and tell the Romans that it is the will of the gods that my Rome shall be the capital of the world. Let them practise the art of war, and know that no human power can resist Roman arms.” Then he went back up into the sky. The Romans worshipped Romulus as a god, under the name Quirinus.

## menenius-belly | Legend | The belly and the limbs | Menēnius Agrippa | Livy, book 2
In 494 BC, the poor people of Rome, the plebeians, were angry. They had to fight in Rome’s wars, but they were deep in debt, and the rich patricians had all the power. So they did something remarkable: they all walked out of the city together and camped on a hill outside, the Sacred Mount. Without them, there was no one to work and no one to fight. Rome was in danger.

The senators sent a man called Menenius Agrippa to talk to them, because he had been born a plebeian himself and they trusted him. Instead of making a speech, he told them a story.

“Once,” he said, “the parts of the body rebelled against the belly. The hands, the mouth and the teeth complained that they did all the work, while the belly sat lazily in the middle, enjoying all the food. So they went on strike. The hands would not carry food to the mouth, the mouth would not take it in, and the teeth would not chew. But soon the whole body grew weak and faint, and the limbs realised that the belly did an important job too: it sent the strength from the food back to every part of the body.” The plebeians understood. They agreed to return, and in exchange they were given their own officials, the tribunes, to protect them.

## cincinnatus-plough | Legend | Cincinnatus at the plough | Cincinnātus | Livy, book 3
In 458 BC, a Roman army was trapped in a valley by an enemy people, the Aequi. Five horsemen escaped to Rome with the terrible news. The Senate decided that only one man could save the situation: Lucius Quinctius Cincinnatus, who was to be made dictator, a ruler with total power for an emergency.

Messengers were sent to find him. Cincinnatus was not in a grand house. He was working on his small farm across the River Tiber, digging a ditch or ploughing, Livy says, with no toga on. The messengers asked him to put on his toga to hear the Senate’s orders. His wife, Racilia, fetched it from their cottage, he wiped off the dust and sweat, and then the messengers greeted him as dictator.

Cincinnatus acted at once. He ordered every man of military age to meet him that evening, each carrying food for five days and twelve wooden stakes. They marched through the night, surrounded the Aequi, and dug a ditch and built a fence of stakes all round them. Now the trapped enemy was trapped. The Aequi surrendered, and the Roman army was rescued. Cincinnatus celebrated a triumph, and then gave up his power after only sixteen days and went back to his farm.

## marcus-curtius | Legend | Marcus Curtius leaps into the chasm | Mārcus Curtius | Livy, book 7
In 362 BC, Livy says, an earthquake or some other force opened a deep chasm in the middle of the Forum in Rome. The Romans threw in earth and rubble to fill it, but however much they threw, it would not fill up. The priests said that the gap would only close if Rome threw in the thing that made it most powerful. Only then would the Roman state last for ever.

Nobody could work out what that thing could be. Then a young soldier called Marcus Curtius spoke up. He asked the people whether anything made Rome stronger than its weapons and the courage of its men.

The crowd fell silent. Marcus Curtius put on his armour, mounted his horse, which was decorated as splendidly as possible, and turned to face the temples of the gods on the Capitol. He stretched out his hands to the gods of the sky and the gods of the Underworld, and offered his own life. Then he spurred his horse and leapt into the chasm. The crowd threw offerings and fruit in after him, and the chasm closed. The place was called the Lacus Curtius, the “Pool of Curtius”, and a stone carving of a horseman diving into the ground was later found there.

## manlius-torquatus | Legend | How Manlius won his name | Mānlius Torquātus | Livy, book 7
In about 361 BC, a Roman army and an army of Gauls faced each other across a bridge over the River Anio, near Rome. Neither side wanted to start the battle. Then a gigantic Gaul strode out on to the empty bridge, wearing colourful clothes and armour painted with gold. He shouted out a challenge: let the bravest Roman come and fight him.

The Roman soldiers were silent. Then a young officer called Titus Manlius went to his general and asked permission to accept the challenge. His friends helped him into his armour. He took an infantry shield and a short Spanish sword, which was good for close fighting.

The Gaul laughed and stuck out his tongue at him. He swung his huge sword down on Manlius’ shield with a crash. But Manlius pushed his own shield up under the Gaul’s, got in close to the giant’s body, where his long sword was useless, and struck him twice. The Gaul fell. Manlius took nothing from the body except the heavy gold necklace, the torque, that the Gaul wore around his neck. He put it on, still spattered with blood, and his comrades cheered and gave him the nickname Torquatus, “the man with the torque”. His family kept the name for generations.

## valerius-corvus | Legend | Valerius and the raven | Valerius Corvus | Livy, book 7
In 349 BC, another army of Gauls was camped near a Roman army. Once again, a huge Gaul in shining armour came forward and challenged any Roman to fight him in single combat. A young officer called Marcus Valerius asked his general for permission to accept, and armed himself to fight.

As the two men began to fight, a raven suddenly flew down and perched on Valerius’ helmet, facing the Gaul. Valerius took it as a sign from the gods, and prayed that whichever god had sent it would help him.

Then something amazing happened. Each time the two men closed in to fight, the raven flew up from Valerius’ helmet and attacked the Gaul’s face and eyes with its beak and claws. The Gaul was terrified and confused, and could not see properly to defend himself. Valerius killed him. The raven then flew away towards the east until it was out of sight. The two armies, which had been watching, now rushed into battle, and the Romans won. Valerius was given the nickname Corvus, “the raven”. He went on to be consul six times, and lived to be a hundred years old.

## caudine-forks | History | The Caudine Forks | Furculae Caudīnae | Livy, book 9
In 321 BC, Rome was at war with the Samnites, a tough people who lived in the mountains of central Italy. The Samnite general Gaius Pontius tricked the Romans. He sent soldiers disguised as shepherds to tell them that the Samnites were attacking a Roman ally far away. The Romans hurried to help, taking the quickest route, through a narrow mountain pass called the Caudine Forks.

When the Roman army was in the middle of the valley, they found the way out blocked with felled trees and rocks. They turned back, but the entrance was blocked too, and the Samnites were on the heights all round them. The whole Roman army, with both consuls, was trapped, and soon they were starving.

Pontius asked his wise old father, Herennius, what to do. The old man said: either let them all go free and make Rome your friend, or kill them all and make Rome weak. But Pontius did neither. He let them go, but only after humiliating them. Each Roman soldier had to give up his weapons and his cloak and bend down to pass under a “yoke” made of three spears, while the Samnites jeered. The Romans never forgot this disgrace, and in the end they conquered the Samnites. Herennius had been right.

## claudia-quinta | Legend | Claudia Quinta and the goddess’ ship | Claudia Quīnta | Livy, book 29; Ovid, Fasti, book 4
In 204 BC, during the long war against Hannibal, the Romans consulted the Sibylline Books. They were told that Hannibal would be driven out of Italy if the Great Mother, the goddess Cybele, was brought to Rome from Asia Minor. So an embassy brought back her sacred stone, and it was carried up the River Tiber on a ship.

According to Ovid, the ship got stuck fast in the mud at the mouth of the Tiber. Men hauled on the ropes with all their strength, but it would not move. Everyone feared that this was a terrible omen.

Among the noble women waiting to greet the goddess was Claudia Quinta. People gossiped about her, because she dressed stylishly and spoke her mind, and they unfairly whispered that she was not a respectable woman. Claudia stepped forward, scooped up water from the river and sprinkled it on her head. She knelt and prayed: “Goddess, if I am innocent, follow me.” Then she took hold of the rope and pulled gently. The ship moved, and followed her up the river. The crowd cheered, and nobody doubted Claudia’s good name again. Livy tells a simpler version, but he too says that Claudia was one of the women who welcomed the goddess.

## tuccia | Legend | Tuccia and the sieve | Tuccia | Valerius Maximus, book 8; Pliny the Elder, Natural History, book 28
The six Vestal Virgins were among the most respected women in Rome. They kept the sacred fire of the goddess Vesta burning day and night, and they had to remain unmarried while they served her. If a Vestal was found to have broken her vows, she faced a terrible punishment.

A Vestal called Tuccia was falsely accused of breaking her vows. Instead of simply protesting that she was innocent, she asked the goddess to prove it with a miracle. She took a sieve, a bowl full of holes, and went down to the River Tiber.

There she prayed to Vesta: “If I have always served you with pure hands, let me carry water from the Tiber in this sieve to your temple.” She dipped the sieve in the river and lifted it out, and the water stayed in it. Not a drop fell through the holes. She carried the full sieve all the way from the river to the Temple of Vesta in the Forum, while the crowd watched in astonishment. Her accuser vanished and was never found. For centuries afterwards, Tuccia’s sieve was a famous symbol of purity, and Queen Elizabeth I of England was painted holding one.

## duilius-corvus | History | The ravens that won a sea battle | Duīlius et corvus | Polybius, book 1
When the First Punic War began in 264 BC, Rome had almost no navy at all. Carthage, on the other hand, was the greatest sea power in the Mediterranean, with skilled sailors and fast warships. If Rome was going to win, it would have to fight at sea.

Polybius says the Romans found a Carthaginian warship that had run aground, and used it as a model. They built a hundred warships in only sixty days. While the ships were being built, the rowers practised on benches set up on dry land. But the Romans knew they could not out-sail the Carthaginians, so they came up with a clever invention. They fitted each ship with a boarding bridge with a heavy iron spike underneath, nicknamed the corvus, “the raven”, because the spike looked like a raven’s beak.

At the battle of Mylae, in 260 BC, the Carthaginians sailed confidently towards the clumsy Roman ships. But as soon as an enemy ship came close, the Romans dropped the corvus on to its deck, where the spike stuck fast. Roman soldiers ran across the bridge and fought as if they were on land, which was what they did best. The Romans won their first great sea victory. Their commander, Gaius Duilius, was so proud that, Cicero says, he was allowed to be escorted home from dinner by a torch-bearer and a piper for the rest of his life.

## regulus-serpent | Legend | Regulus and the giant serpent | Rēgulus et serpēns | Valerius Maximus, book 1; Aulus Gellius, book 7
In 256 BC, during the First Punic War, the Roman general Marcus Atilius Regulus landed his army in Africa to attack Carthage. As the army camped beside the River Bagradas, they met an enemy they had never expected.

A gigantic serpent lived beside the river. It attacked the soldiers when they went to fetch water, crushing them in its coils or swallowing them. Spears and javelins bounced off its tough, scaly skin. The soldiers were terrified, and no one dared go near the river.

Regulus had an idea. He brought up the army’s ballistas and catapults, the great machines used to batter city walls, and ordered them to fire heavy stones at the monster. At last one stone smashed its spine, and the soldiers were able to kill it. Aulus Gellius, quoting an earlier writer, says that the serpent was 120 feet long. Its skin and jawbones were sent back to Rome and hung up in a temple, where they were shown to visitors until the war against Numantia, more than a hundred years later. Nobody today knows what it really was: perhaps a large python, or a crocodile, growing bigger every time the story was told.

## hannibal-oath | History | Hannibal’s oath | Iūs iūrandum Hannibalis | Livy, book 21; Polybius, book 3
Hannibal’s father, Hamilcar Barca, was a great Carthaginian general. He had fought against Rome in the First Punic War, and he was bitter that Carthage had lost. After the war, he was sent to Spain to build up Carthage’s power there.

Livy and Polybius tell a story about the day Hamilcar set out for Spain, in 237 BC. Before leaving, he made a sacrifice to the gods. His son Hannibal, who was about nine years old, begged to go with him to Spain. Hamilcar agreed, on one condition. He led the boy to the altar, made him put his hand on the sacrifice, and made him swear an oath that, as soon as he was old enough, he would be an enemy of Rome.

Hannibal later told this story himself, as an old man, to a king he was advising. And he kept his oath. He grew up in the army camps in Spain, and he was put in command of the army there when he was only twenty-six. In 218 BC he set out to invade Italy, crossing the Alps with his army and his elephants. For the next fifteen years, he fought the Romans in their own land, and he was the most dangerous enemy Rome ever faced.

## cannae | History | The battle of Cannae | Pugna Cannēnsis | Livy, book 22; Polybius, book 3
In 216 BC, the Romans decided to crush Hannibal once and for all. They sent the largest army they had ever raised, about 80,000 men, under the two consuls, to fight him near the village of Cannae in southern Italy. Hannibal had fewer men, but he was the cleverer general.

Hannibal placed his weakest troops, the Spanish and Gauls, in the centre of his line, which bulged out towards the Romans. His best troops, the African soldiers, waited on each side. When the battle began, the Roman legions pushed forward into the centre, and the Carthaginian centre slowly gave way, exactly as Hannibal had planned. The Romans pushed deeper and deeper, until they were deep inside a kind of bag. Then the Africans on each side turned inwards, and Hannibal’s cavalry, having defeated the Roman horsemen, attacked the Romans from behind.

The Roman army was surrounded and crushed so tightly that many soldiers could not even raise their swords. It was one of the worst defeats in Rome’s history. Livy says that after the battle, Hannibal sent his brother to Carthage with a heap of gold rings taken from the fingers of dead Roman nobles. But Rome did not surrender. Military students still study Cannae today as an example of a perfect battle plan.

## fabius-delayer | History | Fabius the Delayer | Fabius Cūnctātor | Livy, book 22; Plutarch, Life of Fabius
In 217 BC, after Hannibal had destroyed a Roman army at Lake Trasimene, the Romans in panic appointed Quintus Fabius Maximus as dictator. Fabius knew that Hannibal could not be beaten in a pitched battle. So he chose a different plan.

Fabius followed Hannibal’s army wherever it went, keeping to the hills where Hannibal’s cavalry could not attack him. He cut off small groups of Carthaginian soldiers looking for food, and made it hard for Hannibal to feed his army. But he refused to fight a big battle, however much Hannibal tried to tempt him. Hannibal grew frustrated, but many Romans thought Fabius was a coward. They mocked him with the nickname Cunctator, “the Delayer”.

Once, Fabius trapped Hannibal in a valley. Hannibal escaped by a famous trick: at night he tied bundles of burning sticks to the horns of two thousand oxen and drove them up a hill, so the Romans guarding the pass thought his whole army was escaping that way. After the disaster at Cannae, the Romans realised that Fabius had been right. The poet Ennius wrote: “One man, by delaying, saved the state for us.” “Cunctator” became a title of honour, and a “Fabian” plan still means one that wins by patience.

## scipio-bride | History | Scipio and the Spanish bride | Continentia Scīpiōnis | Livy, book 26; Polybius, book 10
In 209 BC, the young Roman general Publius Cornelius Scipio captured New Carthage, the Carthaginians’ main base in Spain, in a surprise attack. Among the prisoners were many young hostages from the Spanish tribes, whom the Carthaginians had been holding to keep their parents loyal.

Livy says that the soldiers brought Scipio a young woman who was so beautiful that everyone turned to look at her as she passed. Scipio asked who she was, and learned that she was engaged to marry a young Spanish chieftain called Allucius, who loved her very much.

Scipio sent for Allucius and the young woman’s parents. He told Allucius that he had kept his bride completely safe, and that he was giving her back to him unharmed, as a gift. All he asked in return was that Allucius should become a friend to Rome. The girl’s parents had brought a large amount of gold as a ransom. They begged Scipio to accept it as a gift, and he did, but then gave it straight back to Allucius as a wedding present. Allucius went home and praised Scipio to his people, and soon returned with 1,400 horsemen to fight for Rome. Painters for centuries afterwards loved to paint “the Continence of Scipio”, as an example of self-control and generosity.

## cato-figs | History | Cato’s figs | Catō et fīcī | Plutarch, Life of Cato the Elder; Pliny the Elder, Natural History, book 15
By 150 BC, Carthage had been defeated twice by Rome. It had lost its empire and its navy, but it was becoming rich again through trade and farming. The old senator Marcus Porcius Cato visited Carthage as an ambassador, and he was alarmed by what he saw.

Back in Rome, Cato decided to make the Senate share his alarm. As he spoke, he shook out the folds of his toga and let some large, fresh, ripe figs fall on the floor of the Senate house. The senators admired how fine they were. Cato told them that these figs had been picked in Carthage only three days before. Pliny the Elder says the point was clear: Carthage was so close to Rome that an enemy fleet could be at Rome’s gates in three days.

From then on, Plutarch tells us, Cato ended every speech he made in the Senate, whatever the subject, with the same words: “And I also think that Carthage must be destroyed.” In Latin this is often remembered as “Carthago delenda est”. Cato died in 149 BC, at the start of the Third Punic War, but he got his wish. In 146 BC, Carthage was captured and completely destroyed.

## cornelia-jewels | Legend | Cornelia’s jewels | Cornēlia et gemmae | Valerius Maximus, book 4
Cornelia was the daughter of Scipio Africanus, the general who had defeated Hannibal. She married a distinguished Roman, Tiberius Sempronius Gracchus, and after he died she refused to marry again, even when a king of Egypt asked to marry her. She devoted herself to bringing up her children, and especially to their education.

One day, the story goes, a rich lady from Campania came to visit Cornelia. She spent the visit showing off her jewellery: her necklaces, rings and bracelets, glittering with gems. She was sure they were the finest in Rome. Then she asked Cornelia to show her own jewels.

Cornelia waited, chatting politely, until her two sons, Tiberius and Gaius, came home from school. Then she pointed to them and said: “These are my jewels.” Her sons grew up to be famous politicians, the Gracchi brothers, who tried to help the poor people of Rome. The Romans admired Cornelia so much that they set up a bronze statue of her, inscribed “Cornelia, mother of the Gracchi”. It was one of the first public statues of a real Roman woman, and its base has been found in Rome.

## tiberius-gracchus | History | Tiberius Gracchus and the land | Tiberius Gracchus | Plutarch, Life of Tiberius Gracchus
In the 2nd century BC, Rome had conquered huge lands, but ordinary Roman farmers were suffering. While they were away fighting in long wars, rich men bought up or simply took over their farms, and worked them with slaves. Many poor families drifted into Rome with no land and no work. Fewer men owned enough property to serve in the army.

Tiberius Gracchus, Cornelia’s elder son, was elected tribune of the people in 133 BC. Plutarch says that on a journey through Italy he had seen the countryside empty of free farmers. In a famous speech he said: “The wild animals of Italy have their dens and lairs, but the men who fight and die for Italy have only air and light.”

He proposed a law to share out public land that rich men were using unfairly among poor citizens. The Senate opposed him, and another tribune blocked the law, so Tiberius had him removed from office, which no one had done before. When he stood for election again, a group of senators, led by his own cousin, attacked him and his supporters with clubs and broken benches. Tiberius was killed, and his body was thrown into the Tiber. It was the beginning of a hundred years of violence in Roman politics.

## marius-minturnae | History | Marius and the soldier at Minturnae | Marius Minturnīs | Plutarch, Life of Marius
Gaius Marius had been consul six times and had saved Rome from invading tribes from the north. But in 88 BC, his rival Sulla marched on Rome with an army, and Marius, now an old man of nearly seventy, had to run for his life. Sulla declared him an outlaw, which meant anyone could kill him.

Marius fled along the coast, hiding in woods and marshes. He was found hiding up to his neck in a swamp near the town of Minturnae, dragged out covered in mud, and thrown into a dark room in a house in the town. The town councillors decided he must be put to death, but none of the citizens would do it. So they sent a soldier, a Gaul or a Cimbrian, with a sword.

The room was dark, but Plutarch says that the soldier thought he saw a flame shooting from Marius’ eyes, and a great voice boomed out of the shadows: “Man, do you dare to kill Gaius Marius?” The soldier dropped his sword and ran out of the house, shouting: “I cannot kill Gaius Marius!” The people of Minturnae were ashamed. They gave Marius a ship and let him escape to Africa. A few years later he returned to Rome and was consul for a seventh time.

## spartacus | History | Spartacus and the slave revolt | Spartacus | Plutarch, Life of Crassus; Appian
In 73 BC, about seventy-eight gladiators broke out of a training school in Capua, in southern Italy. They grabbed knives and spits from a kitchen, and on the road they found carts carrying gladiators’ weapons, which they took. Their leader was Spartacus, a Thracian who had once served with the Roman army. Plutarch says he was strong, brave and intelligent.

The gladiators camped on the slopes of Mount Vesuvius. A Roman force trapped them there, guarding the only path down. But Spartacus’ men made ladders from wild vines, climbed down the cliffs on the other side, and attacked the Romans from behind. Soon thousands of escaped slaves and poor farm workers joined Spartacus, until his army numbered tens of thousands. They defeated several Roman armies, and marched the length of Italy.

Spartacus seems to have hoped to lead his followers over the Alps to freedom, but many of them wanted to stay in Italy and plunder it. In 71 BC, the rich general Crassus finally trapped and defeated them in southern Italy, and Spartacus died fighting. The Romans punished the survivors cruelly. Spartacus has been remembered ever since as a hero who fought for freedom, and there are films, ballets and novels about him.

## pompey-pirates | History | Pompey and the pirates | Pompēius et pīrātae | Plutarch, Life of Pompey; Cicero, On the Command of Pompey
By 67 BC, pirates had become a terrible danger all over the Mediterranean. They had more than a thousand ships. They captured merchant ships, attacked towns on the coast, and kidnapped important people for ransom, as they had once kidnapped the young Julius Caesar. They even raided the harbour of Ostia, near Rome, and stopped the grain ships that fed the city. Bread became scarce and expensive.

The Roman people gave the general Gnaeus Pompeius, known as Pompey, a special command to deal with them. He was given 500 ships, 120,000 soldiers and power over the whole sea and the coast up to 50 miles inland. Many senators were horrified that one man should have so much power.

Pompey divided the Mediterranean into thirteen areas, with a commander and a fleet for each, so the pirates could not escape from one area to another. Then he swept the sea from west to east. It took him only about three months to clear the whole Mediterranean. He did not execute most of the pirates who surrendered. Instead, he settled many of them in towns on the land, so they could earn a living as farmers. Cicero praised Pompey’s speed as amazing, and the price of grain in Rome fell at once.

## lucullus-dines | History | Lucullus dines with Lucullus | Lūcullus apud Lūcullum | Plutarch, Life of Lucullus
Lucius Licinius Lucullus was a successful Roman general who had won great victories in the East. When he retired, he spent his huge wealth on luxuries: grand villas with gardens and fishponds, a library full of books, and above all, magnificent dinners. Even today, a “Lucullan feast” means an extremely lavish meal.

Plutarch tells a story about him. One evening, Lucullus happened to be dining alone. His servants, thinking there were no guests, served him only one course and a simple meal. Lucullus was annoyed and called for the chief servant. The man explained that, as there were no guests, he had not thought an expensive dinner was needed. Lucullus replied: “What? Did you not know that tonight Lucullus is dining with Lucullus?”

Plutarch also tells how Cicero and Pompey once tried to catch Lucullus out. They met him in the Forum and asked to come to dinner that very evening, on condition that he made no special preparations. Lucullus agreed, but asked if he could just tell one servant which dining room to use. He said: “The Apollo room.” The guests did not know that each of Lucullus’ dining rooms had its own fixed price for dinner, and the Apollo room was the most expensive of all. A splendid feast was ready in no time.

## cicero-catiline | History | Cicero and the plot of Catiline | Cicerō et Catilīna | Cicero, Against Catiline; Sallust, The War of Catiline
In 63 BC, Marcus Tullius Cicero was consul, the highest official in Rome. He was a “new man”, the first in his family to reach the Senate, and he had won his success through his brilliant speeches as a lawyer.

A bitter, ambitious nobleman called Lucius Sergius Catilina, known in English as Catiline, had lost the election for consul twice. He was deep in debt, and he gathered a band of other desperate men and plotted to seize power by force. Cicero found out about the plot through spies, and even learned of a plan to murder him in his own house early one morning. When the killers came to his door, they were turned away.

Cicero called a meeting of the Senate, and to everyone’s surprise, Catiline came too. None of the senators would sit near him. Cicero stood up and began one of the most famous speeches in history: “Quo usque tandem abutere, Catilina, patientia nostra?” “How long, Catiline, will you go on abusing our patience?” Later in the speech he cried: “O tempora! O mores!”, “What times! What behaviour!” Catiline left Rome to join his army, and was defeated and killed in battle. Cicero was hailed as “father of his country”, but he made enemies by putting some of the plotters to death without a trial.

## caesar-britain-eagle | History | The eagle-bearer of the Tenth Legion | Aquilifer legiōnis decimae | Julius Caesar, The Gallic War, book 4
In 55 BC, Julius Caesar crossed the Channel from Gaul to Britain with two legions. When his ships arrived off the coast near Dover, he saw armed Britons lined up on the cliffs, and sailed further along the coast to find an open beach. But the Britons followed on horseback and in chariots, and waited for the Romans at the water’s edge.

The Roman warships were too big to come close to the shore. The soldiers would have to jump from their ships into deep water, weighed down by heavy armour, and fight their way to the beach while the Britons, who knew the shore well, attacked them with spears. The soldiers hesitated.

Then the eagle-bearer of the Tenth Legion prayed to the gods for success, and shouted: “Jump down, soldiers, unless you want to betray the eagle to the enemy! I at least will do my duty to my country and my general!” He leapt into the sea and carried the eagle towards the enemy. Losing the eagle would have been the worst possible disgrace, so the soldiers shouted to one another and jumped down after him. After a hard fight in the shallows, the Romans reached the beach and drove the Britons back. Caesar himself wrote this story in his book about his wars, and it is still read by pupils learning Latin.

## vercingetorix | History | Vercingetorix and the siege of Alesia | Vercingetorīx | Julius Caesar, The Gallic War, book 7; Plutarch, Life of Caesar
In 52 BC, after Julius Caesar had been conquering Gaul for six years, the tribes of Gaul united against him under one leader: Vercingetorix, a young nobleman of the Arverni. He was a clever general. He burned towns and farms in the Romans’ path, so they could find no food, and he beat Caesar at the town of Gergovia.

Finally, Vercingetorix and about 80,000 soldiers took refuge in the hill town of Alesia. Caesar surrounded the town with a ring of walls, ditches and towers about eleven Roman miles long, to trap the Gauls inside. Then he heard that a huge army of Gauls was coming to rescue Vercingetorix. So he built a second ring of walls, about fourteen Roman miles long, facing outwards. The Romans were now between two lines of defences, with enemies on both sides.

The Gauls attacked from inside and outside at the same time, and the fighting was desperate. Caesar himself, in his red cloak, led the final charge. The relieving army was driven off, and the starving Gauls in Alesia gave up. Plutarch says Vercingetorix put on his finest armour, rode out on his horse, circled Caesar’s seat, then got down, threw his weapons at Caesar’s feet and sat down in silence. He was kept as a prisoner for six years, shown in Caesar’s triumph, and then executed. Today he is honoured as a national hero in France.

## caesar-cleopatra | History | Cleopatra and the carpet | Cleopatra et Caesar | Plutarch, Life of Caesar
In 48 BC, Julius Caesar arrived in Alexandria, the capital of Egypt. Egypt was ruled by a young king, Ptolemy XIII, and his older sister, Cleopatra. The two were supposed to rule together, but they had quarrelled, and Cleopatra had been driven out of the city. The king’s advisers controlled the palace, and Cleopatra’s enemies would have killed her if she had tried to come back.

Cleopatra wanted to meet Caesar and win his support, but how could she get into the palace? Plutarch says she took only one friend with her, Apollodorus from Sicily. At dusk, they landed in a small boat near the palace. Cleopatra then lay down and was wrapped up inside a bedding sack, and Apollodorus tied it up with a strap and carried it on his shoulder through the palace gates to Caesar. Later storytellers turned the bedding sack into a rolled-up carpet.

Plutarch says Caesar was captivated by her daring and her charm. He took her side, and after a short war in Alexandria, in which much of the city was damaged by fire, Cleopatra became queen of Egypt. She was clever and spoke many languages, and she was the first ruler of her family who had bothered to learn Egyptian, even though they had ruled Egypt for about three hundred years.

## actium | History | The battle of Actium | Pugna Actiaca | Plutarch, Life of Antony; Cassius Dio, book 50
After the murder of Julius Caesar, two men struggled for power: Mark Antony, who ruled the East with Queen Cleopatra of Egypt, and Caesar’s adopted son, Octavian, who ruled the West. Octavian persuaded the Romans that Antony had become the servant of a foreign queen, and in 31 BC war broke out.

The two fleets met at Actium, off the west coast of Greece, on 2 September 31 BC. Antony had huge warships, but many of his rowers were ill and many of his allies had deserted him. Octavian’s fleet was commanded by his friend Agrippa, a brilliant admiral, and his ships were smaller and faster.

The battle was fought for hours. Then, suddenly, Cleopatra’s sixty ships hoisted their sails and sailed away through a gap in the line. Antony followed her in a small ship, leaving his fleet behind, and the rest of his navy and his army soon surrendered. Nobody knows for certain whether Cleopatra panicked, or whether it was their plan to escape. The next year Octavian captured Egypt, and Antony and Cleopatra both took their own lives. Octavian was now the sole master of the Roman world, and in 27 BC he took the name Augustus.

## cadmus | Myth | Cadmus and the dragon’s teeth | Cadmus | Ovid, Metamorphoses, book 3
Cadmus was a prince of Tyre. When his sister Europa was carried off by Jupiter in the shape of a bull, his father sent him to find her, and told him not to come home without her. Cadmus searched the whole world in vain. Not daring to go home, he asked the oracle of Apollo where he should live. The oracle told him to follow a cow that had never worn a yoke, and to build a city where she lay down.

Cadmus followed the cow until she lay down in a meadow in Boeotia. He sent his companions to fetch water from a spring for a sacrifice. But the spring was guarded by a huge serpent, sacred to Mars, with a golden crest and three rows of teeth. It killed all his companions. Cadmus came looking for them, found the monster and killed it with his spear.

Then the goddess Minerva appeared and told him to plough the earth and sow the serpent’s teeth. As soon as he did, spear points pushed up through the soil, then helmets, then shoulders, until a crop of armed warriors stood in the field. Before Cadmus could defend himself, one of them shouted, “Keep out of our war!”, and they began fighting each other, until only five were left. These five helped Cadmus build his city, which became Thebes.

## augustus-ravens | History | Augustus and the talking birds | Augustus et corvī | Macrobius, Saturnalia, book 2
In 31 BC, Octavian, the future emperor Augustus, came back to Rome after defeating Mark Antony and Cleopatra at the battle of Actium. People crowded to congratulate him. Among them was a man carrying a raven he had taught to speak. As Augustus passed, the bird croaked: “Ave Caesar, victor imperator!” “Hail Caesar, victorious general!”

Augustus was delighted and bought the clever bird for twenty thousand sesterces. But the man’s business partner, who had not been given a share of the money, went to Augustus and told him a secret: the bird-trainer had a second raven. Augustus asked to see it. The man had to bring it, and it croaked: “Ave victor imperator Antoni!” “Hail, victorious general Antony!” The trainer had been preparing to greet whichever general won.

Augustus was not angry. He just told the trainer to share the money with his partner. Soon lots of people were trying to teach birds to greet the emperor, hoping to get rich. A poor shoemaker spent ages training a raven, which would not learn. He kept muttering, “All that work and money wasted!” At last the raven learned the greeting, but when Augustus heard it, he said he already had plenty of birds like that at home. Then the raven croaked: “All that work and money wasted!” Augustus laughed and paid more for it than for any of the others.

## varus | History | “Varus, give me back my legions!” | Quīnctilī Vāre, legiōnēs redde! | Suetonius, Augustus; Cassius Dio, book 56; Tacitus, Annals, book 1
In AD 9, Publius Quinctilius Varus was governor of the new Roman lands in Germany, across the River Rhine. He commanded three legions. Varus trusted a young German chieftain called Arminius, who had served in the Roman army and become a Roman citizen. But Arminius was secretly planning a revolt.

That autumn, Arminius told Varus that a tribe had rebelled, and Varus marched his army through the thick Teutoburg Forest to deal with it, with a long, straggling column of soldiers, wagons, women and children. Heavy rain made the ground slippery and muddy. Then the Germans attacked from the trees on every side. For several days the Romans struggled on, but almost all of them were killed. Varus took his own life.

When the news reached Rome, the emperor Augustus was devastated. Suetonius says that for months he let his hair and beard grow and sometimes banged his head against a door, crying: “Quinctilius Varus, give me back my legions!” The numbers of the three lost legions, the 17th, 18th and 19th, were never used again. Rome never conquered Germany beyond the Rhine. In 1987 an amateur archaeologist found the battlefield at Kalkriese, in Germany, with thousands of Roman coins, weapons and even a silver face mask from a cavalry helmet.

## claudius-curtain | History | Claudius behind the curtain | Claudius post vēlum | Suetonius, Claudius
Claudius was the uncle of the emperor Caligula. He limped, stammered and his head shook, so his family thought he was foolish and kept him out of public life. Even his own mother called him “a monster of a man, not finished by nature”. But Claudius was clever, and he spent his time studying history and writing books.

On 24 January AD 41, Caligula was murdered in his palace by officers of his own guard. In the panic that followed, Claudius was terrified that he would be killed too. He hid on a balcony behind a curtain that hung across a doorway.

A soldier of the Praetorian Guard, running through the palace, noticed a pair of feet sticking out under the curtain. He pulled the curtain aside, expecting to find someone to arrest. Claudius fell to the ground at his feet, begging for his life. But the soldier recognised him and, instead of killing him, greeted him as emperor. The other soldiers carried Claudius, frightened and miserable, to their camp. The next day, the Senate had to accept him. Claudius turned out to be a hard-working emperor, and in AD 43 his army invaded Britain and made it part of the Roman Empire.

## caratacus | History | Caratacus speaks to the emperor | Caratācus | Tacitus, Annals, book 12
When the Romans invaded Britain in AD 43, one of the leaders who fought hardest against them was Caratacus, a prince of the Catuvellauni tribe. When his own lands were conquered, he did not give up. He went west to Wales and led the tribes there against Rome for years.

In AD 51 he was finally defeated in a battle in the hills. He escaped and fled north to Cartimandua, queen of the Brigantes, hoping for help. But she was an ally of Rome, and she put him in chains and handed him over to the Romans. Caratacus, with his wife, his daughter and his brothers, was taken to Rome to be paraded in front of the emperor Claudius and the people.

The other prisoners begged for mercy. But Caratacus stood proudly before the emperor and made a speech. Tacitus says he told Claudius that if he had been less successful in war, he would have come to Rome as a friend, not as a prisoner. “If you want to rule the world,” he said, “does it follow that everyone should welcome slavery? If I had surrendered at once, neither my fall nor your victory would be famous. If you kill me, I will be forgotten. But if you spare me, I will be a lasting example of your mercy.” Claudius was so impressed that he pardoned Caratacus and his family.

## caligula-shells | History | Caligula’s war on the sea | Caligula et conchae | Suetonius, Caligula
The emperor Gaius, better known by his childhood nickname Caligula, “Little Boot”, wanted military glory. In AD 40 he took an army to the coast of Gaul, facing Britain, as if he were going to invade. Everyone waited for the order to set sail.

Suetonius says that Caligula lined up his soldiers on the beach with their catapults and siege engines, as if for a great battle. Nobody knew what he was planning. Then suddenly he ordered them to collect seashells and fill their helmets and the folds of their tunics with them. He called the shells “spoils from the Ocean, owed to the Capitol and the Palatine”.

To celebrate his “victory” over the sea, he built a tall lighthouse, and promised each soldier a reward. Then he went back to Rome, demanding a triumph. Suetonius tells this story to show how odd Caligula’s behaviour was. Some historians today wonder whether it was really a punishment for soldiers who refused to sail, or whether the Latin word for “shells” might also have been a word for a kind of military hut, and Suetonius misunderstood. Either way, Britain was not invaded until three years later, under his uncle Claudius.

## nero-fire | History | The Great Fire of Rome | Incendium Neroniānum | Tacitus, Annals, book 15; Suetonius, Nero
On the night of 18 July AD 64, a fire broke out among the shops around the Circus Maximus in Rome, which were full of things that burned easily. Driven by the wind, it spread fast through the narrow streets and the wooden blocks of flats. It burned for six days, and then flared up again. Of Rome’s fourteen districts, only four were left untouched, and three were completely destroyed.

The emperor Nero was at his villa at Antium, on the coast, when the fire started. Tacitus says he hurried back to Rome, opened public buildings and his own gardens to the homeless, and brought in food. But a rumour spread that, while the city burned, Nero had climbed on to a stage in his palace and sung a song about the fall of Troy. Some people even said he had started the fire himself. Tacitus says nobody could be certain. The famous story that Nero “fiddled while Rome burned” is impossible, as the fiddle had not been invented.

Nero then used the burnt-out land to build himself a vast new palace, the Golden House, with a huge statue of himself. This made people even more suspicious. To shift the blame, Tacitus says, Nero accused the Christians, a small new group in Rome, and had many of them cruelly executed. Afterwards, he made rules for rebuilding the city with wider streets and stone instead of wood.

## vespasian | History | The emperor with a sense of humour | Vespasiānus | Suetonius, Vespasian
Vespasian became emperor in AD 69, after a year of civil war in which four men had ruled Rome one after another. He came from an ordinary family, not from the old nobility, and he never pretended otherwise. He was down-to-earth, hard-working and famous for his jokes.

Rome’s treasury was empty, so Vespasian was always looking for new ways to raise money. He even put a tax on the urine collected from public toilets, which was used by laundries and tanners. His son Titus complained that this was disgusting. Vespasian held a coin from the first payment under his nose and asked if it smelled. When Titus said no, his father replied: “And yet it comes from urine.” This is where the saying “Pecunia non olet”, “Money does not smell”, comes from. In France and Italy, public urinals were later called “vespasiennes” and “vespasiani” after him.

Vespasian also began building the great Flavian Amphitheatre, which we call the Colosseum, on the site of Nero’s private lake. When he was dying, in AD 79, he joked about the Roman custom of making dead emperors into gods: “Oh dear, I think I’m becoming a god.” Then, saying that an emperor should die on his feet, he struggled to stand up, and died in the arms of his attendants.

## colosseum-opening | History | The opening of the Colosseum | Amphitheātrum Flāvium | Suetonius, Titus; Cassius Dio, book 66; Martial, On the Spectacles
In AD 80, the emperor Titus opened the great new amphitheatre that his father Vespasian had begun. It was the largest amphitheatre in the Roman world: about 50 metres high, with room for around 50,000 spectators, and 80 entrances so the crowd could get in and out quickly.

To celebrate, Titus held games that lasted for a hundred days. Cassius Dio says that 9,000 wild and tame animals were killed in the hunts. There were fights between cranes and between elephants, and women as well as men took part in the hunts. Dio also says that the arena was flooded with water for a mock sea battle, with real ships. Historians argue about whether this happened in the Colosseum itself, as the underground passages under the arena may have been built a little later.

The poet Martial wrote a little book of poems about the opening games. He praised the new building as greater than the pyramids of Egypt or the walls of Babylon. Titus also threw small wooden balls into the crowd, each carved with a prize: food, clothing, silver or gold, horses, or even slaves. The emperor himself was in tears at the end of the games, Suetonius says. He died the following year, aged only forty-one.

## pliny-ghost | Legend | The haunted house in Athens | Domus Athēnīs | Pliny the Younger, Letters, book 7
Pliny the Younger once wrote to a friend asking whether he believed in ghosts. Then he told him a story he had heard. In Athens there was a large house that nobody would live in. At night people heard the clanking of iron chains, which grew louder and louder, and then they saw the ghost of a thin, dirty old man with a long beard and wild hair, with chains on his hands and feet. The family who lived there could not sleep for fear, and some of them fell ill and died. The house was left empty and put up for sale, very cheaply.

A philosopher called Athenodorus came to Athens and read the sign. He was suspicious about the low price, and when he heard the story, he was more interested than ever, and rented the house. That night, he sat in the front room with a writing tablet, a pen and a lamp, and concentrated hard on his writing, so that his imagination would not play tricks on him.

At first all was silent. Then came the clanking of chains. Athenodorus kept writing. The noise came closer, until the ghost stood in the doorway, beckoning to him. Athenodorus held up his hand, as if to say “wait”, and went on writing. The ghost rattled its chains over his head. So Athenodorus picked up his lamp and followed it. It led him into the courtyard and suddenly vanished. Athenodorus marked the spot with leaves and grass. The next day he had it dug up, and a skeleton in chains was found. The bones were given a proper burial, and the house was never haunted again.

## pliny-dolphin | History | The dolphin of Hippo | Delphīnus Hippōnēnsis | Pliny the Younger, Letters, book 9
Pliny the Younger told this story in a letter to a poet friend, saying it was true, though it sounded like a poem. At Hippo, a town on the coast of North Africa, there was a lagoon joined to the sea, where the boys of the town liked to swim. They had competitions to see who could swim furthest out to sea.

One day a dolphin came up to the boy who was in the lead. It swam round him, then dived underneath him, lifted him on its back, carried him out to sea, and then brought him safely back to the shore. The news spread through the town, and everyone came to watch. The next day, and for many days after, the dolphin came back. The boys swam with it, played with it and rode on its back, and it let them stroke it. Pliny says it seemed to enjoy being touched, and that another dolphin used to come along with it.

But the dolphin became too famous. Important visitors came from all over the province to see it, and the town had to pay for their food and lodging. A Roman governor even poured perfume on the dolphin, which seemed to upset it. In the end, the town council decided that the dolphin was causing too much trouble and expense, and it was secretly killed. Pliny clearly felt it was a sad ending.

## vindolanda | History | A birthday invitation from Vindolanda | Claudia Sevēra | The Vindolanda tablets
Vindolanda was a Roman fort in the north of England, just south of Hadrian’s Wall. In 1973, archaeologists digging there found something astonishing: hundreds of thin wooden tablets, about the size of a postcard, covered in writing in ink. The damp soil had kept them from rotting for nearly 2,000 years. They were letters and documents written by the people who lived at the fort around AD 100.

One of the most famous is a birthday invitation. It was sent by a woman called Claudia Severa to her friend Sulpicia Lepidina, the wife of Flavius Cerialis, the commander of the fort. Claudia lived at another fort nearby. She wrote: “On the third day before the Ides of September, sister, for the day of the celebration of my birthday, I warmly invite you to make sure that you come to us, to make the day more enjoyable for me by your arrival.”

Most of the letter was written by a scribe, but Claudia added a few lines at the end in her own handwriting: “I shall expect you, sister. Farewell, sister, my dearest soul, as I hope to prosper, and hail.” This is probably the oldest surviving handwriting by a woman in Latin. Other tablets mention socks and underpants sent to a soldier, orders for beer, and a complaint about the bad roads. You can see them in the British Museum.

## hadrians-wall | History | Building Hadrian’s Wall | Vallum Hadriānī | Historia Augusta, Hadrian; archaeology
In AD 122, the emperor Hadrian visited Britain. Hadrian believed the Roman Empire was big enough, and that it was more important to protect its borders than to conquer new lands. A later Roman biography says that he built a wall in Britain, 80 miles long, “to separate the Romans from the barbarians”.

The wall ran right across northern England, from Wallsend on the River Tyne to Bowness-on-Solway on the west coast. It was built by soldiers from the three legions in Britain. In the east it was made of stone, up to about 3 metres thick, and probably about 4 or 5 metres high. In the west it was at first built of blocks of turf, and later rebuilt in stone. Every Roman mile there was a small fort with a gate, called a milecastle, and between each pair of milecastles there were two turrets for lookouts. Later, larger forts were added along the wall, with room for hundreds of soldiers.

The wall was not just a barrier to keep enemies out. It also allowed the Romans to control who crossed the border and to make traders pay taxes. The soldiers who guarded it came from all over the Empire, from places such as Spain, Belgium, Germany and even Syria. Large parts of the wall still stand, and you can walk all the way along it on a long-distance footpath.

## hadrian-baths | Legend | Hadrian and the old soldier in the baths | Hadriānus in balneīs | Historia Augusta, Hadrian
The emperor Hadrian liked to mix with ordinary people. He often went to the public baths, and bathed with everyone else, not in a private bath of his own. A later Roman biography of Hadrian tells a story about one of these visits.

One day at the baths, Hadrian saw an old man, a veteran who had served in the army, rubbing his back against the marble wall. Hadrian asked him why he was doing that. The old man explained that he could not afford a slave to scrape and rub him down after his bath, as rich bathers had, so he used the wall instead. Hadrian felt sorry for him, and gave him some slaves and the money to keep them.

The news spread quickly. The next time Hadrian came to the baths, he found a whole row of old men rubbing their backs against the wall, hoping to get the same reward. But Hadrian was not so easily fooled. He told them to rub each other’s backs instead.

## calgacus | History | “They make a desert and call it peace” | Calgacus | Tacitus, Agricola
Gnaeus Julius Agricola was the Roman governor of Britain from about AD 77 to 84, and he pushed the Roman army far into Scotland, which the Romans called Caledonia. In AD 83 or 84, the tribes of Caledonia gathered a huge army at a place called Mons Graupius, and faced the Romans in battle. We do not know exactly where it was.

We know about it from Agricola’s son-in-law, the historian Tacitus, who wrote a book about Agricola’s life. Tacitus says that the leader of the Caledonians was a man called Calgacus. Before the battle, Tacitus has Calgacus make a speech to his warriors, attacking the Romans for their greed. “They plunder the world,” he says. “When there is no more land left for them to steal, they search the sea. To robbery, slaughter and plunder they give the false name of empire. They make a desert and call it peace.”

These are some of the most famous words ever written about the Roman Empire. But Tacitus was a Roman, writing in Rome, and he almost certainly made the speech up himself, as ancient historians often did, to show how the enemy might have felt. The Romans won the battle. But they never conquered the whole of Scotland, and the army soon pulled back further south.

## marcus-rain | Legend | The miracle of the rain | Imber mīrābilis | Cassius Dio, book 72; the Column of Marcus Aurelius
The emperor Marcus Aurelius spent much of his reign fighting tribes along the River Danube, in the cold forests of central Europe. In about AD 172, a Roman army was trapped by a tribe called the Quadi. The enemy surrounded the Romans in a hot, dry place with no water, hoping they would die of thirst or the heat. The soldiers were exhausted, wounded and desperately thirsty.

Then, Cassius Dio says, a miracle happened. Clouds gathered, and heavy rain began to pour down. The Roman soldiers turned their faces up to the sky and caught the rain in their mouths, then in their shields and helmets, and drank, and gave water to their horses. At the same moment, hail and lightning struck the enemy. The Romans were saved and won the battle.

People argued about who had sent the rain. Dio says an Egyptian magician had called on the god Mercury. Later Christian writers said that it was the prayers of Christian soldiers in the legion. The Romans themselves carved the scene on the great column of Marcus Aurelius, which still stands in Rome: it shows a huge, winged rain god, with water streaming from his arms and beard, while the soldiers below catch the rain.

## constantine-milvian | History | In this sign, conquer | In hōc signō vincēs | Eusebius, Life of Constantine; Lactantius
In AD 312, the Roman Empire had several rival emperors. Constantine, who had been proclaimed emperor by his soldiers at York in Britain, marched into Italy to fight his rival Maxentius, who held the city of Rome. Maxentius had the bigger army, and Constantine needed help.

The Christian writer Eusebius says that Constantine himself later told him what happened. One afternoon, as he marched with his army, Constantine saw a cross of light in the sky above the sun, with the words “By this, conquer”, in Latin “In hoc signo vinces”. That night, in a dream, Christ appeared to him and told him to use the sign as protection in battle. Another writer, Lactantius, says only that Constantine was told in a dream to paint a Christian symbol on his soldiers’ shields: the Greek letters chi and rho, the first two letters of “Christ”.

On 28 October 312, the two armies met at the Milvian Bridge over the River Tiber, just north of Rome. Maxentius’ army was driven back, and as they fled across a temporary bridge of boats, it collapsed, and Maxentius drowned in the river. Constantine entered Rome in triumph. The next year he allowed Christians to worship freely throughout the Empire, and he became the first Roman emperor to support Christianity.

## honorius-roma | Legend | The emperor’s chicken | Honōrius et Rōma gallīna | Procopius, History of the Wars, book 3
In AD 410, an army of Goths led by their king, Alaric, captured and plundered the city of Rome. It was the first time in about 800 years that Rome had fallen to a foreign enemy, and people all over the Empire were shocked. But the emperor of the West, Honorius, was not in Rome. He was safe in the city of Ravenna, surrounded by marshes.

The Greek historian Procopius tells a story about it, which he admits may only be gossip. Honorius was very fond of chickens, and he kept poultry in his palace. His favourite was a big hen called Roma.

When a servant came running to Honorius with the news that Roma had perished, the emperor cried out in grief: “But she was eating from my hand only a moment ago!” The servant realised the mistake and explained that he meant the city of Rome, which had fallen to Alaric. Honorius was relieved, and said: “Oh! I thought you meant my hen Roma had died.” The story was told to show what a foolish emperor Honorius was. Within seventy years, there was no longer an emperor in the West at all.

## bath-curses | History | The curse tablets of Bath | Dēfīxiōnēs Sūlis | The Bath curse tablets
At Bath, in the west of England, hot water bubbles out of the ground. The Romans built a great temple and bathing complex there, and called the town Aquae Sulis, “the waters of Sulis”, after a local British goddess whom they linked with their own goddess Minerva.

People who had been robbed went to the goddess for help. They wrote messages on thin sheets of lead or pewter, called curse tablets, asking Sulis Minerva to punish the thief. Then they rolled or folded the tablets up and threw them into the sacred spring. Archaeologists have found about 130 of them.

Most of the thefts were of small things, often stolen while people were bathing: cloaks, gloves, rings, a pair of boots, or a few coins. One writer, Docimedis, complained that he had lost two gloves, and asked that the thief should lose his mind and his eyes. Others asked that the thief should not be able to sleep, or eat, or have children, until the stolen things were brought back to the goddess’ temple. Some people wrote their messages backwards, or in jumbled letters, to make them more magical. The tablets show us the names, the handwriting and the everyday worries of ordinary people in Roman Britain, and some of them are on display at the Roman Baths today.

## trajan-widow | Legend | Trajan and the widow | Trāiānus et vidua | A medieval legend; Dante, Purgatorio
The emperor Trajan, who ruled from AD 98 to 117, was remembered as one of Rome’s best emperors. Centuries later, when a new emperor took power, the Senate would wish that he might be “luckier than Augustus and better than Trajan”. In the Middle Ages, a story was told about why Trajan was so admired.

One day, the story goes, Trajan was riding out of Rome at the head of his army, on his way to a war. A poor widow ran out and grabbed the bridle of his horse. Her son had been killed, she cried, and she demanded justice for him. Trajan told her he would deal with it when he came back from the war. “But what if you do not come back?” she asked. “Then my successor will do it,” said Trajan. “What good will another man’s goodness do you,” said the widow, “if you neglect your own duty?”

Trajan was moved. He got down from his horse, there and then, and did not set off until he had found the man responsible and given the widow justice. The story is almost certainly not true, but people loved it. The Italian poet Dante put it into his great poem, the Divine Comedy, as an example of humility, carved in marble on the mountain of Purgatory.

## pyramus-thisbe | Myth | Pyramus and Thisbe | Pyramus et Thisbē | Ovid, Metamorphoses, book 4
In the city of Babylon lived Pyramus and Thisbe, next-door neighbours who had loved each other since they were children. Their parents forbade them to marry, but the two houses shared a wall, and in that wall was a tiny crack. Every day the pair whispered to each other through it, and every night they kissed the wall goodbye.

At last they agreed to slip out of the city at night and meet at the tomb of King Ninus, under a mulberry tree covered in white berries. Thisbe arrived first. But a lioness, her jaws bloody from a kill, came to drink at a nearby spring. Thisbe fled into a cave, dropping her veil, which the lioness tore with her bloody mouth.

When Pyramus arrived and found the torn, bloodstained veil, he believed Thisbe was dead and, in his grief, took his own life with his sword. Thisbe came back to find him dying, and chose to die beside him. The gods heard her last prayer: ever since, ripe mulberries have been dark red, in memory of the two lovers. Shakespeare liked the story so much that the workmen in “A Midsummer Night’s Dream” act it out, very badly.

## vertumnus-pomona | Myth | Vertumnus and Pomona | Vertumnus et Pōmōna | Ovid, Metamorphoses, book 14
Pomona was a Roman nymph who cared for nothing but fruit trees. Her name comes from “pomum”, fruit. All day she pruned, grafted and watered her orchards, and she kept the gate locked against the many country gods who wanted to marry her.

Vertumnus, the god of the changing seasons, loved her most of all, and he could change his shape. He visited her disguised as a reaper with a basket of corn, as a farmer with an ox-goad, as a soldier, as a fisherman and as a man pruning vines. Each time he was only allowed to look at her for a moment.

At last he came as a kind old woman, praised her apples and sat down beside her. Pointing to an elm tree with a vine growing round it, the old woman said that the vine would lie on the ground without the elm, and that Pomona should choose a husband. Then Vertumnus threw off his disguise and stood before her as a handsome young god. Pomona fell in love with him at once, and the two looked after the orchards together.

## picus | Myth | King Picus and the woodpecker | Pīcus | Ovid, Metamorphoses, book 14
Long before Rome was founded, Picus was king of Latium. He was young and handsome, a fine horseman, and he loved his wife, the nymph Canens, whose singing could move rocks and make rivers stand still.

One day, while Picus was hunting wild boar in the woods, the witch Circe saw him and fell in love. She conjured up a phantom boar to lead him away from his companions, then wrapped the forest in fog and showed herself to him. Picus told her plainly that he loved only Canens.

In her fury Circe struck him three times with her wand and chanted her spells. Picus found himself flying through the trees: he had become a woodpecker, with the purple of his royal cloak on his feathers and the gold of his brooch at his neck. He still hammers angrily at the oak trees. In Latin, “picus” means woodpecker, and the bird was sacred to Mars.

## cipus | Legend | Cipus and the horns | Cipus | Ovid, Metamorphoses, book 15
Cipus was a Roman general returning home from a victorious war. As he stopped by a river, he saw his reflection in the water and got a terrible shock: two horns were growing from his forehead.

He offered a sacrifice and asked a soothsayer what it meant. The answer came: “Hail, king! If you enter Rome with those horns, you will be its king for ever.” But Romans hated the idea of kings. Cipus stepped back from the city walls and said: “May the gods keep such a fate far from Rome!”

He called the people and the senate together outside the walls, wearing a laurel wreath to hide his horns, and told them that a man with horns must be banished, or he would become king. When the people pulled off his wreath and saw the horns, they groaned, and instead of punishing him they gave him as much land as he could plough in a day. Bronze horns were carved over the city gate in his honour.

## aesculapius-snake | Legend | The snake god comes to Rome | Aesculāpius Rōmam venit | Livy, book 10; Ovid, Metamorphoses, book 15
In 293 BC a terrible plague struck Rome, and no medicine could stop it. The Romans consulted their holy books, which told them to fetch the god of healing, Asclepius (in Latin, Aesculapius), from his great sanctuary at Epidaurus in Greece.

Roman envoys sailed to Epidaurus. According to the story, the god appeared in the form of a huge golden-crested snake, slid down through the town to the harbour and climbed aboard the Roman ship, where he coiled himself up in the cabin of the leader.

When the ship rowed up the River Tiber into Rome, the snake slipped over the side and swam to an island in the middle of the river. There the Romans built a temple to Aesculapius, and the plague ended. The Tiber Island was even shaped with stone to look like a ship. It has had a hospital on it ever since, and still does today.

## ceres-proserpina | Myth | Ceres searches for her daughter | Cerēs et Prōserpina | Ovid, Fasti, book 4; Metamorphoses, book 5
Ceres, goddess of corn and harvest, had one daughter, Proserpina. One spring day in Sicily, Proserpina was picking flowers in a meadow with her friends when the ground split open. Dis, the god of the Underworld, burst out in his black chariot, seized her and carried her down to his kingdom.

Ceres searched the whole world for her daughter, carrying torches lit from the fires of Mount Etna so she could search by night as well as by day. While she grieved, nothing would grow: the fields stayed bare and people began to starve. At last the nymph Arethusa told her she had seen Proserpina in the Underworld, sad but now its queen.

Jupiter agreed that Proserpina could return, as long as she had eaten nothing below. But she had eaten six pomegranate seeds. So Jupiter decided that she would spend half of every year with her mother and half with her husband. When Proserpina returns, Ceres is happy and the crops grow; when she goes below, it is winter. Our word “cereal” comes from Ceres.

## lycaon | Myth | Lycaon the wolf-king | Lycāōn | Ovid, Metamorphoses, book 1
Long ago, Jupiter heard that people on earth had become wicked, and he came down from Olympus in human form to see for himself. He arrived in Arcadia, at the palace of King Lycaon, and showed signs that he was a god. The ordinary people began to pray, but Lycaon laughed and decided to test whether his guest was really immortal.

First he planned to murder Jupiter in his sleep. Then, to test him, he served him a dreadful meal of human flesh. Jupiter knew at once. With his thunderbolt he brought the palace crashing down on its wicked king.

Lycaon fled into the silent countryside. As he ran, he tried to speak but could only howl. His clothes became shaggy fur, his arms became legs, and his old love of killing turned into a hunger for the blood of sheep. He had become a wolf, with the same grey hair and fierce eyes as before. It was because of crimes like his that Jupiter decided to send the great flood.

## callisto | Myth | Callisto and the Great Bear | Callistō | Ovid, Metamorphoses, book 2
Callisto was a huntress and one of the favourite companions of Diana, goddess of hunting. Jupiter fell in love with her, and Callisto had a son, Arcas. Jupiter’s wife Juno was furious, and she turned Callisto into a bear.

Callisto still had a human mind inside the bear’s body. She was frightened of the wolves and bears in the forest, and she could only growl when she tried to pray. Many years later her son Arcas, now a young hunter, met a bear in the woods that stood and stared at him. He did not know it was his mother, and raised his spear.

Jupiter stopped him just in time. He snatched mother and son up into the sky in a whirlwind and made them into stars: Callisto became the Great Bear, Ursa Major, and Arcas became the nearby Bear-keeper, whose brightest star is Arcturus, which means “bear-guard”. Juno was still angry, so she asked the sea gods never to let the Bear bathe in the ocean. That is why, seen from Italy and Greece, the Great Bear never sets below the horizon.

## raven-coronis | Myth | Why the raven is black | Corvus et Corōnis | Ovid, Metamorphoses, book 2
Once upon a time the raven was as white as a dove or a swan. He was the favourite bird of Apollo, and Apollo loved a girl called Coronis.

One day the raven saw Coronis with another young man, and flew off to tell Apollo. On the way a crow warned him: “Don’t do it. I was punished for telling tales, and you will be too.” The raven laughed at the warning and told Apollo everything.

Apollo was so angry that he shot Coronis with an arrow, and at once he was sorry. He saved her baby son, Aesculapius, who grew up to be the god of medicine. Then he turned on the raven who had brought the news. He took away its white feathers and made it black for ever, as a punishment for being a tell-tale.

## arethusa | Myth | Arethusa, the spring that crossed the sea | Arethūsa | Ovid, Metamorphoses, book 5
Arethusa was a nymph of Greece who loved hunting in the woods. One hot day she went to bathe in a cool, clear river. But the river belonged to the god Alpheus, who rose up out of the water and chased her.

Arethusa ran across fields and mountains, with Alpheus close behind, until she was exhausted. She prayed to the goddess Diana, who hid her in a cloud. Alpheus circled the cloud, calling her name. Arethusa was so frightened that she broke out in a cold sweat, and soon she was turning into water.

Alpheus saw it and became a river again to mix his waters with hers. But Diana split the earth open, and Arethusa flowed down through dark caverns under the sea, all the way to Sicily. She came up as a spring on the little island of Ortygia in Syracuse, which still flows today. The Greeks believed the river Alpheus still followed her under the sea.

## perdix | Myth | Perdix and the partridge | Perdīx | Ovid, Metamorphoses, book 8
Daedalus was the cleverest inventor in Athens. His sister sent her son, Perdix, to learn from him. The boy was only twelve, but he was brilliant.

Perdix noticed the spine of a fish and copied its sharp bones in iron, and so invented the saw. He also joined two iron arms together at one end, keeping one still while the other drew a circle: he had invented the compasses. Daedalus became bitterly jealous of his young pupil.

One day, on the Acropolis, Daedalus pushed Perdix off the edge. But the goddess Minerva, who loves clever people, caught the boy as he fell and turned him into a bird: the partridge, which in Latin is called “perdix”. Ever since, the partridge has been afraid of heights. It does not fly high or nest in trees, but lays its eggs in hedges on the ground.

## calydonian-boar | Myth | The hunt for the Calydonian Boar | Aper Calydōnius | Ovid, Metamorphoses, book 8
King Oeneus of Calydon thanked all the gods with offerings after the harvest, but he forgot the goddess Diana. In revenge, she sent a gigantic boar to ravage his land. Its bristles stood up like spears and its tusks were as long as an elephant’s. It trampled the crops and killed the cattle.

Oeneus’ son Meleager called the greatest heroes of Greece to hunt it. Castor and Pollux came, and Theseus, Jason and Nestor, and also the swift huntress Atalanta. Some of the men grumbled at hunting with a woman, but it was Atalanta’s arrow that first drew the boar’s blood.

At last Meleager killed the boar with his spear. He gave the head and hide to Atalanta, saying she deserved the honour. His uncles were angry that a woman had been given the prize and snatched it from her, and the hunt ended in a bitter quarrel. The boar’s tusks were later shown in a temple at Tegea, and the Emperor Augustus took them to Rome.

## achelous-horn | Myth | Hercules and the river god | Herculēs et Achelōus | Ovid, Metamorphoses, book 9
Hercules wanted to marry Deianira, a princess of Calydon. But another suitor wanted her too: Achelous, the god of the largest river in Greece. Her father could not choose, so the two had to wrestle for her.

Achelous was a dangerous opponent because he could change his shape. When Hercules pinned him down, he slipped away as a long snake. Hercules laughed and said he had been strangling snakes since he was in his cradle, and grabbed him by the throat. Then Achelous turned into a raging bull.

Hercules seized the bull by the horns, forced its head to the ground and tore off one of its horns. The river god gave up, and Hercules won Deianira. The water nymphs took the broken horn, filled it with fruit and flowers, and made it sacred. It became the Cornucopia, the Horn of Plenty, which you can still see in pictures and on coins as a sign of good harvests.

## hercules-pyre | Myth | Hercules becomes a god | Herculēs deus fit | Ovid, Metamorphoses, book 9
Hercules was crossing a river with his wife Deianira when a centaur called Nessus offered to carry her across. Halfway over, Nessus tried to gallop off with her, and Hercules shot him with an arrow dipped in the poison of the Hydra. As he died, Nessus tricked Deianira. He told her that if Hercules ever stopped loving her, his blood would win him back.

Years later Deianira heard that Hercules loved someone else. She soaked a fine tunic in the centaur’s blood and sent it to him. As soon as Hercules put it on, the Hydra’s poison began to burn him like fire. He could not tear it off, and he knew he was dying.

Hercules built a huge funeral pyre on Mount Oeta, spread his lion skin on top and lay down on it with his club as a pillow, as calm as a guest at a feast. As the flames rose, Jupiter told the gods that only the mortal part of Hercules would burn. His immortal part rose to Olympus in a chariot, and he became a god. Juno, his old enemy, was at last made his friend.

## arms-achilles | Myth | The contest for Achilles’ armour | Arma Achillis | Ovid, Metamorphoses, book 13
After Achilles was killed at Troy, the Greek chiefs had to decide who should have his wonderful armour, made by the god Vulcan. Two heroes claimed it: Ajax, the strongest Greek warrior, and Ulysses, the cleverest. Each had to make a speech to the army.

Ajax spoke first, bluntly. He reminded them how he had defended the Greek ships when Hector tried to burn them, and how he had carried Achilles’ body from the battlefield. “Ulysses fights by night and with tricks,” he said. “Let the armour be thrown among the enemy, and let us see which of us brings it back.”

Ulysses spoke calmly, his eyes on the ground at first. He argued that brains win wars, not muscles. It was he who had found Achilles hiding and brought him to Troy, and he who had stolen the sacred statue of Minerva. The chiefs were won over by his words and gave him the armour. Ajax could not bear the shame. Ovid says a purple flower grew where he fell, marked with the letters of a cry of grief.

## acis-galatea | Myth | Acis, Galatea and the Cyclops | Ācis et Galatēa | Ovid, Metamorphoses, book 13
Galatea was a sea nymph who loved a handsome young shepherd called Acis, the son of a river nymph. But the one-eyed giant Polyphemus loved Galatea too. He combed his shaggy hair with a rake and trimmed his beard with a sickle to look his best for her.

Sitting on a hill above the sea, Polyphemus played on a huge pipe made of a hundred reeds and sang her a love song. He praised her as whiter than snow and brighter than glass, then grumbled that she was harder than an oak and wilder than the sea. He offered her his caves, his apples and his sheep.

Then he saw Galatea with Acis. Roaring with jealousy, he tore a lump of rock from the mountain and hurled it at the shepherd. Acis was crushed beneath it, but Galatea used her power to save him in another form. Red blood trickled from under the rock, then turned clear, and Acis became a river god, flowing down to the sea to meet her. A river near Mount Etna was named after him.

## glaucus-scylla | Myth | How Scylla became a monster | Glaucus et Scylla | Ovid, Metamorphoses, books 13–14
Glaucus was once a fisherman. One day he laid his catch on a grassy bank, and the fish began to twitch, flapped back to life and leapt into the sea. Glaucus chewed some of the grass himself and felt a sudden longing for the water. He dived in, and the sea gods made him one of them, with a green beard and a fish’s tail.

Glaucus fell in love with a beautiful girl called Scylla, but she ran away from him in horror. So Glaucus went to the witch Circe and asked for a love potion. Instead, Circe fell in love with him herself. When he refused her, she turned her anger on Scylla.

Circe poisoned the little bay where Scylla liked to bathe. When Scylla waded in, she found her legs had turned into barking dogs. She became a monster, rooted to a rock in the narrow strait between Italy and Sicily, snatching sailors from passing ships. Later she was turned into a rock, which sailors still feared.

## sibyl-years | Myth | The Sibyl who wished for long life | Sibylla Cūmāna | Ovid, Metamorphoses, book 14
The Sibyl of Cumae was a prophetess who lived in a cave near Naples. Aeneas visited her before he went down to the Underworld. As they climbed back up, he promised to build her a temple, but she told him she was not a goddess, and explained why.

When she was young, the god Apollo loved her and promised her anything she wished. She picked up a handful of sand and asked to live as many years as there were grains in her hand. But she forgot to ask to stay young. Apollo offered her youth too, if she would love him, but she refused.

So the Sibyl lived on and on, and grew older and smaller. She told Aeneas she had already lived seven hundred years and still had three hundred to go. In the end, she said, she would shrink so much that no one would see her, and only her voice would be left. The Roman writer Petronius tells how boys asked her, hanging in a bottle, “Sibyl, what do you want?”, and she answered, “I want to die.”

## ships-nymphs | Myth | The ships that became sea nymphs | Nāvēs in nymphās versae | Virgil, Aeneid, book 9; Ovid, Metamorphoses, book 14
The ships in which Aeneas sailed from Troy were built from pine trees on Mount Ida, a forest sacred to Cybele, the mother of the gods. Cybele asked Jupiter to protect them, and Jupiter promised that one day they would become goddesses of the sea.

In Italy, while Aeneas was away, his enemy Turnus attacked the Trojan camp. He could not break in, so he ran to the ships pulled up on the shore, with a blazing torch in his hand, to set them on fire.

Suddenly a strange light blazed across the sky and a voice boomed: “Trojans, do not trouble to defend my ships. Turnus will burn the sea before he burns these sacred pines.” The ships broke their ropes, dived under the water like dolphins, and rose again as sea nymphs, as many as there had been ships. They swam out into the sea, and later helped guide Aeneas back to his men.

## ascanius-stag | Myth | Ascanius and the tame stag | Ascanius et cervus | Virgil, Aeneid, book 7
When the Trojans arrived in Italy, King Latinus welcomed them, and peace seemed possible. But the goddess Juno hated the Trojans, and she sent the Fury Allecto to stir up war.

Near the Trojan camp lived a farmer’s daughter, Silvia, who had a pet stag. She tamed it, decorated its antlers with garlands, combed it and washed it in a spring. It wandered through the woods by day and came home every evening to her family’s table.

Allecto set Ascanius’ hunting dogs on the stag’s trail. Ascanius, Aeneas’ young son, eager for glory, shot an arrow and wounded it. The stag limped home, bleeding and crying like a person asking for help, and Silvia called the farmers together. They grabbed clubs and axes and rushed at the Trojans, and the first blood of the war was spilled. Virgil uses this small, sad story to show how wars can start from something quite small.

## evander | Legend | Aeneas visits the site of Rome | Aenēās apud Evandrum | Virgil, Aeneid, book 8
Aeneas needed allies for his war in Italy. The river god Tiber appeared to him in a dream and told him to go upstream to a small town called Pallanteum, ruled by an old Greek king called Evander.

Aeneas rowed up the river and found Evander and his son Pallas holding a feast for Hercules, who had saved them from the monster Cacus. Evander welcomed him gladly and then took him on a walk around his little town.

This is one of Virgil’s cleverest scenes, because the town stood exactly where Rome would one day be. Evander showed Aeneas the cave of the Lupercal, a wooded hill that would one day be the Capitol, crowned with a golden temple, and cattle lowing in the place that would become the grand Forum. Evander’s palace was just a humble house, and he invited Aeneas to sleep on a bed of leaves under a bearskin. The next day he sent his son Pallas to fight beside Aeneas.

## aeneas-shield | Myth | The shield of Aeneas | Clipeus Aenēae | Virgil, Aeneid, book 8
Venus was worried about her son Aeneas, who was about to fight a war in Italy. She went to her husband, Vulcan, the blacksmith god, and asked him to make Aeneas new armour.

Vulcan went to his forge in a volcano, where the one-eyed Cyclopes were hammering out thunderbolts for Jupiter. He told them to stop and help him. Together they made a helmet that blazed with fire, a sword, a bronze breastplate and, best of all, a great shield.

On the shield Vulcan carved the whole future history of Rome, which Aeneas could not understand. There was the she-wolf feeding Romulus and Remus, the geese cackling on the Capitol to warn of the Gauls, Horatius at the bridge and Cloelia swimming the Tiber. In the centre was the battle of Actium, with Augustus leading the Romans to victory. Aeneas did not know what any of it meant, but he admired the pictures and lifted on to his shoulder the fame and fortune of his descendants.

## aeneas-sow | Legend | The white sow and her piglets | Sūs alba | Virgil, Aeneid, books 3 and 8
On his long voyage from Troy, Aeneas was given a strange prophecy. He would know he had reached the place for his new city when he found a huge white sow lying under some oak trees by a river, with thirty white piglets feeding from her.

After Aeneas reached Italy, the river god Tiber repeated the prophecy in a dream, and the very next morning Aeneas saw a white sow with thirty piglets on the river bank. He sacrificed them to Juno, hoping to calm her anger.

The thirty piglets stood for thirty years. Aeneas’ son Ascanius would found a new city after thirty years, and it would be called Alba Longa, “the long white city”, after the white sow. Romulus and Remus were born in Alba Longa centuries later. The Roman writer Varro says that the sow’s body was kept in salt water and shown to visitors.

## palinurus | Myth | Palinurus the helmsman | Palinūrus | Virgil, Aeneid, books 5 and 6
Palinurus was Aeneas’ helmsman, the sailor who steered the leading ship on the long voyage from Troy. On the last night of the journey to Italy, the sea was calm and the crew were asleep at their oars. Only Palinurus stayed awake at the tiller, watching the stars.

The god of Sleep came down from the sky, disguised as one of his shipmates. “Rest a while,” he said. “I will steer for you.” Palinurus refused: he did not trust the calm sea. So Sleep shook a branch dripping with the water of the river Lethe over his head, and Palinurus’ eyes closed. Sleep pushed him overboard, still holding a piece of the tiller.

Aeneas woke to find the ship drifting and steered it himself, sadly blaming his friend for trusting the calm sea. Later, in the Underworld, he met Palinurus’ ghost and learned the truth: he had swum to Italy, only to be attacked on the shore. The Sibyl promised that the place would bear his name for ever, and Cape Palinuro in southern Italy is still called after him.

## aeneas-turnus | Myth | Aeneas and Turnus | Aenēās et Turnus | Virgil, Aeneid, book 12
The war in Italy between the Trojans and the Latins had cost many lives. At last Aeneas and Turnus, the leader of the Latins, agreed to settle it in single combat. The armies stood back to watch.

Turnus’ sister, the water nymph Juturna, tried to save him. She stirred up the armies to break the truce, and disguised herself as his charioteer to keep him away from Aeneas. But in the end Jupiter sent a Fury in the shape of an owl to beat its wings in Turnus’ face, and Juturna fled in despair.

Turnus picked up a huge boundary stone to throw, but his strength failed. Aeneas’ spear struck him, and he fell. Turnus begged for mercy, and Aeneas hesitated. Then he saw that Turnus was wearing the belt of young Pallas, whom he had killed. Filled with anger, Aeneas struck the final blow. The Aeneid ends there, suddenly, leaving readers to argue ever since about whether Aeneas was right.

## saturn-latium | Myth | Saturn and the Golden Age | Sāturnus in Latiō | Virgil, Aeneid, book 8; Ovid, Fasti, book 1
The Romans told how Saturn, the father of Jupiter, was driven from the sky by his son. He fled to Italy and hid in the land that came to be called Latium, which the Romans said came from “latere”, to hide.

Saturn taught the wild people of Italy how to farm, how to plant vines and how to live by laws. His reign was the Golden Age: there was no war, no locks on doors and no slavery, and the earth gave food freely. Saturn was usually shown holding a curved sickle for harvesting.

Every December the Romans remembered the Golden Age with the Saturnalia, the merriest festival of the year. Schools and law courts closed, people gave each other presents, wore the soft felt cap of freed slaves, and played games with dice. Masters even served dinner to their slaves. The poet Catullus called it “the best of days”. Our word Saturday comes from Saturn.

## lupercalia | Legend | The Lupercalia | Lupercālia | Ovid, Fasti, book 2; Plutarch, Romulus
Every year on 15 February, the Romans held one of their strangest festivals, the Lupercalia. It began at the Lupercal, the cave at the foot of the Palatine Hill where the she-wolf was said to have fed Romulus and Remus.

There the priests, called Luperci, sacrificed goats and a dog. Two young men of noble family had their foreheads touched with the bloody knife, which was then wiped clean with wool soaked in milk, and then the young men had to laugh. The Luperci cut strips from the goatskins and ran around the Palatine wearing nothing but goatskin belts.

As they ran, they playfully whipped the people they met with the goatskin strips, called “februa”, and women crowded forward because they believed it would bring them babies. The name of the month February comes from these “februa”, things for purifying. In 44 BC, at the Lupercalia, Mark Antony offered Julius Caesar a king’s crown three times, and three times Caesar pushed it away, a month before he was murdered.

## lemuria | Legend | Chasing away the ghosts | Lemūria | Ovid, Fasti, book 5
In May, the Romans held a festival called the Lemuria, when they believed the restless ghosts of the dead, called lemures, came back to wander around their old homes. The head of each family had to drive them out.

At midnight he got up barefoot and made a special sign with his thumb between his fingers to keep the ghosts away. He washed his hands in spring water, then took black beans in his mouth and threw them behind him without looking, saying nine times: “With these beans I redeem myself and my family.” The ghosts were thought to follow him and pick up the beans.

Then he washed his hands again, banged bronze pots, and said nine more times: “Ghosts of my fathers, go out!” Only then could he look behind him. Ovid explains all this in his poem about the Roman calendar, and he says that people thought May an unlucky month for weddings because of it.

## tanaquil-eagle | Legend | Tanaquil and the eagle | Tanaquil et aquila | Livy, book 1
Lucumo was a rich young man living in the Etruscan city of Tarquinii. His father was a Greek, so the Etruscans would never let him hold power there. His wife, Tanaquil, a proud Etruscan noblewoman, persuaded him to move to Rome, where newcomers could rise to the top.

As they drove in their cart towards Rome, an eagle swooped down, lifted the cap off Lucumo’s head, circled above them with a great noise, and then dropped it neatly back on his head. Tanaquil, who knew how to read signs from the gods, embraced her husband joyfully. This, she said, meant he was going to be great.

In Rome, Lucumo changed his name to Lucius Tarquinius Priscus. He made friends with the king, Ancus Marcius, and became guardian of his sons. When Ancus died, Tarquinius sent the boys out hunting and persuaded the people to choose him as king. He became Rome’s fifth king, and he is said to have begun the great drain, the Cloaca Maxima, and the Circus Maximus.

## servius-flame | Legend | The boy whose head was on fire | Servius Tullius | Livy, book 1
In the palace of King Tarquinius Priscus there lived a boy called Servius Tullius, the son of a captive woman. One day, as he lay asleep, his head burst into flames in front of many people. A servant rushed to fetch water.

But Queen Tanaquil stopped him. She told everyone to leave the boy alone until he woke up by himself. When he did, the flames disappeared. Tanaquil told her husband that this was a sign from the gods: this boy would one day be a light to them in danger and a protection to the royal house. From then on they brought him up as their own son.

Years later, Tarquinius was murdered. Tanaquil acted quickly. She shut the palace doors and told the crowd from a window that the king was only wounded and that Servius would rule for him until he recovered. By the time the truth came out, Servius was already in charge. He became the sixth king of Rome, divided the citizens into classes, held Rome’s first census and is said to have built a wall around the city.

## tarquin-poppies | Legend | Tarquin and the poppies | Tarquinius et papāvera | Livy, book 1
Tarquin the Proud, the last king of Rome, wanted to capture the town of Gabii. His youngest son, Sextus, pretended to quarrel with his father and ran away to Gabii, showing his wounds and complaining about how cruelly he had been treated. The people of Gabii believed him, and in time they made him their commander.

Sextus then sent a secret messenger to his father to ask what he should do next. Tarquin said nothing. He walked out into his garden, with the messenger following, and as he walked he silently knocked off the heads of the tallest poppies with his stick.

The messenger went back to Sextus puzzled, and reported that the king had not said a word. But Sextus understood. He had the leading men of Gabii put to death or sent away, and the town fell into Tarquin’s hands without a battle. Herodotus tells a very similar story about Greek tyrants and ears of corn, so Livy may have borrowed it.

## brutus-kiss | Legend | Brutus kisses the earth | Brūtus terram ōsculātur | Livy, book 1
Tarquin the Proud saw a frightening sign: a snake slid out of a wooden pillar in his palace. He sent two of his sons to Delphi in Greece to ask Apollo what it meant. With them went their cousin Lucius Junius Brutus.

Brutus had seen Tarquin kill many leading Romans, including his own brother. To stay safe, he pretended to be stupid, and even let people call him Brutus, which means “dim-witted”. At Delphi he gave Apollo a strange gift, a wooden walking stick. But he had hollowed it out and hidden a rod of gold inside, a picture of his own hidden cleverness.

The two princes then asked the oracle which of them would rule Rome next. The answer came: “Whichever of you is the first to kiss his mother.” The princes drew lots to decide which of them would kiss their mother first when they got home. But Brutus pretended to slip and fall, and kissed the ground, because the earth is the mother of everyone. A few years later he drove the kings out of Rome and became one of its first two consuls.

## terminus | Legend | The god who would not move | Terminus | Livy, book 1; Ovid, Fasti, book 2
Terminus was the Roman god of boundaries. He lived in the boundary stones that marked the edges of fields, and every February farmers held a festival, the Terminalia, when neighbours met at the stones, put garlands on them and shared a feast.

When Tarquin the Proud began building a great temple to Jupiter on the Capitol, he first had to clear the hill of older shrines. The priests asked each god, by watching the birds, whether it would agree to move. All the gods agreed, except one: Terminus refused to leave.

So the Romans built the new temple around him. Terminus’ stone stayed inside, under a hole in the roof, because he had to be worshipped under the open sky. The Romans took this as a wonderful sign: just as Terminus would not move, Rome’s boundaries would never be pushed back. Ovid tells Terminus never to give way, even if Jupiter himself asks him.

## capitol-head | Legend | The head on the Capitol | Caput in Capitōliō | Livy, book 1
When Tarquin the Proud’s workmen were digging the foundations for the great temple of Jupiter, they made a strange discovery. Deep in the ground they found a human head, with its face complete, as if it had only just been buried.

Everyone wondered what it could mean. Soothsayers were called in, even from Etruria, and they agreed: this was a sign that the place would become the head of the whole world.

That is why, the Romans said, the hill was called the Capitolium, from “caput”, the Latin for “head”. The temple of Jupiter Best and Greatest on the Capitol became the most important temple in Rome. Generals celebrating a triumph ended their procession there. Our word “capital”, for the chief city of a country, comes from the same root.

## lake-regillus | Legend | The twins at Lake Regillus | Pugna ad lacum Rēgillum | Livy, book 2; Dionysius of Halicarnassus
A few years after the kings were driven out of Rome, the Latin cities went to war against the young Roman republic. Old King Tarquin the Proud, hoping to win back his throne, rode with them. In about 496 BC the two armies met beside Lake Regillus, not far from Rome.

The battle was fierce, and at one point the Romans began to give way. Their commander, Aulus Postumius, vowed a temple to Castor and Pollux, the heavenly twins, if Rome won. According to the legend, two tall young horsemen on white horses then appeared at the front of the Roman army and led the charge that won the day.

That same evening, two young men on white horses, still dusty from battle, were seen in the Forum in Rome, watering their horses at the spring of Juturna. They announced the victory and then vanished. The Romans built the temple of Castor beside that spring, and three of its tall columns still stand in the Forum today.

## twelve-tables | History | The Twelve Tables | Duodecim Tabulae | Livy, book 3
In the early republic, only the patricians, the noble families, knew exactly what the laws were. The ordinary people, the plebeians, complained that judges could make the law up as they went along, so they demanded that the laws be written down for all to see.

In 451 BC, the Romans appointed ten men, the decemviri, to write the laws. Livy says some Romans even went to Athens to study the laws of Solon. The laws were carved on twelve bronze tablets and set up in the Forum, so that everyone could read them.

The Twelve Tables were short and blunt. They said what to do if someone would not come to court, how to treat debtors, and what the punishment was for stealing crops by night. Cicero says that when he was a boy, schoolchildren had to learn the Twelve Tables by heart, like a song. The original tablets were lost, perhaps when the Gauls burned Rome, but parts survive in quotations by later writers.

## veii-tunnel | Legend | The tunnel into Veii | Cunīculus Veientānus | Livy, book 5
Veii was a rich Etruscan city only about fifteen kilometres from Rome, and the two were bitter rivals. The Romans besieged it for ten years, as long as the Greeks besieged Troy. Then, in 396 BC, they chose Camillus as dictator to finish the job.

Camillus had his soldiers dig a tunnel under the walls, right up to the citadel, where the temple of Juno stood. Livy tells a story that, just above the tunnel, the king of Veii was offering a sacrifice, and a soothsayer announced that whoever cut up the sacrifice would win the war. The Roman soldiers heard him through the ground, burst up through the floor, and carried the offering to Camillus.

Veii was captured. Camillus then asked the statue of Juno whether she wished to come to Rome. Livy says some Romans claimed the statue nodded and said, “I do.” She was carried to the Aventine Hill, where the Romans built her a new temple.

## gallic-elders | Legend | The old men in the Forum | Senēs in Forō | Livy, book 5
In 390 BC an army of Gauls defeated the Romans by the River Allia and marched on Rome. The young men took up positions on the Capitol with weapons and food, ready to defend the citadel. Many other people fled the city.

But a group of old men, who had been consuls and generals and were too old to fight, decided to stay in their homes and face death. They put on their finest robes and the decorations they had won, and sat in their ivory chairs in the entrance halls of their houses, waiting.

When the Gauls entered the silent city, they found these old men sitting perfectly still, with calm faces, and thought they were statues or gods. One Gaul gently stroked the long white beard of a man called Marcus Papirius. Papirius hit him on the head with his ivory staff. The angry Gaul killed him, and the others were killed too. But the Romans never forgot their courage.

## fabius-dorsuo | Legend | Fabius walks through the enemy | Gaius Fabius Dorsuō | Livy, book 5
While the Gauls occupied Rome and besieged the Capitol, the Romans trapped on the hill were cut off from everything. One of them, a young man called Gaius Fabius Dorsuo, had a problem. His family, the Fabii, had a sacred duty to offer a sacrifice every year on the Quirinal Hill, which was held by the Gauls.

Fabius was determined not to break his promise to the gods. He dressed in his priestly toga, picked up the sacred objects, and walked down from the Capitol, straight through the Gaulish army, to the Quirinal.

The Gauls were so astonished by his calm courage, or so impressed by the holy objects he carried, that not one of them touched him. He performed the sacrifice and then walked back through their ranks to the Capitol in the same calm way. Livy says that the gods, pleased by his loyalty, let him pass.

## appius-claudius | History | Appius Claudius builds a road | Via Appia | Livy, book 9; Cicero
In 312 BC, Appius Claudius was elected censor, one of the officials who looked after public works. He used his power to build two great projects that changed Rome for ever.

The first was the Via Appia, a paved road running south from Rome to Capua, which made it much quicker to move armies. It was later extended to Brundisium in the heel of Italy, and the Romans called it the “queen of roads”. Parts of it, with its original paving stones, can still be walked on today. The second was the Aqua Appia, Rome’s first aqueduct, which brought clean water into the city, mostly through underground channels.

In old age Appius went blind and was nicknamed Caecus, “the Blind”. In 280 BC, when the senate was thinking of making peace with King Pyrrhus, his sons carried him into the senate house. He made such a powerful speech that the senators changed their minds and refused. It was one of the first Roman speeches to be written down.

## cineas | History | “A council of kings” | Cīneās et senātus | Plutarch, Pyrrhus
After King Pyrrhus had beaten the Romans in battle, he sent his trusted adviser Cineas to Rome to make peace. Cineas was a famous speaker, and Pyrrhus said Cineas had won him more cities with words than he had won with weapons.

Cineas brought presents for the senators and their wives, but no one would take them. He spoke cleverly to the senate, and many senators were tempted to accept his terms, until blind old Appius Claudius was carried in and made them reject peace while Pyrrhus was still in Italy.

When Cineas returned to Pyrrhus, the king asked him what he thought of Rome. Cineas replied that the senate had seemed to him like a council of many kings. He added that fighting the Romans was like fighting the Hydra, because they could raise two new armies for every one that was destroyed.

## curius-turnips | Legend | The general and his turnips | Curius et rāpa | Cicero, On Old Age; Plutarch, Cato the Elder
Manius Curius Dentatus was one of the great heroes of the early republic. He defeated the Samnites, the Sabines and finally King Pyrrhus himself in 275 BC, and he celebrated several triumphs.

Yet Curius lived like a poor farmer, in a small cottage on his little farm in the Sabine hills. One day, ambassadors from the Samnites came to visit him with a large heap of gold to win his friendship. They found the great general sitting by his fire, cooking turnips for his supper in an earthenware pot.

Curius refused the gold at once. He told them that he did not think it glorious to have gold, but to rule over those who had it. Many years later, Cato the Elder used to visit Curius’ old cottage and think about his simple life, and it inspired him to live simply too.

## claudius-chickens | History | “Let them drink!” | Pullī sacrī | Cicero, On the Nature of the Gods; Suetonius, Tiberius
Before a battle, Roman commanders consulted the sacred chickens. A special keeper, the pullarius, threw grain in front of them. If the chickens ate greedily, it was a good sign; if they refused to eat, the gods were against the battle.

In 249 BC, during the First Punic War, the consul Publius Claudius Pulcher was about to attack the Carthaginian fleet at Drepana in Sicily. The keeper reported that the chickens would not eat. Claudius flew into a rage and had the chickens thrown into the sea, shouting: “If they won’t eat, let them drink!”

Then he attacked anyway, and was badly defeated. Most of his fleet was lost. Back in Rome he was put on trial for disobeying the gods and fined. His sister made things worse. Years later, held up by a crowd in the street, she wished out loud that her brother were alive to lose another fleet and thin out the crowds, and she too was fined.

## hannibal-oxen | History | Hannibal’s trick with the oxen | Hannibal et bovēs | Livy, book 22; Polybius, book 3
In 217 BC, Hannibal’s army was rampaging through the rich farmland of Campania in southern Italy. The Roman commander, Fabius Maximus, was very careful not to fight a battle he might lose. Instead he followed Hannibal around and waited for a chance to trap him.

Fabius saw his chance. Hannibal had led his army into a valley, and the only way out was a narrow pass. Fabius put four thousand men to guard the pass and camped his main army on the hills nearby. It seemed that Hannibal was trapped.

But Hannibal had an idea. He had his men tie bundles of dry sticks to the horns of two thousand oxen, set them alight in the night, and drive the oxen up a hill near the pass. The guards saw the swaying lights and thought the whole Carthaginian army was escaping that way. They rushed off to stop it, and Hannibal’s real army slipped quietly through the pass they had left unguarded.

## zama | History | The battle of Zama | Pugna ad Zamam | Livy, book 30; Polybius, book 15
For sixteen years Hannibal had fought in Italy, and the Romans had never managed to drive him out. Then the young Roman general Publius Cornelius Scipio took a different approach: he sailed to Africa and attacked Carthage itself. Hannibal was called home to defend his city.

The two great generals met before the battle and talked face to face, but they could not agree on peace. In 202 BC their armies met near a place called Zama. Hannibal began by charging his eighty war elephants at the Roman lines. But Scipio had arranged his soldiers in columns with gaps between them, and many of the elephants ran harmlessly through the gaps.

The battle was long and hard, but in the end the Roman and Numidian cavalry crashed into the back of Hannibal’s army and the Carthaginians were beaten. Carthage had to make peace, give up its fleet and pay huge amounts of money. Scipio was given the name “Africanus” in honour of his victory.

## perseus-puppy | Legend | The little dog called Perseus | Catellus Perseus | Cicero, On Divination
In 168 BC the consul Lucius Aemilius Paullus was chosen to lead the Roman army against King Perseus of Macedonia, a powerful Greek kingdom. It was a dangerous war, and the Romans had already lost some battles.

On the day he was elected, Aemilius came home and kissed his little daughter, Tertia. He noticed she looked sad and asked her why. “Father,” she said, “Perseus is dead.” She meant her pet puppy, which was called Perseus. Aemilius hugged her and cried: “I accept the omen!”

The Romans believed in signs like this, and Aemilius took it to mean that the war would go well. He was right. In the same year he crushed King Perseus at the battle of Pydna, and Macedonia was conquered. Perseus was led through Rome in Aemilius’ triumph, and the riches he brought back were so great that Roman citizens stopped paying direct taxes for over a century.

## carthage-falls | History | Scipio weeps for Carthage | Carthāgō dēlēta | Polybius, book 38; Appian
In 149 BC Rome went to war with Carthage for the third and last time. The Carthaginians fought desperately. They made new weapons from everything they had, and women are said to have cut off their hair to make ropes for the catapults.

The siege lasted three years. In 146 BC the Roman general Scipio Aemilianus, the adopted grandson of Scipio Africanus, broke into the city. The fighting went on street by street for six days, and then Carthage was set on fire and destroyed.

The Greek historian Polybius was standing beside Scipio as they watched the city burn. He saw that Scipio was weeping. Scipio said that one day the same fate might come to Rome, and he quoted a line from Homer about the fall of Troy: “A day will come when holy Troy shall perish.” A hundred years later, Julius Caesar planned a new Roman city on the same spot, and it became one of the great cities of Roman Africa.

## jugurtha | History | “A city for sale” | Iugurtha | Sallust, The Jugurthine War
Jugurtha was a clever, ambitious prince of Numidia, a kingdom in North Africa that was a friend of Rome. He had fought bravely beside the Romans in Spain, and he learned there how much some Roman nobles loved money.

When the old king of Numidia died, Jugurtha murdered one of his cousins and went to war with the other, so that he could rule the whole kingdom himself. Again and again, when the Romans sent officials to deal with him, he bribed them to look the other way. He was even summoned to Rome to give evidence, and he bribed a tribune to stop him from speaking.

As he left Rome, Sallust says, Jugurtha looked back and said: “A city for sale, and soon to perish, if it finds a buyer!” At last the Romans sent honest generals, Metellus and then Marius. Jugurtha was betrayed to Marius’ young officer Sulla in 105 BC, and led through Rome in chains.

## marius-mules | History | Marius’ mules | Mūlī Mariānī | Plutarch, Marius; Frontinus
In the 100s BC Rome faced a terrible danger: huge tribes from the north, the Cimbri and the Teutones, had wiped out several Roman armies. The Romans turned to Gaius Marius, a tough soldier from a small town who had risen to be consul.

Marius changed the Roman army. Before, only men who owned property could join. Marius let poor men join as well, and they made the army their career. He trained them hard, made them march long distances and dig ditches and build roads.

He also made every soldier carry his own kit on a pole over his shoulder: his armour, food, cooking pot and tools for digging. This meant the army needed far fewer baggage carts and could move much faster. The soldiers called themselves “Marius’ mules”. In 102 and 101 BC, Marius’ army destroyed the Teutones and the Cimbri, and he was hailed as the third founder of Rome.

## sertorius-fawn | History | Sertorius and the white fawn | Sertōrius et cerva alba | Plutarch, Sertorius
Quintus Sertorius was a Roman general who refused to accept the rule of the dictator Sulla. He fled to Spain, where he became the leader of the Spanish tribes, and for years he beat every army that Rome sent against him.

A Spanish farmer once gave Sertorius a pure white fawn, which became so tame that it followed him everywhere, even when he was speaking to his troops. Sertorius told the Spanish that it was a gift from the goddess Diana, and that it told him secrets. When he received good news by messenger, he hid it and appeared with the fawn wearing a garland, saying it had brought good news from the goddess.

Sertorius also taught his Spanish soldiers a lesson with two horses. He told a strong young man to pull out a weak horse’s tail all at once; the man pulled and pulled and failed. Then he told a weak old man to pull out a strong horse’s tail one hair at a time, which he soon did. “You see,” said Sertorius, “patience is stronger than force.”

## crassus-carrhae | History | The lost eagles of Carrhae | Crassus et Parthī | Plutarch, Crassus; Augustus, Res Gestae
Marcus Licinius Crassus was the richest man in Rome, and he wanted military glory to match that of his partners Pompey and Caesar. In 53 BC he led a huge army east to attack the Parthian empire, Rome’s great rival beyond the River Euphrates.

Near the town of Carrhae, in what is now Turkey, the Romans met the Parthian army. The Parthians had heavily armoured cavalry and thousands of mounted archers. They rode round and round the Romans, shooting arrows, and were kept supplied by a long line of camels carrying more arrows. They would pretend to ride away, then turn and shoot behind them, the famous “Parthian shot”.

The Roman army was destroyed, Crassus was killed, and the Parthians captured the legions’ eagle standards, a terrible disgrace. More than thirty years later, in 20 BC, Augustus got the eagles back by talking, not fighting. He was so proud of it that he put it on coins and on the breastplate of his famous statue from Prima Porta.

## archimedes-tomb | History | Cicero finds Archimedes’ tomb | Sepulcrum Archimēdis | Cicero, Tusculan Disputations, book 5
In 75 BC, Cicero was a young official in Sicily. He knew that Archimedes, the greatest mathematician of the ancient world, had been killed when the Romans captured Syracuse in 212 BC. He also knew that Archimedes had asked for his tomb to be marked with a sphere inside a cylinder, because he had worked out how their sizes are related.

When Cicero asked the people of Syracuse where the tomb was, they said they had never heard of it. So Cicero went searching himself, outside one of the city gates, among a crowd of graves overgrown with brambles and thorns.

At last he saw the top of a small column sticking out of the bushes, with a sphere and a cylinder carved on it. “That’s it!” he cried. Workmen cleared away the brambles, and they found the verses written on the tomb, half worn away. Cicero was proud that a man from Arpinum had to show the Syracusans the tomb of their own greatest citizen.

## caesar-rhine-bridge | History | Caesar bridges the Rhine | Pōns in Rhēnō | Caesar, Gallic War, book 4
In 55 BC two German tribes crossed the River Rhine into Gaul. Julius Caesar defeated them and decided to show the Germans that Rome could cross the Rhine too. But he did not think it safe or dignified to cross in boats. He would build a bridge.

The Rhine is wide, deep and fast-flowing, and nobody had ever bridged it. Caesar’s engineers drove pairs of wooden piles into the river bed, sloping with and against the current, and joined them with beams. They put more posts upstream to protect the bridge from tree trunks and boats sent down by the enemy.

The whole bridge was finished in just ten days. Caesar marched his army across, burned some villages, and when the Germans retreated into the forests, he marched back after eighteen days and destroyed the bridge behind him. Caesar describes it so carefully in his Gallic War that people still build models of it today.

## caesar-swim | History | Caesar swims for it | Caesar natat | Suetonius, Julius; Plutarch, Caesar
In 48 BC Julius Caesar was in Alexandria in Egypt, caught up in a civil war between the young Cleopatra and her brother Ptolemy XIII. Caesar had only a small army, and he was besieged in the city.

During the fighting around the harbour, Caesar was cut off on a causeway. He jumped into a crowded boat to escape, but it was so overloaded that it was likely to sink. Caesar leapt into the sea and swam about two hundred paces to the nearest Roman ship.

He was over fifty years old, and he swam with only one arm, because with his left hand he held up some important papers to keep them dry. Some writers say he was also dragging his general’s cloak behind him in his teeth, so the enemy would not capture it, though they got it in the end. He reached safety, and in a few months he had won the war.

## veni-vidi-vici | History | “I came, I saw, I conquered” | Vēnī, vīdī, vīcī | Suetonius, Julius; Plutarch, Caesar
While Julius Caesar was busy in Egypt, Pharnaces, king of Pontus on the Black Sea, took the chance to attack Roman lands in Asia Minor. He beat a Roman army and treated the Roman citizens he captured very cruelly.

In 47 BC Caesar marched to deal with him. At a place called Zela, in what is now Turkey, Pharnaces attacked the Romans while they were still building their camp on a hill. It was a mistake: Caesar’s veterans fought back and beat him in about four hours.

Caesar sent a letter to a friend in Rome describing the campaign in just three words: “Veni, vidi, vici”, “I came, I saw, I conquered.” In his triumph in Rome, instead of pictures of the battle, he had a placard carried along with just those three words. They are still among the most famous Latin words ever written.

## julian-calendar | History | Caesar fixes the calendar | Annus Iūliānus | Suetonius, Julius; Macrobius
The old Roman calendar had only 355 days, so every few years the priests had to add an extra month to keep it in step with the seasons. But they did it carelessly, or added months to help their friends stay in office longer. By Caesar’s time, the calendar was about three months out: festivals of the harvest were falling in the wrong season.

Julius Caesar, who was chief priest as well as dictator, asked the astronomer Sosigenes of Alexandria for help. They worked out a calendar of 365 days, with an extra day every four years, a leap year.

First, though, they had to get back in step with the sun. So the year 46 BC was made 445 days long, and the Romans called it “the year of confusion”. The new calendar began on 1 January 45 BC. Later, the month Quintilis was renamed Julius, July, in Caesar’s honour, and Sextilis became Augustus. With one small change made in 1582, it is the calendar we still use.

## antony-fishing | History | Antony goes fishing | Antōnius piscātur | Plutarch, Antony
When Mark Antony was in Alexandria with Cleopatra, the two spent their time in feasts, games and jokes. One day Antony went fishing with Cleopatra and her court, but he caught nothing, which was embarrassing with the queen watching.

So he secretly told some fishermen to dive under the water and fix fish on his hook that had already been caught. He then pulled up two or three fish in a row. But Cleopatra saw through the trick.

She praised Antony’s skill and invited her friends to come and watch the next day. When Antony let down his line, one of her servants swam under the boat first and fastened a salted fish from the Black Sea to his hook. Antony pulled it up to roars of laughter. Cleopatra said: “General, leave the fishing rod to us. Your catch is cities, kingdoms and continents.”

## triumph-slave | History | “Remember you are mortal” | Mementō tē mortālem esse | Tertullian; Pliny the Elder; Livy
The greatest honour a Roman general could receive was a triumph. After a great victory, the senate might allow him to lead his army in a procession through the streets of Rome. There were carts of treasure, paintings of the battles, captured enemy leaders in chains, and the soldiers singing rude songs about their general.

The general himself rode in a chariot drawn by four horses. He wore a purple toga embroidered with gold, and his face was painted red, like the statue of Jupiter. For one day he was almost a god.

Later writers say that behind him in the chariot stood a slave, holding a golden crown over his head. The slave’s job was to keep whispering in his ear: “Look behind you. Remember you are only a man.” The procession ended at the temple of Jupiter on the Capitol, where the general offered thanks to the gods.

## augustus-marble | History | A city of marble | Urbs marmorea | Suetonius, Augustus
When Augustus became the first emperor, Rome was large and crowded, but it was not very grand. Most of its buildings were made of brick and plain stone, and the city often suffered from floods and fires.

Augustus set out to make Rome a capital fit for an empire. He built a new forum with a temple of Mars the Avenger, and he restored eighty-two temples in a single year. He encouraged rich friends to build too: his friend Agrippa built baths, aqueducts and the first Pantheon.

He also organised the city into districts and created a fire brigade, the vigiles, and a police force. At the end of his life, Suetonius says, Augustus boasted that he had found Rome a city of brick and left it a city of marble. Much of the marble came from new quarries at Luna, now Carrara, which is still famous for its white marble.

## ovid-exile | History | Ovid is banished | Ovidius relēgātus | Ovid, Tristia
Ovid was the most popular poet in Rome. He wrote funny, clever poems about love, and his great poem the Metamorphoses, full of myths about people turning into animals, trees and stars. Then, in AD 8, everything changed.

The emperor Augustus suddenly banished Ovid to Tomis, a small town on the shore of the Black Sea, at the very edge of the empire. It is now Constanța in Romania. Ovid only ever said that the reasons were “a poem and a mistake”. The poem was his “Art of Love”, which Augustus thought shocking; nobody knows what the mistake was.

Ovid was miserable in Tomis. He wrote poems complaining about the freezing winters, when wine froze into the shape of the jar, and about the wild tribes who raided across the frozen river. He begged again and again to be allowed home, but neither Augustus nor the next emperor, Tiberius, would let him return. He died in Tomis about ten years later.

## virgil-aeneid | History | Save the Aeneid! | Aenēis servāta | Suetonius, Life of Virgil; Pliny the Elder
Virgil spent the last ten years of his life writing the Aeneid, the great poem about Aeneas and the beginnings of Rome. The emperor Augustus was so eager to read it that he wrote to Virgil from Spain, asking for even a rough draft. Later, Virgil read three books aloud to Augustus and his sister Octavia.

Virgil was a perfectionist who wrote very slowly. He said he licked his poems into shape the way a mother bear licks her cubs. In 19 BC he set off to Greece to spend three more years revising the Aeneid, but he fell ill and died at Brundisium, in the heel of Italy.

Before he died, Virgil asked for the Aeneid to be burned, because it was not finished. Some lines were still incomplete. But Augustus refused to let his wish be carried out. He told Virgil’s friends to publish the poem exactly as it was. Ever since, it has been one of the most read and loved books in the world.

## germanicus | History | Germanicus and the lost legions | Germānicus in saltū Teutoburgiēnsī | Tacitus, Annals, book 1
In AD 9, three Roman legions under Varus had been wiped out by the German leader Arminius in the Teutoburg Forest. Six years later, in AD 15, the emperor’s popular young nephew Germanicus led a Roman army deep into Germany to take revenge.

Tacitus describes how Germanicus’ army came to the place of the disaster. They found the remains of Varus’ camp, white bones lying in the open, broken weapons and horses’ skulls nailed to tree trunks. Survivors who had escaped showed them where the officers had fallen and where the eagles had been captured.

Germanicus’ soldiers buried the remains of their fellow Romans, not knowing whether they were burying strangers or relatives, and Germanicus himself laid the first turf on the burial mound. Over the next two years his army recovered two of the three lost eagles. Today archaeologists believe the battle took place at Kalkriese in Germany, where they have found coins, weapons and even a Roman cavalry mask.

## unbreakable-glass | Legend | The unbreakable glass | Vitrum flexibile | Pliny the Elder, Natural History, book 36; Petronius
The Romans were skilled glassmakers. Glass-blowing had been invented not long before, and glass cups, bottles and windows were becoming common. But glass, then as now, broke easily.

The story goes that a craftsman came to the emperor Tiberius with a wonderful drinking bowl made of glass. He handed it to the emperor, then took it back and threw it hard onto the floor. Instead of shattering, the bowl was only dented, like bronze. The craftsman took out a little hammer and calmly tapped it back into shape.

Tiberius asked whether anyone else knew how to make such glass. The craftsman proudly said no. At this, the emperor had him put to death and his workshop destroyed. Tiberius feared that if glass could not break, gold and silver would become worthless. Pliny says the story was told often, but he was not sure if it was true.

## incitatus | History | The emperor’s horse | Incitātus | Suetonius, Caligula; Cassius Dio
The emperor Caligula loved chariot racing and always supported the Greens, one of the four racing teams. His favourite racehorse was called Incitatus, which means “Speedy”.

Suetonius says that Caligula gave Incitatus a stable made of marble and a manger of ivory, purple blankets and a jewelled collar. He even gave the horse a house, slaves and furniture, so that guests invited in the horse’s name could be entertained properly. The night before a race, soldiers were sent round to make the neighbourhood keep quiet so that Incitatus could sleep.

Most famously, it was said that Caligula planned to make Incitatus a consul, one of the two most important officials in Rome. Historians still argue whether he really meant it, or whether he was mocking the senators by suggesting that a horse could do their job just as well.

## claudius-britain | History | Claudius conquers Britain | Claudius in Britanniā | Suetonius, Claudius; Cassius Dio, book 60
Julius Caesar had visited Britain twice, but he had not stayed. Almost a hundred years later, in AD 43, the emperor Claudius decided to make it part of the empire. He needed a great victory, because many Romans thought he was a fool.

Four legions, about forty thousand men, crossed the Channel under a general called Aulus Plautius. At first the soldiers refused to go, because they were afraid of sailing beyond the edge of the known world. They fought their way across Kent and over the rivers Medway and Thames.

Then Plautius stopped and sent for the emperor. Claudius came all the way from Rome, bringing war elephants with him, and led the army into Camulodunum, now Colchester, the capital of the strongest British tribe. He stayed in Britain for only sixteen days. Back in Rome he celebrated a magnificent triumph and named his son Britannicus.

## mona-druids | History | The attack on Mona | Mona īnsula | Tacitus, Annals, book 14
The druids were the priests of the Britons and Gauls. They were teachers, judges and keepers of sacred knowledge, which they learned by heart and never wrote down. The Romans feared them because they could unite the tribes against Rome.

In AD 60 or 61 the Roman governor of Britain, Suetonius Paulinus, attacked the island of Mona, now Anglesey, in north Wales, where many druids and refugees had gathered. His infantry crossed the narrow strait in flat-bottomed boats, and the cavalry swam across beside their horses.

Tacitus describes the scene on the shore. The British warriors were lined up, and among them ran women dressed in black like Furies, with wild hair and flaming torches. The druids stood around them raising their hands to the sky and calling down curses. At first the Roman soldiers froze in fear. Then they charged and captured the island, and cut down its sacred groves. But at that very moment news came that Boudica had risen in revolt in the east.

## nero-singing | History | Nero the performer | Nerō cantat | Suetonius, Nero
The emperor Nero believed he was a great singer and lyre-player, and he longed to perform in public. Most Romans thought this was shameful for an emperor. Nero did not care.

In AD 66 he toured Greece, competing in all the great festivals, including the Olympic Games, which were moved specially so that he could take part. He even drove a ten-horse chariot at Olympia. He was thrown out of it and failed to finish the race, but the judges still gave him the crown. In all he brought home 1,808 victory crowns.

While Nero was singing, nobody was allowed to leave the theatre, for any reason at all. Suetonius says some people climbed down over the back wall, and some even pretended to be dead so that they would be carried out. When Nero died two years later, his last words are said to have been: “What an artist dies with me!”

## titus-day | History | “I have lost a day” | Diem perdidī | Suetonius, Titus
Titus was the son of the emperor Vespasian and became emperor himself in AD 79. As a young man he had a reputation for wild living, and people feared that he would be another Nero. But as emperor he surprised everyone with his kindness.

Titus believed that no one should leave the emperor’s presence disappointed. One evening at dinner he realised that he had not done a kind deed or granted anyone a favour all day. He sighed and said to his friends: “Friends, I have lost a day.”

His short reign was full of disasters. Vesuvius erupted and buried Pompeii, and then a great fire burned Rome for three days, followed by a plague. Titus helped the victims with his own money and went to Campania himself. He also opened the Colosseum with a hundred days of games. He died after only two years, in AD 81, and was mourned as “the darling of the human race”.

## agricola-fleet | History | Agricola sails round Britain | Agricola Britanniam circumnāvigat | Tacitus, Agricola
Gnaeus Julius Agricola was governor of Britain from AD 77 to about 84, longer than almost anyone else. We know a lot about him because his son-in-law was the historian Tacitus, who wrote his life story.

Agricola pushed the Roman armies further north than ever before, deep into Scotland, which the Romans called Caledonia. In AD 83 or 84 he defeated the Caledonians at a great battle at Mons Graupius, somewhere in the Highlands.

After the battle, Agricola ordered his fleet to sail round the north of Scotland. The ships discovered and conquered the Orkney Islands, and saw Thule in the distance, perhaps Shetland. This proved for the first time that Britain really was an island. Tacitus also says that Agricola encouraged the Britons to build towns, temples and houses, to wear the toga and learn Latin, and so become more Roman.

## pompeii-graffiti | History | The walls of Pompeii | Inscrīptiōnēs Pompēiānae | Graffiti from Pompeii
When Vesuvius buried Pompeii in AD 79, it preserved the town’s walls, and with them thousands of messages that ordinary people had painted or scratched on them. They are like a Roman social media feed.

Some are election notices, painted in large red letters: “The fruit-sellers ask you to elect Marcus Holconius Priscus.” Some advertise gladiator shows. Others are personal: “Gaius Pumidius Dipilus was here”, or a list of what someone spent on bread, cheese and oil. One person wrote: “I am amazed, O wall, that you have not collapsed under the weight of so much rubbish written on you.”

Children left their mark too. Low down on walls there are scratched drawings of gladiators and animals, and lines from Virgil’s Aeneid copied out, sometimes with spelling mistakes, as if from school. One house has the words “Cave canem”, “Beware of the dog”, in a mosaic at the front door.

## trajan-column | History | Trajan’s Column | Columna Trāiāna | The Column itself; Cassius Dio, book 68
The emperor Trajan fought two great wars, in AD 101–102 and 105–106, against the Dacians, who lived across the River Danube in what is now Romania. In the end he conquered Dacia, and its gold mines made Rome rich.

To celebrate, Trajan built a huge new forum in Rome, with libraries, a great hall and markets. In the middle he set up a column almost 30 metres high, made of drums of white marble. A spiral staircase of 185 steps runs up inside it to a viewing platform at the top.

Around the outside winds a carved band of pictures about 200 metres long, telling the story of the wars like a comic strip. It shows more than 2,500 figures: soldiers marching, building forts and bridges, crossing rivers, fighting battles, and Trajan himself giving speeches. A statue of Trajan once stood on top, but since the 1580s it has been St Peter. Trajan’s ashes were buried in the base.

## trajan-firemen | History | No fire brigade for Nicomedia | Plīnius et Trāiānus | Pliny the Younger, Letters, book 10
Pliny the Younger was sent by the emperor Trajan to govern Bithynia, a province in what is now Turkey. He wrote to Trajan about all kinds of problems, and we still have their letters, with Trajan’s replies.

In one letter, Pliny reported a great fire in the city of Nicomedia. A strong wind had spread it, and people had just stood and watched, because there was no fire brigade and no equipment such as buckets or pumps. Pliny asked if he could set up a fire brigade of 150 men.

Trajan said no. He was worried that any club or society could become a political group and cause trouble. Instead, he told Pliny to provide fire-fighting equipment and to encourage house-owners to put out fires themselves, calling on the crowd to help. The letters show how the emperor worried about even small things in faraway cities.

## hadrian-woman | History | “Then stop being emperor!” | Hadriānus et mulier | Cassius Dio, book 69
The emperor Hadrian spent more than half his reign travelling around his empire, from Britain to Egypt. Wherever he went, people crowded round him with requests and complaints.

One day, as Hadrian was setting off on a journey, a woman came up to him with a petition. Hadrian was in a hurry, and he said to her: “I haven’t got time.”

The woman shouted after him: “Then stop being emperor!” Hadrian turned around, came back and listened to her. Cassius Dio tells this story to show that Hadrian accepted that being emperor meant listening to ordinary people as well as giving orders.

## marcus-meditations | History | The emperor’s notebook | Mārcus Aurēlius et Meditātiōnēs | Marcus Aurelius, Meditations
Marcus Aurelius became emperor in AD 161. He would rather have been a philosopher, but he spent much of his reign fighting German tribes along the River Danube and dealing with a terrible plague.

At night, in his tent in the army camps, Marcus wrote notes to himself in Greek. He did not mean anyone else to read them. They were reminders about how to live well: to be patient, fair and kind, not to waste time, and not to be upset by things he could not control.

He told himself that every morning he should expect to meet people who were rude, ungrateful and selfish, and remember that none of them could really harm him. After his death his notes were saved and copied, and we call them the Meditations. Presidents, generals and sports coaches still read them today.

## pantheon | History | The Pantheon | Pantheon | Cassius Dio, book 53; the building itself
The Pantheon in Rome is the best-preserved building from the whole of ancient Rome. Across the front, in big bronze letters, it says that Marcus Agrippa built it. But Agrippa’s temple burned down. The building we see today was built by the emperor Hadrian in about AD 125, and he generously kept Agrippa’s name on it.

Inside is a huge round hall covered by a dome made of concrete. It is 43 metres across, exactly the same as its height from the floor, so a giant ball would fit perfectly inside. For over 1,300 years it was the largest dome in the world. The Romans made the concrete lighter towards the top by mixing in light volcanic stone.

At the very top of the dome is a round hole, the oculus, about eight metres wide and open to the sky. It is the only window. When it rains, the rain falls straight in and drains away through small holes in the floor. The Pantheon survived because it became a church in AD 609, and it is still used today.

## circus-maximus | History | A day at the races | Circus Maximus | Pliny the Elder; Juvenal; inscriptions
The Circus Maximus was the biggest stadium in Rome, and perhaps in the whole world. It lay in the valley between the Palatine and Aventine hills, and it held around 150,000 people.

Chariots raced seven laps around a long central barrier called the spina, decorated with statues and an Egyptian obelisk. Seven huge wooden eggs, and later bronze dolphins, were used to count down the laps. The most dangerous moments came at the turning posts, where chariots often crashed.

The four teams were the Reds, Whites, Greens and Blues, and fans were as passionate as football supporters today. Charioteers were often slaves, but the best ones became rich and famous. An inscription tells us that a charioteer called Diocles won 1,462 races in his 24-year career. The poet Juvenal grumbled that all the Roman people wanted was “bread and circuses”.

## frontinus-water | History | The water commissioner | Frontīnus et aquae | Frontinus, On the Aqueducts of Rome
In AD 97, an experienced general and governor of Britain called Sextus Julius Frontinus was given a new job: he became the curator of Rome’s water supply. He took it very seriously and wrote a book about it, which still survives.

At that time Rome had nine aqueducts, bringing water from springs and rivers in the hills, sometimes from over 80 kilometres away. Frontinus measured them all, and found that much less water reached the city than should have done. People were tapping the pipes in secret to water their gardens, and some of the water men were taking bribes.

Frontinus stopped the cheats and repaired the channels, and made the water cleaner. He was very proud of the aqueducts. “Compare these with the idle pyramids,” he wrote, “or the useless, though famous, works of the Greeks.” Parts of Rome’s aqueducts still carry water to its fountains today.

## caracalla-citizens | History | Everyone becomes a Roman citizen | Cōnstitūtiō Antōniniāna | Cassius Dio, book 78; a papyrus from Egypt
Being a Roman citizen was a great privilege. Citizens had special rights in law, could not be flogged without trial, and could appeal to the emperor, as St Paul famously did. For centuries, citizenship was given to people only slowly, as a reward.

In AD 212, the emperor Caracalla made a surprising announcement. Almost every free person living in the Roman empire would become a Roman citizen, from Britain to Syria. Millions of people became Romans overnight.

Many of them showed their gratitude by taking his family name, Aurelius. Cassius Dio, who disliked Caracalla, said that the real reason was money, because citizens had to pay certain taxes, such as a tax on inheritances. Whatever the reason, it helped people across the empire think of themselves as Romans. Caracalla is also remembered for building huge baths in Rome, whose ruins are now used for open-air operas.

## zenobia | History | Zenobia, queen of Palmyra | Zēnobia | The Historia Augusta; Zosimus
Palmyra was a rich city in the Syrian desert, where camel caravans stopped on the trade routes between Rome and the East. In the AD 260s, the Roman empire was in chaos, and Palmyra’s ruler Odaenathus defended the eastern provinces for Rome. When he was murdered, his wife Zenobia took charge for their young son.

Zenobia was clever and ambitious. She spoke several languages, gathered scholars at her court and claimed to be descended from Cleopatra. Ancient writers say she marched on foot with her soldiers and rode with them in her armour. Her armies conquered Egypt and much of Asia Minor, and she called her son emperor.

In AD 272 the emperor Aurelian marched east and defeated her. Zenobia tried to escape to Persia on a fast camel but was caught at the River Euphrates. She was taken to Rome and led in Aurelian’s triumph, weighed down by gold chains. Some writers say that Aurelian then gave her a villa near Tivoli, where she lived quietly as a Roman lady.

## diocletian-cabbages | History | The emperor and his cabbages | Diocletiānus et brassicae | The Epitome de Caesaribus
Diocletian was born into a humble family in Dalmatia, on the Adriatic coast, and rose through the army to become emperor in AD 284. He reorganised the whole empire, dividing it between four rulers, two senior and two junior.

Then, in AD 305, he did something that no Roman emperor had ever done. Feeling old and unwell, he retired. He went back to Dalmatia and lived in a vast palace he had built beside the sea at Split, in modern Croatia.

A few years later, when the empire fell into civil war, some of his old colleagues begged him to come back and take power again. Diocletian refused. He replied that if they could see the cabbages he had grown with his own hands, they would never suggest such a thing. His palace still stands, and part of the town of Split is built inside its walls.

## constantinople | History | Constantine’s new Rome | Cōnstantīnopolis | Philostorgius; Zosimus
In AD 324 the emperor Constantine became sole ruler of the whole Roman empire. He decided to build a new capital in the East, closer to the dangerous frontiers on the Danube and in Persia. He chose the old Greek city of Byzantium, on the narrow strait between Europe and Asia.

A legend says that Constantine marked out the line of the new walls himself, walking with a spear in his hand. When his companions said he had gone far enough, he answered: “I shall go on until he who walks ahead of me stops.” He meant God.

Constantine filled the new city with treasures and statues brought from all over the empire, and built a senate house, forum and a great racecourse. He dedicated it on 11 May AD 330 and named it Constantinople, “the city of Constantine”. It was the capital of the Eastern Roman empire for over a thousand years, and today it is Istanbul.

## alaric-rome | History | The Goths capture Rome | Alaricus Rōmam capit | Zosimus; St Jerome; St Augustine
Alaric was king of the Visigoths, a Germanic people who had moved into the Roman empire. He wanted land for his people and a high post in the Roman army, but the emperor Honorius, safe in Ravenna, kept refusing him.

Alaric besieged Rome three times. The first time, the Romans paid him to go away with 5,000 pounds of gold, 30,000 pounds of silver and 3,000 pounds of pepper. But in August AD 410, someone opened the Salarian Gate at night, and the Goths poured into the city.

For three days they plundered Rome. It was the first time in 800 years that the city had fallen to a foreign enemy, and people across the empire were shocked. In Bethlehem, St Jerome wrote: “The city that captured the whole world has itself been captured.” St Augustine wrote his great book “The City of God” partly to answer people who blamed the Christians for the disaster.

## attila-leo | Legend | Pope Leo meets Attila | Leō et Attila | Prosper of Aquitaine; later legends
Attila was king of the Huns, fierce horsemen from the steppes of Asia. In AD 452 he invaded Italy, destroyed the city of Aquileia and marched towards Rome. The Romans called him “the Scourge of God”.

The Western emperor, Valentinian III, had no army that could stop him. So he sent an embassy to meet Attila near the River Mincio in northern Italy. Its most important member was Pope Leo I, the bishop of Rome.

Nobody knows what was said. But after the meeting Attila turned around and went home. Perhaps his army was suffering from hunger and disease, or perhaps he was paid. Later legends said that St Peter and St Paul appeared in the sky beside Leo, holding swords and threatening Attila. The great painter Raphael painted the scene on a wall in the Vatican. Attila died the next year.

## romulus-augustulus | History | The last emperor of the West | Rōmulus Augustulus | Jordanes; Anonymus Valesianus
By the AD 470s, the Western Roman empire was only a shadow of what it had been. Britain, Spain, Gaul and Africa had been lost to Germanic peoples. Real power lay with the generals, most of whom were Germanic themselves.

In AD 475 a general called Orestes rebelled and made his son emperor. The boy was only about fifteen. His name was Romulus Augustus, the names of Rome’s founder and its first emperor. People mockingly called him Romulus Augustulus, “little Augustus”.

The next year, in AD 476, a Germanic general called Odoacer overthrew Orestes. He sent the young emperor to live in a villa near Naples, with a pension. Then he sent the emperor’s purple robes and crown to Constantinople, saying that the West did not need an emperor of its own. Historians often use this date as the end of the Western Roman empire, though the Eastern empire lasted almost another thousand years.

## antonine-wall | History | The Antonine Wall | Vallum Antōnīnī | The Historia Augusta; inscriptions
Hadrian’s Wall was built across northern England in the AD 120s. But just after Hadrian died, the new emperor, Antoninus Pius, decided to push the frontier further north into Scotland.

In about AD 142 his soldiers began a new wall between the Firth of Forth and the Firth of Clyde, about 60 kilometres long. It was made of turf on a stone base, with a deep ditch in front and forts along its length. It was only half as long as Hadrian’s Wall and could be built more quickly.

The soldiers who built it set up carved stone slabs, called distance slabs, recording how much each legion had built. The slabs are decorated with pictures of Roman victories, eagles and captured Britons, and many can be seen in the Hunterian Museum in Glasgow. The Antonine Wall was abandoned after only about twenty years, and the army moved back to Hadrian’s Wall.

## hoxne-hoard | History | The Hoxne treasure | Thēsaurus Hoxnēnsis | Archaeology
In November 1992, a farmer in Hoxne, in Suffolk, lost a hammer in his field. He asked a friend with a metal detector to help him find it. Instead, the detector found silver spoons and gold coins.

The two men stopped digging and called in the archaeologists, which meant the treasure could be studied properly. In all, the hoard contained over 15,000 Roman coins, mostly silver and gold, as well as gold jewellery, silver spoons and pepper pots. One pepper pot is shaped like an empress. It had been buried in a wooden chest in the early AD 400s, when Roman rule in Britain was ending.

Perhaps a rich family hid their valuables during a time of danger and never came back for them. One gold bracelet has the words “UTERE FELIX DOMINA IULIANE”, “Use this happily, Lady Juliane.” The treasure is now in the British Museum. And yes, the hammer was found too, and it is in the museum as well.

## ninth-legion | Legend | The mystery of the Ninth Legion | Legiō Nōna Hispāna | Inscriptions; modern stories
The Ninth Legion, called Hispana, was one of the legions that invaded Britain in AD 43. It nearly perished in Boudica’s revolt in AD 60, and it later helped build the fortress at York. An inscription at York shows that the legion was there in about AD 108.

After that, the Ninth Legion seems to vanish from British records. By about AD 165, when the Romans made a list of their legions, it was no longer on it.

In 1954 Rosemary Sutcliff wrote a famous children’s novel, “The Eagle of the Ninth”, imagining that the legion had marched into Scotland and disappeared in the mist. Historians are less sure. Some think the Ninth was destroyed in a war in Britain or in the East, perhaps against the Parthians or in a Jewish revolt. Others think it was simply moved. Tiles stamped with its name have been found at Nijmegen in the Netherlands, so it may have been there after leaving York. The mystery has not been solved.

## constantine-york | History | Constantine is proclaimed at York | Cōnstantīnus Eborācī | Eusebius; Lactantius
In AD 306, the emperor Constantius, one of the four rulers of the empire, came to Britain to fight the Picts in the north. His son, Constantine, joined him. Constantine had been kept at the court of another emperor in the East, almost as a hostage, but had escaped and ridden across Europe to reach his father.

Constantius won his campaign but fell ill, and on 25 July AD 306 he died at Eboracum, which we call York. The soldiers there, who loved Constantius, immediately proclaimed his son Constantine emperor.

It was the start of a long struggle. Constantine had to fight several rivals before he became sole ruler of the empire in AD 324. He became the first Christian emperor and founded Constantinople. Today a bronze statue of Constantine sits outside York Minster, near where he was first hailed as emperor.

## st-alban | Legend | Alban, the first British martyr | Albānus | Bede, Ecclesiastical History, book 1
In Roman times, the town of Verulamium stood near where St Albans is today. Christians there were sometimes persecuted. Bede tells how a Christian priest, fleeing from soldiers, was given shelter in the house of a man called Alban, who was not a Christian.

Alban was so impressed by the priest’s goodness and prayers that he became a Christian himself. When soldiers came to search the house, Alban put on the priest’s cloak and gave himself up in his place, so that the priest could escape.

The judge was furious and ordered Alban to sacrifice to the Roman gods. Alban refused and said: “I worship the true and living God, who created all things.” He was taken out of the town and put to death on a hill. A church was built on the hill, and later a great abbey. The date is uncertain, perhaps in the 200s or early 300s AD. The town of St Albans is named after him.

## severus-york | History | An emperor dies at York | Sevērus Eborācī | Cassius Dio, book 77
In AD 208, the emperor Septimius Severus came to Britain with his two sons, Caracalla and Geta, and a large army. He planned to conquer Scotland, and he also wanted to get his quarrelling sons away from the comforts of Rome.

Severus was over sixty and suffered so badly from gout that he often had to be carried on a litter. Yet he led his armies deep into Scotland, cutting down forests and building causeways across marshes. The Caledonians would not fight a pitched battle, and the Romans lost many men.

Severus fell ill and died at York in February AD 211. Cassius Dio says his last advice to his sons was: “Get on with each other, make the soldiers rich, and ignore everyone else.” They followed only part of the advice. Within a year, Caracalla had murdered his brother Geta. York was briefly the centre of the whole Roman empire.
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

## europa-bull | Myth | Europa and the bull | Εὐρώπη | Moschus, Europa; Ovid, Metamorphoses, book 2
Europa was a princess of Tyre, in Phoenicia. One morning she went down to a meadow by the sea with her friends to pick flowers. Zeus saw her from Olympus and fell in love with her. He disguised himself as a magnificent white bull, with small, gleaming horns like jewels, and wandered gently among the cattle grazing near the shore.

The bull was so beautiful and so tame that Europa was not afraid. She stroked it and fed it flowers, and hung garlands on its horns. The bull lay down in front of her, and she climbed on to its back.

At once the bull got up and trotted towards the sea. Before Europa could jump off, it plunged into the waves and swam away, while she clung to one horn and held up her dress to keep it out of the water. Dolphins and sea nymphs played around them as they crossed the sea. At last they reached the island of Crete, where Zeus revealed who he was. Europa became the mother of three sons, one of them Minos, the famous king of Crete. The continent of Europe was later named after her, and the bull became a constellation in the sky: Taurus.

## baby-heracles | Myth | Baby Heracles and the snakes | Ἡρακλῆς παῖς | Pindar, Nemean Ode 1; Theocritus, Idyll 24
Heracles was the son of Zeus and a mortal woman, Alcmene. Zeus’ wife Hera was jealous of him from the day he was born, and wanted to destroy him. Heracles had a twin brother, Iphicles, who was an ordinary mortal baby, the son of Alcmene’s husband Amphitryon.

When the twins were still babies, sleeping in their cradle, Hera sent two huge serpents into their room in the middle of the night. Their eyes glowed, and they slid towards the cradle with their jaws wide open. Baby Iphicles woke up and screamed in terror, kicking off his blanket.

But baby Heracles sat up, seized a serpent in each hand by the neck, and squeezed. Alcmene heard the screams and ran in, with Amphitryon close behind, drawing his sword, and the household servants carrying lamps. They found Heracles laughing, holding up the two dead serpents to show his father. Amphitryon sent for the blind prophet Teiresias, who told them that the boy would grow up to be the greatest of heroes, who would kill many monsters and finally live among the gods on Olympus.

## hydra | Myth | Heracles and the Hydra | ἡ Λερναία ὕδρα | Apollodorus, Library, book 2
For his second labour, King Eurystheus sent Heracles to kill the Hydra, a monstrous water serpent that lived in the swamps of Lerna. It had nine heads, and the middle one could not be killed. It came out of its lair to destroy the cattle and the countryside.

Heracles drove his chariot to Lerna, with his nephew Iolaus as his charioteer. He forced the Hydra out of its lair by shooting flaming arrows at it, then grabbed it. But it wrapped itself around his leg. Heracles smashed its heads with his club, but every time he knocked off one head, two new ones grew in its place. To make things worse, Hera sent a giant crab to bite his foot. Heracles stamped on it and killed it.

Then Heracles called to Iolaus for help. Iolaus set fire to part of the nearby wood, and as soon as Heracles cut off each head, Iolaus burned the stump with a flaming branch, so that no new heads could grow. Last of all, Heracles cut off the immortal head, buried it in the ground and put a heavy rock on top of it. He dipped his arrows in the Hydra’s poisonous blood, which made them deadly. But Eurystheus refused to count this labour, because Heracles had had help.

## cerberus | Myth | Heracles fetches Cerberus | Κέρβερος | Apollodorus, Library, book 2
The last and hardest of Heracles’ labours was to go down to the Underworld and bring back Cerberus, the monstrous hound that guarded the gates of the dead. Apollodorus says it had three dogs’ heads, the tail of a serpent, and snakes’ heads all along its back.

Before he went, Heracles was taught the secret rites of Eleusis, so that he would be ready to enter the world of the dead. He went down through a cave at Taenarum, in southern Greece. Seeing him, the ghosts of the dead fled in fear. Hermes guided him through the gloom, and on the way he set free his friend Theseus, who had been trapped there on a chair of forgetfulness.

Heracles asked Hades, king of the dead, for permission to take Cerberus. Hades agreed, but only if Heracles could master the dog without using any weapons. So Heracles, protected only by his lion skin and breastplate, wrapped his arms around Cerberus’ necks and squeezed, and would not let go, even when the snake in its tail bit him. At last the dog gave in. Heracles carried it up to the world of the living and showed it to Eurystheus, who was terrified. Then Heracles took Cerberus back to the Underworld.

## atlas-apples | Myth | Heracles holds up the sky | Ἄτλας καὶ τὰ χρυσᾶ μῆλα | Apollodorus, Library, book 2
For one of his labours, Heracles had to fetch golden apples from the garden of the Hesperides, at the far western edge of the world. The apples had been a wedding present to Hera, and they were guarded by the nymphs called the Hesperides and by a dragon that never slept.

Prometheus advised Heracles not to go into the garden himself, but to ask Atlas to fetch the apples for him. Atlas was the Titan whose punishment was to hold up the sky on his shoulders for ever. He was the father of the Hesperides, so he could go into the garden. Heracles found him, and offered to hold up the sky while Atlas went to get the apples. Atlas gladly agreed.

When Atlas came back with three golden apples, he was enjoying his freedom so much that he did not want to take the sky back. He offered to take the apples to Eurystheus himself, leaving Heracles holding up the sky for ever. Heracles pretended to agree. “But first,” he said, “please hold the sky for a moment while I put a pad on my shoulders to make it more comfortable.” Atlas put the apples down on the ground and took the sky back on his shoulders. Heracles picked up the apples and walked away.

## stymphalian-birds | Myth | Heracles and the Stymphalian birds | αἱ Στυμφαλίδες ὄρνιθες | Apollodorus, Library, book 2; Pausanias, book 8
At Lake Stymphalus, in Arcadia, there lived a huge flock of birds. They had taken refuge in the thick woods around the lake, and they were a terrible nuisance to the people who lived nearby. Pausanias says they ate human beings, and another poet, Apollonius, says they could shoot their sharp feathers like arrows. For his sixth labour, Eurystheus ordered Heracles to drive them away.

The problem was that Heracles could not reach the birds. The woods were too thick, and the lake was too marshy to walk through and too muddy for a boat. He could not even see them properly, hidden among the trees.

The goddess Athena came to help him. She gave him a pair of bronze rattles, or castanets, made by the smith god Hephaestus. Heracles climbed up a mountain overlooking the lake, and made a tremendous noise with the rattles. The birds were so frightened by the din that they all flew up out of the woods at once. As they rose into the air, Heracles shot them down with his arrows. Many people who study the labours of Heracles have noticed that he often wins not by strength alone, but by cleverness, and with the help of the gods.

## theseus-sword | Myth | Theseus and the stone | Θησεὺς καὶ ὁ λίθος | Plutarch, Life of Theseus
King Aegeus of Athens had no son. He visited the town of Troezen, and there he married Aethra, the daughter of the king. When he had to return to Athens, he did not take Aethra with him. Instead, he took her to a huge rock, lifted it, and hid his sword and a pair of sandals underneath it.

He told Aethra: “If we have a son, and when he is strong enough to lift this rock, send him to me in Athens with these, so that I will know him.” Then he went home. A son was born, and Aethra named him Theseus. She brought him up in Troezen, and did not tell him who his father was.

When Theseus was about sixteen, his mother took him to the rock and told him the secret. Theseus lifted the enormous rock easily, and took out his father’s sword and sandals. His mother and grandfather begged him to travel to Athens safely by sea. But Theseus wanted to be a hero like his cousin Heracles, and decided to go by the road along the coast, which was infested with robbers and monsters. He wanted to prove himself on the way.

## theseus-robbers | Myth | Theseus and the robbers on the road | Θησεὺς καὶ οἱ λῃσταί | Plutarch, Life of Theseus; Apollodorus
On his journey from Troezen to Athens, Theseus decided to clear the road of the villains who attacked travellers. He punished each of them in the same way that they had treated their victims.

Periphetes beat travellers to death with an iron club; Theseus took his club and used it on him, and kept it as his own weapon. Sinis, called “the pine-bender”, tied people between two pine trees bent down to the ground, then let the trees spring apart; Theseus did the same to him. Sciron sat on a narrow cliff path and made travellers wash his feet, then kicked them over the cliff to a giant turtle waiting in the sea below; Theseus threw Sciron off the cliff.

The most famous villain was Procrustes. He had a house by the road, and invited travellers to spend the night in his special bed. But he made everyone fit the bed exactly. If they were too tall, he chopped off their feet; if they were too short, he stretched them until they were long enough. Theseus made Procrustes lie in his own bed, and gave him the same treatment. Today, a rule that forces everything to fit one size, however unsuitable, is still called “Procrustean”.

## danae | Myth | Danaë and the wooden chest | Δανάη | Apollodorus, Library, book 2; Simonides
Acrisius, king of Argos, had a daughter called Danaë, but no son. He asked an oracle whether he would ever have a son. The oracle replied that he would not, but that his daughter would have a son who would kill him.

Terrified, Acrisius built an underground chamber of bronze, and shut Danaë in it, so that no man could ever reach her. But Zeus, king of the gods, had fallen in love with Danaë. He came to her through the roof of the chamber as a shower of gold. Soon afterwards, Danaë had a baby boy, named Perseus.

When Acrisius discovered the baby, he did not dare to kill his own daughter and grandson. Instead, he shut them both in a wooden chest and threw it into the sea. The poet Simonides wrote a beautiful poem in which Danaë speaks to her baby as the chest is tossed about in the dark by wind and waves, while he sleeps peacefully. At last the chest washed up on the island of Seriphos, where a fisherman called Dictys found it, opened it, and took the mother and baby home. Many years later, the prophecy came true: Perseus accidentally killed his grandfather with a discus at an athletics contest.

## perseus-andromeda | Myth | Perseus and Andromeda | Περσεὺς καὶ Ἀνδρομέδα | Apollodorus, Library, book 2
Cassiopeia, queen of Ethiopia, boasted that she was more beautiful than the Nereids, the nymphs of the sea. The Nereids were furious, and the sea god Poseidon sent a flood and a sea monster to attack the land. An oracle told the king, Cepheus, that the only way to save his kingdom was to sacrifice his daughter, Andromeda, to the monster. So Andromeda was chained to a rock on the seashore.

At that moment, the hero Perseus came flying past on his winged sandals, on his way home after killing the Gorgon Medusa. He saw Andromeda chained to the rock, and fell in love with her at once. He promised her father that he would kill the monster, if Andromeda could become his wife. Cepheus agreed.

The monster rose from the waves, and Perseus swooped down and killed it, and set Andromeda free. But Andromeda had already been promised in marriage to her uncle Phineus, who now plotted against Perseus. Perseus took Medusa’s head out of his bag and turned Phineus and his followers to stone. Later, the gods placed Perseus, Andromeda, Cassiopeia, Cepheus and even the sea monster, Cetus, among the stars, where you can still find their constellations on a clear night.

## achilles-skyros | Myth | Achilles in disguise | Ἀχιλλεὺς ἐν Σκύρῳ | Apollodorus, Library, book 3; Statius, Achilleid
Achilles was the son of the hero Peleus and the sea goddess Thetis. Thetis knew that if her son went to fight at Troy, he would win great glory but would die young. When the Greeks began to gather their army for the Trojan War, she decided to hide him.

She dressed the young Achilles in girls’ clothes, and sent him to the court of King Lycomedes, on the island of Skyros. There he lived among the king’s daughters, pretending to be a girl. But a prophet told the Greeks that they could not capture Troy without Achilles. So the cunning Odysseus came to Skyros to find him.

Odysseus came disguised as a travelling merchant, and laid out gifts for the young women of the palace: jewels, fine cloth and other pretty things. Among them he hid a shield and a spear. While the princesses looked at the jewellery, Odysseus had a trumpet blown outside, as if the palace were under attack. The girls ran away screaming, but one of them seized the shield and spear, ready to fight. It was Achilles, who had given himself away. He went with Odysseus to join the Greek army, and became the greatest warrior at Troy.

## judgement-paris | Myth | The judgement of Paris | ἡ τοῦ Πάριδος κρίσις | Apollodorus, Epitome; Homer, Iliad, book 24
All the gods were invited to the wedding of Peleus and the sea goddess Thetis, except Eris, the goddess of quarrels. Angry at being left out, Eris threw a golden apple into the middle of the feast, inscribed with the words “For the most beautiful”.

Three goddesses each claimed the apple: Hera, the queen of the gods; Athena, the goddess of wisdom; and Aphrodite, the goddess of love. Zeus was not foolish enough to choose between his wife and his daughters. He sent the three goddesses with Hermes to Mount Ida, near Troy, where Paris, a son of King Priam, was looking after his flocks. Paris was to be the judge.

Each goddess offered Paris a bribe. Hera promised to make him ruler of all Asia. Athena promised that he would win every battle and be the wisest of men. Aphrodite promised him the love of the most beautiful woman in the world. Paris gave the apple to Aphrodite. But the most beautiful woman in the world was Helen, who was already married to Menelaus, king of Sparta. When Paris visited Sparta and carried Helen off to Troy, the Greeks gathered a great army to bring her back, and the Trojan War began.

## achilles-anger | Myth | The anger of Achilles | ἡ μῆνις Ἀχιλλέως | Homer, Iliad, book 1
The Iliad begins with its first word: mēnin, “anger”. It is the story of the anger of Achilles, in the tenth year of the Trojan War.

The Greek leader, King Agamemnon, had captured a young woman called Chryseis, the daughter of a priest of Apollo. When her father came to offer a rich ransom for her, Agamemnon rudely sent him away. The priest prayed to Apollo, who sent a plague on the Greek camp, shooting his arrows among them for nine days. Achilles called a meeting, and the prophet Calchas explained that Agamemnon must give Chryseis back.

Agamemnon was furious. He agreed to return Chryseis, but to make up for his loss, he took away Briseis, a young woman who had been given to Achilles as his prize. Achilles was so angry that he almost drew his sword on Agamemnon, until the goddess Athena, seen only by him, caught him by his golden hair and stopped him. Instead, Achilles swore that he would no longer fight for the Greeks. He went back to his huts and sat by the sea, and asked his mother, the goddess Thetis, to persuade Zeus to let the Trojans win, so that the Greeks would realise how much they needed him.

## hector-andromache | Myth | Hector says goodbye | Ἕκτωρ καὶ Ἀνδρομάχη | Homer, Iliad, book 6
Hector was the eldest son of King Priam and the greatest warrior of Troy. In the middle of a fierce battle, he came back into the city for a short time, and went to look for his wife, Andromache, and their baby son, Astyanax. He found them at the Scaean Gate, on the city walls, where Andromache had gone to watch the fighting.

Andromache begged Hector not to go back into battle. Her father and seven brothers had already been killed by Achilles. “Hector,” she said, “you are my father and my mother and my brother, as well as my husband. Stay here on the wall, and do not make your child an orphan and your wife a widow.” Hector replied that he could not hide like a coward. He feared that Troy would fall one day, and that she would be carried off as a slave, and that thought hurt him more than anything.

Then Hector held out his arms to take his little son. But the baby was frightened by his father’s shining bronze helmet with its nodding horsehair crest, and turned away crying into his nurse’s arms. Hector and Andromache laughed. Hector took off his helmet and laid it on the ground, kissed his son and tossed him gently in his arms, and prayed that one day the boy would be an even greater man than his father. Then he gave him back to Andromache, who took him, “smiling through her tears”, and Hector went back to the battle.

## aeolus-winds | Myth | The bag of winds | ὁ ἀσκὸς τῶν ἀνέμων | Homer, Odyssey, book 10
On his long journey home from Troy, Odysseus came to the floating island of Aeolus, the keeper of the winds. Aeolus welcomed Odysseus and his men for a whole month, and listened eagerly to his stories of the Trojan War. When it was time to leave, Aeolus gave Odysseus a wonderful present.

He gave him a leather bag made from the skin of an ox, tied tightly with a silver cord. Inside it he had shut up all the stormy winds, so that they could not blow the ship off course. He left only the gentle West Wind free, to carry them straight home to Ithaca.

For nine days and nights they sailed, with Odysseus steering the whole time. On the tenth day they came so close to Ithaca that they could see people tending their fires on the shore. Then Odysseus, exhausted, fell asleep. His crew whispered to each other that the bag must be full of gold and silver, a present that Odysseus was keeping for himself. They untied the silver cord. All the winds rushed out at once, and a terrible storm blew them all the way back to Aeolus’ island. This time, Aeolus refused to help, saying that the gods must hate Odysseus.

## circe | Myth | Circe turns men into pigs | Κίρκη | Homer, Odyssey, book 10
Odysseus and his crew landed on the island of Aeaea. Odysseus sent half his men to explore. They found a stone house in a forest clearing, surrounded by wolves and lions that wagged their tails like friendly dogs. Inside, a woman was singing as she wove at her loom. This was Circe, a goddess and enchantress.

Circe invited the men in, and all except one, Eurylochus, went inside. She gave them a delicious drink of cheese, barley, honey and wine, but she had mixed in a magic drug. Then she struck them with her wand, and they turned into pigs, with the heads, voices, bristles and bodies of pigs, though their minds stayed human. She shut them in a pigsty and threw them acorns to eat. Eurylochus ran back to the ship to tell Odysseus.

Odysseus set off alone to rescue them. On the way, the god Hermes met him and gave him a magic herb called moly, with a black root and a white flower, which would protect him from Circe’s drugs. When Circe’s potion did not work on him, Odysseus drew his sword, and Circe was astonished. She promised not to harm him, and turned his men back into humans, younger and taller than before. Odysseus and his crew stayed with Circe for a whole year.

## scylla-charybdis | Myth | Between Scylla and Charybdis | Σκύλλα καὶ Χάρυβδις | Homer, Odyssey, book 12
On his way home, Odysseus had to sail through a narrow strait between two terrible dangers. On one side, high up in a cave in a cliff, lived Scylla, a monster with twelve feet and six long necks, each with a terrible head full of teeth. When ships passed, she reached down and snatched a sailor in each mouth.

On the other side, under a fig tree, lay Charybdis. Three times a day she sucked down the whole sea into a huge whirlpool, and three times a day she spewed it up again. If a ship was caught by Charybdis, not even the god Poseidon could save it.

Circe advised Odysseus to sail close to Scylla’s cliff: it was better to lose six men than his whole ship. She told him not to bother to fight Scylla, as she could not be killed. Odysseus did not tell his crew about Scylla, in case they panicked. As they rowed past, watching Charybdis in terror, Scylla struck, and snatched six of his men. Odysseus said it was the most pitiful sight he saw in all his journeys. Today, we say someone is “between Scylla and Charybdis” when they must choose between two dangers.

## lotus-eaters | Myth | The Lotus-eaters | οἱ Λωτοφάγοι | Homer, Odyssey, book 9
After the Trojan War, a storm blew Odysseus and his ships off course for nine days, until they landed on the coast of a strange land. The sailors fetched fresh water and had a meal, and Odysseus sent three men inland to find out what kind of people lived there.

The people were the Lotus-eaters. They were not violent or dangerous. In fact, they were very friendly, and they offered Odysseus’ men some of the fruit of the lotus, a plant which they ate themselves. It tasted as sweet as honey. But whoever ate the lotus forgot all about going home. They wanted only to stay there for ever, eating lotus and doing nothing.

When the three men did not come back, Odysseus went to look for them. He found them happily eating lotus, refusing to leave and weeping when he tried to take them away. Odysseus dragged them back to the ships by force and tied them up under the rowing benches. Then he ordered the rest of the crew to board the ships at once and row away, before anyone else tasted the lotus and forgot about home. Today, a “lotus-eater” is someone who lives a lazy, dreamy life.

## nausicaa | Myth | Odysseus and Nausicaa | Ναυσικάα | Homer, Odyssey, book 6
After his raft was wrecked in a storm, Odysseus swam for two days and two nights, until he was washed up, exhausted, on the island of the Phaeacians. He crawled into a heap of dead leaves under some bushes, and fell asleep.

That night, the goddess Athena appeared in a dream to Nausicaa, the young daughter of the Phaeacian king. She told her to take the family’s washing down to the river the next day. So in the morning Nausicaa and her maids drove a mule cart full of clothes to the river, trampled the washing clean in the pools, and laid it out to dry on the stones. Then they had a picnic and played ball. When the ball fell into the river, the girls all shrieked, and woke Odysseus.

Odysseus came out of the bushes, covered in salt and seaweed, holding a leafy branch to cover himself. The maids screamed and ran away, but Nausicaa, with courage from Athena, stood her ground. Odysseus made a very polite speech, praising her and asking for help. Nausicaa gave him clothes and food, and told him how to come to her father’s palace. The Phaeacians welcomed Odysseus, listened to his stories, and at last took him home to Ithaca in one of their magical ships.

## calypso | Myth | Calypso’s island | Καλυψώ | Homer, Odyssey, book 5
For seven years, Odysseus was kept on the island of Ogygia by the nymph Calypso. Her home was a cave surrounded by trees, meadows full of violets, and springs of clear water, with a vine heavy with grapes growing round the entrance. Calypso loved Odysseus and wanted him to stay with her for ever. She even offered to make him immortal.

But Odysseus was miserable. Every day he sat on the shore, looking out across the sea and weeping, longing for his home and his wife, Penelope. At last the goddess Athena asked Zeus to help him, and Zeus sent Hermes to tell Calypso that she must let Odysseus go.

Calypso was angry, but she had to obey. She gave Odysseus an axe and showed him where the tallest, driest trees grew. He cut down twenty trees and built a raft, with a mast, a sail and a steering oar, in four days. Calypso gave him food, water and wine, and sent a warm, gentle wind to carry him away. On the fifth day, Odysseus set sail. He steered by the stars, keeping the Great Bear on his left, as Calypso had told him. But the sea god Poseidon saw him, and stirred up a great storm.

## eurycleia-scar | Myth | The nurse and the scar | Εὐρύκλεια | Homer, Odyssey, book 19
After twenty years away, Odysseus had come home to Ithaca disguised as an old beggar, so that the suitors in his palace would not recognise him. He spoke with his wife, Penelope, but did not tell her who he was. Penelope was kind to the stranger, and asked her old servant Eurycleia to wash his feet, as was the custom for guests.

Eurycleia had been Odysseus’ nurse when he was a baby. As she brought the basin of water, she said that the beggar reminded her of her master. Odysseus suddenly remembered something, and turned his face away from the firelight. On his leg was a scar, which he had got as a young man, when he was hunting a wild boar on Mount Parnassus with his grandfather, and the boar gashed him with its tusk.

As the old nurse ran her hands down his leg, she felt the scar and knew it at once. She let go of his foot in surprise, and it fell into the basin, which tipped over and spilled the water across the floor. With tears in her eyes, she touched his chin and whispered: “You are Odysseus, my dear child!” She turned to tell Penelope, but Odysseus quickly put his hand over her mouth and made her promise to keep the secret, until the time came for his revenge on the suitors.

## penelope-bed | Myth | Penelope’s test | τὸ λέχος | Homer, Odyssey, book 23
Odysseus had defeated the suitors, and at last he could reveal himself to his wife, Penelope. But after twenty years, Penelope was not sure. Many people had tried to trick her by pretending to have news of Odysseus. How could she be sure this man was really her husband, and not a god or a stranger in disguise? She sat opposite him in silence, looking at him.

Her son, Telemachus, told her off for being so hard-hearted. But Penelope said that if this was really Odysseus, they had secret signs that only the two of them knew. Then she set a test. She told her servant to carry their bed out of the bedroom, so that the stranger could sleep outside.

Odysseus was angry. “Who has moved my bed?” he demanded. He had built that bedroom himself, round a great olive tree growing in the courtyard. He had cut off the top of the tree and used the trunk as one of the bedposts, and built the bed round it, inlaid with gold, silver and ivory. The bed could not be moved without cutting down the tree. Only the real Odysseus could have known this secret. Penelope burst into tears, ran to him and threw her arms round his neck. At last they were together again.

## sisyphus | Myth | Sisyphus cheats Death | Σίσυφος | Homer, Odyssey, book 11; later Greek writers
Sisyphus, king of Corinth, was the most cunning man who ever lived. He was so clever, and so full of tricks, that later Greek writers told many stories about how he outwitted even the gods.

The most famous story says that when Sisyphus’ time came to die, Zeus sent Thanatos, Death himself, to fetch him. But Sisyphus tricked Death into trying on a pair of handcuffs, and locked him up. While Death was a prisoner, nobody on earth could die. Battles went on with no one killed, and the gods were furious. Ares, the god of war, was particularly annoyed, because there was no point to wars if no one could die. He set Death free and handed Sisyphus over to him.

But Sisyphus had another trick ready. Before he died, he told his wife not to give him a proper funeral. In the Underworld, he complained to Hades that his wife had not honoured him, and begged to be allowed back to the world above to punish her. Hades agreed, and Sisyphus went home, and lived to a ripe old age. When he finally died, the gods gave him a famous punishment. In the Odyssey, Odysseus sees him in the Underworld, pushing a huge boulder up a hill. Every time it nearly reaches the top, it rolls back down, and he must start again, for ever.

## minos-shell | Myth | Daedalus and the seashell | Δαίδαλος καὶ ὁ κοχλίας | Apollodorus, Epitome
After Daedalus escaped from Crete on wings, King Minos was determined to find him and bring him back. But Daedalus could be hiding anywhere in the world. So Minos thought of a clever plan to find him.

Minos travelled from country to country, carrying a spiral seashell. Everywhere he went, he offered a large reward to anyone who could pass a thread right through the twisting inside of the shell, from one end to the other. He knew that only the cleverest inventor in the world could solve such a puzzle.

At last Minos came to Camicus in Sicily, where King Cocalus was secretly sheltering Daedalus. Cocalus took the shell, promising to solve the puzzle, and gave it to Daedalus. Daedalus made a tiny hole in the tip of the shell, tied the thread to an ant, and let the ant crawl through the twisting passages until it came out at the other end, pulling the thread behind it. When Cocalus brought back the threaded shell, Minos knew at once that Daedalus must be there, and demanded that he be handed over. Cocalus pretended to agree, but the story says that his daughters killed Minos while he was taking a bath.

## apollo-delphi | Myth | Apollo founds Delphi | Ἀπόλλων καὶ οἱ Δελφοί | Homeric Hymn to Apollo
When Apollo was a young god, he went looking for a place to build his temple and give oracles to human beings. He chose a spot below Mount Parnassus, among cliffs and valleys. But nearby, by a spring, lived a huge female serpent, a dragon, which did terrible harm to people and their flocks. Apollo killed her with an arrow, and left her body to rot in the sun. The place was called Pytho, from the Greek word meaning “to rot”, and Apollo was called Pythian Apollo.

Now Apollo needed priests for his new temple. Looking out to sea, he saw a ship full of sailors from Crete. Apollo turned himself into a huge dolphin and leapt on to their deck. The sailors were terrified. Every time they tried to steer the ship, the dolphin shook it, and the ship sailed on by itself, carried by a wind sent by the god, all round the Peloponnese and up into the Gulf of Corinth.

When they reached the port below Pytho, Apollo leapt from the ship like a star at midday, with sparks flying from him, and went into his temple. Then he appeared to the sailors as a handsome young man, and told them that they would never go home, but would be his priests, guarding his temple and receiving rich gifts from visitors. Because he had come to them as a dolphin, delphis, they called him Apollo Delphinios, and the Greeks linked this with the name of the place, Delphi.

## dionysus-pirates | Myth | Dionysus and the pirates | Διόνυσος καὶ οἱ λῃσταί | Homeric Hymn to Dionysus; Ovid, Metamorphoses, book 3
One day the young god Dionysus was standing on a headland by the sea, looking like a young man in a purple cloak, with dark hair. Some pirates sailed past and saw him. They thought he must be the son of a king, who could be sold as a slave or held for a large ransom. They jumped ashore, seized him and dragged him on to their ship.

They tried to tie him up, but the ropes kept falling off his hands and feet, and he sat there smiling. The helmsman realised that he must be a god, and begged the others to let him go. But the captain laughed at him, and the ship sailed out to sea.

Then strange things began to happen. Sweet-smelling wine began to flow all over the ship. A vine grew up the sail, with bunches of grapes hanging from it, and ivy twisted round the mast. Dionysus turned into a roaring lion, and a shaggy bear appeared on the deck. The terrified pirates leapt overboard into the sea, and as they hit the water, they turned into dolphins. Only the helmsman, who had tried to help him, was spared. Dionysus told him not to be afraid, and revealed who he was. Some people say this is why dolphins are friendly to humans: they were once men.

## hephaestus-throne | Myth | Hephaestus and the golden throne | Ἥφαιστος καὶ ὁ θρόνος | Homeric Hymn to Apollo; Pausanias, book 1; Greek vase paintings
Hephaestus, the god of fire and metalwork, was the son of Hera. He was born lame, with twisted feet. According to one story in the Homeric Hymns, Hera was so ashamed of him that she threw him off Mount Olympus. He fell into the sea, where the sea goddesses Thetis and Eurynome rescued him and looked after him. In a cave under the sea, he grew up and learned to make beautiful things in metal.

Hephaestus had not forgotten what his mother had done. Later stories say he made a magnificent golden throne and sent it to Olympus as a present for Hera. Delighted, she sat on it at once. But it was a trap. Invisible chains held her fast, and nobody could set her free. Only Hephaestus knew how to open it, and he refused to come back to Olympus.

The other gods tried to persuade him, but with no success. At last Dionysus, the god of wine, went to visit him, made him drunk, put him on a donkey and led him back up to Olympus, in a merry procession. This scene was a favourite of Greek vase painters. Hephaestus released his mother, and in return he was given a wife, Aphrodite, and a place among the gods. He built them all palaces of bronze on Olympus, and made golden robots to help him in his workshop.

## athena-birth | Myth | The birth of Athena | ἡ γένεσις τῆς Ἀθηνᾶς | Hesiod, Theogony; Homeric Hymn to Athena; Pindar
Zeus’ first wife was Metis, a goddess whose name means “cleverness” or “cunning”. Zeus was warned that Metis would have very powerful children, and that a son of hers would one day overthrow him. So, Hesiod says, when Metis was expecting a baby, Zeus tricked her, and swallowed her whole.

Some time later, Zeus had a terrible headache, the worst ever known. His head throbbed and ached so much that he could not bear it. Later writers say that he called for the smith god Hephaestus (or, in another version, Prometheus) and ordered him to split his head open with an axe.

Hephaestus swung his axe and struck Zeus’ head. Out sprang a goddess, fully grown and dressed in shining armour, holding a spear and shouting a war cry. It was Athena, the daughter of Metis and Zeus. The Homeric Hymn says that Olympus shook, the earth cried out, the sea heaved, and the sun stopped his horses in the sky to watch. Athena became Zeus’ favourite child: the goddess of wisdom like her mother, and of war, crafts and weaving. The sculptures in the pediment at the east end of the Parthenon in Athens showed her birth.

## castor-pollux | Myth | The heavenly twins | Κάστωρ καὶ Πολυδεύκης | Pindar, Nemean Ode 10; Homer, Odyssey, book 11
Castor and Polydeuces (called Pollux by the Romans) were twin brothers, the brothers of Helen of Troy. Castor was a famous horseman, and Polydeuces was a champion boxer. They sailed with Jason on the Argo, and they were always together. But although they were twins, they had different fathers. Polydeuces was the son of Zeus, and so he was immortal, but Castor was the son of a mortal king, Tyndareus, and he could die.

The twins quarrelled with two other brothers, their cousins, over some cattle. In the fight that followed, Castor was killed with a spear. Polydeuces killed the cousins, with the help of Zeus’ thunderbolt, and then ran back to his brother. He found Castor dying.

Weeping, Polydeuces prayed to his father Zeus to let him die too, as he did not want to live for ever without his brother. Zeus gave him a choice. He could live on Olympus as an immortal god, without his brother, or he could share his immortality with Castor. Polydeuces chose to share. So the twins spent one day among the gods, and the next day under the earth, taking turns for ever. They became the constellation Gemini, and sailors prayed to them for help in storms.

## alcestis | Myth | Alcestis and Death | Ἄλκηστις | Euripides, Alcestis
Admetus, king of Pherae, was a kind man. Once, when the god Apollo was punished by Zeus and had to serve a mortal for a year, he worked as Admetus’ herdsman, and Admetus treated him well. In return, Apollo persuaded the Fates to make an unusual promise: when it was time for Admetus to die, he could escape death if someone else agreed to die in his place.

When the day came, Admetus asked his friends and family, but no one would die for him, not even his elderly father and mother. Only his young wife, Alcestis, offered to give up her life for him. She said goodbye to her children, made Admetus promise never to marry again, and died. The palace was full of mourning.

Just then, the hero Heracles arrived at the palace, on his way to one of his labours. Admetus did not want to turn away a guest, so he welcomed him without saying who had died. Heracles ate and drank cheerfully, until a servant told him the truth. Heracles was ashamed, and decided to repay Admetus’ kindness. He went to the tomb, waited for Death to come to collect Alcestis, and wrestled with him until he let her go. Then he brought Alcestis back, veiled, to her astonished husband.

## talos | Myth | Talos, the bronze giant | Τάλως | Apollonius of Rhodes, Argonautica, book 4; Apollodorus
On their way home from Colchis with the Golden Fleece, Jason and the Argonauts tried to land on the island of Crete to get fresh water. But Crete was guarded by Talos, a giant man made of bronze. Some said he was the last of an ancient bronze race of men; others said he was made by Hephaestus. Three times a day he marched round the whole island, and he hurled huge rocks at any ship that came near.

As the Argonauts approached, Talos began to break pieces off the cliffs and throw them at the Argo. The heroes rowed away in fear. Talos seemed impossible to beat. But he had one weakness. A single vein ran from his neck to his ankle, filled with his life-blood, called ichor, and it was closed at the ankle by a bronze nail, or a thin skin.

The enchantress Medea, who had sailed with Jason, said she could defeat him. She stood on the deck and cast a spell, with the evil eye, filling his mind with terrible visions. Talos staggered, and as he lifted a rock, he grazed his ankle on a sharp point of stone. The ichor poured out like molten lead, and the giant swayed like a great pine tree and crashed to the ground. The Argonauts landed safely.

## phineus-rocks | Myth | Phineus and the Clashing Rocks | Φινεὺς καὶ αἱ Συμπληγάδες | Apollonius of Rhodes, Argonautica, book 2
On their way to Colchis, Jason and the Argonauts met Phineus, an old blind prophet. The gods had punished him for telling people too much about the future. Every time he sat down to eat, the Harpies, horrible winged monsters, swooped down and snatched his food, and left the rest stinking and covered in filth. Phineus was starving and as thin as a skeleton.

Among the Argonauts were Zetes and Calais, the winged sons of the North Wind. When the Harpies next swooped down, the brothers drew their swords and chased them far away through the sky, until the goddess Iris promised that the Harpies would never trouble Phineus again. In gratitude, the old prophet told the Argonauts how to pass the next great danger: the Clashing Rocks.

These two huge rocks stood at the entrance to the Black Sea, and they crashed together whenever anything tried to pass between them. Phineus told them to release a dove first. If the dove got through, they should row with all their strength. The Argonauts let the dove fly. The rocks slammed together, but the dove got through, losing only the tips of its tail feathers. As the rocks moved apart, the heroes rowed for their lives. A great wave held them back, until the goddess Athena gave the ship a push, and the Argo shot through, losing only the tip of its stern. After that, the rocks were fixed in place for ever.

## leto-delos | Myth | Leto and the floating island | Λητὼ καὶ ἡ Δῆλος | Homeric Hymn to Apollo; Callimachus, Hymn to Delos
Leto was going to have twin babies, a son and a daughter, whose father was Zeus. Zeus’ wife Hera was so jealous that she tried to make sure that Leto could find nowhere to give birth. Every land she came to refused to let her stay, afraid of Hera’s anger, or afraid that the powerful god who was to be born would despise them.

At last Leto came to Delos, a small, rocky island. In some versions it was not fixed to the sea bed at all, but floated about on the waves. Leto promised the island that if it welcomed her, her son would build a great temple there, and people would bring it rich gifts. Delos gladly agreed.

But Hera kept Eileithyia, the goddess of childbirth, on Olympus, so Leto suffered for nine days and nights. The other goddesses who were with her sent the messenger Iris to fetch Eileithyia, offering her a necklace of gold. At last the twins were born: first Artemis, and then Apollo, by a palm tree on the island. The Homeric Hymn says that the whole island of Delos blossomed with gold. Callimachus says that from then on, the floating island was fixed in place on pillars. Delos became one of the holiest places in Greece.

## solon-salamis | History | Solon pretends to be mad | Σόλων καὶ ἡ Σαλαμίς | Plutarch, Life of Solon
The island of Salamis lies just off the coast of Athens. In the early 6th century BC, Athens and its neighbour Megara fought a long war over it, and the Athenians kept losing. At last, Plutarch says, they grew so tired of the war that they passed a law: anyone who ever again proposed fighting for Salamis would be put to death.

Solon, a wise young Athenian, thought this was shameful. He could not openly speak against the law, or he would be executed. So he pretended to have gone mad. His family spread the news that he had lost his mind. Meanwhile, he secretly wrote a poem about Salamis and learned it by heart.

One day, Solon rushed into the Agora wearing a little felt cap, as sick people did, climbed on to the herald’s stone and recited his poem to the crowd. It began: “I have come as a herald from lovely Salamis.” In the poem he said that he would rather be from some unknown little island than be an Athenian, if people said: “This is one of the Athenians who gave up Salamis.” The crowd was stirred. The law was cancelled, the Athenians went to war again, and Salamis was won. Solon later became the great lawgiver of Athens.

## histiaeus | History | The message on the slave’s head | Ἱστιαῖος | Herodotus, book 5
In about 499 BC, Histiaeus, the former ruler of the Greek city of Miletus, was living at the court of the Persian king Darius at Susa. Darius would not let him go home. Histiaeus wanted to send a secret message to his son-in-law Aristagoras, who now ruled Miletus, telling him to rebel against the Persians. But the roads were all guarded, and any letter might be found and read.

Histiaeus came up with an ingenious plan. He took his most trusted slave and shaved his head. Then he wrote the message on the slave’s bald scalp, or tattooed it there. He waited until the hair had grown back, hiding the message completely.

Then he sent the slave to Miletus, with only one instruction: when he arrived, he should ask Aristagoras to shave his head and look at it. The guards on the road searched the slave, but found nothing. In Miletus, Aristagoras shaved the slave’s head and read the message: “Revolt.” Aristagoras was already thinking of rebelling, and this decided him. The Ionian Greeks rose up against Persia. Herodotus says this revolt led in the end to the great Persian Wars against Greece.

## demaratus | History | The blank writing tablet | Δημάρατος καὶ ἡ δέλτος | Herodotus, book 7
Demaratus had once been a king of Sparta, but he had been forced out, and he went to live at the court of the Persian kings. In about 481 BC, he learned that King Xerxes was preparing a vast army to invade Greece. Herodotus says that Demaratus decided to warn the Spartans, though some people thought he did it to gloat rather than out of loyalty.

The danger was that his message would be discovered on the way. In those days, people wrote on wooden tablets covered with a layer of wax, scratching the letters into the wax with a pointed stick. Demaratus took a folding tablet and scraped off all the wax. Then he wrote his message directly on the wood underneath, and covered it with fresh wax again, so that it looked like a blank tablet. He sent it to Sparta, and the guards on the roads let it through.

When it arrived, the Spartans were puzzled. Why would anyone send them a blank tablet? Nobody could understand it. Then, Herodotus says, Gorgo, the daughter of King Cleomenes and wife of King Leonidas, worked it out. She told them to scrape off the wax, and they would find writing on the wood. They did so, read the warning, and passed it on to the other Greeks.

## laurium | History | The silver of Laurium | τὸ ἀργύριον τοῦ Λαυρίου | Herodotus, book 7; Aristotle, Constitution of the Athenians
In 483 BC, miners at Laurium, in the south of Attica, struck a huge new vein of silver. Suddenly Athens was rich. Many people thought the silver should be shared out among the citizens, so that each one would receive ten drachmas.

But Themistocles, a clever and far-sighted Athenian politician, had a different idea. He persuaded the Assembly to use the money to build a fleet of two hundred warships, triremes. He told the Athenians that the ships were for their war against the nearby island of Aegina, but he was really thinking of a much more dangerous enemy: Persia. The Persians had been defeated at Marathon in 490 BC, but Themistocles was sure they would be back.

He was right. In 480 BC, the Persian king Xerxes invaded Greece with an enormous army and navy. Athens’ new fleet saved Greece at the battle of Salamis. Herodotus says that the war against Aegina saved Greece, by forcing Athens to become a sea power. Later, the silver of Laurium paid for many of Athens’ great buildings, and was made into the famous Athenian coins with an owl on them. The ancient mine shafts and galleries can still be seen at Laurium today.

## xerxes-hellespont | History | Xerxes whips the sea | Ξέρξης καὶ ὁ Ἑλλήσποντος | Herodotus, book 7
In 480 BC, the Persian king Xerxes set out to conquer Greece with the largest army the world had ever seen. To get his army from Asia to Europe, he had to cross the Hellespont, the narrow strip of sea that separates the two continents. Xerxes ordered his engineers to build two bridges across it, made of ships tied together side by side, with planks laid across them.

But as soon as the bridges were finished, a violent storm blew up and smashed them to pieces. Xerxes was furious. Herodotus says that he ordered the sea to be given three hundred lashes with a whip, and a pair of iron shackles to be thrown into it. He even sent men to brand it with hot irons. As they whipped the water, they had to shout: “You bitter water, our master punishes you because you wronged him, though he had done you no wrong. King Xerxes will cross you, whether you like it or not!” He also had the engineers who built the bridges beheaded.

New engineers built stronger bridges, using hundreds of ships held in place by anchors and huge cables of flax and papyrus. Herodotus says the army took seven days and seven nights to cross, without a break, while soldiers whipped them on. The Greeks thought Xerxes’ treatment of the sea showed his pride and arrogance, which the gods would punish.

## skyllis | History | Scyllis the diver | Σκυλλίας | Herodotus, book 8; Pausanias, book 10
Before the great sea battles of 480 BC, the Persian fleet was anchored off the coast of Greece. Among the Persian forces was a Greek from the town of Scione, a famous diver called Scyllis. Herodotus says he was the best diver of his day. When some Persian ships had been wrecked in a storm, he had dived down and saved a great deal of treasure for the Persians, and kept a good deal for himself.

Scyllis wanted to desert the Persians and join the Greeks. Herodotus heard a story that he dived into the sea at a place called Aphetae, and swam under water without coming up once, all the way to the Greek fleet at Artemisium, about 80 stades, or around 15 kilometres. Herodotus himself says he did not believe this, and thinks Scyllis probably came by boat. But either way, Scyllis told the Greeks all about the Persian fleet and their plans.

A later writer, Pausanias, tells another story. Scyllis and his daughter Hydna, whom he had taught to dive, swam out during a storm and cut the anchor cables of the Persian ships, so that they drifted and were wrecked. The Greeks were so grateful that they put up statues of father and daughter at Delphi.

## pausanias-meal | History | The two dinners | τὰ δύο δεῖπνα | Herodotus, book 9
In 479 BC, at the battle of Plataea, the Greeks defeated the Persian army that Xerxes had left behind in Greece. The Persian general, Mardonius, was killed, and the Greeks captured his camp, which was full of treasure: gold and silver cups and bowls, beautiful furniture and fine clothes.

The Greek army was commanded by the Spartan general Pausanias. Herodotus tells a story about what he did when he saw the luxurious tent where Xerxes had stayed, which was full of gold and silver furniture and embroidered hangings. Pausanias ordered Mardonius’ cooks to prepare a dinner just as they would have done for Mardonius. They laid out a magnificent feast on gold and silver tables, with rich food and fine couches. Then he told his own servants to prepare an ordinary Spartan dinner.

Pausanias laughed when he saw the difference between the two meals. He called the other Greek generals to come and see. Pointing at the two dinners, he said: “Men of Greece, I have brought you here to show you how foolish the Persian leader was. He had food like this every day, and yet he came all this way to rob us of our poor food!”

## aristides-ostrakon | History | Aristides and the ostrakon | Ἀριστείδης καὶ τὸ ὄστρακον | Plutarch, Life of Aristides
In Athens, citizens had a strange way of getting rid of a politician they thought had become too powerful. Once a year, they could hold an ostracism. Each citizen scratched the name of the man he wanted to send away on a broken piece of pottery, called an ostrakon. If there were enough votes, the man with the most votes had to leave Athens for ten years. He did not lose his property, and he could come back afterwards.

Aristides was famous for being so honest and fair that he was nicknamed “the Just”. In 482 BC, he and his rival Themistocles disagreed bitterly, and the Athenians held an ostracism to decide between them. Plutarch tells a story about the voting.

A farmer who could not write came up to Aristides, not recognising him, and handed him his ostrakon. He asked him to write “Aristides” on it. Surprised, Aristides asked whether Aristides had ever done him any harm. “No,” said the man. “I don’t even know him. I’m just tired of hearing him called ‘the Just’ everywhere.” Aristides said nothing, wrote his own name on the ostrakon, and handed it back. Aristides was ostracised, but he was called back two years later to help fight the Persians. Thousands of ostraka have been found in Athens, including some with Themistocles’ and Aristides’ names.

## pericles-funeral | History | Pericles’ funeral speech | ὁ ἐπιτάφιος λόγος | Thucydides, book 2
Every year during a war, the Athenians held a public funeral for the citizens who had died fighting for the city. The bones of the dead were brought into the city in coffins of cypress wood, one for each tribe, with one empty coffin for those whose bodies could not be found. A leading citizen was chosen to make a speech in their honour.

In the winter of 431 BC, after the first year of the Peloponnesian War against Sparta, the speaker chosen was Pericles, the most powerful man in Athens. The historian Thucydides wrote a version of his speech, which became one of the most famous speeches in history.

Pericles spoke less about the dead men than about the city they had died for. He praised the democracy of Athens, where power was in the hands of the many, not the few, and where everyone was equal before the law. He said that in Athens a poor man could serve his city, that the Athenians loved beauty without extravagance and wisdom without softness, and that the whole city was “an education to Greece”. The dead, he said, had given their lives for a city worth dying for. People have quoted from this speech ever since, when they want to explain what democracy means.

## plague-athens | History | The plague of Athens | ὁ λοιμός | Thucydides, book 2
In 430 BC, during the war against Sparta, all the people of the countryside of Attica crowded inside the walls of Athens for safety, while the Spartan army destroyed their farms outside. Athens was terribly overcrowded. Then a disease broke out. It had begun in Ethiopia, Thucydides says, and spread through Egypt and Persia before arriving at the port of Athens, Piraeus.

The historian Thucydides caught the disease himself and recovered. He described it in great detail, so that if it ever happened again, people would recognise it. Victims had burning fevers, red eyes, a rash and a terrible thirst; some threw themselves into water tanks to cool down. Doctors could do nothing, and many of them caught it and died. Thucydides noticed that people who had recovered did not catch it a second time, and so were able to look after the sick.

The plague killed perhaps a quarter or even a third of the people of Athens, including the great leader Pericles in 429 BC. Thucydides describes how people lost hope and stopped respecting the laws and the gods, because they thought they might die tomorrow. Even today, doctors and scientists argue about what the disease actually was. Recently, scientists studying bones from a mass grave in Athens have suggested it may have been a form of typhoid fever.

## mytilene | History | The race to save Mytilene | ἡ Μυτιλήνη | Thucydides, book 3
In 428 BC, during the war with Sparta, the city of Mytilene on the island of Lesbos rebelled against Athens, its ally. The Athenians crushed the revolt. They were so angry that the Assembly voted to put to death all the men of Mytilene, not just the leaders of the revolt, and to sell all the women and children as slaves. A trireme was sent off at once to carry the order to the Athenian general on Lesbos.

The next day, many Athenians felt that their decision had been cruel and unfair, as most of the people of Mytilene had not wanted to rebel. The Assembly met again. A politician called Cleon argued fiercely that they should stick to their decision, to frighten other allies. But another speaker, Diodotus, argued that mercy would be wiser: if rebels knew they would die anyway, they would fight to the end. The Assembly voted, narrowly, to change its mind.

But the first ship had a day’s start. A second trireme was sent off at once. The envoys from Mytilene promised the crew a big reward if they got there in time. The rowers ate barley mixed with wine and oil as they rowed, and took turns to sleep, rowing without stopping. The first ship, carrying such a terrible message, had gone slowly. Thucydides says that the second ship arrived just as the general had read the first order and was about to carry it out. Mytilene had been saved by the narrowest of margins.

## sphacteria | History | The Spartans surrender at Sphacteria | Σφακτηρία | Thucydides, book 4
Everyone in Greece knew that Spartans never surrendered. At Thermopylae, the three hundred had fought to the last man. Spartan mothers were said to tell their sons to come home with their shield or on it. So what happened at Sphacteria in 425 BC shocked the whole Greek world.

The Athenians had built a fort at Pylos, on the coast of Spartan territory. To attack it, the Spartans landed 420 soldiers on the small island of Sphacteria, just offshore. But the Athenian fleet then cut them off. For over two months, the Spartans on the island were trapped, kept alive by helots who swam across with food, pulling skins full of poppy seed mixed with honey behind them.

At last the Athenians landed on the island with a much larger force, including many lightly armed soldiers with bows, slings and javelins. They did not fight the Spartans hand to hand, but surrounded them, and kept shooting from a distance, while dust and ash from burned undergrowth blinded the Spartans. Driven to the end of the island and surrounded, the 292 surviving Spartans laid down their weapons and surrendered. Thucydides says that nothing in the war surprised the Greeks more. When an Athenian later mocked one of the prisoners, asking whether the Spartans who died had been the brave ones, he replied that an arrow would be worth a lot if it could tell brave men from cowards.

## herms | History | The mutilation of the Herms | οἱ Ἑρμαῖ | Thucydides, book 6
All over Athens, at the doors of houses and temples and at crossroads, stood stone pillars called herms. Each had the carved head of the god Hermes on top, and they were thought to bring good luck and protect the household.

In 415 BC, Athens was about to send a huge fleet to attack Sicily. It was led by three generals, one of them the brilliant and popular young Alcibiades. But one morning, shortly before the fleet set sail, the Athenians woke up to find that almost all the herms in the city had been smashed in a single night, their faces broken. Nobody knew who had done it.

The city was in uproar. People thought it was a terrible omen for the expedition, and perhaps part of a plot to overthrow the democracy. Rewards were offered for information. Alcibiades’ enemies accused him of being involved, and of making fun of the sacred Mysteries of Eleusis at private parties. He asked to be put on trial straight away, but the fleet sailed with him on board. Soon afterwards, a ship was sent to bring him home for trial. Instead, Alcibiades escaped and fled to Sparta, where he helped the enemy. The expedition to Sicily ended in disaster for Athens, and we still do not know for certain who broke the herms.

## kyniska | History | Kyniska, the first woman Olympic champion | Κυνίσκα | Pausanias, books 3 and 6; the Kyniska inscription
Women were not allowed to compete in the Olympic Games, and married women were not even allowed to watch. But there was one way a woman could win. In the chariot race, the prize did not go to the charioteer who drove the horses, but to the owner of the horses and chariot.

Kyniska was a Spartan princess, the daughter of one king and the sister of another, King Agesilaus. She was rich, and she was passionate about horses. She bred and trained her own team of horses, and entered them in the four-horse chariot race at Olympia. In 396 BC, her team won, and she won again in 392 BC. She was the first woman ever to be an Olympic champion.

Kyniska was very proud of her victories. She set up a bronze statue at Olympia of herself with a chariot, horses and charioteer. Part of the stone base has been found, with a poem inscribed on it: “Kings of Sparta were my fathers and brothers. I, Kyniska, winning with a chariot of swift-footed horses, set up this statue. I say that I am the only woman in all Greece to have won this crown.” After her, Pausanias says, other women, especially from Macedonia, also won Olympic victories in the horse races.

## porus | History | Alexander and King Porus | Ἀλέξανδρος καὶ Πῶρος | Arrian, Anabasis, book 5; Plutarch, Life of Alexander
In 326 BC, Alexander the Great and his army reached the River Hydaspes, in what is now Pakistan. On the other side waited King Porus, an Indian king, with a large army and about two hundred war elephants. Porus himself was said to be a giant of a man, riding the largest elephant.

The river was deep and swollen with rain, and Porus guarded the crossing. For many nights Alexander made noise and moved his troops up and down the bank, as if about to cross, until Porus stopped taking the alarms seriously. Then one stormy night, Alexander secretly crossed the river further upstream. In the fierce battle that followed, the Macedonian soldiers attacked the elephants with long spears and axes, and the panicking animals trampled friend and foe alike. Porus fought bravely to the end, even though he was wounded.

At last Porus was captured and brought before Alexander. Alexander, admiring his courage, asked him how he wished to be treated. “Like a king,” said Porus. Alexander asked if there was anything else. Porus said that everything was included in that one request. Alexander was so impressed that he gave Porus his kingdom back, and added more land to it. Porus became his loyal ally. Alexander’s famous horse, Bucephalas, died after this battle.

## alexander-water | History | Alexander pours away the water | Ἀλέξανδρος καὶ τὸ ὕδωρ | Arrian, Anabasis, book 6
On the way back from India, in 325 BC, Alexander the Great decided to march his army through the Gedrosian desert, in what is now southern Pakistan and Iran. It was a terrible mistake. The heat was scorching, there was almost no water, and many soldiers, animals and camp followers died of thirst and exhaustion.

Arrian tells a story of this march. Alexander was marching on foot at the head of his army, suffering just like his men, though he was dreadfully thirsty. Some of his light-armed soldiers went searching for water, and found a little trickle in a shallow stream bed. With great difficulty, they scooped up a small amount in a helmet, and hurried back to bring it to Alexander, as if it were a precious gift.

Alexander thanked them for it. Then, in full view of the whole army, he poured it out on the ground. He would not drink when his men could not. Arrian says that the whole army was so encouraged by this action that it was as if every man had had a drink. Arrian admits that some say this happened elsewhere, in another part of the journey, but he says that it was one of Alexander’s finest deeds, showing his self-control and his good leadership.

## pheidias-shield | History | Pheidias and the shield of Athena | Φειδίας | Plutarch, Life of Pericles
Pheidias was the greatest sculptor of ancient Athens, and a close friend of Pericles. When the Parthenon was built, Pheidias was in charge of its decoration, and he made the enormous statue of Athena that stood inside it, about 12 metres high. Her skin was made of ivory and her clothes of pure gold.

Pericles had many enemies, and they attacked his friends to get at him. Plutarch says that one of Pheidias’ assistants accused him of stealing some of the gold meant for the statue. But Pericles had foreseen this. On his advice, Pheidias had made the gold robes in removable sections. They were taken off the statue and weighed, and it was proved that none of the gold was missing.

Then Pheidias’ enemies tried another accusation. On the outside of Athena’s great shield, Pheidias had carved a battle between the Greeks and the Amazons. Among the figures, his enemies said, he had put a portrait of himself, as a bald old man lifting a stone, and a fine portrait of Pericles fighting an Amazon, with his hand held up in front of his face to hide it a little. To put the faces of real people on a statue of a goddess seemed disrespectful. Plutarch says Pheidias was thrown into prison and died there, but other ancient writers say that he went to Olympia, where he made the huge gold and ivory statue of Zeus, one of the Seven Wonders of the World.

## euclid | History | “There is no royal road to geometry” | Εὐκλείδης | Proclus, Commentary on Euclid; Stobaeus
Euclid lived in Alexandria, in Egypt, in about 300 BC. He wrote the Elements, a book in thirteen parts that brought together all the mathematics the Greeks knew about geometry and numbers. He started from a few simple definitions and rules, and step by step proved hundreds of new facts from them. The Elements was used to teach mathematics for more than two thousand years, and some say it has been printed more often than any other book except the Bible.

We know very little about Euclid’s life, but two stories are told about him. The first, told by a later writer, Proclus, is about King Ptolemy I of Egypt. The king was trying to learn geometry, and found the Elements long and difficult. He asked Euclid whether there was a quicker, easier way to learn it. Euclid replied: “There is no royal road to geometry.” In other words, even a king must work hard to learn.

The second story is about one of Euclid’s students. When he had learned the first proof, he asked Euclid: “But what will I gain from learning these things?” Euclid called his slave and said: “Give him a coin, since he must make a profit from what he learns.” Euclid thought that knowledge was worth having for its own sake.

## eratosthenes | History | Measuring the Earth | Ἐρατοσθένης | Cleomedes, On the Heavens
Eratosthenes was the head of the great Library of Alexandria, in about 240 BC. He was interested in everything: geography, mathematics, astronomy, poetry and history. He was so good at so many things, but not the very best at any of them, that his friends nicknamed him “Beta”, the second letter of the alphabet.

Eratosthenes heard that in the town of Syene (modern Aswan), far to the south in Egypt, on midsummer’s day at noon, the sun shone straight down to the bottom of a deep well, and upright posts cast no shadow at all. The sun was directly overhead. But in Alexandria, on the same day at the same time, he noticed that an upright pole did cast a short shadow. He measured the angle of the shadow, and found it was about one fiftieth of a full circle.

Eratosthenes realised that this was because the Earth is round. If the angle was one fiftieth of a circle, then the distance from Alexandria to Syene must be one fiftieth of the distance all the way round the Earth. People who walked between the towns reckoned the distance at about 5,000 stades. So the circumference of the Earth must be about 250,000 stades. Scholars still argue about exactly how long his stade was, but his answer was remarkably close to the real figure of about 40,000 kilometres.

## pythagoras-hammers | Legend | Pythagoras and the hammers | Πυθαγόρας καὶ αἱ σφῦραι | Nicomachus, Handbook of Harmonics
Pythagoras lived in the 6th century BC, and his followers believed that numbers were the key to understanding the whole universe. A later writer, Nicomachus, tells a famous story about how Pythagoras discovered that music, too, was based on numbers.

One day, Pythagoras was walking past a blacksmith’s workshop. He heard the hammers beating on the anvil, and noticed that some of the sounds rang together pleasantly, while others clashed. Curious, he went inside to find out why. He found that the sound did not depend on the strength of the blacksmiths, but on the weight of the hammers. He weighed them. One hammer weighed twice as much as another, and they rang out an octave apart. Others, whose weights were in the ratio of 3 to 2, or 4 to 3, also made pleasing sounds together.

Pythagoras went home and did experiments with strings of different lengths, and with weights hung on strings. He discovered that the notes that sound good together have lengths in simple whole-number ratios. Modern scientists point out that the story cannot be quite true, because hammers of different weights do not ring at notes in those simple ratios. But the discovery about strings is real, and the Pythagoreans built their idea of the “music of the spheres” on it.

## alexandria-books | History | How the Library of Alexandria got its books | ἡ βιβλιοθήκη τῆς Ἀλεξανδρείας | Galen, Commentary on Hippocrates’ Epidemics
The kings of Egypt who ruled from Alexandria, the Ptolemies, wanted their great Library to own a copy of every book ever written in Greek. It may eventually have held hundreds of thousands of scrolls. But in those days, every book had to be copied out by hand. How could they collect so many?

The doctor Galen tells two stories. The first is that King Ptolemy III gave orders that every ship that came into the harbour at Alexandria should be searched for books. Any books found on board were taken to the Library and copied. Then the library kept the original scrolls, and gave the owners the new copies. The books taken from ships were labelled “from the ships”.

The second story is even cheekier. Ptolemy III wanted the official copies of the plays of the great Athenian playwrights Aeschylus, Sophocles and Euripides, which were kept in Athens. He asked to borrow them so that they could be copied, and he left a deposit of fifteen talents of silver, an enormous sum, to guarantee that he would give them back. But when the scrolls arrived, he kept the originals, sent back beautiful new copies, and told the Athenians they could keep the silver. The Athenians had to accept.

## pharos | History | The Lighthouse of Alexandria | ὁ Φάρος | Strabo, book 17; Lucian, How to Write History
On the island of Pharos, at the entrance to the harbour of Alexandria, stood one of the Seven Wonders of the Ancient World: a huge lighthouse, built in the early 3rd century BC under the first Ptolemies. It was probably over 100 metres tall, built in three stages, and at night a great fire burned at the top to guide ships safely past the dangerous rocks and sandbanks. It was so famous that the word “pharos” came to mean “lighthouse” in Greek, Latin and many other languages.

The lighthouse was designed by an architect called Sostratus of Cnidus. The writer Lucian tells a story about him. The king wanted only his own name to be carved on the lighthouse. But Sostratus wanted to be remembered too.

So Sostratus carved his own name into the stone of the building: “Sostratus, son of Dexiphanes, of Cnidus, to the Saviour Gods, for the sake of those who sail the sea.” Then he covered it with a layer of plaster, and on the plaster he wrote the king’s name. In time, the plaster weathered and fell away, and the king’s name disappeared with it, leaving Sostratus’ name for everyone to see. The lighthouse stood for more than 1,500 years, until it was finally destroyed by earthquakes. Divers have found huge blocks and statues from it in the harbour.

## colossus | History | The Colossus of Rhodes | ὁ Κολοσσὸς τῆς Ῥόδου | Pliny the Elder, Natural History, book 34; Diodorus Siculus
In 305 BC, the island of Rhodes was besieged by Demetrius, a Macedonian king whose nickname was Poliorcetes, “the Besieger”. He attacked the city with enormous siege machines, including a giant tower called the Helepolis, “the city-taker”, nine storeys high, covered in iron plates and pushed by hundreds of men. But the Rhodians defended their city bravely for a whole year, and in the end Demetrius gave up and sailed away.

He left behind his siege engines. The Rhodians sold them, and used the money to build a statue to give thanks to their protector, Helios, the sun god. The sculptor Chares of Lindos took twelve years to make it. It was a gigantic bronze figure, about 33 metres high, roughly the height of the Statue of Liberty from its feet to its crown. It became one of the Seven Wonders of the Ancient World. Pictures often show it standing with its legs astride the harbour entrance, but that is very unlikely: it probably stood on land, near the harbour.

Only about 54 years after it was finished, an earthquake struck Rhodes and the Colossus snapped at the knees and fell. Pliny the Elder says that even lying on the ground it was a wonder: few people could get their arms round its thumb, and its broken limbs were like caves, with great rocks inside that had been used to weigh it down. Today, a very large statue or anything enormous can be called “colossal”.

## archimedes-lever | History | “Give me a place to stand” | Ἀρχιμήδης καὶ ὁ μοχλός | Plutarch, Life of Marcellus; Pappus
Archimedes of Syracuse, the great mathematician and inventor, studied how levers and pulleys work. He discovered that with a long enough lever, a small force could move an enormous weight. He was so excited by this that, according to later writers, he declared: “Give me a place to stand, and I will move the Earth.”

King Hiero of Syracuse, his friend and relative, was amazed by this boast, and asked him to prove it by moving something really heavy. Plutarch says that Archimedes chose a large cargo ship from the royal fleet, which had been dragged up on to the shore with huge effort, by many men. He had it loaded with passengers and its usual cargo.

Archimedes sat down at a distance from the ship. He had set up a system of pulleys, a compound pulley. Then, quietly, without any great effort, he pulled the end of the rope with his hand, and the ship glided smoothly and evenly towards him, as if it were moving through the sea. Hiero was so impressed that he asked Archimedes to design machines for the defence of the city. Many years later, those machines held off the Roman army for two years.

## cleopatra-pearl | Legend | Cleopatra’s pearl | ὁ μαργαρίτης τῆς Κλεοπάτρας | Pliny the Elder, Natural History, book 9
Cleopatra VII, the last queen of Egypt, and the Roman general Mark Antony loved to impress each other with luxurious dinners. Pliny the Elder tells a story about a bet between them.

Antony boasted about the splendid feasts he gave. Cleopatra laughed, and said that she could spend ten million sesterces, a vast fortune, on a single dinner. Antony did not believe it was possible, and they made a bet. The next day, Cleopatra served Antony a dinner that was magnificent, but no more than usual. Antony laughed and asked how much it had cost.

Then Cleopatra ordered the second course. Her servants placed in front of her a single cup of strong vinegar. She was wearing two enormous pearls as earrings, the largest in the world, worth ten million sesterces each. She took one off, dropped it into the vinegar, waited for it to dissolve, and drank it. The judge of the bet stopped her before she could do the same with the second pearl, and declared that Antony had lost. Scientists have tested the story: a pearl will dissolve in vinegar, but only slowly, so Cleopatra may have crushed it first, or simply swallowed it. Pliny says that the other pearl was later cut in two and made into earrings for the statue of Venus in the Pantheon in Rome.

## antikythera | History | The Antikythera mechanism | ὁ μηχανισμὸς τῶν Ἀντικυθήρων | Archaeology
In 1900, a group of sponge divers from the island of Symi were sheltering from a storm near the small Greek island of Antikythera. When they dived down, they found an ancient shipwreck on the sea bed, about 45 metres down, full of bronze and marble statues, glassware, pottery and coins. The ship had sunk in the 1st century BC, probably carrying treasures from Greece to Rome.

Among the finds was a shapeless lump of corroded bronze and wood, which nobody took much notice of at first. But in 1902 an archaeologist saw that it contained a gearwheel. Over the following century, scientists studied it with X-rays and, more recently, with powerful 3D scans. They discovered that it was a mechanism with at least thirty interlocking bronze gearwheels, and tiny Greek writing engraved all over it.

The Antikythera mechanism was a kind of ancient computer. By turning a handle, the user could see the positions of the sun and moon, the phase of the moon, the dates of eclipses, and probably the movements of the planets. It even showed the four-yearly cycle of the Olympic Games. Nothing as complicated was made again for more than a thousand years. You can see it in the National Archaeological Museum in Athens.

## pytheas | History | Pytheas sails to Britain | Πυθέας | Strabo; Pliny the Elder; Diodorus Siculus
In about 325 BC, a Greek explorer called Pytheas set out from his home town, Massalia (modern Marseille), on an amazing voyage. He sailed through the Strait of Gibraltar, out of the Mediterranean, and northwards up the Atlantic coast of Europe, into seas that no Greek had ever described before.

Pytheas reached Britain, which he called Prettanike, and he seems to have sailed or travelled all round it. He described the Britons growing grain, which they stored in covered barns because there was so little sunshine, and visiting the tin mines of Cornwall. He was one of the first people to notice that the tides were caused by the moon. He also measured the position of the sun to work out how far north he had come.

Pytheas also wrote about a land called Thule, six days’ sail north of Britain, where in summer the sun hardly set, and beyond it a strange sea that was like a mixture of sea, air and jelly, through which ships could not sail. Nobody knows where Thule was: perhaps Iceland or Norway. His book, On the Ocean, is lost, and we know it only from later writers. Some of them, like Strabo, thought he was a liar, but many of his observations have turned out to be true.

## lycurgus-dogs | Legend | Lycurgus and the two puppies | Λυκοῦργος καὶ οἱ σκύλακες | Plutarch, Sayings of Spartans
Lycurgus was the legendary lawgiver of Sparta. He believed that what made people good was not their birth, but their training. Plutarch tells a story of how he proved this to the Spartans.

Lycurgus took two puppies from the same litter, with the same mother and father. He brought them up in completely different ways. One he kept at home, and let it lie around and eat tasty scraps from the kitchen. The other he trained to hunt, taking it out every day to chase hares in the hills.

Then he called the Spartans to a meeting. He set down a dish of tasty food in front of them, and at the same time let a hare go. He then released both dogs. The dog that had been trained to hunt ignored the food and chased after the hare. The lazy dog went straight for the dish. “You see, Spartans,” said Lycurgus, “these two dogs are brothers. But because they were brought up differently, one is greedy and the other a hunter. In the same way, it is training, not birth, that makes people brave and good.”

## draco-cloaks | Legend | How Draco died | ὁ θάνατος τοῦ Δράκοντος | the Suda (a Byzantine encyclopaedia)
Draco was the first person to write down the laws of Athens, in about 621 BC. His laws were very harsh. Even small crimes were punished by death, and a later Athenian said his laws were written not in ink, but in blood. That is why we still call harsh rules “draconian”.

But a very strange story is told about Draco’s death. It comes from the Suda, a Byzantine encyclopaedia written about 1,500 years later, so it may well not be true. Draco, it says, was a popular man, and one day he went to the theatre on the island of Aegina.

When Draco appeared, the audience greeted him with enthusiasm. In those days, one way of showing admiration was to throw your hat, cloak or tunic at the person you were cheering. So many people threw their cloaks at Draco, all at once, that he was buried under them, and was smothered to death. He was buried in the theatre. Historians do not believe this story, but it is certainly one of the oddest deaths in Greek history.

## epaminondas | History | “Is my shield safe?” | Ἐπαμεινώνδας | Diodorus Siculus, book 15; Cornelius Nepos, Epaminondas
Epaminondas was the greatest general of Thebes. At the battle of Leuctra in 371 BC, he used a new tactic, making one wing of his army fifty men deep, and smashed the Spartan army, which had seemed unbeatable for centuries. Afterwards he marched into the Spartans’ own land and freed the Messenians, whom the Spartans had ruled as slaves for hundreds of years.

In 362 BC, Epaminondas led his army against the Spartans and their allies at Mantinea. Thebes was winning, but in the thick of the fighting, Epaminondas was struck in the chest by a spear, and its iron point broke off inside him. He was carried to his tent. The doctors said that as soon as the spearhead was pulled out, he would die.

Epaminondas first asked his shield-bearer: “Is my shield safe?” To lose one’s shield was a great disgrace for a Greek soldier. When he was shown his shield, he asked who had won the battle. Told that Thebes had won, he said, “Then it is time to die,” and ordered the spearhead to be pulled out. His friends wept that he would die without children to carry on his name. Diodorus says that he replied that he was leaving behind two daughters: his two great victories, Leuctra and Mantinea. Without him, the power of Thebes soon faded.

## pelopidas | History | The plot of the women’s dresses | Πελοπίδας | Xenophon, Hellenica, book 5; Plutarch, Life of Pelopidas
In 382 BC, a Spartan army seized the citadel of Thebes, and put a small group of Thebans who supported Sparta in charge of the city. Many patriotic Thebans fled into exile in Athens. Among them was a bold young man called Pelopidas. Three years later, in the winter of 379 BC, he and his friends made a daring plan to free their city.

Pelopidas and a few companions crept back into Thebes disguised as farmers coming home from the fields, and hid in a friend’s house. One of their friends inside the city, Phillidas, was secretary to the rulers. He invited the rulers to a dinner party, promising that some beautiful, high-born women would join them later. During the dinner, a messenger brought one of the rulers a letter revealing the plot. But he pushed it under his cushion, saying: “Serious business tomorrow.” This became a Greek proverb.

When the rulers had drunk plenty of wine, they called for the women. In came the plotters, dressed in women’s clothes and wearing veils, with garlands on their heads. As soon as they sat down beside the rulers, they threw off their veils, drew daggers and killed them. Then they freed the political prisoners and called the citizens to arms. The Spartans in the citadel surrendered and left. Thebes was free, and in the following years it became the most powerful city in Greece.

## titans-war | Myth | The war of the gods and Titans | Τιτανομαχία | Hesiod, Theogony
When Zeus was grown up, he made his father Kronos cough up the brothers and sisters he had swallowed: Hestia, Demeter, Hera, Hades and Poseidon. Together they went to war against Kronos and the other Titans, the old gods who ruled the world.

The war lasted ten years, with the young gods fighting from Mount Olympus and the Titans from Mount Othrys. Neither side could win. Then Zeus went down into Tartarus, the deep pit under the earth, and freed the prisoners Kronos had locked there: the one-eyed Cyclopes and the Hundred-Handers, monstrous giants with a hundred arms and fifty heads each.

To thank him, the Cyclopes forged Zeus his thunderbolt, gave Poseidon his trident, and gave Hades a helmet that made him invisible. Zeus hurled his thunderbolts until the forests blazed and the sea boiled, while the Hundred-Handers threw three hundred rocks at a time. The Titans were beaten and locked away in Tartarus, and the Titan Atlas was made to hold up the sky. Then Zeus, Poseidon and Hades drew lots: Zeus won the sky, Poseidon the sea and Hades the Underworld.

## typhon | Myth | Zeus and the monster Typhon | Τυφῶν | Hesiod, Theogony; Apollodorus
After the Titans were defeated, Gaia, the Earth, was angry with Zeus. She gave birth to one last and most terrible monster: Typhon. He was taller than the mountains, and his head brushed the stars. From his shoulders grew a hundred snakes’ heads, with flickering black tongues and eyes that flashed fire, and he roared like a bull, a lion and a pack of dogs.

When Typhon attacked Olympus, a later story says, the gods were so frightened that they fled to Egypt and disguised themselves as animals. Only Zeus stood firm. In the first fight, Typhon wrapped Zeus in his coils, cut the sinews from his hands and feet, and hid them in a cave. But clever Hermes stole them back and fitted them in place again.

Zeus returned in a chariot of winged horses, hurling thunderbolts. The battle shook the earth and boiled the sea. At last Zeus threw Mount Etna in Sicily on top of the monster. The Greeks said that when Etna erupts, it is Typhon still struggling underneath, breathing fire. Our word “typhoon” for a great storm may come partly from his name.

## mecone | Myth | Prometheus tricks Zeus | Προμηθεὺς ἐν Μηκώνῃ | Hesiod, Theogony
Long ago, gods and humans met at a place called Mecone to decide how people should share their sacrifices with the gods. Prometheus, the clever Titan who loved humans, was given the job of dividing up an ox.

Prometheus played a trick. In one pile he put all the good meat, and hid it inside the ox’s ugly stomach. In the other pile he put the bare bones, and covered them with shiny white fat so that they looked delicious. Then he asked Zeus to choose which pile the gods should have.

Zeus chose the bones wrapped in fat. Hesiod says Zeus saw the trick, but chose it anyway as an excuse to punish humans. That is why, ever since, the Greeks burned the bones and fat on the altar for the gods and ate the meat themselves. But Zeus was so angry that he took fire away from humans, and so Prometheus had to steal it back.

## demophon | Myth | Demeter and the baby in the fire | Δημήτηρ ἐν Ἐλευσῖνι | Homeric Hymn to Demeter
While Demeter was searching for her lost daughter Persephone, she disguised herself as an old woman and sat sadly by a well at Eleusis, near Athens. The daughters of the king came to fetch water, felt sorry for her, and took her home to be the nurse of their baby brother, Demophon.

Demeter loved the baby. Secretly she decided to make him immortal. By day she rubbed him with ambrosia, the food of the gods, and at night she hid him in the fire, like a log, to burn away his mortal part. The baby grew strong and beautiful, like a god.

But one night his mother crept in and saw her son lying in the flames. She screamed in terror. Demeter angrily snatched the baby out, set him on the ground, and revealed herself as a goddess, tall and shining. She told the people of Eleusis to build her a temple. There, every year, the Greeks held the Eleusinian Mysteries, secret ceremonies in honour of Demeter and Persephone.

## aphrodite-birth | Myth | The birth of Aphrodite | Ἀφροδίτης γένεσις | Hesiod, Theogony; Homeric Hymn to Aphrodite
The Greeks had two different stories about how Aphrodite, the goddess of love and beauty, was born. Homer says she was simply the daughter of Zeus and a goddess called Dione.

But Hesiod tells a stranger tale. He says she was born out of the white foam of the sea, which the Greeks called “aphros”, and that is how she got her name. She floated across the waves, and the soft west wind blew her first to the island of Kythera and then to Cyprus.

When she stepped ashore on Cyprus, grass and flowers sprang up under her feet. The Seasons dressed her in fine clothes and golden jewellery and led her to Olympus, where all the gods were amazed by her beauty. That is why she was often called “the Cyprian”. The Renaissance painter Botticelli painted her arriving on a giant scallop shell.

## hephaestus-net | Myth | Hephaestus and the golden net | Τὰ δεσμὰ Ἡφαίστου | Homer, Odyssey, book 8
Hephaestus, the lame blacksmith god, was married to Aphrodite, the most beautiful of the goddesses. But Aphrodite preferred Ares, the handsome god of war, and the two met secretly while Hephaestus was at work.

Helios, the sun god, who sees everything, told Hephaestus. So Hephaestus went to his forge and made a net of golden chains, as fine as cobwebs, so thin that not even the gods could see them, but unbreakable. He hung it secretly around his bed, then pretended to leave for the island of Lemnos.

When Ares and Aphrodite met, the invisible net fell on them and they could not move. Hephaestus came back and called all the gods to come and see. The gods stood in the doorway and roared with laughter, and Hermes joked that he would not mind being caught himself. In the Odyssey, this story is sung by a blind bard at a feast, and the listeners love it.

## dionysus-birth | Myth | The god born twice | Διονύσου γένεσις | Apollodorus; Euripides, Bacchae
Zeus loved Semele, a princess of Thebes. Hera was jealous, so she disguised herself as an old woman and whispered to Semele: “How do you know he’s really Zeus? Ask him to show himself to you as he really is.”

Semele asked Zeus to promise her anything she wished, and he swore by the River Styx, the most solemn oath a god can make. Then she asked to see him in his full glory. Zeus could not break his oath. He appeared with his lightning and thunder, and poor Semele, being mortal, was burned up by his brightness.

But Zeus saved her unborn baby. He sewed the child into his own thigh until it was ready to be born. So Dionysus was born twice, once from his mother and once from his father. He grew up to be the god of wine, theatre and wild celebration, and the only Olympian god with a mortal mother. Later he went down to the Underworld, brought Semele back and made her a goddess.

## pan-pipes | Myth | Pan and Syrinx | Πὰν καὶ Σύριγξ | Ovid, Metamorphoses, book 1; Longus
Pan was the god of shepherds and wild places. He had the legs and horns of a goat, and he loved to roam the mountains of Arcadia, chasing the nymphs.

One day he saw Syrinx, a nymph who followed the goddess Artemis and wanted nothing to do with love. Pan ran after her, but she fled until she came to a river and could go no further. She begged her sisters, the river nymphs, to help her.

Just as Pan reached out to grab her, he found he was holding not a nymph but a bundle of tall marsh reeds. He sighed, and his breath blew through the reeds and made a soft, sad sound. Pan cut the reeds into different lengths and fixed them together with wax. Ever since, the shepherd’s pan pipes have been called “syrinx” in Greek, after the nymph.

## tantalus | Myth | The punishment of Tantalus | Τάνταλος | Homer, Odyssey, book 11; Pindar
Tantalus was a son of Zeus and a rich king. The gods liked him so much that they invited him to dine with them on Olympus. But Tantalus abused their friendship. Some said he stole nectar and ambrosia to give to his friends, others that he told mortals the gods’ secrets, and others that he served the gods a dreadful meal to test them.

For his crimes he was given one of the most famous punishments in the Underworld. Odysseus saw him there, standing up to his chin in a pool of water, with branches of ripe pears, apples, figs and olives hanging just above his head.

Whenever Tantalus bent down to drink, the water drained away, leaving only black earth. Whenever he reached up for the fruit, the wind blew the branches up into the clouds. So he was always hungry and thirsty, with food and drink just out of reach. That is where our word “tantalise” comes from.

## ceryneian-hind | Myth | The Golden-Horned Deer | Ἡ Κερυνῖτις ἔλαφος | Apollodorus; Pindar
For his third labour, Heracles was ordered to bring back the Ceryneian hind, a deer with golden antlers and bronze hooves, which belonged to the goddess Artemis. Eurystheus hoped that Heracles would anger Artemis by hurting it.

The deer was so fast that it could outrun an arrow. Heracles did not want to harm it, so he simply followed it. He chased it for a whole year, across Greece and, some said, as far as the land of the Hyperboreans in the far north.

At last the deer grew tired and stopped to drink at a river in Arcadia. Heracles caught it, perhaps with a net, or with an arrow shot carefully between the bones of its legs so that no blood was spilt. On his way back he met Artemis and Apollo. Artemis was angry, but Heracles explained that he was only obeying orders, and she let him go with the deer.

## erymanthian-boar | Myth | The Erymanthian Boar | Ὁ Ἐρυμάνθιος κάπρος | Apollodorus; Diodorus
For his fourth labour, Heracles had to capture alive a huge wild boar that lived on Mount Erymanthus in Arcadia and terrified the countryside. On the way, he stopped to visit his friend Pholus, a centaur, who opened a jar of wine for him. The smell of the wine drew the other centaurs, who went wild and attacked. Heracles had to drive them off with his arrows.

Then Heracles went after the boar. He shouted loudly to drive it out of its thicket and chased it up the mountain into the deep snow. The boar floundered in the drifts and grew exhausted, and Heracles caught it in a net.

He carried the enormous boar on his shoulders all the way back to King Eurystheus. When Eurystheus saw it, he was so terrified that he jumped into a large bronze jar he had buried in the ground to hide in. Greek vase-painters loved this scene: Heracles holding the boar over the jar, and the king’s head and arms sticking out of the top.

## cretan-bull | Myth | The Cretan Bull | Ὁ Κρὴς ταῦρος | Apollodorus; Diodorus
King Minos of Crete once asked Poseidon to send him a bull from the sea, which he promised to sacrifice to the god. A magnificent white bull rose out of the waves. But Minos liked it so much that he kept it and sacrificed an ordinary bull instead.

Poseidon was furious. He made the bull go mad, and it rampaged across Crete, destroying crops and orchard walls. For his seventh labour, Heracles was sent to capture it.

Heracles sailed to Crete, wrestled the bull to the ground and brought it back to Greece, some say by riding on its back across the sea. Eurystheus wanted to sacrifice it to Hera, but Hera refused a gift that would bring glory to Heracles. So the bull was let go. It wandered across Greece and settled at Marathon, where it became the Marathonian Bull, and Theseus had to capture it later.

## mares-diomedes | Myth | The Mares of Diomedes | Αἱ ἵπποι τοῦ Διομήδους | Apollodorus; Euripides, Alcestis
King Diomedes of Thrace was a son of Ares, the god of war. He owned four wild mares, and he fed them on human flesh: any stranger who came to his kingdom was thrown to them. For his eighth labour, Heracles was sent to bring the mares back.

On the way, Heracles stopped at the palace of his friend King Admetus and found the household in mourning, because the queen, Alcestis, had just died. Heracles wrestled with Death himself and brought her back to life before continuing his journey.

In Thrace, Heracles overpowered the grooms and drove the mares down to the sea. When Diomedes chased after him with his soldiers, Heracles defeated him and fed the cruel king to his own horses. After that meal the mares became calm, and Heracles could lead them back to Eurystheus. Some said that the horses of Alexander the Great were descended from them.

## hippolyta-belt | Myth | The belt of the Amazon queen | Ὁ ζωστὴρ τῆς Ἱππολύτης | Apollodorus
The Amazons were a nation of women warriors who lived by the Black Sea. They rode horses, fought with bows and axes, and were as brave as any men. Their queen, Hippolyta, had a beautiful belt given to her by her father, Ares, the god of war.

Eurystheus’ daughter wanted that belt, so for his ninth labour Heracles had to fetch it. He sailed with a band of companions to the land of the Amazons. To his surprise, Hippolyta came to meet his ship in a friendly way and listened to him, and she agreed to give him the belt as a gift.

But Hera, who hated Heracles, could not allow such an easy success. She disguised herself as an Amazon and ran among the women, crying that the strangers were kidnapping their queen. The Amazons put on their armour and galloped to the ship. Heracles, thinking he had been tricked, fought them, and in the battle Hippolyta was killed. Heracles sailed away with the belt, but the story ends sadly.

## geryon-cattle | Myth | The cattle of Geryon | Αἱ βόες τοῦ Γηρυόνου | Hesiod, Theogony; Apollodorus
For his tenth labour, Heracles was sent to fetch the red cattle of Geryon, a monster with three bodies joined at the waist, who lived on the island of Erytheia in the far west, at the edge of the world. The cattle were guarded by a herdsman and a two-headed dog.

On his long journey across Libya, Heracles grew so hot that he aimed an arrow at the sun. Helios, the sun god, admired his boldness and lent him his golden cup, in which the sun sailed back each night across the ocean. Heracles sailed in it to Erytheia.

He killed the dog and the herdsman with his club and shot Geryon with an arrow. Then he drove the cattle all the way back through Spain, France and Italy to Greece, having many adventures on the way. To mark how far he had gone, he set up two great pillars at the straits between Spain and Africa. They are still called the Pillars of Heracles: the Rock of Gibraltar and a mountain in Morocco.

## antaeus | Myth | Heracles and Antaeus | Ἡρακλῆς καὶ Ἀνταῖος | Pindar; Apollodorus
Antaeus was a giant who lived in Libya. He was the son of Poseidon and Gaia, the Earth. He forced every traveller who passed by to wrestle with him, and he always won. He used the skulls of his victims to roof a temple to his father.

When Heracles passed through Libya, Antaeus challenged him too. Heracles threw him to the ground again and again, but every time Antaeus touched the earth he jumped up stronger than before. His mother, the Earth, was giving him new strength every time he touched her.

Heracles realised the secret. He seized Antaeus round the waist and lifted him high off the ground, holding him in the air so that he could not touch the earth. Without his mother’s help, the giant grew weaker and weaker, until Heracles crushed him in a bear hug. Artists, from Greek vase-painters to the painters and sculptors of the Renaissance, loved to show the two locked together in the air.

## theseus-ring | Myth | Theseus dives for the ring | Θησεὺς καὶ ὁ δακτύλιος | Bacchylides, Ode 17
Theseus sailed to Crete with the young Athenians who were to be fed to the Minotaur. On the voyage, King Minos, who was travelling with them, insulted one of the Athenian girls. Theseus angrily told him to stop, saying that he too was the son of a god: his father was Poseidon.

Minos laughed. He prayed to his own father, Zeus, who sent a flash of lightning. Then Minos took off a gold ring and threw it into the sea. “If you really are the son of Poseidon,” he said, “fetch it back.”

Theseus dived straight into the sea. Dolphins carried him down to the palace of Poseidon, where the sea goddess Amphitrite welcomed him, wrapped him in a purple cloak and gave him a crown of roses. Theseus rose to the surface beside the ship, completely dry, with the gold ring in his hand. The Athenians cheered, and Minos was silenced. The poet Bacchylides wrote a song about it for a choir to sing at a festival on the island of Delos.

## perseus-discus | Myth | The prophecy comes true | Περσεὺς καὶ ὁ δίσκος | Apollodorus; Pausanias
King Acrisius of Argos had been warned by an oracle that his daughter Danae’s son would one day kill him. That is why he locked Danae away, and later set her and the baby Perseus adrift at sea in a wooden chest.

Years later, when Perseus had killed Medusa and rescued Andromeda, he came back to Greece wanting to make peace with his grandfather. When Acrisius heard that Perseus was coming, he was terrified and fled to the town of Larissa in Thessaly.

As it happened, the king of Larissa was holding athletic games, and Perseus came to compete. He threw the discus, but the wind caught it, and it flew off course into the crowd. It struck an old man on the foot, and he died. The old man was Acrisius. The prophecy had come true, even though nobody had meant it to. Perseus was so ashamed that he would not take the throne of Argos, and swapped kingdoms with his cousin.

## jason-sandal | Myth | The man with one sandal | Ὁ μονοσάνδαλος | Pindar, Pythian 4; Apollodorus
Pelias had taken the throne of Iolcus from his brother, Jason’s father. An oracle warned Pelias to beware of a man wearing only one sandal. Jason was taken away as a baby to be brought up safely by Chiron the centaur.

When Jason was a young man, he set out for Iolcus to claim his throne. On the way he came to a river swollen with winter rain. An old woman was waiting on the bank, and Jason kindly carried her across on his back. In the torrent he lost one of his sandals. The old woman was really the goddess Hera, who became his protector from then on.

When Jason arrived in Iolcus, wearing just one sandal, Pelias was terrified. He agreed to give up the throne, but only if Jason brought him the Golden Fleece from the far end of the Black Sea, which seemed an impossible task. Pelias hoped Jason would never come back. So the voyage of the Argo began.

## iphigenia | Myth | Iphigenia at Aulis | Ἰφιγένεια ἐν Αὐλίδι | Euripides, Iphigenia at Aulis; Iphigenia among the Taurians
The Greek fleet gathered at Aulis, ready to sail for Troy. But the wind would not blow, and day after day the ships sat still. The prophet Calchas explained that the goddess Artemis was angry with King Agamemnon, the leader of the Greeks, because he had killed a deer sacred to her.

Calchas said that the only way to calm Artemis was for Agamemnon to sacrifice his own daughter, Iphigenia. Agamemnon was horrified, but the army was growing impatient. He sent for Iphigenia, pretending that she was to marry the hero Achilles.

When Iphigenia learned the truth, she was at first terrified, but then she bravely agreed to give her life for Greece. In some versions, at the last moment Artemis took pity on her and put a deer on the altar in her place, carrying Iphigenia away to be her priestess in the far-off land of the Taurians. Then the wind began to blow, and the fleet sailed for Troy.

## philoctetes | Myth | Philoctetes and the bow of Heracles | Φιλοκτήτης | Sophocles, Philoctetes; Homer, Iliad, book 2
Philoctetes had been a friend of Heracles. When Heracles was dying on his pyre, it was Philoctetes who lit the fire, and Heracles gave him his famous bow and arrows as a reward.

Philoctetes sailed with the Greeks to Troy. But on the way he was bitten on the foot by a snake. The wound would not heal, smelled terrible, and made him cry out in pain. The Greeks could not stand it, so on Odysseus’ advice they left him behind, alone, on the island of Lemnos. For ten years he lived there in a cave, shooting birds with his bow to survive.

Then the Greeks learned from a prophecy that Troy could not be taken without the bow of Heracles. Odysseus and the young Neoptolemus, Achilles’ son, sailed to Lemnos to fetch it. In Sophocles’ play, Neoptolemus is told to trick Philoctetes, but he cannot bring himself to lie. In the end Heracles himself appears and persuades Philoctetes to go. At Troy he was healed, and he shot Paris with one of his arrows.

## patroclus | Myth | Patroclus in Achilles’ armour | Πάτροκλος | Homer, Iliad, book 16
Achilles had refused to fight because of his quarrel with Agamemnon. Without him, the Greeks were losing badly. Hector and the Trojans had broken through the Greek wall and were setting fire to the ships.

Achilles’ closest friend, Patroclus, came to him in tears. If Achilles would not fight, he said, then let Patroclus wear his armour and lead out his soldiers, the Myrmidons. The Trojans would think Achilles had returned and would be frightened away. Achilles agreed, but warned him only to drive the Trojans from the ships, and not to chase them to the walls of Troy.

At first the plan worked brilliantly. The Trojans fled in panic. But Patroclus got carried away and chased them right up to the walls. There the god Apollo struck him and knocked off his helmet, and Hector killed him. When Achilles heard the news, his grief was terrible. He gave up his anger with Agamemnon and returned to the fighting to take revenge on Hector.

## diomedes-aphrodite | Myth | Diomedes wounds the gods | Διομήδης | Homer, Iliad, book 5
Diomedes was one of the bravest Greek heroes at Troy. One day the goddess Athena filled him with extra courage and strength, and lifted the mist from his eyes so that he could tell gods from men on the battlefield. She told him not to fight any god, except Aphrodite.

Diomedes charged through the Trojan ranks. When Aphrodite came down to rescue her son Aeneas from the fighting, Diomedes chased her and grazed her hand with his spear. Aphrodite shrieked, dropped Aeneas and fled to Olympus in Ares’ chariot, where her mother Dione comforted her and Zeus told her to leave war to others.

Later Athena herself rode beside Diomedes in his chariot, and he even wounded Ares, the god of war. Ares bellowed as loudly as nine or ten thousand men and rushed off to Olympus to complain to Zeus. But Zeus had little sympathy. He told Ares that he was the most hateful of all the gods, because he loved nothing but fighting.

## helen-wall | Myth | Helen on the walls of Troy | Ἑλένη ἐπὶ τῷ τείχει | Homer, Iliad, book 3
Early in the Iliad, Paris and Menelaus agree to fight a duel to settle the war. The armies sit down to watch, and the goddess Iris goes to fetch Helen, who is weaving a tapestry of the battles fought because of her.

Helen goes up to the tower above the Scaean Gate, where old King Priam sits with the elders of Troy. When they see her, the old men whisper that no one could blame the Trojans and Greeks for suffering so long for such a woman, but that it would be better if she went home.

Priam kindly calls Helen to sit beside him and says he does not blame her. Then he asks her to name the Greek heroes he can see on the plain below. Helen points out Agamemnon, tall and kingly; Odysseus, shorter but broader, whom Priam compares to a woolly ram leading the flock; and huge Ajax. She looks for her own brothers, Castor and Pollux, but cannot see them, not knowing that they are already dead and buried far away in Sparta.

## achilles-shield | Myth | The shield of Achilles | Ἡ ἀσπὶς τοῦ Ἀχιλλέως | Homer, Iliad, book 18
When Patroclus was killed wearing Achilles’ armour, Hector stripped it from his body. Achilles had nothing to fight in. So his mother, the sea goddess Thetis, went up to Olympus to ask Hephaestus, the blacksmith god, to make him new armour.

Hephaestus set to work at once. He threw bronze, tin, silver and gold into his furnaces, and his twenty bellows blew by themselves. He made a helmet, a breastplate, greaves for the legs and, best of all, a huge shield.

On it he made pictures of the whole world: the earth, the sky, the sea, the sun and the moon and the stars. There were two cities, one at peace with a wedding and a law court, one at war under siege. There were men ploughing, reaping and picking grapes, a herd of cattle attacked by lions, and young people dancing. Around the edge flowed the great river Ocean. Homer describes it in over 130 lines, and people have tried to draw it ever since.

## achilles-heel | Myth | Achilles’ heel | Ἡ πτέρνα τοῦ Ἀχιλλέως | Statius, Achilleid; Apollodorus
When Achilles was a baby, his mother, the sea goddess Thetis, wanted to make him immortal like herself. A famous version of the story, told by the Roman poet Statius, says she dipped him in the River Styx, whose waters could make a body impossible to wound.

She held him by the heel as she lowered him in. Every part of him the water touched became invulnerable, but the heel she was holding stayed dry, so it was the one place where Achilles could be hurt.

Achilles grew up to be the greatest warrior at Troy. But after he had killed Hector, Paris shot an arrow at him from the walls, and the god Apollo guided it to the one place he could be wounded: his heel. Achilles died from it. Today we say that a person’s weak point is their “Achilles heel”, and the tendon at the back of your ankle is called the Achilles tendon.

## cassandra | Myth | Cassandra, whom nobody believed | Κασσάνδρα | Aeschylus, Agamemnon; Apollodorus; Virgil, Aeneid, book 2
Cassandra was a princess of Troy, the daughter of King Priam. The god Apollo fell in love with her and gave her the gift of prophecy, so that she could see the future. But when Cassandra would not return his love, Apollo was angry.

A god could not take back a gift once given. So Apollo added a curse: Cassandra would always tell the truth about the future, but no one would ever believe her.

Cassandra warned the Trojans that Paris would destroy their city. Later she warned them that the wooden horse was full of Greek soldiers, and begged them not to bring it inside the walls. But the Trojans laughed at her and thought she was mad. When Troy fell, she was taken to Greece as a captive by Agamemnon. Even then she foretold his murder and her own, and still no one listened. Today we call someone a “Cassandra” if they keep warning of disaster but nobody takes any notice.

## odysseus-madness | Myth | Odysseus pretends to be mad | Ὀδυσσεὺς μαινόμενος | Apollodorus; Hyginus
When Paris carried Helen off to Troy, the Greek kings were bound by an oath to go and fetch her back. But Odysseus, king of the little island of Ithaca, did not want to go. He had a young wife, Penelope, and a baby son, Telemachus, and an oracle had warned him that if he went, he would not come home for twenty years.

When the Greek messengers arrived, Odysseus pretended to have gone mad. He put on a funny peasant’s cap, harnessed an ox and a horse together to his plough, and ploughed his fields, sowing salt instead of seed.

But one of the messengers, Palamedes, was as clever as Odysseus. He took baby Telemachus from Penelope and put him on the ground in front of the plough. Odysseus immediately swerved to avoid his son, proving that he was not mad at all. So he had to go to Troy, and the oracle came true. Odysseus never forgave Palamedes.

## proteus | Myth | Menelaus wrestles the Old Man of the Sea | Μενέλαος καὶ Πρωτεύς | Homer, Odyssey, book 4
On his way home from Troy, Menelaus was stuck for twenty days on the island of Pharos, off Egypt, with no wind to sail. His men were starving. A sea goddess, Eidothea, took pity on him and told him that her father, Proteus, the Old Man of the Sea, could tell him how to get home. But first he would have to catch him.

Every day at noon, Proteus came out of the sea to sleep among his seals on the beach. Eidothea hid Menelaus and three of his men under fresh sealskins. The smell was dreadful, so she put sweet ambrosia under their noses. When Proteus lay down to sleep, they leapt on him.

Proteus could change his shape. He became a lion, then a snake, a leopard, a huge boar, running water and a tall tree, but Menelaus held on. At last Proteus gave up and answered his questions. He told him how to get home, and gave him news of the other Greek heroes. That is why we call something that keeps changing its form “protean”.

## odysseus-underworld | Myth | Odysseus meets the ghosts | Νέκυια | Homer, Odyssey, book 11
Circe told Odysseus that before he could get home, he must visit the land of the dead and ask the ghost of the prophet Tiresias for advice. Odysseus sailed to the edge of the world, dug a pit and filled it with the blood of sheep. Crowds of ghosts flocked to drink it, because it gave them the power to speak.

Tiresias warned Odysseus never to harm the cattle of the Sun on the island of Thrinacia. Then Odysseus saw the ghost of his own mother, Anticlea. He had not known she was dead. She told him she had died of grief, missing him. Three times he tried to hug her, and three times she slipped through his arms like a shadow or a dream.

He also met the ghost of Achilles and tried to cheer him up, saying he must be a king among the dead. But Achilles replied that he would rather be a poor farm labourer on earth than a king over all the dead. He only cheered up when Odysseus told him how bravely his son was fighting.

## helios-cattle | Myth | The cattle of the Sun | Αἱ βόες Ἠελίοιο | Homer, Odyssey, book 12
Odysseus had been warned by Tiresias and by Circe: on the island of Thrinacia graze the cattle of Helios, the sun god. Whatever happens, do not harm them, or your ship will be lost.

Odysseus begged his men to sail past the island, but they were exhausted and insisted on landing for the night. Then the winds turned against them, and they were stuck on the island for a month. Their food ran out. They fished and hunted birds, but they were starving.

While Odysseus was away praying, his men gave in and killed some of the sacred cattle. Strange signs followed: the hides crawled along the ground, and the meat mooed on the spits. When at last they sailed away, Zeus sent a storm and struck the ship with a thunderbolt. Every man was drowned except Odysseus, who had not eaten the meat. Clinging to the wreckage, he drifted for days until he was washed up on Calypso’s island.

## penelope-shroud | Myth | Penelope’s weaving trick | Ὁ ἱστὸς τῆς Πηνελόπης | Homer, Odyssey, books 2 and 24
Odysseus had been away from Ithaca for nearly twenty years, and most people believed he was dead. More than a hundred young noblemen moved into his palace. They feasted on his cattle and wine every day and demanded that his wife Penelope choose one of them to marry.

Penelope was sure Odysseus was still alive, and she thought of a clever way to put the suitors off. She told them she would choose a husband as soon as she had finished weaving a burial shroud for Odysseus’ old father, Laertes. It would be shameful, she said, if he died with nothing fine to be buried in.

So every day Penelope sat at her great loom and wove, and every night, by torchlight, she secretly unpicked what she had woven. For three years the suitors waited, and the shroud never seemed to grow. At last one of her maids betrayed her secret, and the suitors caught her unweaving. But by then Odysseus was on his way home.

## orion | Myth | Orion and the scorpion | Ὠρίων καὶ ὁ σκορπίος | Eratosthenes, Constellations; Ovid, Fasti, book 5
Orion was a giant hunter, so tall that he could wade through the deepest sea with his head and shoulders above the waves. He was the greatest hunter in the world, and he often hunted with the goddess Artemis.

But Orion grew too proud. One version says that he boasted that he would kill every wild animal on earth. Gaia, the Earth, was angry, because she was the mother of all the animals. She made a crack in the ground, and out crawled a giant scorpion, which stung Orion on the heel and killed him.

Artemis was grief-stricken and asked Zeus to put Orion among the stars. Zeus agreed, and he put the scorpion there too, as the constellation Scorpius. But he placed them on opposite sides of the sky, so that they never meet. When Scorpius rises in the east, Orion sets in the west, as if still running away from the scorpion.

## ganymede | Myth | Ganymede, the cup-bearer of the gods | Γανυμήδης | Homer, Iliad, book 20; Homeric Hymn to Aphrodite
Ganymede was a prince of Troy, said to be the most beautiful boy in the world. One day, as he was looking after his father’s sheep on Mount Ida, a whirlwind, or in some stories a huge eagle sent by Zeus, swooped down and carried him up to Olympus.

On Olympus, Zeus made Ganymede immortal and gave him a special job: he was to be the cup-bearer of the gods, pouring nectar for them at their feasts.

Ganymede’s father, King Tros, was heartbroken, not knowing where his son had gone. So Zeus sent Hermes to tell him that his son would never grow old or die, and gave him a pair of wonderful horses as a gift. Later Zeus placed Ganymede among the stars as the constellation Aquarius, the water-carrier. One of the moons of Jupiter, the largest moon in the solar system, is named Ganymede.

## asclepius | Myth | Asclepius, the healer | Ἀσκληπιός | Pindar, Pythian 3; Apollodorus
Asclepius was the son of the god Apollo. When he was a baby, his father gave him to the wise centaur Chiron to be brought up, and Chiron taught him the art of medicine. Asclepius became the greatest healer the world had ever known.

He could cure any disease and heal any wound. The goddess Athena gave him two bottles of the blood of the Gorgon Medusa: blood from one side of her body was a deadly poison, but blood from the other side could bring the dead back to life. Asclepius began to use it.

Hades, the god of the Underworld, complained to Zeus that he was losing his subjects. Zeus feared that Asclepius was upsetting the order of the world, and he struck him down with a thunderbolt. Afterwards Asclepius was made a god and placed among the stars as Ophiuchus, the serpent-holder. Sick people came from all over Greece to his temples, especially at Epidaurus, and slept there hoping for a cure. His staff with a snake curled around it is still a symbol of medicine.

## chiron | Myth | Chiron, the teacher of heroes | Χείρων | Pindar; Apollodorus
Most centaurs, half man and half horse, were wild and rough and loved to drink and fight. But Chiron was different. He was wise and gentle, and he knew about medicine, music, hunting and the stars. He lived in a cave on Mount Pelion.

Chiron was the most famous teacher in Greek myth. Heroes were sent to him as boys to learn: Jason, Asclepius, Actaeon and, most famous of all, Achilles. He taught Achilles to hunt, to play the lyre and to heal wounds, and fed him on the insides of lions and wild boars to make him strong.

Chiron was immortal, but his death came by accident. During a fight with other centaurs, Heracles shot an arrow dipped in the Hydra’s poison, and it struck Chiron by mistake. The wound would not heal, and he could not die. In terrible pain, Chiron gave up his immortality, some say in exchange for the freedom of Prometheus. Zeus put him among the stars as the constellation Centaurus or Sagittarius.

## eos-tithonus | Myth | The man who could not die | Ἠὼς καὶ Τιθωνός | Homeric Hymn to Aphrodite
Eos, the goddess of the dawn, who opens the gates of the sky each morning with her rosy fingers, fell in love with a handsome young Trojan prince called Tithonus. She carried him off to live with her at the edge of the world.

Eos asked Zeus to make Tithonus immortal, so that he would live for ever, and Zeus agreed. But Eos had forgotten something very important. She did not ask for him to stay young for ever.

At first they were happy. But as the years went by, Tithonus’ hair turned grey and his body grew weak, yet he could not die. At last he could not even move his limbs. Eos shut him away in a room, where his voice still babbled on endlessly. Later writers said that out of pity she turned him into a cicada, the insect that chirps all summer long. It was a warning: be careful what you wish for.

## ariadne-naxos | Myth | Ariadne’s crown | Ἀριάδνη ἐν Νάξῳ | Hesiod; Catullus 64; Ovid
Ariadne was the daughter of King Minos of Crete. She fell in love with Theseus and gave him the ball of thread that helped him find his way out of the Labyrinth after he killed the Minotaur. Then she sailed away with him, hoping to become his wife in Athens.

On the way home they stopped at the island of Naxos. While Ariadne lay asleep on the beach, Theseus sailed away without her. Some say the gods ordered him to leave; others say he simply forgot. Ariadne woke to see his ship disappearing over the horizon, and she wept on the empty shore.

But she was not alone for long. Dionysus, the god of wine, arrived on Naxos in his chariot, with his wild, dancing followers. He fell in love with Ariadne and married her. As a wedding present he gave her a beautiful crown, and later he threw it up into the sky, where it became a ring of stars: the constellation Corona Borealis, the Northern Crown.

## pirithous-chairs | Myth | The chairs of forgetfulness | Θησεὺς καὶ Πειρίθοος | Apollodorus; Pausanias
Theseus had a best friend, Pirithous, king of the Lapiths. The two loved adventure and boasting. One day they swore to help each other marry daughters of Zeus. First they kidnapped the young Helen of Sparta for Theseus. Then Pirithous decided he wanted the most dangerous bride of all: Persephone, the queen of the Underworld.

The two heroes climbed down into the Underworld and walked boldly into the palace of Hades. Hades greeted them politely and invited them to sit down on two stone chairs while they explained their business.

But these were the chairs of forgetfulness. As soon as the heroes sat down, they forgot everything, and found they could not get up: the chairs had grown into their bodies, or snakes held them fast. They sat there for years, until Heracles came down to fetch Cerberus. He managed to pull Theseus free, but when he tried to free Pirithous, the earth shook, and he had to leave him behind for ever.

## gyges-ring | Legend | The ring of invisibility | Ὁ Γύγου δακτύλιος | Plato, Republic, book 2
In Plato’s Republic, a character called Glaucon tells a story to make people think. Gyges was a shepherd who worked for the king of Lydia. One day, after a storm and an earthquake, a chasm opened in the ground where his sheep were grazing.

Gyges climbed down and found a hollow bronze horse with windows. Inside lay the body of a giant, wearing nothing but a gold ring. Gyges took the ring. Later, sitting with the other shepherds, he happened to turn the ring on his finger, and found that he had become invisible. When he turned it back, he reappeared.

Gyges used the ring to get into the palace, win over the queen, overthrow the king and seize his throne. Glaucon asks: if you had such a ring and could never be caught, would you still behave well? Or do people only behave well because they fear being seen? Plato’s whole book tries to answer that question. Tolkien’s ring in “The Lord of the Rings” owes something to this story.

## heracles-choice | Legend | Heracles at the crossroads | Ἡρακλῆς ἐπὶ τῇ τριόδῳ | Xenophon, Memorabilia, book 2 (from Prodicus)
The philosopher Prodicus told a story, which Xenophon says Socrates liked to repeat. When Heracles was a young man, he went off alone to a quiet place to think about which path his life should take.

Two tall women came towards him. One was dressed simply and modestly, and walked calmly. The other was dressed in bright clothes and make-up, and kept looking around to see if people were admiring her. She ran ahead and spoke first. “Follow me,” she said, “and I will lead you along the easiest and most pleasant road. You will never have to work hard; you will have the best food, drink and comfort. My friends call me Happiness, but my enemies call me Vice.”

Then the other woman spoke. Her name was Virtue. “I will not deceive you,” she said. “The gods give nothing good to people without hard work. If you want the land to bear fruit, you must farm it; if you want friends, you must be kind to them; if you want to be strong, you must train.” Heracles chose the hard road of Virtue, and the twelve labours were waiting for him.

## damon-pythias | Legend | Damon and Pythias | Δάμων καὶ Φιντίας | Cicero, On Duties; Diodorus; Valerius Maximus
Damon and Pythias (or Phintias) were two close friends living in Syracuse, both followers of the philosopher Pythagoras. The tyrant Dionysius was suspicious of everyone, and Pythias was condemned to death for plotting against him.

Pythias asked for time to go home and put his family affairs in order before he died. Dionysius laughed, sure that he would run away and never come back. But Damon stepped forward and offered to stay in prison in his friend’s place. If Pythias did not return in time, Damon would be executed instead.

The day of the execution came, and Pythias had not returned. Damon was led out, calm and unafraid. At the very last moment, Pythias came running in, out of breath, having been delayed on his journey. Dionysius was so amazed by their loyalty that he pardoned Pythias, and asked if he could become their third friend.

## damocles | Legend | The sword of Damocles | Τὸ ξίφος τοῦ Δαμοκλέους | Cicero, Tusculan Disputations, book 5
Damocles was a courtier of Dionysius, the tyrant of Syracuse. He was always flattering the king, telling him how lucky he was to be so rich and powerful, and how happy he must be.

One day Dionysius said: “Since you think my life is so happy, Damocles, would you like to try it for yourself?” Damocles eagerly agreed. He was placed on a golden couch, surrounded by beautiful tapestries, fine silver and gold, perfumes and the most delicious food, with servants waiting on his every wish.

Then Damocles looked up. Above his head, Dionysius had hung a sharp sword from the ceiling by a single horse hair. Suddenly Damocles could not enjoy anything. He begged to be allowed to leave, saying he no longer wanted to be so “lucky”. Dionysius had made his point: a tyrant lives with constant danger hanging over him. We still talk about a danger that might strike at any moment as a “sword of Damocles”.

## milo-calf | Legend | Milo and the calf | Μίλων καὶ ὁ μόσχος | Quintilian; Pausanias; Athenaeus
Milo of Croton was the most famous wrestler in ancient Greece. He won the wrestling at the Olympic Games six times, in the late 500s BC, and many more times at the other great games.

A famous story tells how he became so strong. When Milo was a boy, he began carrying a newborn calf on his shoulders every day. As the calf grew bigger and heavier, Milo’s strength grew with it. By the time the calf was a fully grown bull, Milo could still carry it. Sports scientists still use this story to explain how to train by adding weight a little at a time.

Many other tales were told about him. People said he could stand on an oiled discus without being pushed off, and tie a cord round his forehead and burst it by holding his breath. At Olympia, it was said, he carried a whole bull around the stadium on his shoulders and then ate it all in one day.

## aeschylus-tortoise | Legend | Aeschylus and the tortoise | Αἰσχύλος καὶ ἡ χελώνη | Valerius Maximus; Pliny the Elder
Aeschylus was the first of the three great writers of tragedy in Athens. He fought against the Persians at Marathon and probably at Salamis, and he wrote over seventy plays. On his grave, he asked to be remembered not for his plays but for having fought at Marathon.

In his old age Aeschylus went to live in Sicily. A strange story was told about his death. It was said that an oracle had warned him he would be killed by something falling from the sky, so he stayed out of doors, away from buildings that might collapse.

One day, as he sat outside, an eagle flew over carrying a tortoise. Eagles break open tortoise shells by dropping them onto rocks, and this eagle mistook Aeschylus’ bald head for a rock. It dropped the tortoise, and the playwright was killed. The story is almost certainly made up, but it has been told for two thousand years.

## atlantis | Legend | The lost island of Atlantis | Ἀτλαντίς | Plato, Timaeus and Critias
Plato tells the story of Atlantis in two of his books. He says that it was brought back from Egypt by the Athenian lawgiver Solon, who heard it from Egyptian priests. According to them, nine thousand years before Solon, there was a huge island beyond the Pillars of Heracles, in the Atlantic Ocean.

Atlantis was a rich and powerful kingdom, founded by Poseidon. Its capital was built in rings of land and water, with bridges, canals, temples covered in silver and gold, and a great harbour full of ships. Its kings ruled much of the Mediterranean.

But the people of Atlantis became greedy and proud, and tried to conquer the rest of the world. The ancient Athenians bravely stood against them and won. Then, in a single terrible day and night, earthquakes and floods struck, and Atlantis sank beneath the sea. Most scholars think that Plato made the story up to teach a lesson, but people have searched for Atlantis ever since. Some link it to the volcanic eruption that destroyed much of the island of Thera (Santorini) in the Bronze Age.

## olympic-truce | History | The Olympic Truce | Ἐκεχειρία | Pausanias, book 5; Thucydides, book 5
The Olympic Games were held every four years at Olympia, in honour of Zeus. The Greeks counted the first Games from 776 BC. Greek cities were often at war with one another, so how could athletes and spectators travel safely to Olympia from all over the Greek world?

The answer was the sacred truce, the ekecheiria. Before each Games, heralds wearing olive wreaths travelled from Elis, the city that ran the Games, to every Greek city to announce the date. During the truce, no armies were allowed to enter Elis, and anyone travelling to or from the Games was protected.

The truce was taken very seriously. In 420 BC, Thucydides tells us, the Spartans were banned from the Games and fined two thousand minas, because their soldiers had attacked a fort during the truce. Today, the United Nations asks countries to observe an Olympic Truce during the modern Games.

## peisistratus-athena | History | The fake goddess | Πεισίστρατος καὶ ἡ ψευδὴς Ἀθηνᾶ | Herodotus, book 1
Peisistratus wanted to rule Athens as a tyrant. He seized power once, but was soon driven out. To get back into the city, he and his friends thought up a trick that Herodotus found astonishingly silly.

There was a woman called Phye, from a village near Athens, who was unusually tall, almost six feet. They dressed her in full armour like the goddess Athena, put her in a chariot and taught her how to stand and look like a goddess. Then they drove into Athens, with heralds running ahead shouting: “Athenians, welcome Peisistratus! Athena herself is honouring him and bringing him back to her own Acropolis.”

The people believed it. They worshipped the woman, thinking she was really Athena, and welcomed Peisistratus back. Herodotus could hardly believe that the Athenians, who were thought the cleverest of the Greeks, had been fooled so easily. Peisistratus was driven out again later, but he came back a third time and ruled until his death.

## harmodius | History | The tyrant-killers | Ἁρμόδιος καὶ Ἀριστογείτων | Thucydides, book 6; Herodotus, book 5
After Peisistratus died, his sons Hippias and Hipparchus ruled Athens. In 514 BC, Hipparchus insulted the sister of a young man called Harmodius, refusing to let her carry a basket in a religious procession. Harmodius and his close friend Aristogeiton decided to take revenge.

They planned to strike during the Panathenaic festival, when citizens were allowed to carry weapons in the procession. They hid daggers in myrtle branches. On the day, they killed Hipparchus, but Harmodius was killed on the spot, and Aristogeiton was captured and executed later. Hippias went on ruling, more harshly than before, until he was driven out in 510 BC.

Even so, the Athenians remembered the two friends as heroes who had freed Athens from tyranny. Their bronze statues were set up in the Agora. When the Persians captured Athens in 480 BC, Xerxes carried the statues off to Persia, and the Athenians had new ones made. Alexander the Great later sent the originals back.

## darius-athenians | History | “Master, remember the Athenians” | Δαρεῖος καὶ οἱ Ἀθηναῖοι | Herodotus, book 5
In 499 BC the Greek cities of Ionia rebelled against the Persian empire. Athens sent twenty ships to help them. The rebels marched inland and burned the city of Sardis, one of the great cities of the Persian empire.

When King Darius of Persia heard that Sardis had been burned, Herodotus says, he first asked who the Athenians were. When he was told, he took a bow, shot an arrow into the sky, and prayed: “O Zeus, let me punish the Athenians!”

Then he ordered one of his servants to say to him three times every day, as he sat down to dinner: “Master, remember the Athenians.” Darius crushed the Ionian rebellion, and in 490 BC he sent an army to punish Athens. It landed at Marathon, where the Athenians won their famous victory.

## pan-marathon | History | Pan helps the Athenians | Πὰν καὶ Φιλιππίδης | Herodotus, book 6
Before the battle of Marathon in 490 BC, the Athenians sent a runner, Philippides, to ask Sparta for help. He ran the 240 kilometres or so in about two days.

Philippides later told the Athenians that, as he was crossing the wild mountains of Arcadia, he heard a voice calling his name. It was the god Pan, half man and half goat. Pan asked him why the Athenians paid no attention to him, even though he was friendly towards them and had often helped them, and would help them again.

After the Athenians won the battle, they believed that Pan had kept his word, perhaps by spreading sudden fear among the Persians. Our word “panic” comes from Pan. The Athenians built him a shrine in a cave under the Acropolis and held a torch race and sacrifices in his honour every year.

## plataea | History | The battle of Plataea | Ἡ ἐν Πλαταιαῖς μάχη | Herodotus, book 9
After their defeat at Salamis in 480 BC, the Persian king Xerxes went home, but he left his general Mardonius in Greece with a large army. The next summer, in 479 BC, the largest Greek army ever assembled met the Persians near the small town of Plataea.

The Greek army was led by Pausanias of Sparta. For days the two sides faced each other without fighting, because the omens told both of them not to attack first. The Persian cavalry kept raiding the Greeks and spoiled their water supply. When the Greeks tried to move to a better position at night, things went wrong and their army was split up.

Mardonius thought the Greeks were running away and attacked. But the Spartans and Tegeans held firm. When Mardonius himself was killed, the Persian army collapsed. Herodotus says that, on the same day, the Greeks also beat the Persians at Mycale, across the sea. The Persians never invaded mainland Greece again.

## themistocles-exile | History | Themistocles goes to Persia | Θεμιστοκλῆς φυγάς | Thucydides, book 1; Plutarch, Themistocles
Themistocles was the hero of Salamis, the man who had saved Greece. But he was also clever, boastful and greedy, and he made many enemies. In about 471 BC the Athenians voted to ostracise him, sending him away for ten years.

Later he was accused of plotting with the Persians and had to flee across Greece, chased by Athenian and Spartan agents. At last, with nowhere left to go, he did the unthinkable: he went to Persia, to the son of Xerxes, the very king he had defeated.

He asked the new king, Artaxerxes, for a year to learn the Persian language and customs before meeting him. When he did, he impressed the king so much that he was given three cities in Asia Minor to supply him with bread, wine and food. Plutarch says Themistocles once told his children: “We would have been ruined, if we had not been ruined.” He died in Magnesia, in Persian lands.

## cimon-theseus | History | Cimon finds the bones of Theseus | Κίμων καὶ τὰ ὀστᾶ Θησέως | Plutarch, Cimon and Theseus
The Athenians believed that their great hero Theseus had died on the island of Skyros, far away from Athens. An oracle told them that they should bring his bones home. But nobody knew where his grave was, and the people of Skyros were unfriendly pirates.

In about 476 BC the Athenian general Cimon captured Skyros. He searched hard for the grave, and Plutarch says he saw an eagle pecking and scratching at a mound. He had it dug up, and inside was a coffin with the bones of a very large man, a bronze spear and a sword.

Cimon carried the bones back to Athens on his warship. The Athenians welcomed them with processions and sacrifices, as if Theseus himself had come home. They buried him in the centre of the city, and his shrine became a place of safety where slaves and poor people could take refuge from the powerful.

## parthenon | History | Building the Parthenon | Παρθενών | Plutarch, Pericles; inscriptions
In 480 BC the Persians burned the temples on the Acropolis of Athens. For thirty years the ruins were left as a reminder. Then, in 447 BC, Pericles persuaded the Athenians to build a magnificent new temple to Athena, the goddess of their city.

The architects were Ictinus and Callicrates, and the sculptor Pheidias was in charge of the decoration. The temple was built of white marble from Mount Pentelicus, nearby. There are almost no straight lines in it: the floor curves gently upwards in the middle, and the columns swell slightly and lean inwards, which makes the building look perfectly straight from a distance.

Inside stood Pheidias’ huge statue of Athena, about twelve metres tall, made of gold and ivory. Around the building ran sculptures of gods, heroes, centaurs and a great procession. The temple was finished by 438 BC, and its sculptures by 432 BC. It was later a church, a mosque and a gunpowder store, and it was badly damaged in an explosion in 1687. Many of its sculptures are now in the British Museum and the Acropolis Museum.

## socrates-potidaea | History | Socrates the soldier | Σωκράτης ἐν Ποτειδαίᾳ | Plato, Symposium
Socrates is famous as a philosopher, but like every Athenian citizen he also served as a hoplite soldier. In Plato’s Symposium, the young Alcibiades describes what Socrates was like on campaign at Potidaea, in northern Greece, in about 432 BC.

The winter was bitterly cold. Other soldiers wrapped themselves in layers of clothes and felt, but Socrates walked barefoot over the ice in his ordinary cloak, more easily than the others did in shoes. He could also go without food longer than anyone.

One morning Socrates started thinking about a problem and stood still in the same spot, lost in thought. Noon came, and he was still standing there. Some soldiers brought their bedding out to sleep in the open and watch whether he would stand all night. He did. At dawn he said a prayer to the sun and walked away. In a battle there, Alcibiades says, Socrates saved his life when he was wounded, and then insisted that the prize for bravery should go to Alcibiades.

## euripides-quarries | History | Saved by Euripides | Εὐριπίδης καὶ οἱ αἰχμάλωτοι | Plutarch, Nicias; Thucydides, book 7
In 415 BC Athens sent a huge fleet and army to conquer Syracuse, the greatest Greek city in Sicily. Two years later, it ended in total disaster. The Athenian army was destroyed, and about seven thousand prisoners were shut up in the stone quarries of Syracuse, where many died of heat, cold and hunger.

Yet, Plutarch says, some of the prisoners were saved by poetry. The Greeks of Sicily loved the plays of the Athenian writer Euripides more than any other Greeks, and they had only heard bits of them from travellers. Any prisoner who could recite passages of Euripides from memory was valued.

Some prisoners were set free in return for teaching their masters all the Euripides they could remember. Others, wandering about after the battle, were given food and water for singing his songs. When they got back to Athens, many went to visit Euripides to thank him for saving their lives.

## alcibiades-dog | History | Alcibiades and his dog’s tail | Ἀλκιβιάδης καὶ ὁ κύων | Plutarch, Alcibiades
Alcibiades was one of the most dazzling and annoying people in Athens. He was handsome, rich, clever and a friend of Socrates, but he loved being the centre of attention more than anything.

He once bought a magnificent dog for the enormous sum of seventy minas. The dog had a wonderful tail. Then Alcibiades cut the tail off, spoiling the dog’s looks. His friends told him that all Athens was angry with him about it.

Alcibiades laughed and said: “Exactly what I wanted. As long as the Athenians are chattering about my dog, they won’t say anything worse about me.” Alcibiades also entered seven chariots in the Olympic Games of 416 BC, more than any private citizen had ever done, and came first, second and fourth.

## laconic | History | “If” | Λακωνισμός | Plutarch, On Talkativeness; Sayings of Spartans
The Spartans lived in Laconia, and they were famous for saying a lot in very few words. Spartan boys were trained to answer questions briefly and sharply. Our word “laconic”, meaning using very few words, comes from them.

The most famous example comes from the time of Philip II of Macedon, who was conquering Greece. Philip sent a threatening message to Sparta: “If I invade Laconia, I will destroy your farms, kill your people and raze your city.” The Spartans sent back a reply of just one word: “If.”

Other stories tell the same. When a talkative visitor finished a long speech, the Spartans told him they had forgotten the beginning and could not understand the end. And when Philip asked whether he should come to Sparta as a friend or an enemy, they answered: “Neither.” Philip did later march into Laconia, but he never captured Sparta itself.

## alexander-doctor | History | Alexander trusts his doctor | Ἀλέξανδρος καὶ Φίλιππος ὁ ἰατρός | Arrian, book 2; Plutarch, Alexander
In 333 BC, while marching through Asia Minor, Alexander the Great went swimming in the icy River Cydnus at Tarsus. He came out shivering and fell seriously ill. His doctors were afraid to treat him, because if he died they would be blamed.

Only one doctor, an old friend called Philip of Acarnania, was willing to try. He said he would mix a strong medicine. But just then Alexander received a letter from his general Parmenion, warning him that Philip had been bribed by the king of Persia to poison him.

Alexander read the letter and hid it under his pillow. When Philip came in with the medicine, Alexander took the cup in one hand and gave Philip the letter with the other. While Philip read it, Alexander drank the medicine down. Philip was horrified by the accusation, but Alexander trusted him completely. After a few anxious days he recovered and was soon leading his army again.

## alexander-achilles | History | Alexander at the tomb of Achilles | Ἀλέξανδρος ἐν Ἰλίῳ | Arrian, book 1; Plutarch, Alexander
Alexander the Great grew up loving Homer’s Iliad. His teacher, Aristotle, made him a special copy, and Alexander is said to have slept with it under his pillow, next to a dagger. His great hero was Achilles, from whom his mother’s family claimed descent.

In 334 BC, when Alexander crossed into Asia to attack the Persian empire, one of the first things he did was to visit Troy. He sacrificed to Athena and swapped his own armour for some ancient armour kept in her temple.

He placed a wreath on the tomb of Achilles, and his friend Hephaestion laid one on the tomb of Patroclus, Achilles’ dearest friend. Then, Arrian says, Alexander called Achilles lucky, because he had Homer to make his fame last for ever. Alexander hoped his own deeds would one day be as famous.

## alexander-siwa | History | Alexander visits the oracle of Ammon | Ἀλέξανδρος ἐν Ἄμμωνος | Arrian, book 3; Plutarch, Alexander
In 331 BC, after conquering Egypt, Alexander decided to visit the famous oracle of the god Ammon, whom the Greeks identified with Zeus. It was at the oasis of Siwa, deep in the Libyan desert, many days’ march from the coast.

The journey was dangerous. Arrian says the army’s water ran out, but a sudden rainstorm saved them. Then a sandstorm wiped out the landmarks, and the guides got lost. According to the story, two snakes, or in another version two ravens, appeared and led the way to the oasis.

Alexander went into the temple alone to question the god, and he never told anyone exactly what he asked or heard, except that he was pleased with the answer. Plutarch says the priest greeted him as “son of Zeus”, or that, speaking poor Greek, he meant to say “my son” and said “son of Zeus” by mistake. Afterwards, Alexander’s coins sometimes showed him with the curling ram’s horns of Ammon.

## aristotle-tutor | History | Aristotle teaches Alexander | Ἀριστοτέλης καὶ Ἀλέξανδρος | Plutarch, Alexander
When Alexander was thirteen, his father, King Philip II of Macedon, decided that he needed the best teacher in the world. He chose the philosopher Aristotle, who had studied for twenty years at Plato’s Academy in Athens.

Philip gave Aristotle and his pupils a quiet place to study, the Shrine of the Nymphs at Mieza, with shady walks and stone seats. There, for about three years, Aristotle taught Alexander and other noble Macedonian boys about politics, ethics, poetry, medicine and the natural world. Alexander became so interested in medicine that later he liked to advise his friends when they were ill.

Alexander said that he loved Aristotle as much as his father, because his father had given him life, but Aristotle had taught him how to live well. Later, during his campaigns in Asia, he is said to have sent Aristotle specimens of strange animals and plants for his studies.

## archimedes-death | History | “Do not disturb my circles!” | Μή μου τοὺς κύκλους τάραττε | Plutarch, Marcellus; Livy, book 25
In 212 BC, after a siege of more than two years, the Roman general Marcellus captured Syracuse. Marcellus had a great respect for Archimedes, whose machines had kept the Romans out for so long, and he ordered his soldiers to bring the old scientist to him unharmed.

But Archimedes did not even notice that the city had fallen. He was sitting at home, deep in thought, studying a geometry problem he had drawn in the sand on the floor.

A Roman soldier burst in and ordered him to come to Marcellus. Archimedes refused to go until he had finished his proof, and, according to the famous story, said: “Do not disturb my circles!” The angry soldier drew his sword and killed him. Marcellus was deeply upset when he heard, and he made sure that Archimedes’ family was treated with honour.

## archimedes-claw | History | The claw of Archimedes | Ἡ χεὶρ Ἀρχιμήδους | Polybius, book 8; Plutarch, Marcellus
In 214 BC, a Roman army and fleet attacked Syracuse. The Romans had brought ships tied together in pairs, carrying ladders to climb the sea walls. But they had not reckoned with the old mathematician Archimedes, who had spent years building war machines for the king.

Huge catapults hurled stones at the ships from a distance. When the ships came closer, smaller catapults fired through holes in the walls. Then giant beams swung out over the walls. Some dropped heavy weights to smash the ships. Others had a great iron claw, which grabbed the front of a ship, lifted it into the air and then dropped it, so that it sank or capsized.

The Romans became so frightened that if they saw a rope or a piece of wood sticking out over the wall, they fled, shouting that Archimedes was about to use another machine. Later writers said he also set the ships on fire with mirrors that focused the sun’s rays, but this story was told only centuries later and may not be true.

## aristarchus-sun | History | The man who put the Sun in the middle | Ἀρίσταρχος ὁ Σάμιος | Archimedes, The Sand-Reckoner; Plutarch
Most Greeks believed that the Earth stood still at the centre of the universe, and that the Sun, Moon, planets and stars all went round it. After all, that is what it looks like when you watch the sky.

But in about 270 BC, the astronomer Aristarchus of Samos suggested something astonishing. He said the Sun was much larger than the Earth, so it made more sense for the Earth to go round the Sun. He said the Earth also spins round once a day, and that the stars were incredibly far away.

Most people did not believe him. One philosopher even said he should be charged with disturbing the peace of the gods. His book on the subject is lost; we know about his idea because Archimedes mentioned it. Almost two thousand years later, Copernicus showed that Aristarchus had been right.

## hippocrates-oath | History | The Hippocratic Oath | Ὅρκος | The Hippocratic Collection
Hippocrates of Kos, who lived in about 460–370 BC, is called the father of medicine. He and his followers taught that illnesses have natural causes, such as diet, climate and way of life, and are not punishments sent by the gods. They watched their patients carefully and wrote down what happened.

One of the writings that has come down under his name is an oath that new doctors had to swear. They swore by Apollo the Healer, Asclepius and all the gods to use their skill to help the sick, and never to harm anyone.

They also promised to keep secret anything they saw or heard about their patients, to treat their teacher like a parent, and to teach the art of medicine to the teacher’s children. We do not know if Hippocrates wrote the oath himself, but versions of it are still spoken by many new doctors today. The saying “first, do no harm” sums up its spirit.

## featherless-biped | History | Plato’s featherless biped | Ζῷον δίπουν ἄπτερον | Diogenes Laertius, book 6
Plato and his students at the Academy in Athens spent a lot of time trying to define things exactly. What is justice? What is courage? What is a human being?

Once, Diogenes Laertius says, Plato gave a definition of a human being that pleased his pupils: “a two-legged animal without feathers”. It seemed to fit. Birds have two legs but have feathers; most other animals have four legs.

When Diogenes the Cynic heard about this, he plucked all the feathers off a chicken, marched into the Academy with it, and said: “Here is Plato’s human being!” The Academy then added to its definition: “with broad flat nails”. The story shows how hard it is to find a perfect definition.

## pyrrhic-victory | History | A Pyrrhic victory | Πύρρειος νίκη | Plutarch, Pyrrhus
Pyrrhus, king of Epirus in north-west Greece, was a cousin of Alexander the Great and one of the best generals of his day. In 280 BC the Greek city of Tarentum, in southern Italy, asked him for help against the Romans. He sailed to Italy with an army that included twenty war elephants, which the Romans had never seen.

Pyrrhus beat the Romans at Heraclea in 280 BC and again at Asculum in 279 BC. But both battles were hard-fought, and he lost many of his best officers and soldiers, men he could not replace so far from home. The Romans, meanwhile, simply raised new armies.

After the battle of Asculum, when someone congratulated him on his victory, Pyrrhus is said to have replied: “If we win one more battle against the Romans, we shall be completely ruined.” Ever since, a victory that costs so much that it is almost as bad as a defeat has been called a “Pyrrhic victory”.

## rosetta-stone | History | The Rosetta Stone | Ὁ λίθος τῆς Ῥοσέττης | The stone itself
In 196 BC the priests of Egypt met to honour their young king, Ptolemy V, a Greek-speaking descendant of Alexander’s general Ptolemy. They wrote a decree thanking him for his good deeds, and copies were carved on stone slabs and set up in temples.

The decree was written three times: in Egyptian hieroglyphs, the picture-writing of the temples; in demotic, the everyday Egyptian script; and in Greek, the language of the rulers. For centuries afterwards, nobody could read hieroglyphs any more.

In 1799, French soldiers rebuilding a fort near the town of Rashid, called Rosetta by Europeans, found one of these slabs. Because scholars could read the Greek, they could work out what the other two scripts said. In 1822 the Frenchman Jean-François Champollion finally cracked the code of hieroglyphs. The stone is now in the British Museum, and it is one of its most visited objects. Greek was the key that unlocked ancient Egypt.

## mausoleum | History | The tomb of Mausolus | Τὸ Μαυσωλεῖον | Pliny the Elder, book 36; Vitruvius
Mausolus was the ruler of Caria, in what is now south-west Turkey, in the 300s BC. He was a Persian governor, but he loved Greek culture and made his capital, Halicarnassus, into a fine Greek-style city.

After he died in 353 BC, his wife and sister, Artemisia, built him a tomb so magnificent that it became one of the Seven Wonders of the World. It stood about 45 metres tall: a tall base, a temple-like building with 36 columns, a stepped pyramid roof and, on top, a marble chariot pulled by four horses. Four of the greatest Greek sculptors, including Scopas, each decorated one side.

Pliny says that Artemisia died before it was finished, but the sculptors carried on anyway, for their own glory. The tomb stood for over 1,500 years, until earthquakes damaged it. Its stones were later used by the Knights of St John to build a castle. Today any grand tomb is called a mausoleum, after Mausolus.

## herostratus | History | The man who burned a Wonder | Ἡρόστρατος | Valerius Maximus; Strabo; Plutarch, Alexander
The temple of Artemis at Ephesus was one of the Seven Wonders of the World. It was enormous, with over a hundred marble columns, and people came from all over the Greek world to visit it.

In 356 BC, a man called Herostratus set fire to the temple, and it burned to the ground. When he was caught, he admitted that he had done it for one reason only: he wanted to be famous, so that his name would be remembered for ever.

The people of Ephesus executed him and passed a law that nobody was ever to mention his name again. But the plan failed: historians wrote about him, and we still know his name. Plutarch says the temple burned on the very night Alexander the Great was born, and that Artemis was too busy helping at the birth to save her temple. The Ephesians rebuilt it even more splendidly.

## zeus-olympia | History | The statue of Zeus at Olympia | Τὸ ἄγαλμα τοῦ Διὸς ἐν Ὀλυμπίᾳ | Pausanias, book 5; Strabo; Suetonius, Caligula
After building the great statue of Athena for the Parthenon, the sculptor Pheidias went to Olympia, where he made an even more famous statue: Zeus seated on his throne. It was about twelve metres high, made of gold and ivory over a wooden frame, and it was one of the Seven Wonders of the World.

Zeus held a figure of Victory in his right hand and a sceptre topped by an eagle in his left. His robe and sandals were of gold. Strabo said that if Zeus had stood up, he would have gone through the roof. The statue was kept oiled so that the ivory would not crack in the damp.

Archaeologists have found Pheidias’ workshop at Olympia, with moulds for the gold drapery and a small cup with the words “I belong to Pheidias” scratched on the bottom. Suetonius says the emperor Caligula wanted to take the statue to Rome and put his own head on it, but when workmen came to move it, it burst out laughing and they fled. Later the statue was taken to Constantinople, where it was probably destroyed in a fire.

## dionysia | History | A day at the theatre | Τὰ Διονύσια | Aristotle; inscriptions; the plays themselves
Every spring the Athenians held a great festival in honour of Dionysus, god of wine and theatre: the City Dionysia. It was the most important event of the year for drama, and visitors came from all over the Greek world.

For several days, the whole city went to the theatre of Dionysus on the slopes of the Acropolis, which could hold perhaps fifteen thousand people. They watched from dawn till dusk, bringing cushions, food and drink. Each day three tragedies and a comic “satyr play” were performed by one playwright, and comedies were also shown.

All the actors were men, wearing masks and costumes, and there was a chorus that sang and danced. The plays were a competition, and judges chosen by lot awarded prizes to the best writers. Aeschylus, Sophocles and Euripides all won here. The audience could be noisy: they cheered and booed, and it was said they sometimes threw food at actors they did not like.

## sophocles-trial | Legend | Sophocles proves he is not senile | Σοφοκλῆς ἐν δικαστηρίῳ | Cicero, On Old Age; Plutarch
Sophocles was one of the three great tragic poets of Athens. He wrote over 120 plays, won about twenty-four victories, and lived until he was about ninety. He was still writing in his old age.

The story goes that his son Iophon was worried that his father would leave his property to others, and took him to court. He claimed that the old man had become senile and could no longer manage his own affairs.

Sophocles did not argue. Instead he read aloud to the judges from the play he was writing at the time, “Oedipus at Colonus”, including a beautiful song in praise of Colonus, the village near Athens where he was born. Then he asked them: “Does that sound like the work of a man who has lost his mind?” The judges threw the case out at once.

## clouds-socrates | History | Socrates stands up in the theatre | Σωκράτης καὶ αἱ Νεφέλαι | Aelian, Historical Miscellany; Aristophanes, Clouds
In 423 BC the comic poet Aristophanes put on a play called “The Clouds”. In it, a character called Socrates runs a “thinkery”, a school where students measure how far a flea can jump and the teacher floats in a basket in the air, studying the sky.

The play mocked Socrates as a silly, dishonest teacher who did not believe in the gods. The real Socrates was in the audience. Aelian says that foreign visitors in the theatre kept asking, “Who is this Socrates?”

So Socrates stood up and stayed standing for the rest of the play, so that everyone could compare him with the mask of the actor. He did not seem upset at all. But years later, at his trial in 399 BC, Socrates said that the play had helped to give people false ideas about him.

## knossos-evans | History | Digging up the palace of Minos | Κνωσός | Arthur Evans; archaeology
For thousands of years people told stories of King Minos of Crete, his labyrinth and the Minotaur. Most thought they were only myths. Then, in 1900, the British archaeologist Arthur Evans began digging at Knossos, near Heraklion in Crete.

He uncovered a huge palace from the Bronze Age, more than three thousand years old, with over a thousand rooms, corridors, staircases, storerooms full of giant jars and even a drainage system. It was so large and confusing that it is easy to see how the story of the Labyrinth might have started.

On the walls were bright paintings of dolphins, flowers, processions and young people leaping over bulls. Evans named the people who built it the “Minoans”, after King Minos. He also rebuilt parts of the palace in concrete and repainted some of the frescoes, which archaeologists still argue about. You can visit Knossos today.

## troy-schliemann | History | The man who looked for Troy | Σλῆμαν καὶ ἡ Τροία | Archaeology
Heinrich Schliemann was a German businessman who grew rich and then decided to spend his fortune on his childhood dream: to find the city of Troy. Most scholars in the 1800s thought that Homer’s Troy had never existed.

In 1870 Schliemann began digging at a hill called Hisarlik, in north-west Turkey. He found not one city but layers of cities, built one on top of another over thousands of years. In 1873 he found a hoard of gold jewellery, which he called “Priam’s Treasure”, and had his wife photographed wearing it.

Schliemann then dug at Mycenae in Greece, where he found graves full of gold, including a gold face mask. He is said to have announced: “I have gazed on the face of Agamemnon.” In fact, both the treasure and the mask were hundreds of years older than the Trojan War. Schliemann’s digging was rough and damaged much, but he showed the world that Homer’s cities were real places.

## linear-b | History | Cracking Linear B | Γραμμικὴ Β | Michael Ventris and John Chadwick
When Arthur Evans dug at Knossos, he found thousands of clay tablets covered in an unknown script. He called it Linear B. The same writing was found on tablets at Pylos and Mycenae on the mainland. For fifty years nobody could read it.

Michael Ventris was an English architect who had been fascinated by the mystery since he heard Evans give a talk when he was fourteen. He studied the tablets in his spare time, making grids of the signs and how often they appeared together.

In 1952, to his own surprise, Ventris realised that the language was an early form of Greek, written in syllables. Words like “ko-no-so” for Knossos and “ti-ri-po” for tripod suddenly made sense. With the scholar John Chadwick, he proved that Greek was being written more than three thousand years ago, centuries before Homer. Sadly, Ventris died in a car accident in 1956, aged only 34.

## spyridon-louis | History | The water-carrier who won the marathon | Σπυρίδων Λούης | Modern history
In 1896 the first modern Olympic Games were held in Athens, in the restored Panathenaic Stadium. A new race was invented for them: the marathon, run from the town of Marathon to Athens, in memory of the legend of a messenger running from the battlefield to announce the victory.

The Greeks longed to win it. One of the runners was Spyridon Louis, a water-carrier from a village near Athens. He was not a famous athlete, and he did not lead at first. Foreign runners set off very fast, and one by one they slowed down or dropped out.

About halfway, Louis is said to have stopped at an inn for a glass of wine, then carried on steadily. Near the end, he took the lead. When he entered the stadium, the crowd of tens of thousands went wild. Two Greek princes ran beside him to the finish line. He became a national hero, and in Greece people still say “I became Louis” to mean “I ran very fast”.

## cleisthenes-tribes | History | Cleisthenes invents democracy | Κλεισθένης | Herodotus, books 5 and 6; Aristotle, Constitution of the Athenians
After the tyrant Hippias was driven out of Athens in 510 BC, the noble families began fighting for power again. One of them, Cleisthenes, did something unexpected: he made the ordinary people his partners.

In 508 BC Cleisthenes reorganised the citizens. He divided Attica into small local districts, called demes, and grouped them into ten new tribes. Each tribe mixed people from the city, the coast and the countryside, so that old loyalties to powerful families were broken up.

Each tribe chose fifty men by lot every year to sit on a new Council of Five Hundred, which prepared business for the Assembly, where all citizens could speak and vote. The Greeks called this “isonomia”, equality before the law. Because of these reforms, Cleisthenes is often called the father of Athenian democracy. The word comes from “demos”, people, and “kratos”, power.

## tower-of-winds | History | The Tower of the Winds | Ὡρολόγιον τοῦ Κυρρήστου | Vitruvius; the building itself
In the Roman Agora of Athens there stands a small, eight-sided marble tower, about twelve metres high. It was built in the first century BC by an astronomer called Andronicus of Cyrrhus, and it is one of the best-preserved ancient buildings in Athens.

The tower was a public clock. On each of its eight sides are sundials, so people could tell the time whenever the sun was shining. Inside was a water clock, powered by water flowing from a spring on the Acropolis, which told the time on cloudy days and at night.

Around the top are carvings of the eight wind gods, each facing the direction his wind blew from: Boreas, the cold north wind, wrapped in a thick cloak; Zephyrus, the gentle west wind, scattering flowers. On the roof there was once a bronze Triton who turned with the breeze and pointed with his rod to the wind that was blowing, like a weathervane.

## sappho-papyrus | History | New poems by Sappho | Νέα ποιήματα Σαπφοῦς | Modern discoveries
Sappho, who lived on the island of Lesbos around 600 BC, was the most famous woman poet of ancient Greece. She wrote nine books of poems, but over the centuries almost all were lost. For a long time we only had one complete poem and scraps quoted by other writers.

Then, in the 1800s and 1900s, archaeologists found pieces of her poems on old papyrus in Egypt. In 2004, scholars put together a poem about growing old from two scraps. In 2014, an even more exciting discovery was announced: a piece of papyrus with parts of a poem about her brothers, which nobody had read for nearly two thousand years.

The “Brothers Poem” mentions Charaxus, a brother whom Herodotus said was a merchant who sailed to Egypt, and Larichus. Some scholars were worried about where the papyrus had come from, and that is still discussed. But the poems remind us that lost ancient writings can still turn up.

## oxyrhynchus | History | Treasure in a rubbish dump | Ὀξύρυγχος | Grenfell and Hunt; archaeology
Oxyrhynchus was a town in Egypt, south of Cairo, where many Greek-speaking people lived in Roman times. Because Egypt is so dry, papyrus thrown away on the town’s rubbish heaps did not rot.

In 1896 two young Oxford scholars, Bernard Grenfell and Arthur Hunt, began digging in these rubbish dumps. They found hundreds of thousands of scraps of papyrus. There were letters, shopping lists, tax receipts, school exercises and party invitations, and also lost works of Greek literature.

Among the finds were poems by Sappho and Pindar, parts of lost plays by Sophocles and Menander, and early Christian writings. One letter is from a boy called Theon who is cross with his father for not taking him to Alexandria. Scholars in Oxford are still reading and publishing the scraps today, and some volunteers help through online projects.

## heraia | History | The girls’ race at Olympia | Τὰ Ἡραῖα | Pausanias, book 5
Married women were not allowed to watch the men’s Olympic Games. But at Olympia there was also a festival for girls and young women, the Heraia, held in honour of Hera, the wife of Zeus.

Every four years, sixteen women of Elis wove a new robe for the statue of Hera, and organised foot races for unmarried girls. The girls were divided into three age groups. They ran with their hair loose and wore a short tunic that came just above the knee, with the right shoulder bare.

They raced in the Olympic stadium itself, but the track was shortened by about a sixth. Winners received a crown of olive leaves and a share of a cow sacrificed to Hera, and they were allowed to set up statues or paintings of themselves. A bronze statue of a running girl, now in the British Museum, may show a winner of the Heraia.

## arrhichion | History | The champion who won after death | Ἀρριχίων | Pausanias, book 8; Philostratus
The pankration was the toughest event at the ancient Olympics, a mix of boxing and wrestling in which almost anything was allowed except biting and gouging eyes. A fighter lost when he gave up by raising a finger.

Arrhichion of Phigalia had already won the pankration at two Olympic Games. In 564 BC he was fighting for a third title. His opponent got him in a stranglehold from behind, wrapping his legs around him. Arrhichion was being choked, but he refused to give up.

With his last strength, he grabbed his opponent’s foot and twisted his toe out of its joint. The pain was so great that the opponent raised his finger to surrender. At that very moment, Arrhichion died. The judges declared him the winner, and his body was crowned with the olive wreath. A statue of him was set up in his home town.

## diagoras-sons | History | “Die now, Diagoras” | Διαγόρας καὶ οἱ υἱοί | Pausanias, book 6; Cicero; Plutarch, Pelopidas
Diagoras of Rhodes was one of the greatest boxers of ancient Greece. He won at the Olympic Games in 464 BC, and at all the other great games too. The poet Pindar wrote a victory song for him, which was carved in gold letters in a temple on Rhodes.

Diagoras had three sons, and all of them became champions. At the Olympic Games of 448 BC, two of his sons won on the same day, one in boxing and one in the pankration.

After their victories, the two young men lifted their father onto their shoulders and carried him around the stadium, while the crowd showered him with flowers. Someone in the crowd called out: “Die now, Diagoras, for you will never climb up to heaven!” He meant that no man could be happier. Some later writers said that Diagoras died happily there and then, in his sons’ arms.

## zeno-stoa | History | The shipwreck that made a philosopher | Ζήνων καὶ ἡ Στοά | Diogenes Laertius, book 7
Zeno was a merchant from Citium in Cyprus who traded in purple dye. One day, when he was about thirty, his ship was wrecked near Athens, and he lost his cargo.

Zeno went up into Athens and sat down in a bookshop. There he began reading a book about Socrates and was so excited that he asked the bookseller where he could find men like that. Just then, the Cynic philosopher Crates walked past. “Follow that man,” said the bookseller. Zeno did, and became his pupil. Later he joked: “I made a good voyage when I was shipwrecked.”

Zeno began to teach in the Painted Stoa, a covered walkway in the Agora of Athens. His followers were called Stoics, after the Stoa. They taught that we should be calm, brave and fair, and accept what we cannot change. Our word “stoical” means bearing hardship without complaint.

## epicurus-garden | History | The school in the garden | Ὁ κῆπος τοῦ Ἐπικούρου | Diogenes Laertius, book 10; Seneca
In 306 BC the philosopher Epicurus bought a house with a garden just outside Athens, and started his own school there. It became known simply as “the Garden”.

Unusually for the time, Epicurus welcomed women and slaves as students. Over the gate, Seneca says, was a sign: “Stranger, here you will do well to stay; here the highest good is pleasure.” But Epicurus’ idea of pleasure was not feasting and luxury. He meant freedom from pain and worry, which came from simple food, good friends and clear thinking.

He lived very simply himself, mostly on bread and water. He once wrote to a friend: “Send me a little pot of cheese, so that I can have a feast when I like.” He taught that we should not fear death or the gods, and that friendship is one of the greatest of all good things.

## galen-gladiators | History | Doctor to the gladiators | Γαληνὸς καὶ οἱ μονομάχοι | Galen’s own writings
Galen was born in AD 129 in Pergamon, a rich Greek city in what is now Turkey. Galen says his father had a dream telling him that his son should become a doctor. Galen studied medicine in Pergamon, Smyrna and Alexandria.

When he came home, aged about twenty-eight, he got a job as doctor to the gladiators of the high priest of Pergamon. To get the job, Galen says, he cut open the stomach of a monkey in front of the priest and challenged the other doctors to repair it. When they could not, he did it himself.

Treating gladiators’ terrible wounds taught Galen a great deal about the inside of the human body. He boasted that while he was in charge, far fewer gladiators died than before. Later he moved to Rome and became doctor to the emperor Marcus Aurelius. His books were used by doctors for more than 1,300 years.
`;
})(typeof window !== 'undefined' ? window : this);
