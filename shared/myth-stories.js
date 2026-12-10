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
`;
})(typeof window !== 'undefined' ? window : this);
