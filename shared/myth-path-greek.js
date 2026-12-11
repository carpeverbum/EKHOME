/* =====================================================================
   STORIES for Myth Path (ὁδὸς μυθική), the Greek site.
   The code is in myth-path.js. Each scene has a Greek sentence in two
   versions, so both levels read the same story:
     a: Level 1 (present, imperfect and future; 1st and 2nd declensions)
     b: Level 2 (adds the aorist, the 3rd declension and pronouns)
   Each version is [Greek, right English, wrong English, wrong English,
   { word: meaning } for the words the pupils may not know].
   good: what happens if they translate it right; bad: if they do not.
   TO ADD A STORY: copy a block. Never change an id (it keeps pupils' stars).
   ===================================================================== */
window.MYTH_PATHS = [
{ id: 'gk-theseus', emoji: '🐂', title: 'Theseus and the Minotaur', latin: 'ὁ Θησεὺς καὶ ὁ Μινώταυρος', you: 'Theseus',
  intro: 'Every year Athens must send seven young men and seven young women to Crete, to be eaten by the Minotaur: a monster, half man and half bull, shut in the Labyrinth. This year Prince Theseus of Athens has offered to go, and to kill the monster. You are Theseus.',
  scenes: [
  { text: 'Your black-sailed ship reaches Crete. On the harbour wall stand King Minos and his daughter Ariadne.',
    a: ['ἡ Ἀριάδνη τὸν Θησέα βλέπει καὶ φιλεῖ.', 'Ariadne sees Theseus and loves him.', 'Theseus sees Ariadne and loves her.', 'Ariadne will see Theseus and will love him.', { 'Θησέα': 'Theseus (accusative)', 'φιλέω': 'I love' }],
    b: ['ἡ Ἀριάδνη, ἡ τοῦ βασιλέως θυγάτηρ, τὸν Θησέα εἶδε καὶ εὐθὺς ἐφίλησεν.', 'Ariadne, the king’s daughter, saw Theseus and loved him at once.', 'Ariadne saw the king’s daughter and loved Theseus at once.', 'Theseus saw Ariadne, the king’s daughter, and loved her at once.', { 'θυγάτηρ': 'daughter', 'εἶδε': 'saw', 'εὐθύς': 'at once', 'ἐφίλησεν': 'loved' }],
    good: 'The princess has fallen in love with you. That night her maid brings you a secret message: Ariadne wants to help you.',
    bad: 'You misjudge the princess and take no notice of her. A whole day is wasted before her maid finds you with a secret message.' },
  { text: 'You meet Ariadne in secret by the door of the Labyrinth. She is holding something.',
    a: ['ἡ Ἀριάδνη λίνον μακρὸν φέρει.', 'Ariadne is carrying a long thread.', 'A long thread is carrying Ariadne.', 'Ariadne was carrying a long thread.', { 'λίνον': 'thread', 'μακρός': 'long' }],
    b: ['ἡ Ἀριάδνη τῷ Θησεῖ λίνον καὶ ξίφος ἔδωκεν.', 'Ariadne gave Theseus a thread and a sword.', 'Theseus gave Ariadne a thread and a sword.', 'Ariadne will give Theseus a thread and a sword.', { 'Θησεῖ': 'to Theseus', 'λίνον': 'thread', 'ξίφος': 'sword', 'ἔδωκεν': 'gave' }],
    good: 'A ball of thread! You tie one end to the doorpost and unwind it as you creep into the dark.',
    bad: 'You walk straight in without the thread and soon lose your way. Ariadne has to call you back to the door to start again.' },
  { text: 'Deep in the Labyrinth the passages twist and turn. Ahead, you hear a strange rumbling noise.',
    a: ['ὁ Μινώταυρος οὐ μάχεται ἀλλὰ καθεύδει.', 'The Minotaur is not fighting but sleeping.', 'The Minotaur is fighting and not sleeping.', 'The Minotaur was not fighting but sleeping.', { 'μάχομαι': 'I fight', 'καθεύδω': 'I sleep' }],
    b: ['ὁ Μινώταυρος, δεινὸν θηρίον, πολλοὺς νεανίας ἀπέκτεινεν· νῦν δὲ καθεύδει.', 'The Minotaur, a terrible beast, has killed many young men; but now it is sleeping.', 'Many young men have killed the Minotaur, a terrible beast; but now it is sleeping.', 'The Minotaur, a terrible beast, will kill many young men; but now it is sleeping.', { 'θηρίον': 'beast', 'νεανίας': 'young man', 'ἀπέκτεινεν': 'killed', 'καθεύδω': 'I sleep' }],
    good: 'It is asleep! The rumbling is snoring. You creep closer, holding your breath.',
    bad: 'You think the monster is awake, and you dash round a corner in a panic, sending stones clattering. The snoring stops…' },
  { text: 'The Minotaur rises up, huge and horned, between you and the way back.',
    a: ['ὁ Θησεὺς τὸν Μινώταυρον διώκει καὶ ἀποκτείνει.', 'Theseus chases the Minotaur and kills it.', 'The Minotaur chases Theseus and kills him.', 'Theseus was chasing the Minotaur and killing it.', { 'ἀποκτείνω': 'I kill' }],
    b: ['ὁ Θησεὺς ἀνδρείως ἐμαχέσατο καὶ τὸ θηρίον ἀπέκτεινεν.', 'Theseus fought bravely and killed the beast.', 'Theseus fought bravely, but the beast killed him.', 'Theseus will fight bravely and will kill the beast.', { 'ἀνδρείως': 'bravely', 'ἐμαχέσατο': 'fought', 'θηρίον': 'beast', 'ἀπέκτεινεν': 'killed' }],
    good: 'With one great blow you strike the Minotaur down. The monster of Crete is dead!',
    bad: 'You hesitate for a moment, and the Minotaur’s horns knock you flat. You scramble up and strike again, and at last the monster falls.' },
  { text: 'Now you must find your way out of the Labyrinth in total darkness.',
    a: ['ὁ Θησεὺς τὸ λίνον ἔχει καὶ ἐκ τοῦ λαβυρίνθου φεύγει.', 'Theseus holds the thread and escapes out of the Labyrinth.', 'Theseus holds the thread and escapes into the Labyrinth.', 'Theseus will hold the thread and will escape out of the Labyrinth.', { 'λίνον': 'thread', 'λαβύρινθος': 'labyrinth' }],
    b: ['ὁ Θησεὺς τὸ λίνον ἔλαβε καὶ ταχέως πρὸς τὰς θύρας ἐπανῆλθεν.', 'Theseus took the thread and quickly went back to the doors.', 'Theseus took the thread and quickly went back away from the doors.', 'Theseus will take the thread and quickly go back to the doors.', { 'λίνον': 'thread', 'ἔλαβε': 'took', 'θύρα': 'door', 'ἐπανῆλθεν': 'went back' }],
    good: 'Hand over hand you follow the thread back through the twisting passages, until you see daylight, and Ariadne waiting at the door.',
    bad: 'You lose hold of the thread in the dark and wander for hours before your fingers find it again.' },
  { text: 'You must get away from Crete before King Minos finds out what has happened.',
    a: ['ὁ Θησεὺς καὶ ἡ Ἀριάδνη πρὸς τὸ πλοῖον σπεύδουσιν.', 'Theseus and Ariadne hurry to the ship.', 'Theseus and Ariadne hurry away from the ship.', 'Theseus hurries to Ariadne’s ship.', { 'σπεύδω': 'I hurry' }],
    b: ['νυκτὸς ὁ Θησεὺς καὶ οἱ φίλοι ἀπὸ τῆς νήσου ἔπλευσαν.', 'At night Theseus and his friends sailed away from the island.', 'At night Theseus and his friends sailed to the island.', 'At night Theseus and his friends will sail away from the island.', { 'νυκτός': 'at night', 'ἔπλευσαν': 'sailed' }],
    good: 'Your ship slips out of the harbour under the stars. You have done it!',
    bad: 'You dither on the quay and the palace guards spot you. You cast off just in time, with arrows splashing into the sea around you.' }
  ],
  end: 'Theseus had killed the Minotaur and freed Athens. But on the island of Naxos he left Ariadne behind, and he forgot to change his black sails to white. His father Aegeus, watching from the cliffs, thought his son was dead and threw himself into the sea, which is still called the Aegean.' },

{ id: 'gk-cyclops', emoji: '👁️', title: 'Odysseus and the Cyclops', latin: 'ὁ Ὀδυσσεὺς καὶ ὁ Κύκλωψ', you: 'Odysseus',
  intro: 'Sailing home from Troy, Odysseus and his men land on the island of the Cyclopes: one-eyed giants who keep sheep and care nothing for the gods. You are Odysseus.',
  scenes: [
  { text: 'You find a huge cave full of cheeses and lambs, and you go in with twelve of your men.',
    a: ['ὁ Ὀδυσσεὺς καὶ οἱ ἑταῖροι εἰς τὸ ἄντρον εἰσβαίνουσιν.', 'Odysseus and his companions go into the cave.', 'Odysseus and his companions go out of the cave.', 'Odysseus and his companions were going into the cave.', { 'ἑταῖρος': 'companion', 'ἄντρον': 'cave', 'εἰσβαίνω': 'I go in' }],
    b: ['ὁ Ὀδυσσεὺς δώδεκα ἑταίρους ἔλαβε καὶ εἰς μέγα ἄντρον εἰσῆλθεν.', 'Odysseus took twelve companions and went into a big cave.', 'Twelve companions took Odysseus and went into a big cave.', 'Odysseus will take twelve companions and go into a big cave.', { 'δώδεκα': 'twelve', 'ἑταῖρος': 'companion', 'ἄντρον': 'cave', 'ἔλαβε': 'took', 'εἰσῆλθεν': 'went in' }],
    good: 'The cave belongs to someone very large. Your men want to grab the cheeses and run, but you want to meet the owner.',
    bad: 'Your men wander off round the island, and you waste the afternoon gathering them together again.' },
  { text: 'The owner comes home: Polyphemus the Cyclops, driving his flock. He rolls a huge stone across the doorway.',
    a: ['ὁ Κύκλωψ μέγαν λίθον πρὸς τὴν θύραν φέρει.', 'The Cyclops carries a big stone to the door.', 'The Cyclops carries a big stone away from the door.', 'The Cyclops was carrying a big stone to the door.', { 'Κύκλωψ': 'Cyclops', 'λίθος': 'stone', 'θύρα': 'door' }],
    b: ['ὁ Κύκλωψ λίθον μέγαν πρὸ τῆς θύρας ἔθηκεν· οὐκέτι ἦν ὁδὸς ἐκ τοῦ ἄντρου.', 'The Cyclops put a big stone in front of the door; there was no longer a way out of the cave.', 'The Cyclops put a big stone in front of the door; there was still a way out of the cave.', 'The Cyclops put a big stone in front of the door; there will no longer be a way out of the cave.', { 'λίθος': 'stone', 'ἔθηκεν': 'put', 'οὐκέτι': 'no longer', 'ἄντρον': 'cave' }],
    good: 'You are trapped. Only the Cyclops is strong enough to move that stone, so it would be no use killing him in his sleep.',
    bad: 'You think you can still get out, and you and your men push at the stone until you are exhausted. It does not move.' },
  { text: 'The Cyclops grabs two of your men and eats them for supper. You have brought a skin of strong wine.',
    a: ['ὁ Ὀδυσσεὺς τῷ Κύκλωπι οἶνον φέρει.', 'Odysseus brings wine to the Cyclops.', 'The Cyclops brings wine to Odysseus.', 'Odysseus will bring wine to the Cyclops.', { 'τῷ Κύκλωπι': 'to the Cyclops', 'οἶνος': 'wine' }],
    b: ['ὁ Ὀδυσσεὺς τῷ Κύκλωπι πολὺν οἶνον ἔδωκεν· ὁ δὲ Κύκλωψ πάντα ἔπιεν.', 'Odysseus gave the Cyclops a lot of wine, and the Cyclops drank it all.', 'The Cyclops gave Odysseus a lot of wine, and Odysseus drank it all.', 'Odysseus gave the Cyclops a lot of wine, but the Cyclops drank none of it.', { 'ἔδωκεν': 'gave', 'πάντα': 'everything', 'ἔπιεν': 'drank' }],
    good: 'The Cyclops loves the wine. He wants more, and asks your name.',
    bad: 'You fumble with the wineskin. The Cyclops grows suspicious, and you only calm him with a second bowl.' },
  { text: 'The Cyclops promises you a gift if you tell him your name. You think quickly.',
    a: ['ὁ Κύκλωψ λέγει· “τί ἐστι τὸ ὄνομά σου;” ὁ δὲ Ὀδυσσεύς· “Οὖτις.”', 'The Cyclops says, “What is your name?” And Odysseus says, “Nobody.”', 'Odysseus says, “What is your name?” And the Cyclops says, “Nobody.”', 'The Cyclops says, “My name is Nobody.” And Odysseus says, “What?”', { 'ὄνομα': 'name', 'σου': 'your', 'Οὖτις': 'Nobody' }],
    b: ['ὁ Ὀδυσσεὺς τῷ Κύκλωπι εἶπεν ὅτι Οὖτις ὄνομα αὐτῷ ἐστιν.', 'Odysseus told the Cyclops that his name was Nobody.', 'The Cyclops told Odysseus that his name was Nobody.', 'Odysseus told the Cyclops that he had no name.', { 'εἶπεν': 'said, told', 'ὅτι': 'that', 'Οὖτις': 'Nobody', 'ὄνομα': 'name' }],
    good: '“Then my gift to Nobody,” laughs the Cyclops, “is that I will eat him last!” Then he falls into a drunken sleep.',
    bad: 'You nearly give away your real name! You stop yourself just in time, and the Cyclops, puzzled, falls asleep.' },
  { text: 'While the giant snores, you heat a sharpened olive stake in the fire.',
    a: ['ὁ Ὀδυσσεὺς καὶ οἱ ἑταῖροι τὸν ὀφθαλμὸν τοῦ Κύκλωπος τυφλοῦσιν.', 'Odysseus and his companions blind the eye of the Cyclops.', 'The Cyclops blinds the eyes of Odysseus and his companions.', 'Odysseus and his companions will blind the eye of the Cyclops.', { 'ὀφθαλμός': 'eye', 'τοῦ Κύκλωπος': 'of the Cyclops', 'τυφλόω': 'I blind' }],
    b: ['ἐπεὶ ὁ Κύκλωψ ἐκάθευδεν, ὁ Ὀδυσσεὺς καὶ οἱ ἑταῖροι τὸν ὀφθαλμὸν αὐτοῦ ἐτύφλωσαν.', 'When the Cyclops was sleeping, Odysseus and his companions blinded his eye.', 'When Odysseus was sleeping, the Cyclops blinded the eyes of his companions.', 'When the Cyclops was sleeping, Odysseus and his companions were going to blind his eye.', { 'ἐπεί': 'when', 'καθεύδω': 'I sleep', 'ὀφθαλμός': 'eye', 'αὐτοῦ': 'his', 'ἐτύφλωσαν': 'blinded' }],
    good: 'The Cyclops roars. His neighbours shout, “Who is hurting you?” “Nobody is hurting me!” he cries, so they go back to bed.',
    bad: 'You hesitate and the stake cools. You have to heat it again while the giant stirs in his sleep.' },
  { text: 'In the morning the blind Cyclops must let his sheep out to graze. He sits by the door, feeling each animal as it passes.',
    a: ['ὁ Ὀδυσσεὺς καὶ οἱ ἑταῖροι ὑπὸ τοῖς προβάτοις ἐκ τοῦ ἄντρου φεύγουσιν.', 'Odysseus and his companions escape from the cave under the sheep.', 'Odysseus and his companions escape into the cave under the sheep.', 'The sheep escape from the cave under Odysseus and his companions.', { 'πρόβατον': 'sheep', 'ἄντρον': 'cave' }],
    b: ['ἅμα τῇ ἡμέρᾳ ὁ Κύκλωψ τὸν λίθον ἀφεῖλεν, καὶ οἱ Ἕλληνες ὑπὸ τοῖς προβάτοις ἔφυγον.', 'At daybreak the Cyclops took away the stone, and the Greeks escaped under the sheep.', 'At daybreak the Cyclops took away the stone, and the sheep escaped under the Greeks.', 'At daybreak the Cyclops will take away the stone, and the Greeks will escape under the sheep.', { 'ἅμα τῇ ἡμέρᾳ': 'at daybreak', 'λίθος': 'stone', 'ἀφεῖλεν': 'took away', 'πρόβατον': 'sheep' }],
    good: 'Clinging under the woolly bellies of the rams, you slip past the giant’s groping hands and out into the daylight.',
    bad: 'One of your men loses his grip, and the Cyclops’ hand brushes his back. Somehow he stays hidden.' }
  ],
  end: 'Safe on board, Odysseus could not resist shouting his real name back to the Cyclops. Polyphemus prayed to his father Poseidon for revenge, and that is why it took Odysseus ten more years to reach home.' }
];
