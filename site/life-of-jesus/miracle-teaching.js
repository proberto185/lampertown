// The Miracles of Jesus — teaching content for presenter mode, following the Lampertown Teaching Pattern
// (Hook → Book → Look → Took; see the project doc "teaching-pattern.md").
//
// Per miracle (keyed by its id in miracles.js / miracles_more.js):
//   big     Big Idea, one sentence a 10–13-year-old could repeat
//   hook    the opening question (anyone can answer it, no Bible knowledge needed)
//   why     one line for the teacher: why this story matters
//   read    one Scripture reference per story step (the teacher reads it from their own Bible)
//   point   one thing to point at in each step's picture
//   ask     per story step, a list of [type, question]; type is Notice, Wonder, Connect or Live
//   look    what the story shows us about God (the teacher says this on the Look step)
//   connect [type, question, younger?, older?] questions for the Look step
//   live    [type, question, younger?, older?] for the Took step
//   home    the take-home challenge
//   pray    a short prayer prompt
//   deeper  [title, link] other Lampertown pieces to explore (links are relative to life-of-jesus/present.html)
// The memory verse is the miracle's key verse (verse / vref in the miracle's data).
// Questions are written for ages 10–13; "younger" is for under 10, "older" for teens and adults.
// Check for gaps: node tools/check-lessons.js
(() => {
const LIB = n => `../present.html?p=library#b${n}/0`, MIR = id => `present.html#m-${id}`;
const MARK = ['The Gospel of Mark (the Library)', LIB(41)], LUKE = ['The Gospel of Luke (the Library)', LIB(42)],
      MATT = ['The Gospel of Matthew (the Library)', LIB(40)], JOHN = ['The Gospel of John (the Library)', LIB(43)];
const T = window.MIRACLE_TEACH = {};

T.catch = {
 big: "When we obey Jesus' word, even when it doesn't make sense, we find out who He really is.",
 hook: "Have you ever been told to try again right after something failed? How did that feel?",
 why: "Peter learns that Jesus' word is worth trusting, and that Jesus wants Peter himself, not just his fish.",
 read: ["Luke 5:1–3", "Luke 5:4–5", "Luke 5:6", "Luke 5:7–11"],
 point: ["Point to the empty nets being washed. A whole night of hard work, and nothing to show for it.",
  "Point to Peter as Jesus speaks. Peter is the expert fisherman here; Jesus is a teacher from Nazareth.",
  "Point to the net out in the deep water, straining and starting to tear.",
  "Point to Peter on his knees beside a boat so full it is sinking."],
 ask: [[["Notice", "What have the fishermen been doing all night? What did they catch?"]],
  [["Wonder", "Peter knew more about fishing than anyone in the boat. Why do you think he obeyed Jesus anyway?"]],
  [["Notice", "What is happening to the net? Why do they need the other boat?"]],
  [["Wonder", "Peter just got the biggest catch of his life. Why does he fall down and say, “Depart from me”?"]]],
 look: "Peter saw that Jesus is Lord even over the fish of the sea, and suddenly he felt how sinful he was next to Him. But Jesus didn't send him away. He said “Fear not,” and gave him a new job: catching people. Jesus calls ordinary, imperfect people to follow Him.",
 connect: [["Connect", "What did Peter find out about who Jesus is?", "Who was in charge of the fish?", "Why does seeing Jesus' power make Peter suddenly aware of his own sin? Compare Isaiah 6:5."]],
 live: ["Live", "Peter said, “Nevertheless at thy word.” What is one thing Jesus asks you to do that feels hard to obey?", "What is one way you can obey Jesus this week, even when it's hard?", "Where are you trusting your own experience more than God's word?"],
 home: "This week, when you're asked to do something right that you don't feel like doing, say “nevertheless” to yourself and do it. Then notice what happens.",
 pray: "Lord Jesus, help us trust Your word even when it doesn't make sense to us. Thank You for calling ordinary people like us to follow You.",
 deeper: [["Breakfast by the Sea: the second great catch", MIR("second-catch")], LUKE]
};

T.motherinlaw = {
 big: "When Jesus heals us, we get up and serve.",
 hook: "What's the first thing you want to do when you finally feel better after being sick?",
 why: "A quiet healing in a family home: Jesus cares about ordinary people, and the healed woman responds by serving.",
 read: ["Mark 1:29–30", "Mark 1:30–31", "Mark 1:31", "Mark 1:32–34"],
 point: ["Point to the woman lying in bed with the fever, and to Jesus arriving at the door.",
  "Point to Jesus' hand taking hers. He doesn't just say a word here; He touches her and lifts her up.",
  "Point to the woman now on her feet, serving the guests.",
  "Point to the crowd at the door in the evening light. The whole town has come."],
 ask: [[["Notice", "Whose house is this? Who is sick?"]],
  [["Notice", "What does Jesus do when they tell Him about her?"]],
  [["Wonder", "She was just sick with a fever. Why do you think she starts serving right away?"]],
  [["Connect", "Why do you think the whole town came to the door that night?"]]],
 look: "Jesus took a sick woman by the hand and the fever left her immediately, completely, no recovery time needed. She answered His kindness by serving. And news spread so fast that by sunset the whole city was at the door. Jesus has power over sickness, and He cares about one person in one house as much as about a crowd.",
 connect: [["Connect", "What does this story show about how Jesus treats people?", "Did Jesus care about just one sick lady? How do you know?", "Mark says she “ministered unto them.” How does serving show that someone has been changed by Jesus?"]],
 live: ["Live", "Jesus has been kind to you. Who could you serve this week to say thank you?", "Who could you help at home this week?", "What would it look like for your thankfulness to God to turn into serving others this week?"],
 home: "Do one helpful thing at home this week without being asked, just like Peter's mother-in-law got up and served.",
 pray: "Lord Jesus, thank You for caring about our homes and our families. When You help us, teach us to get up and serve others.",
 deeper: [["Through the Roof: another healing in Capernaum", MIR("roof")], MARK]
};

T.roof = {
 big: "Jesus can forgive sins, and He notices when friends bring others to Him.",
 hook: "What's the hardest thing you've ever done to help a friend?",
 why: "The friends' faith carries the man to Jesus, and Jesus shows He can do the harder thing: forgive sins.",
 read: ["Mark 2:1–3", "Mark 2:4", "Mark 2:5–7", "Mark 2:8–12"],
 point: ["Point to the packed doorway. There's no way in.",
  "Point to the four friends up on the roof, digging a hole right above Jesus.",
  "Point to the mat being lowered, and then to the scribes. Look at their faces.",
  "Point to the man walking out, carrying his own mat."],
 ask: [[["Notice", "Why can't the four friends get their friend to Jesus?"]],
  [["Wonder", "Imagine you were in the room when the roof opened above you. What would you think?"]],
  [["Wonder", "The man came to be healed. Why do you think Jesus first says, “Thy sins be forgiven thee”?"]],
  [["Connect", "Jesus healed the man so people would know He has power to forgive sins. What does that tell us about who Jesus is?"]]],
 look: "Anyone can say “your sins are forgiven,” because nobody can see it happen. So Jesus did something everyone could see: He made a paralyzed man walk. That proved He has the power only God has, to forgive sins. And notice: Jesus saw the friends' faith. They carried their friend to the One who could help him.",
 connect: [["Connect", "Which is harder: healing a body or forgiving sins? Why?", "What two things did Jesus give the man?", "The scribes said, “Who can forgive sins but God only?” Were they right? What does that mean about Jesus?"]],
 live: ["Live", "Jesus saw their faith. Who is a friend you could “carry” to Jesus by praying for them or inviting them?", "Who is a friend you can pray for this week?", "Who in your life needs to be carried to Jesus, and what would that cost you?"],
 home: "Pick one friend who needs Jesus. Pray for them by name every day this week, and look for one way to help them.",
 pray: "Lord Jesus, thank You that You forgive sins. Give us faith like these four friends, to bring the people we love to You.",
 deeper: [["Peter's Mother-in-Law: Jesus in Capernaum", MIR("motherinlaw")], MARK]
};

T.centurion = {
 big: "Jesus' word has authority. He can heal with just a word, from anywhere.",
 hook: "If someone with real authority, like a coach or a principal, gives an order, what happens?",
 why: "A Roman soldier, an outsider, understands authority better than anyone, and Jesus calls it great faith.",
 read: ["Luke 7:1–6", "Luke 7:6–8", "Luke 7:9", "Luke 7:10"],
 point: ["Point to the Jewish elders asking Jesus for help, for a Roman soldier.",
  "Point to the centurion's friends bringing the message: “Just say the word.”",
  "Point to Jesus turning to the crowd, amazed.",
  "Point to the servant, well again, back at the house."],
 ask: [[["Notice", "Who is sick, and who comes to ask Jesus for help?"]],
  [["Wonder", "The centurion says he isn't worthy for Jesus to come to his house. Why do you think he felt that way?"]],
  [["Notice", "What does Jesus say about this man's faith?"]],
  [["Connect", "Jesus never went to the house. What does that tell you about His power?"]]],
 look: "The centurion knew how authority works: he gave orders and soldiers obeyed. He believed Jesus had that kind of authority over sickness, so Jesus didn't even need to come. Jesus was amazed. Great faith isn't about being an insider or deserving it; it's about trusting that Jesus' word is enough.",
 connect: [["Connect", "Why did Jesus call this “great faith”?", "Did Jesus have to be in the room to make the servant better?", "This man was a Gentile and a Roman officer. Why is it important that Jesus praised his faith above Israel's?"]],
 live: ["Live", "Is there something you're praying about where you need to trust that Jesus' word is enough?", "What is something you can ask Jesus for, trusting He hears you?", "Where do you need to trust God's promises before you see the result?"],
 home: "Find one promise of Jesus in the Bible this week, write it down, and read it every morning, trusting His word like the centurion did.",
 pray: "Lord Jesus, You have all authority. Help us trust Your word even when we can't see You working yet.",
 deeper: [["The Nobleman's Son: healed from far away", MIR("nobleman")], LUKE]
};

T.storm = {
 big: "Jesus is stronger than any storm, so we don't have to be ruled by fear.",
 hook: "What's the scariest weather you've ever been in?",
 why: "The disciples learn that the Man asleep in their boat commands the wind and the sea.",
 read: ["Mark 4:35–38", "Mark 4:38", "Mark 4:39", "Mark 4:39–41"],
 point: ["Point to the waves pouring into the boat, and then to Jesus, asleep on a pillow in the back.",
  "Point to the disciples shaking Jesus awake. Look at their faces.",
  "Point to Jesus standing up in the storm, speaking to the wind.",
  "Point to the flat, calm water, and the disciples staring at Jesus."],
 ask: [[["Notice", "What were the disciples doing while Jesus slept?"]],
  [["Wonder", "The disciples ask, “Carest thou not that we perish?” Do you think they really thought Jesus didn't care?"]],
  [["Wonder", "Why do you think Jesus could sleep in the storm?"]],
  [["Connect", "What did the disciples learn about who Jesus is?"]]],
 look: "Only God commands the wind and the sea. When Jesus said “Peace, be still,” the storm stopped instantly, not slowly. The disciples went from being afraid of the storm to being amazed at Jesus. Jesus doesn't promise we'll never face storms, but He is in the boat with us, and He is stronger than all of them.",
 connect: [["Connect", "“What manner of man is this?” How would you answer the disciples' question?", "Who is stronger, the storm or Jesus?", "Read Psalm 107:28–29. What were the disciples realizing about Jesus?"]],
 live: ["Live", "What storm would you bring to Jesus today?", "What makes you scared? How can you remember Jesus is with you?", "What “storm” is ruling you with fear right now, and what would trusting Jesus in it look like?"],
 home: "Learn “Peace, be still” by heart. When something scares or worries you this week, say it and pray, remembering who is in the boat with you.",
 pray: "Lord Jesus, You are stronger than every storm. When we are afraid, help us remember You are with us and trust You.",
 deeper: [["Walking on the Water: another night on the lake", MIR("water")], ["Crossing the Red Sea (the Exodus)", "../present.html?p=exodus#red-sea/0"], MARK]
};

T.gadara = {
 big: "No one is too far gone for Jesus to set free.",
 hook: "Have you ever met someone everyone else was afraid of or stayed away from?",
 why: "The most frightening man in the region meets Jesus, and walks away free, calm and with a story to tell.",
 read: ["Mark 5:1–5", "Mark 5:6–9", "Mark 5:8–12", "Mark 5:13–14", "Mark 5:15–20"],
 point: ["Point to the broken chains. Nobody could hold this man.",
  "Point to the man running toward Jesus and falling down before Him.",
  "Point to the pigs on the hillside, the place the spirits beg to go.",
  "Point to the herd rushing down the steep slope, and the herdsmen running for town.",
  "Point to the same man, now sitting calmly, dressed, beside Jesus. Compare him with the first picture."],
 ask: [[["Notice", "Where does this man live? What could nobody do to him?"]],
  [["Wonder", "Everyone else ran from this man. Why do you think he ran toward Jesus?"]],
  [["Notice", "Who is really in charge here, Jesus or the spirits? How can you tell?"]],
  [["Wonder", "The townspeople were afraid after this and asked Jesus to leave. Why do you think they reacted that way?"]],
  [["Connect", "Jesus sent the man home to tell what the Lord had done. Why do you think He did that?"]]],
 look: "A whole legion of evil spirits had to obey one word from Jesus. The man nobody could tame ended up sitting at Jesus' feet, clothed and in his right mind. Jesus has power over every dark thing, and no one is so lost that He can't rescue them. Then He gave the man a job: go home and tell.",
 connect: [["Connect", "What does this story show about Jesus' power over evil?", "Was Jesus scared of the man? Why not?", "How does this rescue picture what Jesus does for every sinner (Colossians 1:13)?"]],
 live: ["Live", "Jesus sent him home to tell his story. Who could you tell about what Jesus has done for you?", "Who can you tell about Jesus this week?", "What is your own “how great things the Lord hath done” story, and who needs to hear it?"],
 home: "Tell one person at home or school something Jesus has done for you, just like the man went home and told his friends.",
 pray: "Lord Jesus, thank You that no one is too far gone for You. Give us courage to tell others what great things You have done for us.",
 deeper: [["A Spirit in the Synagogue", MIR("synagogue-spirit")], MARK]
};

T["five-thousand"] = {
 big: "Jesus takes the little we give Him and makes it more than enough.",
 hook: "If you had to feed everyone in this room with one lunchbox, how would you do it?",
 why: "A boy's small lunch, given to Jesus, feeds thousands, with leftovers.",
 read: ["John 6:5–9", "John 6:10–11", "John 6:11; Mark 6:42–44", "John 6:12–13"],
 point: ["Point to the boy with his small basket, then to the huge crowd behind him.",
  "Point to Jesus looking up to heaven and giving thanks over the bread.",
  "Point to the disciples handing out food. It just keeps coming.",
  "Point to the twelve baskets of leftovers. Count them together."],
 ask: [[["Notice", "How many people are there, and how much food do they have?"]],
  [["Notice", "What does Jesus do before He breaks the bread?"]],
  [["Wonder", "Imagine you were one of the disciples handing out food. When would you realize something amazing was happening?"]],
  [["Connect", "Why do you think there were leftovers? What does that say about Jesus?"]]],
 look: "Philip counted the money and Andrew counted the loaves, and both said it wasn't enough. But a boy gave what he had, Jesus gave thanks, and five thousand men, plus women and children, ate until they were full, with twelve baskets left over. Jesus doesn't need much from us; He needs what we have, given to Him.",
 connect: [["Connect", "What does this miracle show about Jesus?", "How much food did Jesus need to feed everyone?", "The next day Jesus said, “I am the bread of life” (John 6:35). How does this miracle point to that?"]],
 live: ["Live", "The boy gave all he had. What small thing could you give to Jesus?", "What is something small you can share this week?", "What do you hold back because it seems too small to matter?"],
 home: "Give something small this week: part of your snack, your time, or a few coins for someone in need. Then thank God for what He can do with it.",
 pray: "Lord Jesus, thank You that You provide everything we need. Take the little we have and use it for Your glory.",
 deeper: [["Seven Loaves for Four Thousand", MIR("four-thousand")], ["Manna and Quail (the Exodus)", "../present.html?p=exodus#manna/0"], JOHN]
};

T.water = {
 big: "When we keep our eyes on Jesus we can do what He calls us to, and when we sink, He catches us.",
 hook: "Have you ever started something brave and then suddenly gotten scared halfway through?",
 why: "Peter walks on water while he looks at Jesus, sinks when he looks at the waves, and is caught by Jesus' hand.",
 read: ["Matthew 14:22–25", "Matthew 14:26–27", "Matthew 14:28–29", "Matthew 14:30", "Matthew 14:31–33"],
 point: ["Point to the disciples rowing hard against the wind in the dark.",
  "Point to Jesus walking toward them on top of the waves.",
  "Point to Peter climbing over the side of the boat.",
  "Point to Peter sinking. What is he looking at now?",
  "Point to Jesus' hand catching Peter."],
 ask: [[["Notice", "Where is Jesus while the disciples are rowing? What time of night is it?"]],
  [["Wonder", "The disciples think Jesus is a ghost. Why might that make sense in the dark?"]],
  [["Wonder", "Why do you think Peter wanted to walk on the water too?"]],
  [["Notice", "What made Peter begin to sink?"]],
  [["Connect", "What do the disciples call Jesus at the end? Why?"]]],
 look: "Peter did something nobody else has ever done, walking on water, as long as he looked at Jesus. When he looked at the wind, he sank. But Jesus caught him immediately. And the disciples worshiped: “Of a truth thou art the Son of God.” Jesus is Lord over the sea, and He doesn't let go of those who call to Him.",
 connect: [["Connect", "What did the disciples learn about Jesus that night?", "When Peter cried “Lord, save me,” what did Jesus do?", "Jesus says “It is I” (literally “I am”). How does that echo how God names Himself in Exodus 3:14?"]],
 live: ["Live", "What helps you keep your eyes on Jesus when things get scary?", "What can you say to Jesus when you feel scared?", "What “wind” pulls your eyes off Jesus most often?"],
 home: "Memorize “Be of good cheer; it is I; be not afraid.” When you feel worried this week, say it and remember who is holding on to you.",
 pray: "Lord Jesus, help us keep our eyes on You. When we start to sink, thank You that You reach out and catch us.",
 deeper: [["Peace, Be Still: Jesus calms the storm", MIR("storm")], MATT]
};

T.jairus = {
 big: "Even when things look hopeless, Jesus says, “Be not afraid, only believe.”",
 hook: "Have you ever waited for something important while someone else got help first?",
 why: "Jairus hears the worst news possible, and Jesus tells him to keep believing. Then Jesus raises his daughter.",
 read: ["Mark 5:22–24", "Mark 5:35–36", "Mark 5:38–40", "Mark 5:40–41", "Mark 5:42–43"],
 point: ["Point to Jairus, an important leader, on his knees at Jesus' feet.",
  "Point to Jairus' face as the bad news arrives.",
  "Point to the mourners. Some are crying and some are laughing at Jesus.",
  "Point to Jesus taking the girl's hand.",
  "Point to the girl standing up, and her parents' faces."],
 ask: [[["Notice", "Who is Jairus, and what does he ask Jesus to do?"]],
  [["Wonder", "Jesus said, “Be not afraid, only believe” after the worst news had already come. What do you think Jairus was feeling on that walk?"]],
  [["Wonder", "Why do you think the people laughed at Jesus?"]],
  [["Notice", "Who does Jesus let into the room? What does He say to the girl?"]],
  [["Connect", "Why do you think Jesus told them to give her something to eat?"]]],
 look: "Jairus thought it was too late. But it's never too late for Jesus, who has power even over death. He told Jairus, “Only believe,” took the girl by the hand, and she got up. And then He thought of something very ordinary: she should eat. Jesus is powerful enough to raise the dead, and kind enough to remember a girl's supper.",
 connect: [["Connect", "What does this story teach us about Jesus and death?", "Was it too late for Jesus to help? Why not?", "Jesus called death “sleep.” How does Jesus' resurrection change the way Christians face death (1 Thessalonians 4:13–14)?"]],
 live: ["Live", "What situation looks hopeless to you right now? How could you “only believe” in it?", "What can you pray about when you feel sad or worried?", "Where are you tempted to say “it's too late”? What would trusting Jesus look like there?"],
 home: "When you feel worried this week, say out loud: “Be not afraid, only believe.” Then tell Jesus what you're worried about.",
 pray: "Lord Jesus, You have power even over death. When things look hopeless, help us not to be afraid, but only believe.",
 deeper: [["She Touched His Garment: it happened on the way", MIR("touched-hem")], ["Lazarus, Come Forth", MIR("lazarus")], MARK]
};

T["touched-hem"] = {
 big: "Jesus notices the people the crowd ignores, and faith reaches out to Him.",
 hook: "Have you ever felt invisible in a big crowd?",
 why: "A woman who had suffered for twelve years reaches out in secret, and Jesus stops everything to call her “Daughter.”",
 read: ["Mark 5:25–28", "Mark 5:27–29", "Mark 5:30–32", "Mark 5:33–34"],
 point: ["Point to the woman hanging back at the edge of the crowd.",
  "Point to her hand reaching for the edge of Jesus' cloak.",
  "Point to Jesus turning around and looking, while the disciples look puzzled.",
  "Point to the woman kneeling, and Jesus speaking gently to her."],
 ask: [[["Notice", "How long had this woman been sick? What had she already tried?"]],
  [["Wonder", "Why do you think she wanted to touch Him secretly instead of asking Him out loud?"]],
  [["Wonder", "Jesus knew power had gone out of Him. Why do you think He stopped to find her?"]],
  [["Connect", "Jesus calls her “Daughter.” What does that tell you about how He sees her?"]]],
 look: "For twelve years this woman had been sick, broke and kept apart from others. She reached out with a little faith, and was healed immediately. But Jesus wanted more than a secret healing. He stopped the whole crowd, even while Jairus waited, to look at her, hear her story and call her “Daughter.” Jesus heals bodies, but He also gives people back their place and their peace.",
 connect: [["Connect", "Why did Jesus want to meet her face to face?", "Did Jesus know who touched Him? How did He treat her?", "Under the Law her illness made her unclean (Leviticus 15:25). What does it mean that touching Jesus made her clean instead of making Him unclean?"]],
 live: ["Live", "Who is someone people overlook at your school or church? How could you notice them like Jesus did?", "Who could you be kind to this week who might feel left out?", "Who in your circle has been suffering quietly for a long time?"],
 home: "Look for one person this week who seems left out or invisible. Learn their name, talk to them, and pray for them.",
 pray: "Lord Jesus, thank You that You see us even in a crowd. Help us reach out to You in faith, and see others the way You do.",
 deeper: [["Jairus' Daughter: the rest of the story", MIR("jairus")], MARK]
};

T["synagogue-spirit"] = {
 big: "Jesus speaks with God's own authority, and even evil spirits must obey Him.",
 hook: "How can you tell when someone really knows what they're talking about?",
 why: "In Jesus' first recorded miracle in Mark, His words prove to have power no teacher ever had.",
 read: ["Mark 1:21–22", "Mark 1:23–24", "Mark 1:25–26", "Mark 1:27–28"],
 point: ["Point to the people listening to Jesus teach from the scroll.",
  "Point to the man crying out in the middle of the service.",
  "Point to Jesus speaking firmly, and the man thrown down.",
  "Point to the man, free and unhurt, and the amazed faces around him."],
 ask: [[["Notice", "What surprised the people about the way Jesus taught?"]],
  [["Notice", "What does the unclean spirit call Jesus? Was that true?"]],
  [["Wonder", "Jesus told the spirit, “Hold thy peace.” Why might He not want a spirit announcing who He was?"]],
  [["Connect", "The people said, “With authority commandeth he even the unclean spirits.” What does that show about who Jesus is?"]]],
 look: "The scribes taught by quoting other teachers. Jesus taught as the One who has the right to speak, and then proved it: one command, and an evil spirit had to leave. Even the demons knew who He was: the Holy One of God. Jesus' word has real power, and it's the same word we read in the Bible today.",
 connect: [["Connect", "What's the difference between knowing who Jesus is and following Him? (Even the spirit knew!)", "Who is stronger, Jesus or evil spirits?", "James 2:19 says the devils believe and tremble. What kind of faith does Jesus want from us?"]],
 live: ["Live", "Jesus' words have authority. How should that change the way you listen to the Bible?", "How can you listen carefully when the Bible is read?", "Which of Jesus' words do you find hardest to let have authority in your life?"],
 home: "Read Mark chapter 1 at home this week. Underline or write down every time Jesus speaks and something happens.",
 pray: "Lord Jesus, You are the Holy One of God. Your words have power. Help us listen to You and obey.",
 deeper: [["The Man Among the Tombs", MIR("gadara")], MARK]
};

T["withered-hand"] = {
 big: "Doing good, especially to people in need, is always right in God's eyes.",
 hook: "Have you ever been told you couldn't help someone because of a rule?",
 why: "With His enemies watching to trap Him, Jesus heals a man in the open, showing what the Sabbath is really for.",
 read: ["Mark 3:1–2", "Mark 3:3–4", "Mark 3:5", "Mark 3:5–6"],
 point: ["Point to the man's withered hand, and the Pharisees watching Jesus closely.",
  "Point to the man standing in the middle where everyone can see.",
  "Point to the man stretching out his hand.",
  "Point to the hand, now whole, and the Pharisees walking out."],
 ask: [[["Notice", "Why were the Pharisees watching Jesus so closely?"]],
  [["Wonder", "Jesus asks, “Is it lawful to do good on the sabbath?” Why do you think they stayed silent?"]],
  [["Wonder", "Jesus was angry and grieved. What was He upset about?"]],
  [["Notice", "What happened to the man's hand? What did the Pharisees decide to do?"]]],
 look: "God made the Sabbath to be a gift of rest and good, not a trap. The Pharisees cared more about catching Jesus than about a man who couldn't use his hand. Jesus was grieved by their hard hearts, and He healed the man anyway, right in front of them. Jesus is Lord of the Sabbath, and His heart is always to do good.",
 connect: [["Connect", "What does Jesus' anger tell us about what matters to God?", "Was it right for Jesus to help the man? Why?", "In Mark 2:27–28 Jesus says the Sabbath was made for man. How does this miracle show that?"]],
 live: ["Live", "Is there a time you cared more about the rules (or about being right) than about helping someone?", "How can you do something good for someone this Sunday?", "Where might your heart be hard toward someone who needs help?"],
 home: "Use this coming Sunday (the Lord's Day) to do one good thing for someone: visit, call, or help someone who needs it.",
 pray: "Lord Jesus, soften our hearts. Help us care about people the way You do, and do good whenever we can.",
 deeper: [["The Woman Bent Over: another Sabbath healing", MIR("bent-woman")], ["Healing at a Sabbath Dinner", MIR("dropsy")], MARK]
};

T["two-blind"] = {
 big: "Jesus asks us to trust that He is able, and He answers faith.",
 hook: "If you closed your eyes and had to follow someone across a room by their voice, what would you need to trust?",
 why: "Two blind men keep following and calling Jesus “Son of David,” and Jesus asks the key question: “Believe ye that I am able?”",
 read: ["Matthew 9:27", "Matthew 9:28", "Matthew 9:29", "Matthew 9:30–31"],
 point: ["Point to the two blind men following Jesus, calling out.",
  "Point to the men standing before Jesus inside the house.",
  "Point to Jesus touching their eyes.",
  "Point to the men looking around, seeing for the first time."],
 ask: [[["Notice", "What do the blind men call Jesus? (“Son of David” was a name for the promised King.)"]],
  [["Notice", "What question does Jesus ask them? What do they answer?"]],
  [["Wonder", "Jesus says, “According to your faith be it unto you.” What do you think He meant?"]],
  [["Wonder", "Jesus told them not to tell anyone, but they told everyone. Why do you think they couldn't keep quiet?"]]],
 look: "These men couldn't see Jesus, but they knew who He was: the Son of David, the promised King. They kept following. Jesus asked if they believed He was able, and they said, “Yea, Lord.” Jesus answered their faith by opening their eyes.",
 connect: [["Connect", "What did the blind men believe about Jesus before they could see Him?", "What did Jesus ask them?", "Isaiah 35:5 said the eyes of the blind would be opened when God came. What does this miracle claim about Jesus?"]],
 live: ["Live", "Jesus asks you, “Believe ye that I am able to do this?” What would you need to answer “Yea, Lord” about?", "What is something you can trust Jesus to help with?", "What is a request you've stopped bringing to Jesus because you doubt He's able?"],
 home: "Write down one thing you need Jesus' help with. Each day this week, pray: “Lord, I believe You are able.”",
 pray: "Lord Jesus, Son of David, have mercy on us. We believe You are able. Open our eyes to see You.",
 deeper: [["The Mute Man Speaks: right after", MIR("mute-spoke")], ["Blind Bartimaeus", MIR("bartimaeus")], MATT]
};

T["mute-spoke"] = {
 big: "Jesus sets people free, and everyone has to decide what they think of Him.",
 hook: "What would it be like to have something important to say but no way to say it?",
 why: "Jesus frees a man and he speaks. The crowd marvels, but the Pharisees choose to explain it away.",
 read: ["Matthew 9:32", "Matthew 9:33", "Matthew 9:33", "Matthew 9:34–35"],
 point: ["Point to the friends bringing the man who can't speak.",
  "Point to Jesus commanding the evil spirit to go.",
  "Point to the man speaking, and his friends' joy.",
  "Point to the Pharisees muttering at the side. Compare their faces with the crowd's."],
 ask: [[["Notice", "Who brought the man to Jesus? What was wrong?"]],
  [["Notice", "What did Jesus do?"]],
  [["Wonder", "What do you think were the first words the man said?"]],
  [["Wonder", "The crowd marveled, but the Pharisees said His power came from the devil. Why would they say that?"]]],
 look: "Everyone saw the same miracle. The crowds said, “It was never so seen in Israel.” The Pharisees said Jesus did it by the devil's power. Jesus' miracles show who He is, but people still have to choose whether to believe. And Jesus just kept going, teaching, preaching and healing everywhere.",
 connect: [["Connect", "Why did people react so differently to the same miracle?", "What did the crowd say about Jesus?", "Why is it possible to see the evidence and still refuse to believe? (See John 3:19.)"]],
 live: ["Live", "If you could have been there, what would you have said about Jesus?", "What is one good thing you can say about Jesus this week?", "Is there something about Jesus you've been explaining away instead of believing?"],
 home: "Use your words for Jesus this week: thank Him out loud, sing to Him, or tell someone something good about Him.",
 pray: "Lord Jesus, thank You for giving us voices. Help us use our words to praise You and tell others about You.",
 deeper: [["Two Blind Men: just before", MIR("two-blind")], ["Blind and Mute", MIR("blind-mute")], MATT]
};

T["blind-mute"] = {
 big: "Jesus is stronger than Satan; His kingdom wins.",
 hook: "What happens to a team when the players start fighting each other?",
 why: "Jesus heals a man who couldn't see or speak, and answers the charge that He works by Satan's power.",
 read: ["Matthew 12:22", "Matthew 12:22", "Matthew 12:22–23", "Matthew 12:24–26"],
 point: ["Point to the man who can neither see nor speak, brought by his friends.",
  "Point to Jesus' hands on the man.",
  "Point to the man seeing and speaking, and the amazed crowd.",
  "Point to the Pharisees accusing Jesus, and Jesus answering them."],
 ask: [[["Notice", "What two things couldn't this man do?"]],
  [["Wonder", "How do you think it felt for this man to see and speak at the same moment?"]],
  [["Notice", "What do the people ask? (“Son of David” means the promised King.)"]],
  [["Connect", "Jesus says a kingdom divided against itself can't stand. Why does that prove He isn't working for Satan?"]]],
 look: "The people began to wonder, “Is not this the son of David?” The Pharisees said Jesus was working for the devil. Jesus answered: if Satan fought against himself, his kingdom would fall. Jesus wasn't working with Satan; He was defeating him and setting his captives free. That means God's kingdom has arrived in Jesus.",
 connect: [["Connect", "What does this miracle show about Jesus and Satan?", "Who is stronger, Jesus or Satan?", "Read Matthew 12:28–29. What does Jesus mean by binding the “strong man”?"]],
 live: ["Live", "Because Jesus is stronger than Satan, what does that mean when you face temptation?", "What can you do when you're tempted to do wrong?", "What temptation do you need to fight by trusting Jesus' strength rather than your own?"],
 home: "When you're tempted to do something wrong this week, stop and pray: “Jesus, You are stronger. Help me.”",
 pray: "Lord Jesus, You are stronger than Satan and all evil. Thank You that Your kingdom wins. Help us stand with You.",
 deeper: [["The Mute Man Speaks", MIR("mute-spoke")], MATT]
};

T["coin-fish"] = {
 big: "Jesus is the Son of God, and He still chose not to cause offense; He provides what we need.",
 hook: "Have you ever had to pay for something you didn't think you should owe?",
 why: "Jesus owes no tax to His own Father's house, but He pays it anyway, in the most surprising way.",
 read: ["Matthew 17:24–25", "Matthew 17:25–27", "Matthew 17:27", "Matthew 17:27"],
 point: ["Point to the tax collectors questioning Peter.",
  "Point to Jesus explaining to Peter inside the house.",
  "Point to Peter casting a hook into the sea.",
  "Point to the coin in Peter's hand, from the fish's mouth."],
 ask: [[["Notice", "What did the tax collectors want to know?"]],
  [["Wonder", "Jesus says kings' children don't pay tax. Whose house was the temple tax for? So whose Son is Jesus?"]],
  [["Notice", "What does Jesus tell Peter to do?"]],
  [["Wonder", "Why do you think Jesus paid the tax when He didn't have to?"]]],
 look: "The temple tax was paid to God's house. Jesus is God's Son, so He didn't owe it. But He paid it anyway so nobody would be offended. And He provided the money in a way only He could: the first fish Peter caught had the exact coin in its mouth, enough for both of them. Jesus is Lord over creation, and He's humble enough to give up His rights.",
 connect: [["Connect", "What does this story show about Jesus' power and His humility?", "How did Jesus know the coin would be in the fish?", "How does Jesus giving up His rights here point to Philippians 2:5–8?"]],
 live: ["Live", "Is there something you have a “right” to that you could give up so you don't hurt someone?", "How can you be kind even when you don't have to?", "Where could you lay down a right for the sake of someone else's faith?"],
 home: "This week, give up your way once for someone else: let a sibling choose, let a friend go first, or do a chore that isn't yours.",
 pray: "Lord Jesus, You are the Son of God, yet You were humble. Help us care more about others than about our rights.",
 deeper: [["The Great Catch of Fish", MIR("catch")], MATT]
};

T["second-catch"] = {
 big: "The risen Jesus comes back for His friends, provides for them, and invites them to come and eat with Him.",
 hook: "What's the best breakfast you've ever had?",
 why: "After the resurrection, Jesus repeats the great catch from the beginning, and cooks breakfast for disciples who had let Him down.",
 read: ["John 21:1–5", "John 21:6–7", "John 21:7–8", "John 21:9–14"],
 point: ["Point to the empty boat at dawn, and the man standing on the shore.",
  "Point to the net, suddenly so full they can't pull it in.",
  "Point to Peter jumping into the water.",
  "Point to the fire of coals with fish and bread, and Jesus serving them."],
 ask: [[["Notice", "How much had the disciples caught all night? Does that remind you of another story?"]],
  [["Notice", "Who recognizes Jesus first? How?"]],
  [["Wonder", "Why do you think Peter jumped into the water instead of waiting for the boat?"]],
  [["Connect", "Jesus is risen from the dead and He cooks breakfast. What does that tell you about Him?"]]],
 look: "Peter had denied Jesus three times. The disciples had gone back to fishing. But the risen Jesus came to find them, filled their net just like the first time He called them, and had breakfast ready on the shore. Jesus is alive, and He doesn't give up on His friends. Right after this He gave Peter a new start: “Feed my sheep.”",
 connect: [["Connect", "Why do you think Jesus repeated the miracle of the great catch?", "Is Jesus alive? How do the disciples know?", "Read John 21:15–17. How does this breakfast set up Jesus restoring Peter?"]],
 live: ["Live", "Is there a time you let Jesus down? What does this story tell you about how He treats His friends?", "What does Jesus do when we're sorry?", "What would it mean to accept Jesus' invitation to “come and dine” after a failure?"],
 home: "Have a meal with your family this week and, before you eat, thank Jesus that He is alive and that He never gives up on us.",
 pray: "Risen Lord Jesus, thank You that You come looking for us. Thank You for forgiving us and inviting us to be with You.",
 deeper: [["The Great Catch of Fish: the first time", MIR("catch")], ["Easter Sunday (Passion Week)", "../present.html?p=passion#d8/0"], JOHN]
};

T.cana = {
 big: "Jesus brings joy, and when we do whatever He says, we see His glory.",
 hook: "What would happen if a party ran out of food or drinks halfway through?",
 why: "Jesus' first sign saves a family from shame and shows His glory, beginning with simple obedience.",
 read: ["John 2:1–4", "John 2:5", "John 2:6–8", "John 2:9–11"],
 point: ["Point to the empty wine jars, and Mary telling Jesus.",
  "Point to Mary speaking to the servants.",
  "Point to the six big stone waterpots, filled to the brim.",
  "Point to the governor of the feast tasting, surprised."],
 ask: [[["Notice", "What problem came up at the wedding? Who noticed and told Jesus?"]],
  [["Notice", "What did Mary tell the servants?"]],
  [["Wonder", "The servants filled the jars to the brim. What might they have been thinking as they carried “water” to the boss?"]],
  [["Connect", "John says this sign “manifested forth his glory.” What did the disciples see about Jesus?"]]],
 look: "Running out of wine would have embarrassed the bride and groom in front of the whole town. Jesus turned about 120 gallons of water into the best wine. It began with servants doing exactly what He said. This first sign showed Jesus' glory: He is the Creator, and He brings joy.",
 connect: [["Connect", "Why do you think Jesus' first miracle was at a happy celebration?", "What did Jesus turn the water into?", "The jars were for Jewish washing rituals (John 2:6). How might filling them with wine picture what Jesus brings?"]],
 live: ["Live", "Mary said, “Whatsoever he saith unto you, do it.” What is Jesus telling you to do that you haven't done yet?", "What is one thing Jesus says in the Bible that you can obey this week?", "Where are you only half-obeying instead of filling the jars to the brim?"],
 home: "Choose one thing you know Jesus wants (forgive, help, tell the truth) and do it all the way this week, “to the brim.”",
 pray: "Lord Jesus, thank You for the joy You bring. Help us do whatever You tell us, so we can see Your glory.",
 deeper: [["The Nobleman's Son: His second sign, also in Cana", MIR("nobleman")], JOHN]
};

T.nobleman = {
 big: "Real faith takes Jesus at His word, even before seeing the answer.",
 hook: "Have you ever had to believe someone's promise before you saw it come true?",
 why: "A desperate father has to walk home with nothing but Jesus' words, and finds they were enough.",
 read: ["John 4:46–47", "John 4:48–49", "John 4:50", "John 4:51–53"],
 point: ["Point to the nobleman arriving, a rich and important man, far from home.",
  "Point to the father pleading with Jesus.",
  "Point to the man walking home alone, holding on to Jesus' promise.",
  "Point to the servants running to meet him with the news."],
 ask: [[["Notice", "Where was the boy, and where was Jesus? (Capernaum was about 20 miles from Cana.)"]],
  [["Wonder", "Jesus says, “Except ye see signs and wonders, ye will not believe.” Why do you think He said that?"]],
  [["Wonder", "The man believed and started walking home. What do you think he was thinking on that long walk?"]],
  [["Connect", "The fever left at the very hour Jesus spoke. What does that show?"]]],
 look: "The nobleman wanted Jesus to come with him. Instead, Jesus gave him only a promise: “Thy son liveth.” He believed it and went. When he learned the fever had left at the exact hour Jesus spoke, he and his whole household believed. Jesus' word works across any distance, and faith trusts it before seeing it.",
 connect: [["Connect", "How is this story like the centurion's servant? How is it different?", "Did Jesus need to be close to the boy to heal him?", "Faith here grows in stages: he asked, he believed the word, then his whole house believed. What does that say about how faith grows?"]],
 live: ["Live", "What promise of Jesus do you need to “walk home” on, trusting before you see?", "What does Jesus promise us? How can we trust Him?", "Which of God's promises are you waiting to see before you'll trust it?"],
 home: "Pick a promise like “I am with you always” (Matthew 28:20). Say it every day this week, especially when you can't feel it.",
 pray: "Lord Jesus, Your word is true. Help us believe Your promises even before we see them come true.",
 deeper: [["The Centurion's Servant: healed with a word", MIR("centurion")], ["Water into Wine: the first sign in Cana", MIR("cana")], JOHN]
};

T.nain = {
 big: "Jesus sees our sorrow, has compassion on us, and has power over death.",
 hook: "What do you do when you see someone crying?",
 why: "Nobody asked Jesus for help. He saw a grieving widow, His heart went out to her, and He gave her son back.",
 read: ["Luke 7:11–12", "Luke 7:13", "Luke 7:14", "Luke 7:15–17"],
 point: ["Point to the funeral coming out of the town gate, and the widow walking behind.",
  "Point to Jesus speaking to the weeping mother.",
  "Point to Jesus' hand on the bier and the bearers standing still.",
  "Point to the young man sitting up, and his mother's joy."],
 ask: [[["Notice", "Whose funeral is this? Why is this so terrible for his mother? (She's a widow and he was her only son.)"]],
  [["Notice", "What did Jesus feel when He saw her? What did He say?"]],
  [["Wonder", "Touching a dead body made a person unclean. Why do you think Jesus touched the bier anyway?"]],
  [["Connect", "The people said, “God hath visited his people.” What did they mean?"]]],
 look: "Nobody asked Jesus to help. He saw a mother who had lost her husband and now her only son, and He had compassion on her. Then, with a word, He gave her son back. Jesus isn't distant from our sadness. He sees it and cares, and He is the Lord of life.",
 connect: [["Connect", "What does this story show about Jesus' heart?", "Did anyone have to ask Jesus to help her?", "Luke calls Jesus “the Lord” here for the first time in his story. Why is that title fitting?"]],
 live: ["Live", "Jesus noticed someone who was hurting. Who is hurting around you, and what could you do?", "How can you be kind to someone who is sad?", "What does it look like to carry Jesus' compassion to someone grieving?"],
 home: "Notice someone who is sad this week and do one kind thing: sit with them, make a card, or pray for them.",
 pray: "Lord Jesus, thank You that You see our tears and care. Help us have compassion like You on people who are hurting.",
 deeper: [["Jairus' Daughter", MIR("jairus")], ["Lazarus, Come Forth", MIR("lazarus")], LUKE]
};

T.leper = {
 big: "Jesus is willing to make us clean, and He touches people others won't.",
 hook: "Have you ever been left out because people thought something was wrong with you?",
 why: "A man everyone avoided asks if Jesus is willing. Jesus touches him and says, “I will.”",
 read: ["Mark 1:40", "Mark 1:40", "Mark 1:41", "Mark 1:42–45"],
 point: ["Point to the people backing away as the leper comes near.",
  "Point to the man kneeling, begging Jesus.",
  "Point to Jesus' hand reaching out and touching him.",
  "Point to the man's clean skin, and the amazed onlookers."],
 ask: [[["Notice", "How do the people react when the man with leprosy comes near?"]],
  [["Notice", "What does the man say to Jesus? Is he sure Jesus can heal him?"]],
  [["Wonder", "Jesus could have healed him with a word. Why do you think He touched him?"]],
  [["Wonder", "Jesus told him to keep quiet, but he told everyone. Why?"]]],
 look: "Leprosy meant living outside town, shouting “Unclean!” and never being touched. This man knew Jesus could heal him; he wasn't sure Jesus would want to. Jesus, moved with compassion, touched him and said, “I will; be thou clean.” Jesus is willing to make us clean too, from the inside out.",
 connect: [["Connect", "What does “I will” tell us about Jesus' heart toward us?", "Is Jesus willing to help us?", "Leprosy made people ceremonially unclean. How does this miracle picture what Jesus does with our sin (1 John 1:9)?"]],
 live: ["Live", "Do you ever wonder if Jesus wants to forgive you? What does this story say?", "What can you ask Jesus to make clean in your heart?", "Who are the “untouchables” around you, and how could you reach toward them?"],
 home: "Ask Jesus to forgive you for something specific this week, trusting His “I will.” Then reach out to someone others avoid.",
 pray: "Lord Jesus, thank You that You are willing to make us clean. Help us reach out to others the way You reached out to this man.",
 deeper: [["Ten Lepers", MIR("ten-lepers")], MARK]
};

T["boy-spirit"] = {
 big: "Even weak faith can cry out to Jesus: “Lord, I believe; help thou mine unbelief.”",
 hook: "Have you ever wanted to believe something but still had doubts?",
 why: "The disciples failed, the father was desperate and doubting, and Jesus answered an honest, imperfect prayer.",
 read: ["Mark 9:14–18", "Mark 9:19–24", "Mark 9:25–26", "Mark 9:27–29"],
 point: ["Point to the crowd arguing and the disciples who couldn't help.",
  "Point to the father pleading with tears.",
  "Point to the boy lying completely still. People think he's dead.",
  "Point to Jesus lifting the boy up by the hand."],
 ask: [[["Notice", "What had the disciples tried and failed to do?"]],
  [["Wonder", "The father says, “Lord, I believe; help thou mine unbelief.” How can someone believe and doubt at the same time?"]],
  [["Notice", "What happened when Jesus commanded the spirit to leave?"]],
  [["Connect", "Later Jesus said this kind only comes out by prayer. What does that teach about where power comes from?"]]],
 look: "The disciples couldn't help, and the father's faith was shaky. But he was honest with Jesus: “I believe; help my unbelief.” Jesus didn't turn him away for doubting. He freed the boy and lifted him up. Jesus doesn't need our faith to be perfect; He wants us to bring even our weak faith to Him.",
 connect: [["Connect", "What does Jesus do with weak faith?", "Did Jesus help the dad even though he wasn't sure?", "Why do you think the disciples failed here, and what does Jesus' answer about prayer reveal (Mark 9:28–29)?"]],
 live: ["Live", "What is something you find hard to believe? Could you pray the father's prayer about it?", "When you're not sure, what can you pray?", "Where do you need to pray honestly, “help thou mine unbelief”?"],
 home: "Learn the father's prayer: “Lord, I believe; help thou mine unbelief.” Pray it whenever you feel doubts this week.",
 pray: "Lord, we believe; help our unbelief. Thank You that You hear honest prayers and that You are strong when our faith is weak.",
 deeper: [["The Mother's Answer: a daughter set free", MIR("syrophoenician")], MARK]
};

T.syrophoenician = {
 big: "Jesus welcomes anyone who comes to Him with humble, persistent faith.",
 hook: "What does it take to keep asking when the first answer seems to be no?",
 why: "An outsider mother won't give up, and Jesus praises her “great faith.”",
 read: ["Matthew 15:21–23", "Matthew 15:24–26", "Matthew 15:27–28", "Mark 7:30"],
 point: ["Point to the mother crying out, and the disciples wanting her gone.",
  "Point to the woman kneeling before Jesus.",
  "Point to Jesus' face as He answers her. He's pleased.",
  "Point to the daughter resting peacefully at home."],
 ask: [[["Notice", "Who is this woman, and what does she want? (She wasn't Jewish.)"]],
  [["Wonder", "Jesus didn't answer her at first. Why do you think she kept asking?"]],
  [["Notice", "What clever, humble answer does she give Jesus?"]],
  [["Connect", "Jesus called her faith “great.” What made it great?"]]],
 look: "This woman was a foreigner, not one of God's people Israel, and she knew she had no claim on Jesus. But she didn't give up. She humbly said even a crumb of His mercy would be enough. Jesus praised her great faith and healed her daughter from a distance. The good news of Jesus is for every nation.",
 connect: [["Connect", "What does this story show about who Jesus came for?", "Did Jesus help her even though she was from a different country?", "How does this miracle preview the gospel going to the Gentiles (Matthew 28:19)?"]],
 live: ["Live", "Is there something you've stopped praying about? What would it look like to keep asking?", "What can you keep praying for this week?", "What do this mother's humility and persistence teach you about prayer?"],
 home: "Choose one prayer you've given up on and pray it every day this week, humbly and persistently, like this mother.",
 pray: "Lord Jesus, thank You that Your mercy is for every nation. Give us humble faith that keeps on asking.",
 deeper: [["The Centurion's Servant: another outsider's great faith", MIR("centurion")], MATT]
};

T.ephphatha = {
 big: "Jesus does all things well, and He cares for each person personally.",
 hook: "If you couldn't hear, how would you want someone to tell you what they were about to do?",
 why: "Jesus takes a deaf man aside and “talks” to him with touch, then opens his ears with one word.",
 read: ["Mark 7:31–32", "Mark 7:33", "Mark 7:34", "Mark 7:35–37"],
 point: ["Point to the friends bringing the deaf man to Jesus.",
  "Point to Jesus touching the man's ears and tongue, away from the crowd.",
  "Point to Jesus looking up to heaven and sighing.",
  "Point to the man speaking plainly, and the astonished crowd."],
 ask: [[["Notice", "What two problems did this man have?"]],
  [["Wonder", "Jesus took him away from the crowd and used His fingers and touch. Why might that help a man who couldn't hear?"]],
  [["Wonder", "Jesus sighed. What do you think He was feeling?"]],
  [["Connect", "The people said, “He hath done all things well.” What does that tell you about Jesus?"]]],
 look: "Jesus could have healed this man in front of everybody. Instead He took him aside and, since the man couldn't hear, showed him with touch what He was going to do. Then He sighed, feeling the sadness of a broken world, and said, “Be opened.” Jesus does everything well, and He treats each person with care.",
 connect: [["Connect", "How did Jesus show special care for this one man?", "Did Jesus care about how the man felt?", "Isaiah 35:5–6 promised deaf ears opened and mute tongues singing. What is Mark showing us about Jesus?"]],
 live: ["Live", "How could you show care to someone in a way that fits what they need?", "How can you help someone who has a hard time hearing or understanding?", "Who needs you to slow down and care for them personally this week?"],
 home: "Learn to sign or say “Jesus loves you” in another way (sign language, a card, a hug) and share it with someone this week.",
 pray: "Lord Jesus, You do all things well. Open our ears to hear Your word and our mouths to praise You.",
 deeper: [["“Men as Trees, Walking”: another private healing", MIR("bethsaida-blind")], MARK]
};

T["four-thousand"] = {
 big: "Jesus has compassion on our needs and provides more than enough, again and again.",
 hook: "What's the longest you've ever gone without a meal? How did you feel?",
 why: "Jesus feeds a crowd a second time, and His disciples still have to learn to trust Him.",
 read: ["Mark 8:1–4", "Mark 8:5", "Mark 8:6–7", "Mark 8:8–9"],
 point: ["Point to the crowd that's been waiting three days.",
  "Point to the disciples holding the seven loaves.",
  "Point to Jesus giving thanks over the bread.",
  "Point to the seven baskets of leftovers."],
 ask: [[["Notice", "How long had the people been with Jesus? Why was Jesus worried about them?"]],
  [["Wonder", "Jesus had already fed five thousand. Why do you think the disciples still asked where they'd find bread?"]],
  [["Notice", "What did Jesus do before He handed out the food?"]],
  [["Connect", "What does Jesus feeding a hungry crowd twice show about Him?"]]],
 look: "Jesus said, “I have compassion on the multitude.” He noticed they were hungry and far from home. The disciples had already seen Him feed five thousand, but they still doubted. Patiently He did it again: seven loaves, four thousand people fed, seven baskets left over. Jesus keeps caring for our needs, even when we forget what He's done before.",
 connect: [["Connect", "Why is it easy to forget what God has already done for us?", "How did Jesus feel about the hungry people?", "This crowd was likely mostly Gentiles in the Decapolis. Why might that matter after the first feeding among Jews?"]],
 live: ["Live", "What has God already done for you that you could remember the next time you're worried?", "What is something God has given you that you can thank Him for?", "What past faithfulness of God do you need to remember right now?"],
 home: "Make a list of five things God has provided for you. Put it somewhere you'll see it when you feel worried.",
 pray: "Lord Jesus, thank You for Your compassion and for providing for us again and again. Help us remember and trust You.",
 deeper: [["Five Loaves and Two Fishes", MIR("five-thousand")], MARK]
};

T["bethsaida-blind"] = {
 big: "Jesus finishes what He starts. Sometimes we see Him clearly step by step.",
 hook: "Have you ever woken up and everything was blurry for a moment? What helped you see clearly?",
 why: "The only miracle Jesus does in two stages. It pictures how the disciples were only beginning to see who He is.",
 read: ["Mark 8:22", "Mark 8:23", "Mark 8:23", "Mark 8:24", "Mark 8:25–26"],
 point: ["Point to the friends bringing the blind man.",
  "Point to Jesus leading the man by the hand out of the village.",
  "Point to Jesus' hands on the man's eyes.",
  "Point to the blurry view: people look like walking trees.",
  "Point to the man seeing everything clearly."],
 ask: [[["Notice", "Who brought the blind man? What did they want?"]],
  [["Wonder", "Jesus led him by the hand out of town. What might the man have been thinking on that walk?"]],
  [["Notice", "What did Jesus ask after He touched him the first time?"]],
  [["Wonder", "Why do you think Jesus healed him in two steps instead of one?"]],
  [["Connect", "Jesus didn't stop until the man saw clearly. What does that tell you about Him?"]]],
 look: "Right after this, Jesus asks His disciples, “Whom say ye that I am?” They were like this man: they could see a little, but not clearly yet. Jesus doesn't leave people half-healed. He finished what He started, and He keeps working until we see Him clearly.",
 connect: [["Connect", "How is this man's healing like the disciples' understanding of Jesus?", "Did Jesus stop before the man could see clearly?", "Read Mark 8:27–33. How does Peter see Jesus “partly” right after this miracle?"]],
 live: ["Live", "What is something about Jesus you only see “blurry” right now that you'd like to understand better?", "What would you like to learn about Jesus?", "Where is Jesus still finishing His work in you (Philippians 1:6)?"],
 home: "Write down one question you have about Jesus. Ask a parent, teacher or pastor about it this week, and read Philippians 1:6.",
 pray: "Lord Jesus, open our eyes to see You clearly. Thank You that You finish what You begin in us.",
 deeper: [["“Be Opened”: another private healing", MIR("ephphatha")], MARK]
};

T["ten-lepers"] = {
 big: "Thankfulness turns back to Jesus and gives Him the glory.",
 hook: "When was the last time you went back to thank someone after they helped you?",
 why: "Ten men are healed, but only one comes back to thank Jesus, and he's the outsider.",
 read: ["Luke 17:11–13", "Luke 17:14", "Luke 17:14", "Luke 17:15–19"],
 point: ["Point to the ten men standing far off, calling out.",
  "Point to the ten walking away toward the priests, still sick.",
  "Point to them, healed, as they go.",
  "Point to the one man kneeling at Jesus' feet, and the nine far off in the distance."],
 ask: [[["Notice", "Why did the ten men stand far away from Jesus?"]],
  [["Wonder", "Jesus sent them to the priests while they were still sick. What did they have to believe to start walking?"]],
  [["Notice", "When were they healed?"]],
  [["Wonder", "Why do you think only one came back to say thank you?"]]],
 look: "All ten were healed. Only one, a Samaritan, an outsider, turned back, shouting praise to God, and fell at Jesus' feet. Jesus asked, “Where are the nine?” Being thankful means turning back to the One who gave the gift. And to that thankful man Jesus gave something more: “Thy faith hath made thee whole.”",
 connect: [["Connect", "What did the one man get that the other nine missed?", "Who said thank you to Jesus?", "Why do you think Luke points out he was a Samaritan?"]],
 live: ["Live", "What has God done for you that you haven't thanked Him for?", "What can you thank Jesus for right now?", "Where have you enjoyed God's gifts without turning back to the Giver?"],
 home: "Every night this week, before bed, thank God for three specific things He did that day.",
 pray: "Lord Jesus, forgive us for forgetting to thank You. We turn back to You now and give You glory for all You've done.",
 deeper: [["A Leper Cleansed", MIR("leper")], LUKE]
};

T["bent-woman"] = {
 big: "Jesus sets people free from what has held them down, and that's worth celebrating.",
 hook: "Try standing bent over for ten seconds. How would it feel to stay like that for years?",
 why: "Jesus calls a woman bent over for eighteen years and makes her straight, then answers those who object.",
 read: ["Luke 13:10–11", "Luke 13:12", "Luke 13:13", "Luke 13:14–17"],
 point: ["Point to the woman bent over in the synagogue, unable to look up.",
  "Point to Jesus calling her forward.",
  "Point to the woman standing straight, praising God.",
  "Point to the angry synagogue ruler, and the rejoicing crowd."],
 ask: [[["Notice", "How long had this woman been bent over?"]],
  [["Notice", "Did she ask Jesus for help? Who started the conversation?"]],
  [["Wonder", "What do you think the first thing was that she looked up and saw?"]],
  [["Wonder", "The ruler was upset it happened on the Sabbath. What would you say to him?"]]],
 look: "For eighteen years this woman could only look at the ground. Jesus saw her, called her, and set her free. When the ruler complained, Jesus said: you untie your ox on the Sabbath; shouldn't this daughter of Abraham be untied? Jesus loves to set people free, and that's a reason to rejoice.",
 connect: [["Connect", "Jesus calls her “a daughter of Abraham.” What does that tell you about how He sees her?", "Who noticed the woman first, and what did He do?", "How does this healing show what the Sabbath rest was always pointing to?"]],
 live: ["Live", "What things weigh people down today? How could Jesus help them stand up straight?", "What makes you feel sad or heavy? You can tell Jesus.", "What has kept you bent over for a long time that you need to bring to Jesus?"],
 home: "Each morning this week, stand up straight, look up, and thank God that Jesus sets people free.",
 pray: "Lord Jesus, You see those who are bent low. Thank You for setting us free. Help us rejoice in what You do.",
 deeper: [["The Withered Hand: another Sabbath healing", MIR("withered-hand")], ["Healing at a Sabbath Dinner", MIR("dropsy")], LUKE]
};

T.dropsy = {
 big: "Jesus does good even when people are watching to criticize Him.",
 hook: "Have you ever felt like someone was watching, just waiting for you to mess up?",
 why: "At a dinner full of people watching to trap Him, Jesus heals a suffering man and leaves His critics speechless.",
 read: ["Luke 14:1", "Luke 14:2–4", "Luke 14:4", "Luke 14:4–6"],
 point: ["Point to the Pharisees around the table, watching Jesus.",
  "Point to the man with swollen arms and legs (dropsy) standing in front of Jesus.",
  "Point to Jesus taking hold of the man.",
  "Point to the silent Pharisees."],
 ask: [[["Notice", "Where is Jesus, and what is everyone doing?"]],
  [["Wonder", "Why didn't the Pharisees answer Jesus' question?"]],
  [["Notice", "What does Jesus do for the man?"]],
  [["Connect", "Jesus asks, if your animal fell into a pit, wouldn't you pull it out? What is He teaching?"]]],
 look: "Jesus was a guest, and everyone was watching Him. A sick man stood in front of Him. Jesus asked the experts if healing on the Sabbath was allowed, and they wouldn't answer. So He healed the man. Then He showed them they'd rescue an animal on the Sabbath, so how much more a person? Jesus cares more about people than about looking good to critics.",
 connect: [["Connect", "Why couldn't the Pharisees answer Jesus?", "Did Jesus let people watching stop Him from helping?", "Right after this, Jesus teaches about humility and inviting the poor (Luke 14:7–14). How do the two fit together?"]],
 live: ["Live", "Is there a good thing you haven't done because you were worried what others would think?", "What kind thing could you do even if others are watching?", "Where does fear of criticism keep you from doing good?"],
 home: "Do one brave, kind thing this week, even if someone might laugh or criticize.",
 pray: "Lord Jesus, give us courage to do what's right and kind, even when others are watching to criticize.",
 deeper: [["The Woman Bent Over", MIR("bent-woman")], LUKE]
};

T.bethesda = {
 big: "When we have no one to help us, Jesus comes to us.",
 hook: "Have you ever needed help but felt like there was nobody to help you?",
 why: "A man who waited 38 years with no one to help is found by Jesus, and made whole by His word.",
 read: ["John 5:1–5", "John 5:6–7", "John 5:8–9", "John 5:9–15"],
 point: ["Point to the porches full of sick people, all waiting.",
  "Point to Jesus kneeling or bending to the man on the mat.",
  "Point to the man rising.",
  "Point to the man carrying his bed, and the leaders objecting."],
 ask: [[["Notice", "How long had the man been sick?"]],
  [["Wonder", "Jesus asks, “Wilt thou be made whole?” Why ask a sick man that?"]],
  [["Notice", "What three things does Jesus tell him to do?"]],
  [["Wonder", "The man was healed after 38 years, and the leaders only cared that he was carrying his bed. What does that show about them?"]]],
 look: "This man said, “I have no man to help me.” For 38 years he waited for the water, and no one helped him in. But Jesus came to him. He didn't need the pool; He just spoke, and the man walked. Later Jesus found him again in the temple. Jesus comes to the people nobody else helps.",
 connect: [["Connect", "The man was waiting for the pool. Who did he really need?", "Who came to help the man when nobody else would?", "In John 5:17–18 Jesus calls God His Father. Why did this make the leaders so angry?"]],
 live: ["Live", "Who might be saying “I have no one to help me” around you?", "Who could you help this week?", "What are you waiting on to fix your life instead of going to Jesus?"],
 home: "Be the “man” for someone this week: help someone who can't do something on their own.",
 pray: "Lord Jesus, thank You that You come to us when we have no one else. Help us be helpers to people who feel alone.",
 deeper: [["The Man Born Blind: another healing in Jerusalem", MIR("born-blind")], JOHN]
};

T["born-blind"] = {
 big: "Jesus is the light of the world. He opens blind eyes, and some who think they see stay blind.",
 hook: "What do you do first when you walk into a dark room?",
 why: "Jesus heals a man blind from birth, and the man's simple, brave testimony grows while the leaders refuse to see.",
 read: ["John 9:1–3", "John 9:5–6", "John 9:7", "John 9:8–11, 24–25"],
 point: ["Point to the blind man begging, and the disciples asking their question.",
  "Point to Jesus making clay and putting it on the man's eyes.",
  "Point to the man washing in the pool of Siloam.",
  "Point to the man seeing, and the neighbors who can hardly believe it's him."],
 ask: [[["Notice", "What did the disciples think caused the man's blindness? What did Jesus say?"]],
  [["Notice", "What does Jesus call Himself before healing the man?"]],
  [["Wonder", "The man had to walk to the pool still blind. What did he have to trust?"]],
  [["Connect", "The man says, “One thing I know, that, whereas I was blind, now I see.” Why is that such a powerful answer?"]]],
 look: "The disciples wanted to know whose fault it was. Jesus said it was so God's works could be shown. He is the light of the world. The man who was blind ended up seeing Jesus and worshiping Him (John 9:38), while the leaders who thought they saw everything stayed blind to who Jesus is. You don't need all the answers to tell what Jesus has done.",
 connect: [["Connect", "Who really saw clearly in this story, and who was blind?", "What did Jesus give the man?", "Jesus says, “For judgment I am come… that they which see not might see” (John 9:39). What does He mean?"]],
 live: ["Live", "Can you finish this sentence about yourself: “One thing I know…”?", "What is one thing you know about Jesus that you can tell others?", "What is your simple, honest testimony, even if you can't answer every question?"],
 home: "Write your own “One thing I know” sentence about Jesus and share it with someone this week.",
 pray: "Lord Jesus, You are the light of the world. Open our eyes to see You, and give us courage to tell what You've done.",
 deeper: [["The Pool of Bethesda", MIR("bethesda")], ["Living Water (the Well)", "../present.html?p=well#living/0"], JOHN]
};

T.lazarus = {
 big: "Jesus is the resurrection and the life. He weeps with us, and He is stronger than death.",
 hook: "What is the saddest thing that has ever happened to you or your family?",
 why: "Jesus' greatest sign before the cross: He weeps with His friends, then calls a man four days dead out of the tomb.",
 read: ["John 11:17–27", "John 11:32–35", "John 11:38–42", "John 11:43–44", "John 11:44–45"],
 point: ["Point to Martha meeting Jesus on the road.",
  "Point to Jesus weeping with Mary.",
  "Point to the stone rolled away and Jesus praying.",
  "Point to Lazarus at the tomb's door, still wrapped in grave clothes.",
  "Point to Mary and Martha rejoicing."],
 ask: [[["Notice", "How long had Lazarus been in the tomb? What did Martha say to Jesus?"]],
  [["Wonder", "Jesus knew He was about to raise Lazarus. Why do you think He still wept?"]],
  [["Notice", "Why did Martha not want the stone taken away?"]],
  [["Wonder", "What would you have done if you were standing by the tomb when Lazarus walked out?"]],
  [["Connect", "Jesus said, “I am the resurrection, and the life.” How did He prove it?"]]],
 look: "Jesus told Martha, “I am the resurrection, and the life.” Then He stood at His friend's grave and wept, because He loves us and death is a terrible enemy. Then He shouted, “Lazarus, come forth!” and a dead man walked out. Soon after, Jesus Himself would die and rise again, so that all who believe in Him will live.",
 connect: [["Connect", "Jesus asked Martha, “Believest thou this?” How would you answer?", "Is Jesus stronger than death?", "This miracle led the leaders to plot Jesus' death (John 11:53). How does Lazarus point to Jesus' own resurrection?"]],
 live: ["Live", "Jesus wept with His friends. How does that help when you're sad?", "When you're sad, does Jesus care? How do you know?", "How does the hope of resurrection change the way you grieve (1 Thessalonians 4:13)?"],
 home: "Learn John 11:25 this week: “I am the resurrection, and the life: he that believeth in me, though he were dead, yet shall he live.”",
 pray: "Lord Jesus, You are the resurrection and the life. Thank You for weeping with us, and for defeating death. We believe in You.",
 deeper: [["Saturday, six days before Passover (Passion Week, at Bethany)", "../present.html?p=passion#d0/0"], ["Easter Sunday (Passion Week)", "../present.html?p=passion#d8/0"], JOHN]
};

T.bartimaeus = {
 big: "Jesus stops for the one who keeps crying out to Him, and those He heals follow Him.",
 hook: "Have you ever kept shouting for someone in a noisy place until they finally heard you?",
 why: "A blind beggar won't be silenced, and when Jesus heals him, he follows Jesus up the road to Jerusalem.",
 read: ["Mark 10:46–47", "Mark 10:47–48", "Mark 10:49–51", "Mark 10:52"],
 point: ["Point to Bartimaeus sitting by the road begging as the crowd passes.",
  "Point to the people telling him to be quiet.",
  "Point to the cloak he has thrown off as he comes to Jesus.",
  "Point to Bartimaeus following Jesus down the road."],
 ask: [[["Notice", "Where was Bartimaeus, and what was he doing?"]],
  [["Wonder", "People told him to be quiet. Why do you think he shouted louder?"]],
  [["Wonder", "Jesus asks, “What wilt thou that I should do unto thee?” Wasn't it obvious? Why ask?"]],
  [["Connect", "After he could see, what did Bartimaeus do? What does that tell you about him?"]]],
 look: "The crowd tried to shut Bartimaeus up, but he cried out even louder: “Son of David, have mercy on me!” And Jesus stood still. He asked what Bartimaeus wanted, and gave him his sight. Bartimaeus threw off his old beggar's cloak and followed Jesus on the road to Jerusalem, where Jesus was going to die for us.",
 connect: [["Connect", "Why does it matter that Bartimaeus followed Jesus afterward?", "What did Jesus do when Bartimaeus called?", "Bartimaeus called Jesus “Son of David” just before the triumphal entry. Why is that title important there?"]],
 live: ["Live", "What would you say if Jesus asked you, “What do you want Me to do for you?”", "What would you ask Jesus for?", "What “cloak” might you need to throw off to follow Jesus more fully?"],
 home: "Answer Jesus' question in a prayer this week: tell Him honestly what you want Him to do for you, and then look for one way to follow Him.",
 pray: "Jesus, Son of David, have mercy on us. Thank You for stopping for us. Help us follow You on the road.",
 deeper: [["Two Blind Men", MIR("two-blind")], ["Palm Sunday (Passion Week)", "../present.html?p=passion#d1/0"], MARK]
};

T["fig-tree"] = {
 big: "God wants real fruit, not just leaves, and faith in God is what bears it.",
 hook: "Have you ever opened a box with a great picture on the outside and found it empty inside?",
 why: "During Passion Week, Jesus uses a fruitless fig tree as a picture lesson about real faith versus just looking good.",
 read: ["Mark 11:12–13", "Mark 11:13", "Mark 11:14", "Mark 11:20–24"],
 point: ["Point to the fig tree covered in leaves, far off.",
  "Point to Jesus searching under the leaves for fruit.",
  "Point to the disciples listening as Jesus speaks to the tree.",
  "Point to the withered tree the next morning, and Peter pointing."],
 ask: [[["Notice", "Why did Jesus go to the fig tree?"]],
  [["Notice", "What did He find there?"]],
  [["Wonder", "This is the only time Jesus uses His power to destroy something. Why do you think He did it?"]],
  [["Connect", "When Peter points at the dead tree, Jesus says, “Have faith in God.” How are these connected?"]]],
 look: "A fig tree in leaf looks like it should have fruit. This one was all show. Jesus used it as a living picture: right after, He found the temple full of business but empty of real prayer. God isn't impressed by leaves, by looking religious. He wants the real fruit of trusting Him. That's why Jesus told the disciples, “Have faith in God.”",
 connect: [["Connect", "What is the difference between “leaves” and “fruit” in a person's life?", "What did God want from the tree?", "Between the two fig tree scenes Jesus cleanses the temple (Mark 11:15–17). How does the tree explain that event?"]],
 live: ["Live", "What is some “fruit” God wants to grow in your life? (See Galatians 5:22–23.)", "What is one good “fruit” like kindness you can show this week?", "Where are you all leaves, looking good outwardly, without real fruit?"],
 home: "Pick one fruit of the Spirit (love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control) and practice it all week.",
 pray: "Lord Jesus, we don't want to be all leaves. Grow real fruit in us, and help us have faith in God.",
 deeper: [["Monday (Passion Week)", "../present.html?p=passion#d2/0"], MARK]
};

T.malchus = {
 big: "Jesus loves even His enemies, and He willingly went to the cross for us.",
 hook: "What do you feel like doing when someone is mean to you or a friend?",
 why: "On the night He was arrested, Jesus stops Peter's sword and heals the ear of a man who came to arrest Him.",
 read: ["Luke 22:47–48", "John 18:10; Luke 22:49–50", "John 18:11; Luke 22:51", "Luke 22:51–54"],
 point: ["Point to Judas coming to kiss Jesus, and the torches and swords behind him.",
  "Point to Peter swinging his sword, and Malchus hurt.",
  "Point to Jesus reaching out toward Malchus while Peter puts his sword away.",
  "Point to Jesus touching Malchus' ear, healed."],
 ask: [[["Notice", "Who led the crowd to Jesus? How did he signal which one was Jesus?"]],
  [["Notice", "What did Peter do? Whose servant did he hurt?"]],
  [["Wonder", "Why do you think Jesus told Peter to put his sword away?"]],
  [["Connect", "Jesus healed a man who came to arrest Him. What does that show about Jesus' love?"]]],
 look: "This was Jesus' last healing before the cross, and He did it for an enemy. Peter tried to fight, but Jesus said this was the cup His Father had given Him. He could have stopped the arrest. Instead He healed Malchus and let them lead Him away, because He was going to the cross on purpose, to save sinners, even His enemies.",
 connect: [["Connect", "Why didn't Jesus fight back or escape?", "Who did Jesus help, even though he was there to arrest Jesus?", "How does this moment show Romans 5:10, that Christ died for us while we were enemies?"]],
 live: ["Live", "Jesus said “love your enemies.” Who is hard for you to love? What is one kind thing you could do for them?", "How can you be kind to someone who wasn't kind to you?", "Where are you reaching for a sword when Jesus calls you to bless?"],
 home: "Do one kind thing this week for someone who has been unkind to you, and pray for them by name.",
 pray: "Lord Jesus, thank You for loving Your enemies and going to the cross for us. Help us love and pray for those who hurt us.",
 deeper: [["Thursday (Passion Week)", "../present.html?p=passion#d5/0"], ["Good Friday (Passion Week)", "../present.html?p=passion#d6/0"], LUKE]
};
})();
