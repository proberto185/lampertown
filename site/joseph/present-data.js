// Joseph in presenter mode: two lessons on the Lampertown teaching cycle,
// Engage → Instruct → Apply → Assess, written for teens of every age (works for adults too).
// Each Instruct step names a view for the big screen (see present-stage.html):
//   {pic: 'jo3_pit'}     a picture from the story, with a slow push-in
//   {stair: 2}           the down-and-up staircase, marked at a scene (0–15)
//   {dream: 'dr_kine'}   one of the six dreams, with how it came true
//   {grain: 6}           the storehouses in year 0–13 of the fourteen
//   {map: 'sold'}        the map: 'search', 'sold' or 'family'
// Scripture is the King James Version, quoted exactly.
window.JOSEPH_LESSONS = [
  {
    id: 'down', title: '1. The LORD Was with Joseph', sub: 'Down into the pit and the prison (Genesis 37–40)',
    big: 'Joseph went down, and down again, and at every step Scripture says the same thing: the LORD was with him.',
    verse: {t: 'But the LORD was with Joseph, and shewed him mercy, and gave him favour in the sight of the keeper of the prison.', r: 'Genesis 39:21'},
    hook: 'Have you ever done the right thing and had it go badly for you anyway?',
    why: 'Joseph was hated, sold, lied about and forgotten, often because he did what was right. This lesson walks down the staircase with him and looks for God at the bottom.',
    obj: ['Retell how Joseph went from his father’s favourite son to a forgotten prisoner (Genesis 37–40).', 'Identify the repeated phrase “the LORD was with Joseph” and where it appears (39:2, 3, 21, 23).', 'Explain why Joseph refused Potiphar’s wife, in his own words (39:9).'],
    live: 'Joseph didn’t wait to be faithful until life got better. He worked hard as a slave and as a prisoner. Where are you tempted to coast because things aren’t going your way?',
    home: 'Read Genesis 39. Count how many times it says the LORD was with Joseph, and note where Joseph was each time.',
    pray: 'Lord, thank You that You are with Your people in the pit and the prison as much as in the palace. Help us do what is right even when it costs us.',
    check: [['How old was Joseph when the story begins?', 'Seventeen (37:2).'],
      ['What did the brothers sell Joseph for?', 'Twenty pieces of silver (37:28).'],
      ['What did Joseph say to Potiphar’s wife?', '“How then can I do this great wickedness, and sin against God?” (39:9).']],
    steps: [
      {view: {pic: 'jo1_coat'}, t: 'A coat of many colours', r: 'Genesis 37:1–11', vr: 'Genesis 37:3', v: 'Now Israel loved Joseph more than all his children, because he was the son of his old age: and he made him a coat of many colours.',
        say: 'Jacob made no secret of his favourite. Then Joseph told his brothers two dreams: their sheaves bowing to his sheaf, and the sun, moon and eleven stars bowing to him. “They hated him yet the more.”',
        point: 'The coat, and the brothers’ faces.',
        ask: [['Notice', 'What two things made the brothers hate Joseph?'], ['Wonder', 'Was Jacob wise to show his favourite so openly?']]},
      {view: {stair: 2}, t: 'Down into the pit', r: 'Genesis 37:18–24', vr: 'Genesis 37:24', v: 'And they took him, and cast him into a pit: and the pit was empty, there was no water in it.',
        say: 'Sent to check on his brothers at Dothan, Joseph walked into a plot. “Behold, this dreamer cometh.” Reuben talked them out of killing him, so they stripped his coat and threw him into a dry cistern.',
        point: 'The first step down.',
        ask: [['Notice', 'Which brother tried to save him, and why did he fail?']]},
      {view: {map: 'sold'}, t: 'Sold into Egypt', r: 'Genesis 37:25–36', vr: 'Genesis 37:28', v: 'And sold Joseph to the Ishmeelites for twenty pieces of silver: and they brought Joseph into Egypt.',
        say: 'A caravan came by carrying spices to Egypt. Judah said, “What profit is it if we slay our brother?” and they sold him. Then they dipped his coat in a goat’s blood and let their father believe he was dead.',
        point: 'The road from Dothan down to Egypt.',
        ask: [['Connect', 'Another Man was sold for pieces of silver (Matthew 26:15). What do you notice?']]},
      {view: {pic: 'jo6_potiphar'}, t: '“The LORD was with Joseph”', r: 'Genesis 39:1–6', vr: 'Genesis 39:2', v: 'And the LORD was with Joseph, and he was a prosperous man; and he was in the house of his master the Egyptian.',
        say: 'A slave in a strange land, and the first thing Scripture says is that the LORD was with him. Potiphar saw it too, and put Joseph in charge of everything he owned.',
        point: 'Joseph at work, not sulking.',
        ask: [['Notice', 'How did Potiphar know the LORD was with Joseph (39:3)?']]},
      {view: {pic: 'jo7_flee'}, t: 'He fled', r: 'Genesis 39:7–20', vr: 'Genesis 39:9', v: 'How then can I do this great wickedness, and sin against God?',
        say: 'Potiphar’s wife pressed him day after day. Joseph said no, and called it what it was: sin against God. When she grabbed him, he ran and left his garment in her hand. She lied, and Joseph went to prison for doing right.',
        point: 'Joseph running, the garment left behind.',
        ask: [['Notice', 'Who does Joseph say he would be sinning against?'], ['Connect', '“Flee also youthful lusts” (2 Timothy 2:22). Why is running sometimes the bravest thing?']]},
      {view: {stair: 7}, t: 'The bottom of the staircase', r: 'Genesis 39:20–40:23', vr: 'Genesis 40:23', v: 'Yet did not the chief butler remember Joseph, but forgat him.',
        say: 'Even in prison the LORD was with him, and the keeper put him in charge. He told Pharaoh’s butler and baker what their dreams meant, and asked the butler to remember him. The butler forgot him for two full years.',
        point: 'The lowest step: the prison.',
        ask: [['Wonder', 'What do you think Joseph prayed during those two years?']]}
    ]
  },
  {
    id: 'up', title: '2. God Meant It unto Good', sub: 'Up to the palace, and forgiveness (Genesis 41–50)',
    big: 'What Joseph’s brothers meant for evil, God meant for good, and He does the same in the gospel.',
    verse: {t: 'But as for you, ye thought evil against me; but God meant it unto good, to bring to pass, as it is this day, to save much people alive.', r: 'Genesis 50:20'},
    hook: 'If you had the power to get even with people who had wronged you, what would you do with it?',
    why: 'In one day Joseph went from the prison to Pharaoh’s right hand. Years later his brothers bowed before him, and he had all the power to punish them. This lesson watches what he did with it.',
    obj: ['Explain Pharaoh’s two dreams and Joseph’s plan for the fourteen years (Genesis 41).', 'Describe how Joseph tested his brothers and how Judah had changed (Genesis 44).', 'State in your own words what Joseph meant by Genesis 50:20, and how it points to the cross.'],
    live: 'Joseph forgave his brothers before they deserved it. Is there someone you need to forgive “even as God for Christ’s sake hath forgiven you” (Ephesians 4:32)?',
    home: 'Read Genesis 45:1–15 and 50:15–21. Write down every sentence where Joseph mentions God.',
    pray: 'Father, thank You for meaning good even when people mean evil. Thank You for forgiving us in Jesus. Help us forgive the way we have been forgiven.',
    check: [['How old was Joseph when he stood before Pharaoh?', 'Thirty (41:46).'],
      ['What did Pharaoh’s two dreams mean?', 'Seven years of plenty followed by seven years of famine; the dream was doubled because “the thing is established by God” (41:26–32).'],
      ['What did Joseph tell his brothers about why he was sent to Egypt?', '“God did send me before you to preserve life” (45:5); “ye thought evil against me; but God meant it unto good” (50:20).']],
    steps: [
      {view: {dream: 'dr_kine'}, t: 'Pharaoh dreams', r: 'Genesis 41:1–32', vr: 'Genesis 41:16', v: 'And Joseph answered Pharaoh, saying, It is not in me: God shall give Pharaoh an answer of peace.',
        say: 'Seven fat cows eaten by seven thin ones; seven full ears swallowed by seven thin. No one could explain it, until the butler finally remembered Joseph. Before Joseph said a word about the dreams, he gave God the credit.',
        point: 'Seven and seven.',
        ask: [['Notice', 'What were Joseph’s first words to Pharaoh?'], ['Wonder', 'Why was the dream given twice (41:32)?']]},
      {view: {pic: 'jo11_ruler'}, t: '“Bow the knee”', r: 'Genesis 41:37–46', vr: 'Genesis 41:43', v: 'And he made him to ride in the second chariot which he had; and they cried before him, Bow the knee: and he made him ruler over all the land of Egypt.',
        say: 'In a single day: Pharaoh’s ring, fine linen, a gold chain and the second chariot. Joseph was thirty, thirteen years after the pit.',
        point: 'The top of the staircase.',
        ask: [['Connect', '“That at the name of Jesus every knee should bow” (Philippians 2:10). Who else went down before He was lifted up?']]},
      {view: {grain: 6}, t: 'Seven years of plenty', r: 'Genesis 41:47–49', vr: 'Genesis 41:49', v: 'And Joseph gathered corn as the sand of the sea, very much, until he left numbering; for it was without number.',
        say: 'For seven years Joseph stored a fifth of the harvest in every city. Then the famine came “in all lands”, and only Egypt had bread.',
        point: 'The storehouses full.',
        ask: [['Notice', 'What did Pharaoh tell the starving people to do? (“Go unto Joseph”, 41:55)']]},
      {view: {dream: 'dr_sheaves'}, t: 'The sheaves bow', r: 'Genesis 42:1–9', vr: 'Genesis 42:6', v: 'And Joseph’s brethren came, and bowed down themselves before him with their faces to the earth.',
        say: 'Twenty-one years after the pit, ten brothers came to buy grain and bowed to the ground before a lord they didn’t recognize. “And Joseph remembered the dreams which he dreamed of them.”',
        point: 'The dream, and how it came true.',
        ask: [['Wonder', 'Why do you think Joseph didn’t tell them who he was right away?']]},
      {view: {pic: 'jo14_cup'}, t: 'The cup in Benjamin’s sack', r: 'Genesis 44', vr: 'Genesis 44:33', v: 'Now therefore, I pray thee, let thy servant abide instead of the lad a bondman to my lord; and let the lad go up with his brethren.',
        say: 'Joseph had his silver cup hidden in Benjamin’s sack. Would the brothers abandon their father’s favourite again? Judah, who once said “let us sell him”, now offered himself as a slave in Benjamin’s place.',
        point: 'The cup, and the brothers’ shock.',
        ask: [['Connect', 'Judah offered to take Benjamin’s punishment. Who came from Judah’s line and took our punishment (Hebrews 7:14)?']]},
      {view: {pic: 'jo15_reveal'}, t: '“I am Joseph”', r: 'Genesis 45:1–15', vr: 'Genesis 45:5', v: 'Now therefore be not grieved, nor angry with yourselves, that ye sold me hither: for God did send me before you to preserve life.',
        say: 'Joseph sent everyone out and wept so loudly the Egyptians heard. “I am Joseph.” His brothers were terrified. He had every power to punish them; instead he kissed them and wept over them.',
        point: 'Joseph’s open arms.',
        ask: [['Notice', 'How many times does Joseph mention God in 45:5–9?']]},
      {view: {map: 'family'}, t: 'The family comes down', r: 'Genesis 46; 50:15–21', vr: 'Genesis 50:20', v: 'But as for you, ye thought evil against me; but God meant it unto good, to bring to pass, as it is this day, to save much people alive.',
        say: 'Jacob came down to Egypt with seventy of his family, and Joseph fell on his neck and wept. Years later, after Jacob died, the brothers were afraid again. Joseph answered with the verse that sums up his whole life.',
        point: 'From Hebron by way of Beersheba to Goshen.',
        ask: [['Connect', 'At the cross people did the worst thing ever done. How did God mean it for good (Acts 2:23–24)?']]}
    ]
  }
];
