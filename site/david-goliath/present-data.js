// David and Goliath in presenter mode: two lessons on the Lampertown teaching cycle,
// Engage → Instruct → Apply → Assess, written for teens (works for older kids and adults too).
// Each Instruct step names a view for the big screen (see present-stage.html):
//   {pic: 'dg2_challenge'}            a picture from the story, with a slow push-in
//   {tall: 'door'}                    Goliath, a soldier and David to scale, beside a doorway / hoop / ceiling
//   {weigh: 1}                        Goliath's armor against David's sling and stones
//   {phys: [100, 34, 8]}              the stone: mass in g, speed in m/s, forehead bone in mm
//   {map: 'walk'}                     the Valley of Elah map: 'camps', 'walk' or 'chase'
// Scripture is the King James Version, quoted exactly.
window.DAVID_LESSONS = [
  {
    id: 'battle', title: '1. The Battle Is the LORD’s', sub: 'A shepherd, a giant and the living God',
    big: 'David did not win because he was brave or skilled; he won because he trusted the living God, and the battle was the LORD’s.',
    verse: {t: 'And all this assembly shall know that the LORD saveth not with sword and spear: for the battle is the LORD’s, and he will give you into our hands.', r: '1 Samuel 17:47'},
    hook: 'What is the biggest “giant” a person your age might face: something that makes everyone else back away?',
    why: 'Everyone in Israel’s army saw the same giant. Only one of them saw the living God. This lesson walks through 1 Samuel 17 and asks what made the difference.',
    obj: ['Retell the story of David and Goliath in order, from the standoff to the Philistines’ flight (1 Samuel 17).', 'Explain why David was confident: God had delivered him before, and Goliath had defied the living God (17:26, 36–37).', 'State in your own words what David meant by “the battle is the LORD’s” (17:47).'],
    live: 'David’s courage grew in private, with the sheep, long before anyone watched. Where is God training you right now, in the small and unseen things?',
    home: 'Read 1 Samuel 17 in one sitting. Underline every time David mentions God. Then list what Saul, Eliab and Goliath each said about David.',
    pray: 'Lord, You are the living God. When we are afraid, help us to remember what You have already done, and to trust that the battle is Yours.',
    check: [['How long did Goliath challenge Israel before David came?', 'Forty days, “morning and evening” (17:16).'],
      ['What reason did David give Saul for believing he could win?', '“The LORD that delivered me out of the paw of the lion, and out of the paw of the bear, he will deliver me out of the hand of this Philistine” (17:37).'],
      ['Why did David say God would give him the victory?', '“That all the earth may know that there is a God in Israel” and “that the LORD saveth not with sword and spear: for the battle is the LORD’s” (17:46–47).']],
    steps: [
      {view: {map: 'camps'}, t: 'Two armies, one valley', r: '1 Samuel 17:1–3', vr: '1 Samuel 17:3', v: 'And the Philistines stood on a mountain on the one side, and Israel stood on a mountain on the other side: and there was a valley between them.',
        say: 'The Philistines had pushed up the Valley of Elah toward the hill country of Judah. Saul’s army blocked the way on the opposite ridge. Neither side wanted to go down into the valley first.',
        point: 'The brook down the middle of the valley: remember it.',
        ask: [['Notice', 'Which side of the valley was each army on?'], ['Wonder', 'Why might neither army want to attack first?']]},
      {view: {pic: 'dg2_challenge'}, t: '“Choose you a man”', r: '1 Samuel 17:4–11, 16', vr: '1 Samuel 17:10', v: 'And the Philistine said, I defy the armies of Israel this day; give me a man, that we may fight together.',
        say: 'Goliath offered a deal: one champion against one champion, and the loser’s people become servants. For forty days, morning and evening, he came out and shouted. “When Saul and all Israel heard those words of the Philistine, they were dismayed, and greatly afraid” (17:11).',
        point: 'Look at the soldiers in front. Nobody steps forward.',
        ask: [['Notice', 'Whom does Goliath say he is defying?'], ['Connect', 'Saul was head and shoulders taller than anyone in Israel (1 Samuel 9:2). Who should have gone?']]},
      {view: {pic: 'dg4_eliab'}, t: '“Is there not a cause?”', r: '1 Samuel 17:17–30', vr: '1 Samuel 17:26', v: 'For who is this uncircumcised Philistine, that he should defy the armies of the living God?',
        say: 'David came with bread and cheese from Bethlehem and heard the giant for himself. Everyone else talked about the reward. David talked about God. His oldest brother Eliab was furious: “I know thy pride, and the naughtiness of thine heart.”',
        point: 'Eliab’s face, and David’s.',
        ask: [['Notice', 'What does David call God in verse 26?'], ['Wonder', 'Why do you think Eliab got so angry?']]},
      {view: {pic: 'dg5_saul'}, t: 'The lion and the bear', r: '1 Samuel 17:32–37', vr: '1 Samuel 17:37', v: 'The LORD that delivered me out of the paw of the lion, and out of the paw of the bear, he will deliver me out of the hand of this Philistine.',
        say: 'Saul said, “Thou art but a youth, and he a man of war from his youth.” David answered with what God had already done. Out in the fields, alone, God had given him victory over a lion and a bear.',
        point: 'David is telling the king a shepherd’s story.',
        ask: [['Notice', 'Who does David give the credit to for the lion and the bear?'], ['Connect', 'How can remembering what God has done before give us courage now?']]},
      {view: {pic: 'dg6_armor'}, t: '“I have not proved them”', r: '1 Samuel 17:38–40', vr: '1 Samuel 17:40', v: 'And he took his staff in his hand, and chose him five smooth stones out of the brook, and put them in a shepherd’s bag which he had, even in a scrip; and his sling was in his hand.',
        say: 'Saul put his own helmet and coat of mail on David, and David could hardly walk. He took them off. He went down to the brook and chose five smooth stones, and went with the sling God had already taught him to use.',
        point: 'The armor doesn’t fit. It isn’t David’s.',
        ask: [['Wonder', 'Why might David have been safer without the king’s armor?']]},
      {view: {pic: 'dg8_charge'}, t: '“In the name of the LORD of hosts”', r: '1 Samuel 17:41–48', vr: '1 Samuel 17:45', v: 'Then said David to the Philistine, Thou comest to me with a sword, and with a spear, and with a shield: but I come to thee in the name of the LORD of hosts, the God of the armies of Israel, whom thou hast defied.',
        say: 'Goliath laughed at him and cursed him. David answered that God would win this day, “that all the earth may know that there is a God in Israel.” Then David ran toward the giant.',
        point: 'Which way is David running?',
        ask: [['Notice', 'List what Goliath came with, and what David came with.'], ['Wonder', 'Who was this victory meant to show the world?']]},
      {view: {pic: 'dg9_fall'}, t: 'The giant falls', r: '1 Samuel 17:49–51', vr: '1 Samuel 17:49', v: 'And David put his hand in his bag, and took thence a stone, and slang it, and smote the Philistine in his forehead, that the stone sunk into his forehead; and he fell upon his face to the earth.',
        say: 'One stone. “So David prevailed over the Philistine with a sling and with a stone… but there was no sword in the hand of David.” When the Philistines saw their champion was dead, they fled, and the army that had trembled for forty days chased them all the way to Gath and Ekron.',
        point: 'David still holds the empty sling.',
        ask: [['Connect', 'Goliath said one man would fight for his whole people. How does Jesus fight for His people (Hebrews 2:14–15)?']]}
    ]
  },
  {
    id: 'measure', title: '2. Measuring the Giant', sub: 'Height, armor and the physics of one stone',
    big: 'Goliath was every bit as big as Scripture says, and David’s stone was a real weapon; but the victory still belonged to God.',
    verse: {t: 'So David prevailed over the Philistine with a sling and with a stone, and smote the Philistine, and slew him; but there was no sword in the hand of David.', r: '1 Samuel 17:50'},
    hook: 'If you had to guess, how fast does a stone from a sling travel? Faster than a fastball, or slower?',
    why: 'First Samuel gives real numbers: Goliath’s height, the weight of his armor and spear. This lesson measures them, then uses a little physics to see why a sling stone was a weapon to be feared.',
    obj: ['Convert “six cubits and a span” into feet and compare it with things we know (1 Samuel 17:4).', 'Estimate the weight of Goliath’s armor and spearhead from the shekels given (17:5–7).', 'Use E = ½mv² to estimate whether a sling stone could crack a forehead, and explain what the numbers do and don’t show.'],
    live: 'Faith doesn’t ignore the size of the giant. David saw Goliath’s armor as clearly as anyone. He simply measured it against God. What are you measuring your problems against?',
    home: 'Work out your own height in cubits (measure from your elbow to your fingertip). How many of your cubits tall was Goliath?',
    pray: 'Lord, nothing is too big for You. Help us see our problems clearly, and see You as bigger still.',
    check: [['How tall was Goliath in feet, using an 18-inch cubit?', 'Six cubits and a span is 6 × 18 + 9 = 117 inches: 9 feet 9 inches.'],
      ['About how much did Goliath’s coat of mail weigh?', '5,000 shekels of brass (17:5), about 125 pounds.'],
      ['Roughly how fast does a slung stone travel, and is that enough?', 'About 30 to 35 m/s (70 to 80 mph). A 100 g stone at that speed carries about 55 joules, more than twice what tests show cracks a forehead.']],
    steps: [
      {view: {tall: 'door'}, t: 'Six cubits and a span', r: '1 Samuel 17:4', vr: '1 Samuel 17:4', v: 'And there went out a champion out of the camp of the Philistines, named Goliath, of Gath, whose height was six cubits and a span.',
        say: 'A cubit is the length from your elbow to your fingertip, about 18 inches. A span is half that. Six cubits and a span is 117 inches: 9 feet 9 inches. A doorway is 6 feet 8.',
        point: 'Goliath beside the door, and beside an ordinary soldier.',
        ask: [['Notice', 'How much taller than the doorway is he?']]},
      {view: {tall: 'hoop'}, t: 'As tall as a basketball rim', r: '1 Samuel 17:4', vr: '1 Samuel 17:4', v: 'Whose height was six cubits and a span.',
        say: 'A basketball rim is 10 feet off the floor. Goliath could nearly rest his chin on it. And 2 Samuel 21 names four more giants from Gath, one with six fingers on each hand.',
        point: 'The rim, and the top of his head.',
        ask: [['Wonder', 'How would you feel standing on the valley floor looking up at him?']]},
      {view: {weigh: 1}, t: 'The weigh-in', r: '1 Samuel 17:5–7', vr: '1 Samuel 17:5', v: 'And he had an helmet of brass upon his head, and he was armed with a coat of mail; and the weight of the coat was five thousand shekels of brass.',
        say: 'A shekel weighed about 11 grams. Five thousand shekels is about 125 pounds of bronze, as much as a grown woman. His spearhead was 600 shekels of iron, about 15 pounds, like a heavy bowling ball. David carried about one pound.',
        point: 'Compare the two sides of the scale.',
        ask: [['Notice', 'Which two pieces of armor does Scripture weigh?'], ['Wonder', 'What would 125 pounds of armor do to how fast you could move?']]},
      {view: {phys: [100, 34, 8]}, t: 'The physics of one stone', r: '1 Samuel 17:49', vr: '1 Samuel 17:49', v: 'And smote the Philistine in his forehead, that the stone sunk into his forehead; and he fell upon his face to the earth.',
        say: 'Energy equals one half times mass times speed squared. A 100 gram stone at 34 metres per second, about 76 miles an hour, carries about 58 joules. Laboratory tests crack the forehead bone at roughly 11 to 24 joules. That stone carries more than twice what is needed.',
        point: 'The gold bar passes the white line.',
        ask: [['Notice', 'What happens to the energy if the speed doubles?']]},
      {view: {phys: [100, 34, 16]}, t: 'What if his skull was twice as thick?', r: '1 Samuel 17:49', vr: '1 Samuel 17:50', v: 'So David prevailed over the Philistine with a sling and with a stone.',
        say: 'Nobody knows how thick Goliath’s skull was. If it was twice as thick, it might take about four times the energy, and an egg-sized stone falls short. A bigger stone of 150 to 200 grams, still an ordinary sling stone, carries enough again. The numbers say a sling was a real weapon. They don’t say a teenager would hit the one bare spot on a giant with his first stone.',
        point: 'The white line has moved past the gold bar.',
        ask: [['Wonder', 'Why do you think God chose to win this battle with a sling and not a sword?']]},
      {view: {phys: [150, 34, 16]}, t: 'Stone against bullet', r: 'Judges 20:16', vr: 'Judges 20:16', v: 'Among all this people there were seven hundred chosen men lefthanded; every one could sling stones at an hair breadth, and not miss.',
        say: 'A pistol bullet carries far more energy, but into a point the size of a pencil. A sling stone is a heavy, blunt blow: its momentum, mass times speed, is in the same range as a pistol bullet’s. Armies used slingers for thousands of years.',
        point: 'Compare the momentum column.',
        ask: [['Connect', 'David said, “the LORD saveth not with sword and spear” (17:47). Does knowing the sling was a real weapon change what he meant?']]}
    ]
  }
];
