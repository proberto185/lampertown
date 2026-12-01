// Miracles by the Sea — data
// Map: galilee.webp, 35.35–35.75° E, 32.60–33.00° N, 2400 × 2400 px (6000 px/degree). x = (lon − 35.35) × 6000, y = (33.00 − lat) × 6000.
// Each scene: art in miracles/NN_name/, background 1600 × 800, layers 1600 × 800 transparent PNG painted in position.
// show: layer names in back-to-front order (from the art pack manifest). fx: optional motion {class: [layers]}.
// steps: what's shown at each stage, the narration, and the button that moves to the next stage.

window.KINDS = {
  healing: {name: "Healing", icon: "icons/healing"},
  nature: {name: "Nature", icon: "icons/nature"},
  provision: {name: "Provision", icon: "icons/provision"},
  deliverance: {name: "Deliverance", icon: "icons/deliverance"},
  raising: {name: "Raising the dead", icon: "icons/raising_the_dead"}
};

window.MIRACLES = [
 {n:1, id:"catch", dir:"01_great_catch", origins:{second_boat:"82.5% 61%", far_net:"82.5% 61%"}, sizes:[{scale:0.9, origin:"54.5% 77.5%", layers:["jesus_in_boat"]}, {scale:0.9, origin:"39.2% 81.3%", layers:["peter_kneeling"]}], title:"The Great Catch of Fish", kind:"nature", place:"Lake of Gennesaret", lon:35.535, lat:32.858,
  refs:"Luke 5:1–11", vref:"Luke 5:5", verse:"Master, we have toiled all the night, and have taken nothing: nevertheless at thy word I will let down the net.",
  people:["peter","andrew","james-z","john-a"], scene:"dawn", wonder:"Why do you think Peter felt unworthy right after such a gift?",
  photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
  steps:[
   {show:["fishermen_washing_nets", "second_boat", "boat_empty_nets", "jesus_in_boat", "boat_empty_nets_front"], text:"Peter, James and John have fished all night and caught nothing, and now they are washing their nets. Jesus steps into Peter's boat and teaches the crowd from the water.", btn:"Launch out into the deep"},
   {show:["second_boat", "fishermen_washing_nets", "boat_empty_nets", "jesus_in_boat", "boat_empty_nets_front"], pose:{"second_boat":"translate(-4.4%,-20%) scale(.45)"}, text:"“Launch out into the deep, and let down your nets for a draught.” Peter answers, “Master, we have toiled all the night, and have taken nothing: nevertheless at thy word I will let down the net.”", btn:"Let down the net"},
   {show:["far_net", "second_boat", "boat_empty_nets", "jesus_in_boat", "boat_empty_nets_front"], pose:{"second_boat":"translate(-4.4%,-20%) scale(.45)", "far_net":"translate(-4.4%,-20%) scale(.45)"}, text:"Out in the deep, the net fills with so many fish that it begins to break.", btn:"Haul it in"},
   {show:["second_boat", "second_boat_fish", "boat_empty_nets", "jesus_in_boat", "peter_kneeling", "boat_empty_nets_front"], fx:{"late": ["second_boat_fish"]}, text:"They haul in the catch and come back so full that the boat begins to sink. Peter falls at Jesus' knees: “Depart from me; for I am a sinful man, O Lord.” Jesus answers, “Fear not; from henceforth thou shalt catch men.” They leave everything and follow Him."}
  ]},
 {n:2, id:"motherinlaw", dir:"02_peters_mother_in_law", sizes:[{scale:0.82, origin:"49.8% 88.1%", layers:["jesus_after_healing"]}, {scale:0.88, origin:"28.3% 88.1%", layers:["woman_serving"]}, {scale:1.1, origin:"81.6% 87.5%", layers:["disciples_doorway"]}, {scale:1.05, origin:"80.6% 89.9%", layers:["sick_crowd_at_door"]}], title:"Peter's Mother-in-Law", kind:"healing", place:"Peter's house, Capernaum", lon:35.575, lat:32.881,
  refs:"Matthew 8:14–15 · Mark 1:29–31 · Luke 4:38–39", vref:"Mark 1:31", verse:"And he came and took her by the hand, and lifted her up; and immediately the fever left her, and she ministered unto them.",
  people:["peter","andrew","james-z","john-a"], scene:"house", wonder:"What was the first thing she did once she was well?",
  photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
  steps:[
   {"show": ["fever_glow", "woman_fever", "disciples_doorway", "jesus_arriving"], "fx": {"glow": ["fever_glow"]}, "text": "After the synagogue service, Jesus comes with James and John to the house of Simon and Andrew. Simon's wife's mother lies sick of a fever.", "btn": "They tell Him"},
   {"show": ["disciples_doorway", "fever_glow", "woman_fever", "jesus_lifting_hand"], "fx": {"glow": ["fever_glow"]}, "text": "Anon they tell Him of her. He comes and takes her by the hand, and lifts her up.", "btn": "The fever leaves"},
   {"show": ["disciples_doorway", "jesus_after_healing", "woman_serving"], "text": "Immediately the fever leaves her, and she ministers unto them.", "btn": "That evening"},
   {"bg": "background_evening", "show": ["woman_serving", "jesus_after_healing", "sick_crowd_at_door"], "text": "At even, when the sun did set, they bring unto Him all that are diseased. All the city is gathered together at the door, and He heals many."}
  ]},
 {n:3, id:"roof", dir:"03_through_the_roof", title:"Through the Roof", kind:"healing", place:"A crowded house, Capernaum", lon:35.578, lat:32.879,
  refs:"Matthew 9:1–8 · Mark 2:1–12 · Luke 5:17–26", vref:"Mark 2:11", verse:"I say unto thee, Arise, and take up thy bed, and go thy way into thine house.",
  people:[], scene:"house", wonder:"Jesus saw *their* faith. Who are the friends who would carry you?",
  photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
  steps:[
   {show:["roof_whole", "crowd_doorway_l", "scribes_back", "jesus_teaching_seated"], text:"So many people pack the house that there is no room, not even at the door. Four men arrive carrying a friend who is paralyzed, but they can't get near Jesus.", btn:"Climb onto the roof"},
   {show:["roof_open", "four_friends_on_roof", "crowd_doorway_l", "scribes_back", "jesus_teaching_seated", "man_on_mat_high"], text:"So they go up on the roof, uncover it right above where Jesus is, and break it up.", btn:"Lower the mat"},
   {show:["roof_open", "four_friends_on_roof", "crowd_doorway_l", "scribes_back", "jesus_teaching_seated", "man_on_mat_low"], text:"They let down the bed. Jesus sees their faith and says, “Son, thy sins be forgiven thee.” The scribes think to themselves: who can forgive sins but God only?", btn:"“Arise”"},
   {show:["roof_open", "four_friends_on_roof", "crowd_doorway_l", "scribes_back", "jesus_teaching_seated", "man_walking_with_mat"], text:"To show that He has power to forgive sins, Jesus tells the man to get up. He picks up his bed and walks out in front of them all, and everyone glorifies God."}
  ]},
 {n:4, id:"centurion", dir:"04_centurions_servant", sizes:[{scale:0.86, origin:"20.2% 92.5%", layers:["disciples_listening"]}, {scale:0.86, origin:"40.6% 92.4%", layers:["jesus_marvelling"]}, {scale:0.93, origin:"55.0% 92.5%", layers:["friends_with_message"]}], title:"The Centurion's Servant", kind:"healing", place:"Near the synagogue, Capernaum", lon:35.573, lat:32.883,
  refs:"Matthew 8:5–13 · Luke 7:1–10", vref:"Luke 7:7", verse:"…but say in a word, and my servant shall be healed.",
  people:[], scene:"street", wonder:"The centurion believed Jesus could heal from a distance. What made his faith so great?",
  photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
  steps:[
   {"show": ["servant_sick_in", "centurion_in", "jewish_elders", "jesus_with_crowd"], "text": "A Roman centurion's servant, dear to him, lies near death. Jewish elders come and plead with Jesus: he loves our nation and has built us a synagogue. Jesus goes with them.", "btn": "A message arrives"},
   {"show": ["servant_sick_in", "centurion_in", "friends_with_message", "jesus_with_crowd"], "text": "As Jesus nears the house, the centurion sends friends: “Lord, trouble not thyself: for I am not worthy that thou shouldest enter under my roof… but say in a word, and my servant shall be healed.”", "btn": "Jesus marvels"},
   {"show": ["servant_sick_in", "centurion_in", "disciples_listening", "friends_with_message", "jesus_marvelling"], "text": "Jesus marvels at him. He turns to the crowd: “I say unto you, I have not found so great faith, no, not in Israel.”", "btn": "Back at the house"},
   {"show": ["servant_well_in", "centurion_in", "jewish_elders", "jesus_with_crowd"], "text": "The messengers return to the house and find the servant whole that had been sick."}
  ]},
 {n:5, id:"storm", dir:"05_peace_be_still", sizes:[{scale:1.3, origin:"50% 75%", layers:["boat_tossed","boat_tossed_front","boat_level","boat_level_front"]}, {scale:0.88, origin:"50% 75%", translate:"0 1.2%", layers:["disciples_afraid","jesus_rebuking_wind","disciples_waking_jesus"]}, {scale:0.88, origin:"50% 75%", translate:"5.6% 5.6%", layers:["jesus_asleep"]}], title:"Peace, Be Still", kind:"nature", place:"On the lake", lon:35.590, lat:32.840,
  refs:"Matthew 8:23–27 · Mark 4:35–41 · Luke 8:22–25", vref:"Mark 4:39", verse:"And he arose, and rebuked the wind, and said unto the sea, Peace, be still. And the wind ceased, and there was a great calm.",
  people:["peter","andrew","james-z","john-a"], scene:"storm", wonder:"What storm would you bring to Jesus today?",
  photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
  steps:[
   {"bg": "background_storm", "show": ["boat_tossed", "disciples_afraid", "jesus_asleep", "boat_tossed_front", "waves_front"], "fx": {"rock": ["boat_tossed", "disciples_afraid", "jesus_asleep", "boat_tossed_front"], "surge": ["waves_front"]}, "text": "Crossing the lake at evening, a great storm of wind arises. Waves beat into the boat until it is full. Jesus is asleep on a pillow in the stern.", "btn": "Wake Him"},
   {"bg": "background_storm", "show": ["boat_tossed", "jesus_asleep", "disciples_waking_jesus", "boat_tossed_front", "waves_front"], "fx": {"rock": ["boat_tossed", "jesus_asleep", "disciples_waking_jesus", "boat_tossed_front"], "surge": ["waves_front"]}, "text": "They wake Him and say, “Master, carest thou not that we perish?”", "btn": "He arises"},
   {"bg": "background_storm", "show": ["boat_tossed", "disciples_afraid", "jesus_rebuking_wind", "boat_tossed_front", "waves_front"], "fx": {"rock": ["boat_tossed", "disciples_afraid", "jesus_rebuking_wind", "boat_tossed_front"], "surge": ["waves_front"]}, "text": "He arises and rebukes the wind, and says to the sea, “Peace, be still.”", "btn": "Watch the sea"},
   {"bg": "background_calm", "show": ["boat_level", "disciples_afraid", "jesus_rebuking_wind", "boat_level_front"], "text": "The wind ceases and there is a great calm. “Why are ye so fearful?” He asks. They say to one another, “What manner of man is this, that even the wind and the sea obey him?”"}
  ]},
 {n:6, id:"gadara", dir:"06_man_among_tombs", sizes:[{scale:0.92, origin:"45.9% 91.8%", layers:["man_wild_chains"]}], title:"The Man Among the Tombs", kind:"deliverance", place:"The country of the Gadarenes", lon:35.650, lat:32.826,
  refs:"Matthew 8:28–34 · Mark 5:1–20 · Luke 8:26–39", vref:"Mark 5:19", verse:"Go home to thy friends, and tell them how great things the Lord hath done for thee, and hath had compassion on thee.",
  people:[], scene:"hill", wonder:"Jesus sent him home to tell his story. Who could you tell?",
  photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg","step5.jpg"],
  steps:[
   {"show": ["swine_grazing", "jesus_and_disciples", "man_wild_chains", "chains_broken"], "text": "On the far shore, a man with an unclean spirit lives among the tombs. No chains can hold him; he has broken them all. Night and day he cries out and cuts himself with stones.", "btn": "He sees Jesus"},
   {"show": ["swine_grazing", "jesus_and_disciples", "man_running_to_jesus"], "text": "When he sees Jesus afar off, he runs and worships Him. Jesus asks, “What is thy name?” “My name is Legion: for we are many.”", "btn": "Come out!"},
   {"show": ["swine_grazing", "jesus_and_disciples", "man_running_to_jesus"], "text": "Jesus commands, “Come out of the man, thou unclean spirit.” The spirits beseech Him, “Send us into the swine, that we may enter into them.”", "btn": "The swine"},
   {"show": ["jesus_and_disciples", "swineherds_fleeing", "swine_running", "man_wild_chains"], "fx": {"rush": ["swine_running"]}, "text": "Jesus gives them leave, and the unclean spirits go out and enter the swine. About two thousand rush violently down the steep place into the sea, and the herdsmen run to tell the town.", "btn": "See the man"},
   {"show": ["jesus_and_disciples", "man_clothed_seated", "chains_broken"], "text": "The people come and find him sitting, clothed, and in his right mind. Jesus sends him home to tell how great things the Lord has done for him. (Matthew tells of two men.)"}
  ]},
 {n:7, id:"five-thousand", dir:"07_five_loaves_two_fishes", title:"Five Loaves and Two Fishes", kind:"provision", place:"A grassy hillside near Bethsaida", lon:35.640, lat:32.890,
  refs:"Matthew 14:13–21 · Mark 6:30–44 · Luke 9:10–17 · John 6:1–14", vref:"John 6:9", verse:"There is a lad here, which hath five barley loaves, and two small fishes: but what are they among so many?",
  people:["andrew","peter"], scene:"hillside", wonder:"The boy gave all he had. What small thing could you give?", baskets:true,
  photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg"],
  steps:[
   {show:["crowd_far","crowd_seated_groups", "boy_with_basket", "jesus_blessing", "loaves_fishes"], text:"A great crowd has followed Jesus. Philip says two hundred pennyworth of bread would not be enough. Andrew finds a boy with five barley loaves and two small fishes: “but what are they among so many?”", btn:"Give thanks"},
   {show:["crowd_far","crowd_seated_groups", "jesus_blessing"], text:"Jesus has the people sit down on the green grass in groups. He takes the boy's loaves and fishes, looks up to heaven, gives thanks, and breaks them.", btn:"Hand it out"},
   {show:["crowd_far","crowd_seated_groups", "jesus_blessing", "disciples_distributing"], text:"The disciples hand out bread and fish to about five thousand men, besides women and children, as much as they want, until everyone is filled.", btn:"Gather the fragments"},
   {show:["crowd_far","crowd_seated_groups", "jesus_blessing", "basket_fragments"], text:"Jesus says, “Gather up the fragments that remain, that nothing be lost.” They fill twelve baskets."}
  ]},
 {n:8, id:"water", dir:"08_walking_on_water", title:"Walking on the Water", kind:"nature", place:"On the lake, the fourth watch", lon:35.600, lat:32.860,
  refs:"Matthew 14:22–33 · Mark 6:45–52 · John 6:16–21", vref:"Matthew 14:27", verse:"Be of good cheer; it is I; be not afraid.",
  people:["peter"], scene:"night", wonder:"What made Peter begin to sink? What helps you keep your eyes on Jesus?",
  photos:["step1.jpg","step2.jpg","step3.jpg","step4.jpg","step5.jpg"],
  steps:[
   {show:["boat_rowing", "waves_front"], fx:{"bob": ["boat_rowing"], "surge": ["waves_front"]}, text:"After feeding the crowd, Jesus sends the disciples across the lake and goes up a mountain alone to pray. In the fourth watch of the night they are still rowing hard, and the wind is against them.", btn:"Look across the water"},
   {show:["boat_after_peter_exits", "jesus_on_water", "peter_stepping_out", "waves_front"], fx:{"surge": ["waves_front"]}, text:"They see Jesus walking on the sea and are troubled, saying, “It is a spirit,” and they cry out for fear. Straightway Jesus speaks to them: “Be of good cheer; it is I; be not afraid.”", btn:"Bid me come"},
   {show:["boat_after_peter_exits", "jesus_on_water", "peter_stepping_out", "waves_front"], fx:{"surge": ["waves_front"]}, text:"Peter answers, “Lord, if it be thou, bid me come unto thee on the water.” Jesus says, “Come.” Peter climbs down out of the boat and walks on the water to go to Jesus.", btn:"The wind"},
   {show:["boat_after_peter_exits", "jesus_on_water", "peter_sinking", "waves_front"], fx:{"surge": ["waves_front"]}, text:"But when he sees the wind boisterous, he is afraid and begins to sink, crying, “Lord, save me.”", btn:"Reach out"},
   {show:["boat_after_peter_exits", "jesus_catching_peter", "waves_front"], text:"Immediately Jesus stretches out His hand and catches him: “O thou of little faith, wherefore didst thou doubt?” When they come into the boat the wind ceases, and those in the boat worship Him: “Of a truth thou art the Son of God.”"}
  ]}
];
