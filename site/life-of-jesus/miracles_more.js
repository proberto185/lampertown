// Miracles by the Sea — the rest of the recorded miracles (9–35).
// Same conventions as miracles.js: art in miracles/<dir>/, background.webp 1600 × 800,
// layers 1600 × 800 transparent PNG painted in position, listed back-to-front in each step's show list.
// approx:true marks a place Scripture doesn't pin down; the note says why.
// region: "sea" (around the lake), "north" (Galilee and beyond), "judea" (Jerusalem, Bethany, Jericho).

(() => {
// Show lists are ordered back to front: settings and crowds first, the main figures in front, close-up overlays last.
const BACK = /^(tomb_|fig_tree|boat_|six_waterpots|fire_of_coals|sick_crowd|crowd_|mourners|listeners|guests|pharisees|onlookers|funeral|soldiers|nine_far)/;
const TOP = /^(seven_loaves|net_153|blind_man_blurry_view)/;
const rank = n => TOP.test(n) ? 2 : BACK.test(n) ? 0 : 1;
const S = (show, text, btn, bg) => Object.assign({show, text}, btn ? {btn} : {}, bg ? {bg} : {});
window.MIRACLES.push(

// ——— Around the lake ———
{n:9, id:"jairus", dir:"09_jairus_daughter", region:"sea", title:"Jairus' Daughter", kind:"raising", place:"Jairus' house, Capernaum", lon:35.578, lat:32.884,
 refs:"Matthew 9:18–26 · Mark 5:22–43 · Luke 8:41–56", vref:"Mark 5:41", verse:"Talitha cumi; which is, being interpreted, Damsel, I say unto thee, arise.",
 people:["peter","james-z","john-a"], scene:"house", wonder:"Jesus said, “Be not afraid, only believe” after the worst news had already come. What do you think Jairus was feeling on that walk home?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg","step5.jpg"],
 steps:[
  S(["crowd_shore", "jairus_kneeling", "jesus_standing"], "Jairus, a ruler of the synagogue, falls at Jesus' feet: “My little daughter lieth at the point of death: I pray thee, come and lay thy hands on her.”", "Go with him", "background_shore"),
  S(["jairus_worried", "jesus_standing"], "While He yet speaks, word comes from the ruler's house: “Thy daughter is dead: why troublest thou the Master any further?” Jesus tells Jairus, “Be not afraid, only believe.”", "Go to the house", "background_outside"),
  S(["mourners_wailing", "jairus_worried", "jesus_standing"], "At the house the mourners weep and wail greatly. Jesus says, “Why make ye this ado, and weep? the damsel is not dead, but sleepeth.” And they laugh Him to scorn.", "Go inside", "background_outside"),
  S(["girl_lying", "parents_bedside", "peter_james_john", "jesus_taking_hand"], "He puts them all out, and takes only her father, her mother, Peter, James and John into the room. He takes her by the hand: “Talitha cumi.”", "“Arise”"),
  S(["girl_standing", "parents_amazed", "peter_james_john", "jesus_after_raising"], "Straightway the twelve-year-old girl gets up and walks. Her parents are astonished. Jesus tells them to give her something to eat.")
 ]},
{n:10, id:"touched-hem", dir:"10_touched_his_garment", region:"sea", title:"She Touched His Garment", kind:"healing", place:"A crowded street, Capernaum", lon:35.574, lat:32.879,
 refs:"Matthew 9:20–22 · Mark 5:25–34 · Luke 8:43–48", vref:"Mark 5:34", verse:"Daughter, thy faith hath made thee whole; go in peace, and be whole of thy plague.",
 people:["peter"], scene:"street", wonder:"She wanted to slip away unseen, but Jesus stopped to find her. Why do you think He wanted to speak with her face to face?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["crowd_pressing", "jesus_walking", "woman_hanging_back"], "On the way to Jairus' house the crowd presses in. A woman who has been sick for twelve years, and spent all she had on doctors, says to herself, “If I may touch but his clothes, I shall be whole.”", "Reach for His garment"),
  S(["crowd_pressing", "jesus_walking", "woman_reaching"], "She comes up behind Him in the crowd and touches His garment. Straightway she feels in her body that she is healed.", "“Who touched my clothes?”"),
  S(["crowd_pressing", "disciples_puzzled", "jesus_turning", "woman_hiding"], "Jesus, knowing that power has gone out of Him, turns: “Who touched my clothes?” His disciples say, “Thou seest the multitude thronging thee.” But He keeps looking.", "She comes forward"),
  S(["crowd_pressing", "jesus_blessing_woman", "woman_kneeling"], "Fearing and trembling, she falls down before Him and tells Him all the truth. “Daughter, thy faith hath made thee whole; go in peace, and be whole of thy plague.”")
 ]},
{n:11, id:"synagogue-spirit", dir:"11_unclean_spirit_synagogue", region:"sea", title:"A Spirit in the Synagogue", kind:"deliverance", place:"The synagogue, Capernaum", lon:35.5753, lat:32.8807,
 refs:"Mark 1:21–28 · Luke 4:31–37", vref:"Mark 1:27", verse:"For with authority commandeth he even the unclean spirits, and they do obey him.",
 people:["peter","andrew","james-z","john-a"], scene:"synagogue", wonder:"The people noticed that Jesus taught “as one that had authority.” What's the difference between knowing about something and having authority over it?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["listeners_seated", "jesus_teaching_scroll"], "On the sabbath Jesus teaches in the synagogue at Capernaum. The people are astonished, because He teaches as one that had authority, and not as the scribes.", "A man cries out"),
  S(["listeners_startled", "jesus_teaching_scroll", "man_crying_out"], "A man with an unclean spirit cries out, “Let us alone; what have we to do with thee, thou Jesus of Nazareth?… I know thee who thou art, the Holy One of God.”", "Rebuke the spirit"),
  S(["listeners_startled", "jesus_commanding", "man_thrown_down"], "Jesus rebukes him: “Hold thy peace, and come out of him.” The unclean spirit throws him down, cries with a loud voice, and comes out.", "See the man"),
  S(["listeners_amazed", "jesus_teaching_scroll", "man_freed"], "The man is unharmed and free. Everyone is amazed: “With authority commandeth he even the unclean spirits, and they do obey him.” His fame spreads through all Galilee.")
 ]},
{n:12, id:"withered-hand", dir:"12_withered_hand", sizes:[{scale:0.76, origin:"54.4% 92.4%", layers:["man_withered_hand_seated"]}, {scale:0.76, origin:"54.4% 92.5%", layers:["man_hand_restored"]}], region:"sea", title:"The Withered Hand", kind:"healing", place:"A synagogue in Galilee", lon:35.5745, lat:32.8813, approx:true, note:"Mark says only “the synagogue”; it is shown at Capernaum.",
 refs:"Matthew 12:9–14 · Mark 3:1–6 · Luke 6:6–11", vref:"Mark 3:5", verse:"Stretch forth thine hand. And he stretched it out: and his hand was restored whole as the other.",
 people:[], scene:"synagogue", wonder:"Jesus asked, “Is it lawful to do good on the sabbath days?” Why do you think nobody answered Him?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["pharisees_watching", "man_withered_hand_seated", "jesus_teaching_scroll"], "It is the sabbath. A man with a withered hand is in the synagogue, and the Pharisees watch to see whether Jesus will heal him, so they can accuse Him.", "“Stand forth”"),
  S(["pharisees_watching", "man_standing_center", "jesus_asking_right"], "Jesus calls the man to stand in the middle and asks, “Is it lawful to do good on the sabbath days, or to do evil? to save life, or to kill?” They hold their peace.", "“Stretch forth thine hand”"),
  S(["pharisees_watching", "man_stretching_hand", "jesus_pointing"], "He looks round on them with anger, grieved for the hardness of their hearts, and says to the man, “Stretch forth thine hand.” The man stretches it out…", "Look at his hand"),
  S(["pharisees_leaving", "man_hand_restored", "jesus_standing"], "…and his hand is restored whole as the other. The Pharisees go out and begin to plot against Jesus.")
 ]},
{n:13, id:"two-blind", dir:"13_two_blind_men", region:"sea", title:"Two Blind Men", kind:"healing", place:"A house in Capernaum", lon:35.5765, lat:32.8826,
 refs:"Matthew 9:27–31", vref:"Matthew 9:29", verse:"According to your faith be it unto you.",
 people:[], scene:"house", wonder:"Jesus asked them, “Believe ye that I am able to do this?” If He asked you that question, what would you want Him to do?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["blind_men_following", "jesus_walking_away"], "As Jesus leaves, two blind men follow Him, crying, “Thou son of David, have mercy on us.”", "Follow Him inside", "background_street"),
  S(["blind_men_before_jesus", "jesus_asking_right"], "They follow Him into the house. He asks, “Believe ye that I am able to do this?” They say, “Yea, Lord.”", "Touch their eyes"),
  S(["blind_men_before_jesus", "jesus_touching_eyes"], "He touches their eyes: “According to your faith be it unto you.”", "Open their eyes"),
  S(["men_seeing", "jesus_standing"], "Their eyes are opened. Jesus strictly tells them to let no one know, but they go out and spread His fame through all that country.")
 ]},
{n:14, id:"mute-spoke", dir:"14_the_mute_man_speaks", sizes:[{scale:1.25, origin:"80.3% 88.8%", layers:["crowd_marvelling"]}], region:"sea", title:"The Mute Man Speaks", kind:"deliverance", place:"Capernaum", lon:35.5738, lat:32.8818,
 refs:"Matthew 9:32–34", vref:"Matthew 9:33", verse:"And when the devil was cast out, the dumb spake: and the multitudes marvelled, saying, It was never so seen in Israel.",
 people:[], scene:"street", wonder:"The crowd said, “It was never so seen in Israel,” while the Pharisees found a way to criticize. Why do people see the same thing so differently?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["friends_bringing_man", "man_silent", "jesus_standing"], "As the blind men leave, people bring Jesus a man who cannot speak, held by a devil.", "Cast it out"),
  S(["friends_bringing_man", "man_silent", "jesus_commanding"], "Jesus casts out the devil.", "Listen"),
  S(["crowd_marvelling", "friends_rejoicing", "man_speaking", "jesus_standing"], "The man speaks! The crowds marvel: “It was never so seen in Israel.”", "The Pharisees"),
  S(["crowd_marvelling", "pharisees_muttering", "man_speaking", "jesus_standing"], "But the Pharisees say, “He casteth out devils through the prince of the devils.” Jesus goes on through all the cities and villages, teaching, preaching and healing.")
 ]},
{n:15, id:"blind-mute", dir:"15_blind_and_mute", sizes:[{scale:1.22, origin:"80.3% 88.8%", layers:["crowd_amazed"]}, {scale:1.15, origin:"82.5% 92.5%", layers:["pharisees_accusing"]}], region:"sea", title:"Blind and Mute", kind:"deliverance", place:"In Galilee", lon:35.5770, lat:32.8800, approx:true, note:"Matthew doesn't name the town; it is shown near Capernaum.",
 refs:"Matthew 12:22–23 · Luke 11:14", vref:"Matthew 12:22", verse:"And he healed him, insomuch that the blind and dumb both spake and saw.",
 people:[], scene:"street", wonder:"The people began asking, “Is not this the son of David?” What does that title tell you about who they hoped Jesus was?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["friends_bringing_man", "man_blind_mute", "jesus_standing"], "Someone brings Jesus a man held by a devil, who can neither see nor speak.", "Heal him"),
  S(["friends_bringing_man", "man_blind_mute", "jesus_hands_on_man"], "Jesus heals him.", "He sees and speaks"),
  S(["crowd_amazed", "man_seeing_speaking", "jesus_standing"], "The man who was blind and mute both speaks and sees. All the people are amazed: “Is not this the son of David?”", "The Pharisees"),
  S(["crowd_amazed", "pharisees_accusing", "man_seeing_speaking", "jesus_answering_right"], "The Pharisees say He casts out devils by Beelzebub. Jesus answers, “Every kingdom divided against itself is brought to desolation.”")
 ]},
{n:16, id:"coin-fish", dir:"16_coin_in_the_fish", region:"sea", title:"The Coin in the Fish", kind:"provision", place:"The shore at Capernaum", lon:35.5735, lat:32.8790,
 refs:"Matthew 17:24–27", vref:"Matthew 17:27", verse:"Thou shalt find a piece of money: that take, and give unto them for me and thee.",
 people:["peter"], scene:"shore", wonder:"Jesus didn't owe the tax, but He paid it so as not to offend. When is it right to give up something you have a right to?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["tax_collectors", "peter_listening"], "At Capernaum the collectors of the temple tax ask Peter, “Doth not your master pay tribute?” “Yes,” Peter says.", "Go into the house", "background_street"),
  S(["jesus_seated_house", "peter_seated_house"], "Before Peter can speak, Jesus asks, “Of whom do the kings of the earth take custom?… Then are the children free. Notwithstanding, lest we should offend them…”", "Go to the sea", "background_house"),
  S(["peter_casting_hook", "fish_on_line"], "“Go thou to the sea, and cast an hook, and take up the fish that first cometh up.”", "Open its mouth"),
  S(["peter_holding_coin", "fish_in_hand"], "In the fish's mouth Peter finds a coin, enough to pay the tax “for me and thee.”")
 ]},
{n:17, id:"second-catch", dir:"17_breakfast_by_the_sea", region:"sea", title:"Breakfast by the Sea", kind:"nature", place:"The shore of the Sea of Tiberias", lon:35.549, lat:32.873,
 refs:"John 21:1–14", vref:"John 21:6", verse:"Cast the net on the right side of the ship, and ye shall find.",
 people:["peter","thomas","james-z","john-a"], scene:"dawn", wonder:"This happened after the resurrection, and it echoes the first great catch. Why might Jesus repeat something Peter had seen at the very beginning?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["boat_empty_dawn", "jesus_on_shore"], "After the resurrection, seven disciples fish all night and catch nothing. At dawn a man on the shore calls, “Children, have ye any meat?” “No.”", "“Cast on the right side”"),
  S(["boat_net_full", "disciples_hauling", "jesus_on_shore"], "“Cast the net on the right side of the ship.” Now they can't draw it in for the multitude of fishes. John says, “It is the Lord.”", "Peter jumps in"),
  S(["boat_net_full", "peter_swimming", "jesus_on_shore"], "Peter throws on his coat and leaps into the sea. The others bring the boat in, dragging the net.", "“Come and dine”"),
  S(["fire_of_coals", "disciples_eating", "jesus_serving", "net_153"], "On shore there is a fire of coals with fish and bread. The net holds 153 great fishes, yet it is not broken. “Come and dine.”")
 ]},

// ——— Galilee and the north ———
{n:18, id:"cana", dir:"18_water_into_wine", sizes:[{scale:0.8, origin:"66.5% 86.2%", layers:["servants_filling_jars"]}], region:"north", title:"Water into Wine", kind:"provision", place:"A wedding at Cana of Galilee", lon:35.342, lat:32.747, approx:true, note:"Shown at the traditional site of Cana; Khirbet Qana to the north is another candidate.",
 refs:"John 2:1–11", vref:"John 2:10", verse:"Thou hast kept the good wine until now.",
 people:["mary"], scene:"wedding", wonder:"Mary told the servants, “Whatsoever he saith unto you, do it.” Why is that good advice?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["guests_feasting", "empty_wine_jars", "mary_speaking", "jesus_seated"], "Jesus, His mother and His disciples are at a wedding in Cana. The wine runs out. Mary tells Jesus, “They have no wine.”", "Mary speaks to the servants"),
  S(["guests_feasting", "mary_with_servants", "jesus_seated"], "His mother says to the servants, “Whatsoever he saith unto you, do it.”", "Fill the waterpots"),
  S(["guests_feasting", "servants_filling_jars", "six_waterpots", "jesus_seated"], "Six stone waterpots stand there. Jesus says, “Fill the waterpots with water.” They fill them up to the brim. “Draw out now, and bear unto the governor of the feast.”", "Taste it"),
  S(["guests_feasting", "six_waterpots", "servant_pouring_wine", "governor_tasting", "jesus_seated"], "The ruler of the feast tastes water that has become wine. He tells the bridegroom, “Thou hast kept the good wine until now.” This beginning of miracles shows His glory, and His disciples believe on Him.")
 ]},
{n:19, id:"nobleman", dir:"19_noblemans_son", region:"north", title:"The Nobleman's Son", kind:"healing", place:"Cana, for a boy in Capernaum", lon:35.338, lat:32.751, approx:true, note:"Jesus spoke the word in Cana; the boy was healed at the same hour in Capernaum.",
 refs:"John 4:46–54", vref:"John 4:50", verse:"Go thy way; thy son liveth. And the man believed the word that Jesus had spoken unto him.",
 people:[], scene:"town", wonder:"The father had to walk home without seeing any proof. What does it look like to believe a promise before you see it?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["nobleman_arriving", "jesus_standing"], "A nobleman from Capernaum hears that Jesus has come back to Galilee, and travels to Cana to find Him. His son is at the point of death.", "Plead for his son"),
  S(["nobleman_pleading", "jesus_standing"], "Jesus says, “Except ye see signs and wonders, ye will not believe.” The father begs, “Sir, come down ere my child die.”", "“Go thy way”"),
  S(["nobleman_walking_home"], "“Go thy way; thy son liveth.” The man believes the word and starts for home.", "Meet his servants", "background_road"),
  S(["servants_running", "nobleman_rejoicing"], "His servants meet him: “Thy son liveth.” The fever left at the seventh hour, the very hour Jesus spoke. He and his whole house believe.", null, "background_road")
 ]},
{n:20, id:"nain", dir:"20_widows_son_at_nain", region:"north", title:"The Widow's Son at Nain", kind:"raising", place:"The gate of Nain", lon:35.348, lat:32.631,
 refs:"Luke 7:11–17", vref:"Luke 7:14", verse:"Young man, I say unto thee, Arise.",
 people:[], scene:"town", wonder:"No one asked Jesus for help here. He saw her and had compassion. What does that tell you about Him?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["mourners_following", "bier_carried", "widow_weeping", "jesus_approaching"], "At the gate of Nain a funeral comes out: the only son of a widow, with many from the town walking behind.", "Jesus sees her"),
  S(["mourners_following", "bier_carried", "widow_weeping", "jesus_comforting_widow"], "When Jesus sees her, He has compassion on her and says, “Weep not.”", "Touch the bier"),
  S(["mourners_following", "bier_stopped", "widow_weeping", "jesus_touching_bier"], "He comes and touches the bier, and the bearers stand still. “Young man, I say unto thee, Arise.”", "“Arise”"),
  S(["mourners_amazed", "bier_young_man_sitting_up", "widow_rejoicing", "jesus_standing"], "He that was dead sits up and begins to speak, and Jesus gives him to his mother. Fear comes on all: “God hath visited his people.”")
 ]},
{n:21, id:"leper", dir:"21_a_leper_cleansed", region:"north", title:"A Leper Cleansed", kind:"healing", place:"A town in Galilee", lon:35.47, lat:32.84, approx:true, note:"Luke says only “a certain city”; it is shown in Galilee west of the lake.",
 refs:"Matthew 8:2–4 · Mark 1:40–45 · Luke 5:12–16", vref:"Mark 1:41", verse:"I will; be thou clean.",
 people:[], scene:"road", wonder:"Jesus touched a man no one else would touch. Who might feel left out or untouchable today?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["onlookers_backing_away", "leper_approaching", "jesus_standing"], "A man full of leprosy sees Jesus and comes to Him. People step back.", "He kneels"),
  S(["onlookers_backing_away", "leper_kneeling", "jesus_standing"], "He kneels down: “If thou wilt, thou canst make me clean.”", "Reach out"),
  S(["onlookers_backing_away", "leper_kneeling", "jesus_touching_leper"], "Moved with compassion, Jesus puts out His hand and touches him: “I will; be thou clean.”", "See him healed"),
  S(["onlookers_amazed", "man_cleansed", "jesus_standing"], "Immediately the leprosy is gone. Jesus sends him to show himself to the priest, but the man tells everyone, and crowds come from every quarter.")
 ]},
{n:22, id:"boy-spirit", dir:"22_boy_below_the_mountain", region:"north", title:"The Boy Below the Mountain", kind:"deliverance", place:"Below the mount of transfiguration", lon:35.390, lat:32.687, approx:true, note:"The mountain isn't named; Mount Tabor is the traditional site and Mount Hermon another.",
 refs:"Matthew 17:14–21 · Mark 9:14–29 · Luke 9:37–43", vref:"Mark 9:24", verse:"Lord, I believe; help thou mine unbelief.",
 people:["peter","james-z","john-a"], scene:"mount", wonder:"The father said, “Lord, I believe; help thou mine unbelief.” Is it OK to have faith and doubts at the same time?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["crowd_arguing", "father_with_boy", "disciples_helpless", "jesus_coming_down"], "Coming down the mountain, Jesus finds a crowd arguing. A father's son has a spirit that throws him into fire and water, and the disciples couldn't cast it out.", "Hear the father"),
  S(["crowd_arguing", "father_pleading", "boy_on_ground", "jesus_speaking"], "“If thou canst believe, all things are possible to him that believeth.” The father cries out with tears, “Lord, I believe; help thou mine unbelief.”", "Rebuke the spirit"),
  S(["crowd_arguing", "father_pleading", "boy_lying_still", "jesus_commanding"], "“Thou dumb and deaf spirit, I charge thee, come out of him, and enter no more into him.” The spirit cries out and leaves, and the boy lies so still that many say, “He is dead.”", "Take his hand"),
  S(["crowd_amazed", "father_reaching", "jesus_lifting_boy"], "But Jesus takes him by the hand and lifts him up, and he arises. Jesus gives him back to his father.")
 ]},
{n:23, id:"syrophoenician", dir:"23_the_mothers_answer", region:"north", title:"The Mother's Answer", kind:"deliverance", place:"The borders of Tyre and Sidon", lon:35.205, lat:33.27,
 refs:"Matthew 15:21–28 · Mark 7:24–30", vref:"Matthew 15:28", verse:"O woman, great is thy faith: be it unto thee even as thou wilt.",
 people:[], scene:"coast", wonder:"She kept asking even when the answer seemed to be no. What did Jesus see in her?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["disciples_impatient", "woman_crying_out", "jesus_walking"], "Near Tyre, a Greek woman of Syrophoenician birth cries out, “Have mercy on me, O Lord, thou son of David; my daughter is grievously vexed with a devil.” He answers her not a word, and the disciples want Him to send her away.", "She kneels"),
  S(["disciples_impatient", "woman_kneeling", "jesus_standing"], "She comes and worships Him: “Lord, help me.” He answers, “It is not meet to take the children's bread, and to cast it to dogs.”", "Her answer"),
  S(["disciples_impatient", "woman_kneeling", "jesus_smiling"], "“Truth, Lord: yet the dogs eat of the crumbs which fall from their masters' table.” Jesus says, “O woman, great is thy faith: be it unto thee even as thou wilt.”", "Go home"),
  S(["daughter_resting", "mother_arriving"], "She goes home and finds her daughter well, lying on the bed, the devil gone.", null, "background_home")
 ]},
{n:24, id:"ephphatha", dir:"24_be_opened", region:"north", title:"“Be Opened”", kind:"healing", place:"The coasts of Decapolis", lon:35.665, lat:32.778, approx:true, note:"Mark says only the region of Decapolis; it is shown near Hippos above the east shore.",
 refs:"Mark 7:31–37", vref:"Mark 7:34", verse:"Ephphatha, that is, Be opened.",
 people:[], scene:"hill", wonder:"Jesus took the man aside from the crowd first. Why might He have done that?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["crowd_watching", "friends_bringing_deaf_man", "jesus_standing"], "In Decapolis people bring a man who is deaf and can hardly speak, and beg Jesus to lay His hand on him.", "Take him aside"),
  S(["deaf_man_aside", "jesus_fingers_ears"], "Jesus takes him aside from the crowd, puts His fingers into his ears, and touches his tongue.", "Look up to heaven"),
  S(["deaf_man_aside", "jesus_looking_up"], "Looking up to heaven, He sighs and says, “Ephphatha,” that is, Be opened.", "Listen"),
  S(["crowd_astonished", "man_speaking_plainly", "jesus_standing"], "His ears are opened and he speaks plainly. The people are astonished beyond measure: “He hath done all things well: he maketh both the deaf to hear, and the dumb to speak.”")
 ]},
{n:25, id:"four-thousand", dir:"25_feeding_four_thousand", region:"north", title:"Seven Loaves for Four Thousand", kind:"provision", place:"A hillside in Decapolis", lon:35.672, lat:32.752, approx:true, note:"Mark places it after Jesus came through Decapolis; it is shown on the east side of the lake.",
 refs:"Matthew 15:32–39 · Mark 8:1–9", vref:"Mark 8:8", verse:"So they did eat, and were filled: and they took up of the broken meat that was left seven baskets.",
 people:[], scene:"hillside", wonder:"The disciples had already seen five thousand fed, yet they still asked where bread could come from. Why do we forget what God has already done?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["crowd_waiting", "jesus_with_disciples"], "A great crowd has been with Jesus three days with nothing to eat. “I have compassion on the multitude.” The disciples ask where anyone could find bread out here.", "“How many loaves?”"),
  S(["crowd_waiting", "disciples_holding_loaves", "jesus_asking"], "“How many loaves have ye?” They say, “Seven.”", "Sit down"),
  S(["crowd_seated", "jesus_giving_thanks", "seven_loaves"], "He has the crowd sit down on the ground, gives thanks, breaks the loaves, and blesses a few small fishes.", "Hand it out"),
  S(["crowd_seated", "disciples_with_baskets"], "The disciples set it before the people. About four thousand eat and are filled, and they take up seven baskets of broken pieces.")
 ]},
{n:26, id:"bethsaida-blind", dir:"26_men_as_trees", region:"sea", title:"“Men as Trees, Walking”", kind:"healing", place:"Outside Bethsaida", lon:35.632, lat:32.912,
 refs:"Mark 8:22–26", vref:"Mark 8:24", verse:"I see men as trees, walking.",
 people:[], scene:"road", wonder:"This is the only healing that happens in two steps. What might that teach about how people come to see clearly?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg","step5.jpg"],
 steps:[
  S(["friends_bringing_blind_man", "jesus_standing"], "At Bethsaida people bring a blind man and beg Jesus to touch him.", "Lead him out"),
  S(["jesus_leading_blind_man"], "Jesus takes the blind man by the hand and leads him out of the town.", "Touch his eyes", "background_road"),
  S(["jesus_hands_on_eyes"], "He spits on his eyes, puts His hands upon him, and asks him if he sees ought.", "What does he see?", "background_road"),
  S(["jesus_hands_on_eyes", "blind_man_blurry_view"], "He looks up and says, “I see men as trees, walking.”", "Touch again", "background_road"),
  S(["man_seeing_clearly", "jesus_standing_road"], "Jesus puts His hands on his eyes again, and he is restored and sees every man clearly.", null, "background_road")
 ]},
{n:27, id:"ten-lepers", dir:"27_ten_lepers", region:"north", title:"Ten Lepers", kind:"healing", place:"Between Samaria and Galilee", lon:35.40, lat:32.52, approx:true, note:"Luke gives only the border region; it is shown near the edge of Samaria and Galilee.",
 refs:"Luke 17:11–19", vref:"Luke 17:17", verse:"Were there not ten cleansed? but where are the nine?",
 people:[], scene:"road", wonder:"Only one came back to say thank you. What's something you've never thanked God for?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["ten_lepers_far_off", "jesus_with_disciples"], "Entering a village, Jesus meets ten men with leprosy. They stand far off and call, “Jesus, Master, have mercy on us.”", "“Go shew yourselves”"),
  S(["ten_lepers_walking_away", "jesus_with_disciples"], "“Go shew yourselves unto the priests.” They turn and go.", "As they went"),
  S(["ten_walking_away_healed"], "As they go, they are cleansed.", "One turns back", "background_road"),
  S(["nine_far_away", "samaritan_kneeling", "jesus_with_disciples"], "One of them, a Samaritan, turns back praising God and falls at Jesus' feet. “Were there not ten cleansed? but where are the nine?… Arise, go thy way: thy faith hath made thee whole.”")
 ]},
{n:28, id:"bent-woman", dir:"28_woman_bent_over", region:"judea", title:"The Woman Bent Over", kind:"healing", place:"A synagogue on the road to Jerusalem", lon:35.60, lat:32.12, approx:true, note:"Luke doesn't name the town; it falls in his account of the journey toward Jerusalem.",
 refs:"Luke 13:10–17", vref:"Luke 13:12", verse:"Woman, thou art loosed from thine infirmity.",
 people:[], scene:"synagogue", wonder:"She had been bent over for eighteen years. What is it like to finally stand up straight and look people in the face?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["listeners_seated", "woman_bent", "jesus_teaching_scroll"], "On a sabbath Jesus is teaching in a synagogue. A woman has been bent over for eighteen years and cannot straighten herself at all.", "Call her over"),
  S(["listeners_seated", "woman_bent_before_jesus", "jesus_calling"], "Jesus sees her and calls her to Him: “Woman, thou art loosed from thine infirmity.”", "Lay hands on her"),
  S(["listeners_amazed", "woman_straight", "jesus_hands_on_woman"], "He lays His hands on her, and immediately she is made straight and glorifies God.", "The ruler objects"),
  S(["crowd_rejoicing", "ruler_indignant", "woman_straight", "jesus_answering"], "The synagogue ruler is indignant that it happened on the sabbath. Jesus answers: you loose your ox on the sabbath; shouldn't this daughter of Abraham be loosed? All the people rejoice.")
 ]},
{n:29, id:"dropsy", dir:"29_sabbath_dinner", region:"judea", title:"Healing at a Sabbath Dinner", kind:"healing", place:"A Pharisee's house", lon:35.57, lat:32.02, approx:true, note:"Luke doesn't name the town; it falls in his account of the journey toward Jerusalem.",
 refs:"Luke 14:1–6", vref:"Luke 14:5", verse:"Which of you shall have an ass or an ox fallen into a pit, and will not straightway pull him out on the sabbath day?",
 people:[], scene:"house", wonder:"Jesus asked a question and “they held their peace.” Why is it sometimes hard to answer an honest question?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["pharisees_at_table", "jesus_reclining"], "Jesus is eating at the house of a chief Pharisee on the sabbath, and they are watching Him.", "A man appears"),
  S(["pharisees_at_table", "sick_man_swollen", "jesus_reclining"], "A man with dropsy is there before Him. Jesus asks the lawyers and Pharisees, “Is it lawful to heal on the sabbath day?” They hold their peace.", "Heal him"),
  S(["pharisees_at_table", "sick_man_healed", "jesus_touching_man"], "He takes hold of the man and heals him.", "Let him go"),
  S(["pharisees_silent", "man_healed_leaving", "jesus_reclining"], "He lets him go, then asks, “Which of you shall have an ass or an ox fallen into a pit, and will not straightway pull him out on the sabbath day?” They cannot answer.")
 ]},

// ——— Judea ———
{n:30, id:"bethesda", dir:"30_pool_of_bethesda", region:"judea", title:"The Pool of Bethesda", kind:"healing", place:"The pool of Bethesda, Jerusalem", lon:35.2357, lat:31.7815,
 refs:"John 5:1–15", vref:"John 5:8", verse:"Rise, take up thy bed, and walk.",
 people:[], scene:"pool", wonder:"Jesus asked, “Wilt thou be made whole?” Why would He ask a question with such an obvious answer?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["sick_crowd_porches", "man_on_mat_38yrs"], "At the pool of Bethesda, with its five porches, lie a great many sick people, waiting for the water to move. One man has been ill for thirty-eight years.", "Jesus comes"),
  S(["sick_crowd_porches", "man_on_mat_38yrs", "jesus_approaching"], "Jesus asks him, “Wilt thou be made whole?” “Sir, I have no man, when the water is troubled, to put me into the pool.”", "“Rise”"),
  S(["sick_crowd_porches", "man_rising", "jesus_speaking"], "“Rise, take up thy bed, and walk.” Immediately the man is made whole.", "He walks"),
  S(["sick_crowd_porches", "leaders_objecting", "man_carrying_bed"], "He takes up his bed and walks. It is the sabbath, and the leaders tell him, “It is not lawful for thee to carry thy bed.”")
 ]},
{n:31, id:"born-blind", dir:"31_man_born_blind", region:"judea", title:"The Man Born Blind", kind:"healing", place:"The pool of Siloam, Jerusalem", lon:35.2353, lat:31.7706,
 refs:"John 9:1–41", vref:"John 9:25", verse:"One thing I know, that, whereas I was blind, now I see.",
 people:[], scene:"pool", wonder:"He didn't have every answer, but he told what he knew: “I was blind, now I see.” What is one thing you know God has done?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["blind_man_begging", "disciples_asking", "jesus_standing"], "Jesus sees a man blind from birth. The disciples ask, “Master, who did sin, this man, or his parents, that he was born blind?” Jesus answers that it is so the works of God can be shown in him.", "Make clay", "background_street"),
  S(["blind_man_begging", "disciples_asking", "jesus_kneeling_clay"], "“I am the light of the world.” He spits on the ground, makes clay, and anoints the man's eyes.", "“Go, wash”", "background_street"),
  S(["blind_man_washing"], "“Go, wash in the pool of Siloam.” The man goes and washes.", "He sees"),
  S(["man_seeing_rejoicing", "neighbours_wondering"], "He comes back seeing. Questioned again and again, he answers, “One thing I know, that, whereas I was blind, now I see.”")
 ]},
{n:32, id:"lazarus", dir:"32_lazarus_come_forth", sizes:[{scale:1.35, origin:"85.0% 90.0%", layers:["lazarus_in_graveclothes"]}], region:"judea", title:"Lazarus, Come Forth", kind:"raising", place:"The tomb at Bethany", lon:35.2614, lat:31.7714,
 refs:"John 11:1–44", vref:"John 11:43", verse:"Lazarus, come forth.",
 people:["lazarus","martha"], scene:"tomb", wonder:"Jesus knew He would raise Lazarus, and still He wept. What does that tell you about how He feels when we hurt?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg","step5.jpg"],
 steps:[
  S(["mourners", "martha_meeting_jesus", "jesus_standing"], "Lazarus has been in the tomb four days. Martha meets Jesus: “Lord, if thou hadst been here, my brother had not died.” He answers, “I am the resurrection, and the life.”", "Go to the tomb", "background_road"),
  S(["mourners", "tomb_closed", "mary_weeping", "jesus_weeping"], "Mary falls at His feet weeping, and the mourners weep with her. Jesus weeps.", "“Take ye away the stone”"),
  S(["tomb_open", "men_rolling_stone", "sisters_watching", "jesus_praying"], "“Take ye away the stone.” Martha says, “Lord, by this time he stinketh: for he hath been dead four days.” They take away the stone, and Jesus lifts up His eyes: “Father, I thank thee that thou hast heard me.”", "“Lazarus, come forth”"),
  S(["tomb_open", "lazarus_in_graveclothes", "sisters_watching", "jesus_praying"], "He cries with a loud voice, “Lazarus, come forth.” And he that was dead comes out, bound hand and foot with graveclothes, his face bound about with a napkin.", "“Loose him”"),
  S(["tomb_open", "lazarus_in_graveclothes", "sisters_rejoicing", "jesus_standing"], "Jesus says, “Loose him, and let him go.” Many of the Jews which had seen the things which Jesus did believe on Him.")
 ]},
{n:33, id:"bartimaeus", dir:"33_bartimaeus", region:"judea", title:"Blind Bartimaeus", kind:"healing", place:"The road out of Jericho", lon:35.444, lat:31.858,
 refs:"Matthew 20:29–34 · Mark 10:46–52 · Luke 18:35–43", vref:"Mark 10:52", verse:"Go thy way; thy faith hath made thee whole. And immediately he received his sight, and followed Jesus in the way.",
 people:[], scene:"road", wonder:"Bartimaeus threw off his cloak, maybe the only thing he owned, to come to Jesus. What would you leave behind?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["crowd_passing", "bartimaeus_begging"], "As Jesus leaves Jericho with a great crowd, blind Bartimaeus sits by the road begging. He hears that it is Jesus of Nazareth.", "Cry out"),
  S(["crowd_hushing", "bartimaeus_shouting", "jesus_passing"], "He cries out, “Jesus, thou son of David, have mercy on me.” Many tell him to hold his peace, but he cries out all the more.", "Jesus stops"),
  S(["crowd_hushing", "bartimaeus_cloak_thrown", "jesus_stopped"], "Jesus stands still and calls him. “Be of good comfort, rise; he calleth thee.” Throwing off his cloak, he comes. “What wilt thou that I should do unto thee?” “Lord, that I might receive my sight.”", "“Thy faith hath made thee whole”"),
  S(["crowd_glorifying", "bartimaeus_following", "jesus_walking_on"], "“Go thy way; thy faith hath made thee whole.” Immediately he receives his sight and follows Jesus in the way.")
 ]},
{n:34, id:"fig-tree", dir:"34_the_fig_tree", region:"judea", title:"The Fig Tree", kind:"nature", place:"The road from Bethany", lon:35.250, lat:31.779, approx:true, note:"Shown between Bethany and Jerusalem near Bethphage.",
 refs:"Matthew 21:18–22 · Mark 11:12–14, 20–25", vref:"Mark 11:22", verse:"Have faith in God.",
 people:["peter"], scene:"road", wonder:"The tree had leaves but no fruit. What does it mean for a life to look good on the outside but bear no fruit?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["fig_tree_leafy", "disciples_walking", "jesus_walking"], "Coming from Bethany in the morning, Jesus is hungry. He sees a fig tree in leaf far off.", "Look for fruit"),
  S(["fig_tree_leafy", "disciples_walking", "jesus_reaching_for_fruit"], "He comes to it, but finds nothing but leaves.", "His word"),
  S(["fig_tree_leafy", "disciples_listening", "jesus_speaking"], "“No man eat fruit of thee hereafter for ever.” His disciples hear it.", "The next morning"),
  S(["fig_tree_withered", "peter_pointing", "jesus_teaching"], "The next morning they see the fig tree dried up from the roots. Peter says, “Master, behold, the fig tree which thou cursedst is withered away.” Jesus answers, “Have faith in God.”", null, "background_morning")
 ]},
{n:35, id:"malchus", dir:"35_the_servants_ear", region:"judea", title:"The Servant's Ear", kind:"healing", place:"The garden of Gethsemane", lon:35.2394, lat:31.7794,
 refs:"Luke 22:47–53 · John 18:10–11", vref:"Luke 22:51", verse:"And he touched his ear, and healed him.",
 people:["peter"], scene:"garden", wonder:"Jesus' last healing before the cross was for one of the men who came to arrest Him. What does that say about loving your enemies?",
 photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
 steps:[
  S(["soldiers_torches", "judas_kissing_jesus"], "At night in the garden, a crowd with swords and torches comes, led by Judas. He comes near to kiss Jesus. “Judas, betrayest thou the Son of man with a kiss?”", "Peter draws his sword"),
  S(["soldiers_torches", "malchus_struck", "peter_with_sword", "jesus_standing"], "Peter draws a sword and strikes Malchus, the high priest's servant, cutting off his right ear.", "“Put up thy sword”"),
  S(["soldiers_torches", "malchus_struck", "peter_sheathing", "jesus_reaching_to_malchus"], "“Put up thy sword into the sheath: the cup which my Father hath given me, shall I not drink it?” Jesus says, “Suffer ye thus far,” and reaches out.", "Touch his ear"),
  S(["soldiers_torches", "malchus_healed", "peter_sheathing", "jesus_touching_ear"], "He touches the servant's ear and heals him. Then He lets them lead Him away.")
 ]}
);
})();
