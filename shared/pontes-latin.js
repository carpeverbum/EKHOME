/* =====================================================================
   PONTES (bridges): the Latin words behind the other school subjects.
   Used by pontes/index.html with shared/pontes.js.

   EACH SUBJECT has
     roots: [level, 'Latin root', 'meaning', 'term', 'term', ...]
       level 1 = Years 5–6, 2 = Years 7–8, 3 = Scholarship
       a term is 'parts#definition' or 'parts#definition#extra note'
         parts are split with | ONLY between parts that mean something
         (prefix | root | root), never before a plain ending such as -ion.
         A term with no | is used for the typing and meaning questions only.
       Definitions must not contain the term itself.
     odd:   [level, 'question', 'odd word', ['three', 'real', 'words'], 'why']
     order: [level, 'instruction', ['first', 'second', ...], 'explanation']
     pairs: [level, 'instruction', [['left', 'right'], ...], 'explanation']
   Latin is written without macrons, as in CE papers.
   ===================================================================== */
window.PONTES_DATA = {
  lang: 'Latin',
  subjects: [
  { id: 'maths', icon: '📐', name: 'Maths', la: 'Numeri',
    roots: [
      [1, 'tres', 'three', 'tri|angle#a flat shape with three corners and three straight sides', 'triple#three times as many'],
      [1, 'quattuor', 'four', 'quadri|lateral#a flat shape with four straight sides', 'quadruple#four times as many'],
      [1, 'centum', 'a hundred', 'centi|metre#one hundredth of a metre', 'century#a period of a hundred years'],
      [1, 'mille', 'a thousand', 'milli|metre#one thousandth of a metre', 'mill|ennium#a period of a thousand years#The second part comes from annus, “year”.'],
      [1, 'decem', 'ten', 'deci|metre#one tenth of a metre', 'decimal#a number system based on tens, with a point to show tenths'],
      [1, 'aequus', 'equal', 'equation#a statement that two amounts are the same, joined by =', 'equi|lateral#with all its sides the same length'],
      [1, 'multus', 'many', 'multi|ply#to make a number a certain number of times bigger', 'multiple#a number that is in another number’s times table'],
      [2, 'latus, lateris', 'side', 'equi|lateral#with all its sides the same length', 'quadri|lateral#a flat shape with four straight sides'],
      [2, 'frango, fractum', 'I break', 'fraction#a part of a whole, as if broken off it'],
      [2, 'rectus', 'straight, right', 'rect|angle#a four-sided shape whose corners are all right angles'],
      [2, 'medius', 'middle', 'median#the middle value when a set of numbers is put in order'],
      [2, 'seco, sectum', 'I cut', 'bi|sect#to cut into two equal parts', 'inter|sect#to cross over each other', 'sector#a slice of a circle cut off by two radii'],
      [2, 'numerus', 'number', 'numerator#the top number of a fraction, which counts the parts', 'numeral#a symbol that stands for a number'],
      [2, 'circum', 'around', 'circum|ference#the distance all the way round a circle'],
      [2, 'integer', 'whole, untouched', 'integer#a whole number, not a fraction'],
      [3, 'tango, tactum', 'I touch', 'tangent#a straight line that touches a curve at just one point'],
      [3, 'nomen', 'name', 'de|nominator#the bottom number of a fraction, which names the size of the parts (halves, thirds, quarters)'],
      [3, 'pono, positum', 'I put, I place', 'ex|ponent#the small raised number that says how many times to multiply a number by itself'],
      [3, 'vertex', 'top, highest point', 'vertical#going straight up and down'],
    ],
    odd: [
      [1, 'Which word does NOT come from Latin centum, “a hundred”?', 'centre', ['century', 'centimetre', 'centipede'], 'Centre comes from Greek κέντρον (kentron), the sharp point of a pair of compasses. A centipede was thought to have a hundred feet.'],
      [2, 'Which word does NOT come from Latin seco, sectum, “I cut”?', 'select', ['bisect', 'sector', 'insect'], 'Select comes from se- “apart” and lego “I choose”. An insect’s body looks “cut into” sections.'],
    ],
    order: [
      [1, 'Put these lengths in order, shortest first.', ['millimetre', 'centimetre', 'decimetre', 'metre'], 'milli- is a thousandth (mille), centi- a hundredth (centum), deci- a tenth (decem).'],
    ] },

  { id: 'biology', icon: '🌿', name: 'Biology', la: 'Vita',
    roots: [
      [1, 'pes, pedis', 'foot', 'centi|pede#a creature with a very large number of legs', 'bi|ped#an animal that walks on two feet', 'quadru|ped#an animal that walks on four feet'],
      [1, 'vivo', 'I live', 'sur|vive#to stay alive', 'vivi|parous#giving birth to live young, not laying eggs'],
      [1, 'flos, floris', 'flower', 'florist#someone who sells flowers', 'flora#all the plants of a particular place'],
      [1, 'in + seco', 'cut into', 'in|sect#a small creature whose body is in three sections#From insectum, “cut into”.'],
      [2, 'caro, carnis', 'flesh, meat', 'carni|vore#an animal that eats meat'],
      [2, 'voro', 'I devour, I swallow', 'carni|vore#an animal that eats meat', 'herbi|vore#an animal that eats only plants', 'omni|vore#an animal that eats both plants and meat'],
      [2, 'herba', 'grass, plant', 'herbi|vore#an animal that eats only plants', 'herbal#made from plants'],
      [2, 'omnis', 'all', 'omni|vore#an animal that eats both plants and meat'],
      [2, 'dens, dentis', 'tooth', 'dentist#a doctor for teeth', 'dentine#the hard layer of a tooth under the enamel'],
      [2, 'lac, lactis', 'milk', 'lactose#the sugar found in milk'],
      [2, 'mamma', 'breast', 'mammal#an animal whose mothers feed their young with their own milk'],
      [2, 'spiro', 'I breathe', 're|spiration#the process in living cells that releases energy from food', 'spiracle#a tiny breathing hole in the side of an insect'],
      [2, 'germen', 'sprout, bud', 'germinate#to begin to grow from a seed'],
      [3, 'ovum', 'egg', 'ovary#the part of a flower or of a female animal where eggs are made', 'ovi|parous#laying eggs that hatch outside the body'],
      [3, 'pario', 'I give birth, I produce', 'ovi|parous#laying eggs that hatch outside the body', 'vivi|parous#giving birth to live young, not laying eggs'],
      [3, 'nutrio', 'I feed', 'nutrient#a substance that a living thing needs in order to grow', 'nutrition#taking in and using food'],
    ],
    odd: [
      [1, 'Which word does NOT come from Latin pes, pedis, “foot”?', 'paediatrician', ['pedal', 'pedestrian', 'centipede'], 'A paediatrician is a children’s doctor, from Greek παῖς, παιδός (pais, paidos), “child”.'],
    ],
    order: [
      [3, 'Put these groups for sorting living things in order, biggest group first.', ['kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species'], 'Most of these are Latin: regnum (kingdom), classis, ordo, familia, genus “kind”, species “appearance”. Phylum is Greek φῦλον (phylon), “tribe”.'],
    ] },

  { id: 'chemistry', icon: '⚗️', name: 'Chemistry', la: 'Elementa',
    roots: [
      [1, 'aqua', 'water', 'aqueous#dissolved in water, or watery'],
      [1, 'sal', 'salt', 'saline#containing salt; salty'],
      [1, 'liquidus', 'flowing', 'liquid#a substance that flows and takes the shape of its container'],
      [1, 'solidus', 'firm, whole', 'solid#a substance that keeps its own shape'],
      [2, 'solvo, solutum', 'I loosen, I dissolve', 'dis|solve#to mix into a liquid and seem to disappear', 'solution#a liquid with something dissolved in it', 'solvent#a liquid that dissolves other substances'],
      [1, 'vapor', 'steam', 'e|vaporate#to turn from a liquid into a gas'],
      [2, 'densus', 'thick', 'con|densation#drops of liquid that form when a gas cools', 'density#how much mass is packed into a space'],
      [2, 'neuter', 'neither', 'neutral#neither an acid nor an alkali (pH 7)'],
      [1, 'misceo, mixtum', 'I mix', 'mixture#two or more substances mixed together but not joined'],
      [1, 'ferrum', 'iron', 'ferrous#containing iron'],
      [3, 'plumbum', 'lead (the metal)', 'plumber#someone who fits water pipes#Water pipes were once made of lead.'],
      [3, 'calx, calcis', 'lime, limestone', 'calcium#a metal found in limestone, chalk, bones and teeth'],
      [3, 'acidus', 'sour', 'acid#a sour substance with a pH below 7'],
    ],
    odd: [
      [1, 'Which word does NOT come from Latin aqua, “water”?', 'acquire', ['aquarium', 'aqueous', 'aqueduct'], 'Acquire comes from ad “to” and quaero “I seek”.'],
    ],
    pairs: [
      [2, 'Match each chemical symbol to its element. The symbols come from the Latin names.', [['Fe', 'iron'], ['Cu', 'copper'], ['Ag', 'silver'], ['Au', 'gold'], ['Pb', 'lead'], ['Na', 'sodium'], ['K', 'potassium'], ['Sn', 'tin']], 'Fe ferrum, Cu cuprum, Ag argentum, Au aurum, Pb plumbum, Na natrium, K kalium, Sn stannum.'],
    ] },

  { id: 'physics', icon: '🔭', name: 'Physics', la: 'Natura',
    roots: [
      [1, 'lux, lucis', 'light', 'trans|lucent#letting light through, but not clearly'],
      [1, 'sonus', 'sound', 'sonic#to do with sound', 'super|sonic#faster than the speed of sound'],
      [1, 'fortis', 'strong', 'force#a push or a pull'],
      [1, 'moveo, motum', 'I move', 'motion#movement', 'motor#a machine that makes something move'],
      [1, 'vacuus', 'empty', 'vacuum#a space with nothing at all in it, not even air'],
      [2, 'trans', 'across, through', 'trans|lucent#letting light through, but not clearly', 'trans|parent#clear enough to see through', 'trans|mit#to send a signal across a distance'],
      [2, 'mitto, missum', 'I send', 'trans|mit#to send a signal across a distance', 'e|mit#to send out light, heat or sound'],
      [2, 'super', 'above, beyond', 'super|sonic#faster than the speed of sound'],
      [2, 'gravis', 'heavy', 'gravity#the force that pulls things towards the Earth'],
      [2, 'pendeo', 'I hang', 'pendulum#a weight that hangs and swings to and fro'],
      [2, 'frico, frictum', 'I rub', 'friction#the force that slows things down when they rub together'],
      [2, 'radius', 'ray', 'radiation#energy that spreads out as rays or waves'],
      [2, 'flecto, flexum', 'I bend', 're|flect#to bounce light or sound back', 'flexible#able to bend easily without breaking'],
      [2, 'velox, velocis', 'fast', 'velocity#speed in a particular direction'],
      [3, 'celer', 'quick', 'ac|celerate#to speed up'],
      [3, 'frango, fractum', 'I break', 're|fraction#the bending of light as it passes from one material into another'],
      [3, 'opacus', 'shady, dark', 'opaque#not letting any light through'],
    ],
    odd: [
      [2, 'Which word does NOT come from Latin lux, lucis, “light”?', 'luxury', ['lucid', 'translucent', 'Lucifer'], 'Luxury comes from luxus, “excess, extravagance”. Lucifer means “light-bringer”.'],
    ] },

  { id: 'geography', icon: '🌍', name: 'Geography', la: 'Terrae',
    roots: [
      [1, 'terra', 'land, earth', 'terrain#the kind of land in an area, such as hilly or flat', 'sub|terranean#under the ground', 'Medi|terranean#the sea in the middle of the lands, between Europe and Africa', 'territory#an area of land that belongs to someone'],
      [1, 'mare', 'sea', 'marine#to do with the sea', 'maritime#near the sea, or to do with ships'],
      [1, 'populus', 'the people', 'population#the number of people who live in a place'],
      [1, 'urbs', 'city', 'urban#to do with towns and cities', 'sub|urb#a district on the edge of a city'],
      [1, 'sub', 'under, near', 'sub|terranean#under the ground', 'sub|urb#a district on the edge of a city'],
      [2, 'rus, ruris', 'the countryside', 'rural#to do with the countryside'],
      [2, 'medius', 'middle', 'Medi|terranean#the sea in the middle of the lands, between Europe and Africa'],
      [2, 'aequus', 'equal', 'equator#the imaginary line that divides the Earth into two equal halves'],
      [2, 'fluo', 'I flow', 'con|fluence#the place where two rivers flow together'],
      [2, 'rodo, rosum', 'I gnaw', 'e|rosion#the wearing away of land by water, wind or ice'],
      [2, 'pono, positum', 'I put, I place', 'de|position#the laying down of sand and mud carried by a river'],
      [2, 'migro', 'I move home', 'migration#the movement of people or animals from one place to another', 'im|migrant#a person who has come into a country to live'],
      [2, 'aqua + fero', 'water + I carry', 'aqui|fer#a layer of rock that holds water underground'],
      [3, 'latus', 'wide', 'latitude#how far north or south of the Equator a place is'],
      [3, 'longus', 'long', 'longitude#how far east or west a place is'],
      [3, 'tributum', 'a payment, tribute', 'tributary#a smaller river that flows into a larger one'],
    ],
    odd: [
      [1, 'Which word does NOT come from Latin terra, “land”?', 'terrible', ['terrain', 'territory', 'Mediterranean'], 'Terrible comes from terreo, “I frighten”.'],
      [1, 'Which word does NOT come from Latin mare, “sea”?', 'marathon', ['marine', 'submarine', 'maritime'], 'The marathon is named after Marathon in Greece, the town where the Athenians beat the Persians in 490 BC.'],
    ] },

  { id: 'english', icon: '📚', name: 'English', la: 'Verba',
    roots: [
      [1, 'scribo, scriptum', 'I write', 'de|scribe#to say what something is like', 'manu|script#a book or text written by hand', 'post|script#a note added after the end of a letter (P.S.)'],
      [1, 'manus', 'hand', 'manu|script#a book or text written by hand', 'manual#done by hand'],
      [1, 'post', 'after', 'post|script#a note added after the end of a letter (P.S.)'],
      [1, 'audio', 'I hear', 'audience#the people who listen to or watch a performance', 'audible#loud enough to be heard'],
      [1, 'littera', 'letter', 'literacy#being able to read and write', 'literature#written works such as poems, plays and novels'],
      [2, 'nomen', 'name', 'pro|noun#a word used instead of a noun, such as he, she or it'],
      [2, 'pro', 'for, instead of', 'pro|noun#a word used instead of a noun, such as he, she or it'],
      [2, 'verbum', 'word', 'ad|verb#a word that tells you how, when or where something happens', 'verbal#spoken, in words'],
      [2, 'ad', 'to, towards', 'ad|verb#a word that tells you how, when or where something happens', 'ad|jective#a describing word that goes with a noun'],
      [2, 'plus, pluris', 'more', 'plural#more than one'],
      [2, 'singulus', 'one at a time', 'singular#just one'],
      [2, 'figo, fixum', 'I fix, I fasten', 'pre|fix#letters fixed to the front of a word', 'suf|fix#letters fixed to the end of a word'],
      [2, 'iungo, iunctum', 'I join', 'con|junction#a joining word such as and, but or because'],
      [3, 'iacio, iactum', 'I throw', 'ad|jective#a describing word that goes with a noun', 'inter|jection#a word thrown in to show feeling, such as Oh! or Ouch!', 'sub|ject#the person or thing that does the action of the verb'],
      [3, 'punctum', 'point, dot', 'punctuation#marks such as full stops, commas and question marks'],
    ],
    odd: [
      [1, 'Which word does NOT come from Latin scribo, “I write”?', 'scruple', ['describe', 'manuscript', 'scribble'], 'A scruple was a small sharp stone (scrupulus): a worry that nags at you like a stone in your shoe.'],
      [2, 'Which word does NOT come from Latin verbum, “word”?', 'vermin', ['verb', 'adverb', 'verbal'], 'Vermin comes from vermis, “worm”.'],
    ] },

  { id: 'music', icon: '🎵', name: 'Music', la: 'Musica',
    roots: [
      [1, 'solus', 'alone', 'solo#a piece or part performed by one person'],
      [1, 'duo', 'two', 'duet#a piece for two performers'],
      [1, 'quattuor', 'four', 'quartet#a group of four performers'],
      [1, 'sonus', 'sound', 'sonata#a piece of music to be played (sounded) rather than sung', 'uni|son#everyone singing or playing the same note'],
      [1, 'unus', 'one', 'uni|son#everyone singing or playing the same note'],
      [1, 'audio', 'I hear', 'audition#a short performance to try for a part', 'audience#the people who listen to or watch a performance'],
      [2, 'quinque', 'five', 'quintet#a group of five performers'],
      [2, 'canto', 'I sing', 'cantata#a piece of music for voices and instruments', 'chant#a song sung on one or two notes, over and over'],
      [2, 'fortis', 'strong, brave', 'forte#loudly', 'fortissimo#very loudly'],
      [2, 'cresco', 'I grow', 'crescendo#getting gradually louder', 'de|crescendo#getting gradually quieter'],
      [2, 'vox, vocis', 'voice', 'vocal#sung, or to do with the voice'],
      [2, 'octo', 'eight', 'octave#the gap from one note to the next note with the same name, eight notes higher'],
      [3, 'clavis', 'key', 'clef#the sign at the start of a stave that shows which notes the lines stand for'],
      [3, 'inter', 'between', 'inter|val#the gap between two notes#Vallum is a rampart: an interval was the space between two ramparts.'],
      [3, 'ludo', 'I play', 'pre|lude#a short piece played before a longer one'],
      [3, 'tempus', 'time', 'tempo#the speed of a piece of music'],
    ],
    odd: [
      [1, 'Which word does NOT come from Latin sonus, “sound”?', 'season', ['sonata', 'unison', 'resonate'], 'Season comes from satio, “sowing”: the time of year for sowing seeds.'],
    ],
    order: [
      [1, 'Put these in order, fewest performers first.', ['solo', 'duet', 'trio', 'quartet', 'quintet'], 'solus “alone”, duo 2, tres 3, quattuor 4, quinque 5.'],
      [2, 'Put these in order, quietest first.', ['pianissimo', 'piano', 'mezzo piano', 'mezzo forte', 'forte', 'fortissimo'], 'piano comes from planus “smooth, soft”, forte from fortis “strong”, mezzo from medius “middle”, and -issimo is the Latin superlative -issimus, “very”.'],
    ] },

  { id: 'rs', icon: '🕊️', name: 'RS', la: 'Religio',
    roots: [
      [1, 'credo', 'I believe', 'creed#a statement of what someone believes', 'in|credible#too strange to be believed'],
      [1, 'sanctus', 'holy', 'sanctuary#a holy place; also a place of safety', 'saint#a very holy person'],
      [1, 'deus', 'god', 'deity#a god or goddess'],
      [1, 'sacer', 'holy, sacred', 'sacred#holy, set apart for God or a god', 'sacri|fice#an offering made to God or a god'],
      [2, 'crux, crucis', 'cross', 'cruci|fix#a model of Jesus on the cross', 'crucifixion#putting someone to death on a cross'],
      [2, 'figo, fixum', 'I fix, I fasten', 'cruci|fix#a model of Jesus on the cross'],
      [2, 'pax, pacis', 'peace', 'pacifist#someone who believes that all war is wrong'],
      [2, 'omnis', 'all', 'omni|potent#all-powerful', 'omni|present#present everywhere at once', 'omni|scient#knowing everything'],
      [2, 'caro, carnis', 'flesh', 'in|carnation#God becoming a human being, in Jesus'],
      [2, 'surgo, surrectum', 'I rise', 're|surrection#rising again from the dead'],
      [2, 'mitto, missum', 'I send', 'missionary#someone sent to spread their faith'],
      [3, 'scio', 'I know', 'omni|scient#knowing everything', 'con|science#the sense inside you of what is right and wrong'],
      [3, 'potens', 'powerful', 'omni|potent#all-powerful'],
      [3, 'peregrinus', 'foreigner, traveller', 'pilgrim#someone who makes a journey to a holy place'],
    ],
    odd: [
      [1, 'Which word does NOT come from Latin credo, “I believe”?', 'create', ['creed', 'credible', 'incredible'], 'Create comes from creo, “I make, I bring into being”.'],
    ] },

  { id: 'history', icon: '🏛️', name: 'History', la: 'Historia',
    roots: [
      [1, 'rex, regis', 'king', 'regal#fit for a king or queen', 'regi|cide#the killing of a king'],
      [1, 'bellum', 'war', 're|bel#to fight against the people in charge', 'belli|gerent#ready to fight; aggressive'],
      [1, 'annus', 'year', 'annual#happening every year', 'annals#a year-by-year record of events'],
      [1, 'civis', 'citizen', 'civil#to do with the citizens of a country, as when they fight each other in a war', 'civilisation#a society with towns, laws and writing'],
      [2, 'senex, senis', 'old man', 'senate#the council of elders that governed Rome', 'senior#older, or higher in rank'],
      [2, 'lex, legis', 'law', 'legal#allowed by the law', 'legislation#laws made by a parliament'],
      [2, 'imperium', 'command, power', 'imperial#to do with an empire or an emperor'],
      [2, 'vinco, victum', 'I conquer', 'in|vincible#impossible to defeat', 'victory#winning a battle or a contest'],
      [2, 'dico, dictum', 'I say', 'dictator#a ruler with total power#In Rome, a dictator was chosen to rule for six months in an emergency.'],
      [2, 'res publica', 'the public thing, the state', 're|public#a country without a king or queen, where the people choose their leaders'],
      [2, 'colo', 'I farm, I live in', 'colony#a settlement in a new land, ruled by the home country'],
      [3, 'caedo', 'I kill', 'regi|cide#the killing of a king'],
      [3, 'decem', 'ten', 'decimate#to kill one in every ten; now, to destroy a large part of something#It was a Roman army punishment.'],
    ],
    odd: [
      [1, 'Which word does NOT come from Latin bellum, “war”?', 'belly', ['rebel', 'belligerent', 'bellicose'], 'Belly is an Old English word, belig, “bag”.'],
    ] },

  { id: 'pe', icon: '🏃', name: 'PE', la: 'Ludi',
    roots: [
      [1, 'pello, pulsum', 'I push, I beat', 'pulse#the beat of your heart that you can feel in your wrist or neck'],
      [1, 'vinco, victum', 'I conquer', 'victory#winning a game, a race or a battle'],
      [1, 'agilis', 'quick, nimble', 'agility#being able to move and change direction quickly'],
      [1, 'musculus', 'little mouse', 'muscle#tissue that tightens to move parts of the body#A flexing muscle was thought to look like a little mouse running under the skin.'],
      [1, 'flecto, flexum', 'I bend', 'flexor#a muscle that bends a joint', 'flexibility#how far your joints and muscles can bend and stretch'],
      [2, 'tendo, tensum', 'I stretch', 'ex|tensor#a muscle that straightens a joint', 'tendon#a strong cord that joins a muscle to a bone'],
      [1, 'roto', 'I turn (like a wheel)', 'rotation#turning round a fixed point, like the arm in bowling'],
      [2, 'lac, lactis', 'milk', 'lactic#describes the acid that builds up in tired muscles during hard exercise#It was first found in sour milk.'],
      [2, 'verto', 'I turn', 'vertebra#one of the small bones that make up the backbone'],
      [3, 'duco, ductum', 'I lead', 'ab|duction#moving a limb away from the middle of the body', 'ad|duction#moving a limb towards the middle of the body'],
      [3, 'ab', 'away from', 'ab|duction#moving a limb away from the middle of the body'],
      [3, 'sedeo', 'I sit', 'sedentary#spending a lot of time sitting down; not active'],
      [3, 'stamen, staminis', 'thread', 'stamina#the ability to keep going for a long time#The Fates spun the thread of each person’s life.'],
    ],
    odd: [
      [2, 'Which word does NOT come from Latin corpus, “body”?', 'corridor', ['corpse', 'corporal', 'corps'], 'Corridor comes from Italian correre, “to run” (Latin curro): a passage you run along.'],
    ] },

  { id: 'computing', icon: '💻', name: 'Computing', la: 'Machinae',
    roots: [
      [1, 'computo', 'I calculate, I count up', 'computer#a machine that stores and processes information'],
      [1, 'digitus', 'finger', 'digit#a single number from 0 to 9', 'digital#storing information as numbers'],
      [1, 'deleo', 'I destroy, I wipe out', 'delete#to remove completely'],
      [1, 'video', 'I see', 'video#moving pictures recorded or shown on a screen'],
      [1, 'navigo', 'I sail', 'navigate#to find your way round a website, or across the sea'],
      [1, 'virus', 'poison', 'virus#a harmful program that spreads from computer to computer'],
      [2, 'bini', 'two at a time', 'binary#a number system that uses only two digits, 0 and 1'],
      [2, 'curro, cursum', 'I run', 'cursor#the marker that moves across the screen'],
      [2, 'inter', 'between', 'inter|net#the network that links computers all over the world', 'inter|face#the screen and controls through which a person uses a computer'],
      [2, 'premo, pressum', 'I press', 'com|press#to squeeze a file to make it smaller'],
      [2, 'porto', 'I carry', 'portable#light enough to be carried about'],
      [2, 'moneo', 'I warn, I advise', 'monitor#a screen that shows what the computer is doing'],
      [2, 'do, datum', 'I give', 'data#facts and figures that are given to a computer'],
      [3, 'facies', 'face', 'inter|face#the screen and controls through which a person uses a computer'],
    ],
    odd: [
      [2, 'Which word does NOT come from Latin computo, “I count up”?', 'compass', ['computer', 'compute', 'count'], 'Compass comes from com- and passus, “step”. Count really does come from computo, through French conter.'],
    ] },
  ],
};
