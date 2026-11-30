// The Armor of God (Ephesians 6:10-18): shared by the Armory scene (index.html#armor) and its presenter (armor-present.html).
// Positions in BX are [left, top, width, height] on the 3200 x 1800 art in town/armor/.
window.ARMOR_DATA = (() => {
  const BX = {"lantern_lit": [450, 600, 482, 458], "peg_belt": [1709, 771, 182, 209], "peg_breastplate": [1908, 772, 194, 312], "peg_helmet": [2504, 772, 183, 250], "peg_shield": [2312, 772, 177, 431], "peg_shoes": [2114, 771, 182, 245], "peg_sword": [2752, 772, 86, 442], "soldier_back": [1134, 783, 373, 764], "soldier_glow": [729, 288, 856, 1284], "soldier_ready": [973, 412, 526, 1142], "stand": [972, 415, 527, 1139], "stand_glow": [845, 281, 744, 1351], "worn_belt": [1065, 871, 282, 238], "worn_breastplate": [1071, 616, 283, 274], "worn_helmet": [1083, 413, 209, 204], "worn_shield": [1300, 643, 195, 592], "worn_shoes": [1054, 1316, 345, 163], "worn_sword": [1016, 790, 143, 440]};
  const ORDER = ['belt', 'breastplate', 'shoes', 'shield', 'helmet', 'sword'];
  const PC = {
    belt: {name: 'Belt of truth', short: 'Belt', verse: 'Stand therefore, having your loins girt about with truth,', ref: 'Ephesians 6:14',
      roots: [['Isaiah 11:5', 'And righteousness shall be the girdle of his loins, and faithfulness the girdle of his reins.'], ['John 14:6', 'Jesus saith unto him, I am the way, the truth, and the life.']],
      roman: 'The belt held the tunic and the sword in place, so the soldier could move freely and fight without tripping.',
      guards: 'Truth holds everything else together. Every other piece hangs on it.',
      who: {name: 'Nathan', quote: 'Thou art the man.', ref: '2 Samuel 12:7', note: 'Nathan told King David the hard truth about his sin, and David turned back to God.', story: 'lib-9-5', life: 'nathan'},
      ask: 'When is it hard to tell the truth?'},
    breastplate: {name: 'Breastplate of righteousness', short: 'Breastplate', verse: 'and having on the breastplate of righteousness;', ref: 'Ephesians 6:14',
      roots: [['Isaiah 59:17', 'For he put on righteousness as a breastplate, and an helmet of salvation upon his head.'], ['1 Thessalonians 5:8', 'putting on the breastplate of faith and love; and for an helmet, the hope of salvation.']],
      roman: 'The breastplate covered the chest and protected the heart.',
      guards: 'Doing what is right, and the right standing with God that Jesus gives us. It is God’s own armor (Isaiah 59:17), given to us.',
      who: {name: 'Joseph', quote: 'How then can I do this great wickedness, and sin against God?', ref: 'Genesis 39:9', note: 'Alone in Potiphar’s house, with no one watching, Joseph chose what was right.', story: 'joseph', life: 'joseph'},
      ask: 'What helps you do right when no one is watching?'},
    shoes: {name: 'Shoes of the gospel of peace', short: 'Shoes', verse: 'And your feet shod with the preparation of the gospel of peace;', ref: 'Ephesians 6:15',
      roots: [['Isaiah 52:7', 'How beautiful upon the mountains are the feet of him that bringeth good tidings, that publisheth peace.']],
      roman: 'Hobnailed sandals gripped the ground so the soldier could stand firm and march a long way.',
      guards: 'Being ready to go, to share the good news, and to make peace.',
      who: {name: 'Philip', quote: 'and preached unto him Jesus.', ref: 'Acts 8:35', note: 'Philip ran to a traveler’s chariot on a desert road and told him the good news about Jesus.', story: 'lib-43-3'},
      ask: 'Who could you bring peace to this week?'},
    shield: {name: 'Shield of faith', short: 'Shield', verse: 'Above all, taking the shield of faith, wherewith ye shall be able to quench all the fiery darts of the wicked.', ref: 'Ephesians 6:16',
      roots: [['Genesis 15:1', 'Fear not, Abram: I am thy shield, and thy exceeding great reward.'], ['Psalm 28:7', 'The LORD is my strength and my shield; my heart trusted in him, and I am helped.']],
      roman: 'A big curved shield. Soldiers locked their shields together into a wall, and many think the leather was soaked in water to put out flaming arrows.',
      guards: 'Trusting God when doubts and fears fly at us, and standing together with other believers.',
      who: {name: 'David', quote: 'I come to thee in the name of the LORD of hosts.', ref: '1 Samuel 17:45', note: 'David faced Goliath trusting God, not a borrowed suit of armor.', story: 'elah', life: 'david'},
      ask: 'What fear could you hand to God today?'},
    helmet: {name: 'Helmet of salvation', short: 'Helmet', verse: 'And take the helmet of salvation,', ref: 'Ephesians 6:17',
      roots: [['Isaiah 59:17', 'and an helmet of salvation upon his head.'], ['1 Thessalonians 5:8', 'and for an helmet, the hope of salvation.']],
      roman: 'The helmet protected the head, where one blow could end the fight.',
      guards: 'Our minds, kept safe by the hope that we belong to God and He has saved us.',
      who: {name: 'Stephen', quote: 'Behold, I see the heavens opened, and the Son of man standing on the right hand of God.', ref: 'Acts 7:56', note: 'Even facing an angry crowd, Stephen’s hope was fixed on heaven.'},
      ask: 'How does knowing you belong to God change a hard day?'},
    sword: {name: 'Sword of the Spirit', short: 'Sword', verse: 'and the sword of the Spirit, which is the word of God:', ref: 'Ephesians 6:17',
      roots: [['Isaiah 49:2', 'And he hath made my mouth like a sharp sword.'], ['Hebrews 4:12', 'For the word of God is quick, and powerful, and sharper than any twoedged sword.']],
      roman: 'A short sword for close fighting. It is the only piece that strikes back.',
      guards: 'God’s Word, ready in our hearts to answer temptation and lies.',
      who: {name: 'Jesus', quote: 'It is written, Man shall not live by bread alone, but by every word that proceedeth out of the mouth of God.', ref: 'Matthew 4:4', note: 'Tempted in the wilderness, Jesus answered every temptation with Scripture.', life: 'jesus'},
      ask: 'Which verse could you keep ready this week?'},
    prayer: {name: 'Prayer', short: 'Prayer', verse: 'Praying always with all prayer and supplication in the Spirit, and watching thereunto with all perseverance.', ref: 'Ephesians 6:18',
      roots: [['Philippians 4:6', 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.'], ['1 Thessalonians 5:17', 'Pray without ceasing.']],
      roman: 'A soldier on watch kept a lamp burning and stayed awake through the night.',
      guards: 'Prayer keeps the whole armor on. It is how we stay close to the One who gives it.',
      who: {name: 'Daniel', quote: 'he kneeled upon his knees three times a day, and prayed, and gave thanks before his God.', ref: 'Daniel 6:10', note: 'Even when praying was against the law, Daniel kept praying at his open window.', story: 'babylon', life: 'daniel'},
      ask: 'What could you pray about together tonight?'}
  };
  const DARTS = [
    {lie: 'It’s only a little lie.', p: 'belt', v: 'Wherefore putting away lying, speak every man truth with his neighbour.', r: 'Ephesians 4:25', hint: 'Which piece is made of truth?'},
    {lie: 'God has forgotten you.', p: 'shield', v: 'For he hath said, I will never leave thee, nor forsake thee.', r: 'Hebrews 13:5', hint: 'Which piece quenches the fiery darts of doubt?'},
    {lie: 'God can’t forgive you.', p: 'breastplate', v: 'There is therefore now no condemnation to them which are in Christ Jesus.', r: 'Romans 8:1', hint: 'Which piece covers your heart with the righteousness Jesus gives?'},
    {lie: 'Get back at them.', p: 'shoes', v: 'If it be possible, as much as lieth in you, live peaceably with all men.', r: 'Romans 12:18', hint: 'Which piece carries the gospel of peace?'},
    {lie: 'Just this once. No one will see.', p: 'sword', v: 'Thy word have I hid in mine heart, that I might not sin against thee.', r: 'Psalm 119:11', hint: 'Which piece is the word of God?'},
    {lie: 'Be afraid.', p: 'shield', v: 'Fear thou not; for I am with thee: be not dismayed; for I am thy God.', r: 'Isaiah 41:10', hint: 'Which piece is about trusting God?'},
    {lie: 'You’re not good enough for heaven.', p: 'helmet', v: 'For by grace are ye saved through faith; and that not of yourselves: it is the gift of God.', r: 'Ephesians 2:8', hint: 'Which piece is the hope of salvation?'},
    {lie: 'Everyone bends the rules.', p: 'belt', v: 'Lying lips are abomination to the LORD: but they that deal truly are his delight.', r: 'Proverbs 12:22', hint: 'Which piece is made of truth?'},
    {lie: 'You’re on your own.', p: 'prayer', v: 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.', r: 'Philippians 4:6', hint: 'Who can you talk to at any time, about anything?'}
  ];
  return {BX, ORDER, PC, DARTS};
})();
