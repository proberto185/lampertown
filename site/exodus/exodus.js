// The Exodus — data
// Map: exodus/map/exodus_map.webp, 30.5–36.5° E, 27.5–32.5° N, 3600 × 3000 px (600 px/degree). x = (lon − 30.5) × 600, y = (32.5 − lat) × 600.
// Each scene: art in exodus/NN_name/, backgrounds 1600 × 800, layers 1600 × 800 transparent, painted in position.
// show: layer names back to front. frames: flicker sets (the first name is in show; the others swap with it).
// fx: motion {class: [layers]}. css: per-layer style fixes.

window.STOPS = [
  {id:"rameses", name:"Rameses", lon:31.83, lat:30.80, note:"Pi-Ramesses, in the land of Goshen", ref:"Exodus 12:37"},
  {id:"succoth", name:"Succoth", lon:32.10, lat:30.55, ref:"Exodus 12:37"},
  {id:"etham", name:"Etham", lab:"r", lon:32.35, lat:30.45, note:"In the edge of the wilderness", ref:"Exodus 13:20"},
  {id:"crossing", name:"Pi-hahiroth", lon:32.55, lat:29.95, approx:true, note:"Where Israel crossed the sea is debated; this follows one traditional view", ref:"Exodus 14:2"},
  {id:"marah", name:"Marah", lon:32.98, lat:29.30, approx:true, note:"Traditional site", ref:"Exodus 15:23"},
  {id:"elim", name:"Elim", lon:33.05, lat:29.20, approx:true, note:"Wadi Gharandel, traditional site", ref:"Exodus 15:27"},
  {id:"sin", name:"Wilderness of Sin", lab:"r", lon:33.30, lat:28.90, approx:true, ref:"Exodus 16:1"},
  {id:"rephidim", name:"Rephidim", lab:"r", lon:33.62, lat:28.70, approx:true, note:"Wadi Feiran, traditional site", ref:"Exodus 17:1"},
  {id:"sinai", name:"Mount Sinai", lon:33.975, lat:28.539, approx:true, note:"Jebel Musa, the traditional site; the mountain's location is debated", ref:"Exodus 19:1–2"}
];
window.MIDIAN = {name:"Midian", lon:34.95, lat:28.40, note:"Moses fled here and kept Jethro's flock for forty years", ref:"Exodus 2:15; Acts 7:29–30"};

window.SCENES = [
 {n:1, id:"basket", dir:"01_baby_in_basket", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"rameses", place:"The river's brink, Egypt", title:"The Baby in the Basket",
  refs:"Exodus 2:1–10", vref:"Exodus 2:10", verse:"And she called his name Moses: and she said, Because I drew him out of the water.",
  people:["jochebed","miriam","moses"], wonder:"Jochebed could not keep her son safe herself. What did she do instead?",
  fx:{bob:["basket_in_reeds","basket_open_baby"], drift:["water_ripples"]},
  steps:[
   {show:["water_ripples","basket_in_reeds","miriam_watching","jochebed_placing_basket"], text:"Pharaoh has ordered every Hebrew baby boy thrown into the river. A mother of the house of Levi hides her son for three months. When she can hide him no longer, she makes an ark of bulrushes, daubs it with slime and pitch, and lays it in the flags by the river's brink.", btn:"Watch and wait"},
   {show:["water_ripples","basket_in_reeds","miriam_watching"], text:"His sister stands afar off, to see what will be done to him.", btn:"Someone is coming"},
   {show:["water_ripples","basket_open_baby","miriam_watching","princess_and_maidens"], text:"Pharaoh's daughter comes down to wash at the river. She sees the ark among the flags and sends her maid to fetch it. She opens it, and the babe weeps. She has compassion on him: “This is one of the Hebrews' children.”", btn:"Miriam steps forward"},
   {show:["water_ripples","princess_holding_baby","miriam_speaking","jochebed_arriving"], text:"His sister asks, “Shall I go and call to thee a nurse of the Hebrew women?” “Go.” And the maid goes and calls the child's own mother. Pharaoh's daughter says, “Take this child away, and nurse it for me, and I will give thee thy wages.” She names him Moses, because she drew him out of the water."}
  ]},
 {n:2, id:"bush", dir:"02_burning_bush", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"sinai", place:"Horeb, the mountain of God", title:"The Burning Bush",
  refs:"Exodus 3:1–4:5", vref:"Exodus 3:5", verse:"Draw not nigh hither: put off thy shoes from off thy feet, for the place whereon thou standest is holy ground.",
  people:["moses","jethro"], wonder:"Moses asked, “Who am I?” God answered, “Certainly I will be with thee.” Why is that a better answer?",
  frames:[["bush_flames_a","bush_flames_b","bush_flames_c"]], fx:{pulse:["bush_glow"]},
  steps:[
   {show:["sheep_flock","moses_with_flock","bush_glow","bush","bush_flames_a"], text:"Forty years later, Moses is a shepherd in Midian, keeping the flock of Jethro his father-in-law. He leads the flock to the back side of the desert and comes to Horeb, the mountain of God. A bush is burning with fire, and the bush is not consumed.", btn:"Turn aside and see"},
   {show:["sheep_flock","bush_glow","bush","bush_flames_a","moses_approaching"], text:"“I will now turn aside, and see this great sight, why the bush is not burnt.” When the LORD sees that he turns aside to see, God calls to him out of the midst of the bush: “Moses, Moses.” And he says, “Here am I.”", btn:"Holy ground"},
   {show:["bush_glow","bush","bush_flames_a","sandals_on_ground","moses_hiding_face"], text:"“Put off thy shoes from off thy feet, for the place whereon thou standest is holy ground.” Moses hides his face, for he is afraid to look upon God. God tells him: I have seen the affliction of my people, and I am come down to deliver them. When Moses asks His name, God says, “I AM THAT I AM.”", btn:"“What is in thine hand?”"},
   {show:["bush_glow","bush","bush_flames_a","sandals_on_ground","moses_rod_cast_down","serpent"], text:"“They will not believe me,” says Moses. The LORD asks, “What is that in thine hand?” “A rod.” “Cast it on the ground.” It becomes a serpent, and Moses flees from before it. “Take it by the tail,” and in his hand it is a rod again: a sign, that they may believe the LORD has appeared to him."}
  ]},
 {n:3, id:"pharaoh", dir:"03_before_pharaoh", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"rameses", place:"Pharaoh's court, Egypt", title:"“Let My People Go”",
  refs:"Exodus 5:1–2; 7:8–13", vref:"Exodus 5:1", verse:"Thus saith the LORD God of Israel, Let my people go, that they may hold a feast unto me in the wilderness.",
  people:["moses","aaron","pharaoh"], wonder:"Pharaoh asked, “Who is the LORD?” By the end of the Exodus, how did he find out?",
  steps:[
   {show:["court_officials","pharaoh_on_throne","moses_aaron_standing"], text:"Moses and Aaron stand before Pharaoh: “Thus saith the LORD God of Israel, Let my people go.” Pharaoh answers, “Who is the LORD, that I should obey his voice to let Israel go? I know not the LORD, neither will I let Israel go.”", btn:"Show a sign"},
   {show:["court_officials","pharaoh_on_throne","magicians","aaron_casting_rod","aaron_serpent"], text:"Pharaoh demands a miracle. Aaron casts down his rod before Pharaoh and his servants, and it becomes a serpent.", btn:"The magicians answer"},
   {show:["court_officials","pharaoh_on_throne","magicians_casting","magicians_serpents","aaron_casting_rod","aaron_serpent"], text:"Pharaoh calls his wise men and sorcerers. The magicians of Egypt do the same with their enchantments: every man casts down his rod, and they become serpents.", btn:"Watch Aaron's rod"},
   {show:["court_officials","pharaoh_hardened","magicians","serpent_swallowing","moses_aaron_standing"], text:"But Aaron's rod swallows up their rods. Even so, Pharaoh's heart is hardened, and he does not hearken to them, as the LORD had said."}
  ]},
 {n:4, id:"plagues", dir:"04_ten_plagues", photos:["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg","7.jpg","8.jpg","9.jpg","10.jpg"], stop:"rameses", place:"The river and the land of Egypt", title:"The Ten Plagues",
  refs:"Exodus 7:14–11:10", vref:"Exodus 9:16", verse:"And in very deed for this cause have I raised thee up, for to shew in thee my power; and that my name may be declared throughout all the earth.",
  people:["moses","aaron","pharaoh"], wonder:"Pharaoh kept saying yes in trouble and no once it passed. Why is a promise made in fear so easy to break?",
  plagues:true,
  panels:[
   {name:"Water to blood", icon:"icon_01", ref:"Exodus 7:20", bg:"background", show:["p01_river_blood","p01_fish_floating","moses_aaron_rod_raised","pharaoh_refusing"], fx:{shimmer:["p01_river_blood"], bob:["p01_fish_floating"]},
    text:"Aaron lifts up the rod and smites the waters of the river in the sight of Pharaoh, and all the waters are turned to blood. The fish die, the river stinks, and the Egyptians cannot drink of it. But the magicians do the same, and Pharaoh turns into his house."},
   {name:"Frogs", icon:"icon_02", ref:"Exodus 8:6", bg:"background", show:["moses_aaron_rod_raised","p02_frogs","pharaoh_pleading"], fx:{hop:["p02_frogs"]},
    text:"Frogs come up and cover the land of Egypt: into houses, bedchambers, ovens and kneading troughs. Pharaoh begs, “Intreat the LORD, that he may take away the frogs.” But when he sees there is respite, he hardens his heart."},
   {name:"Lice", icon:"icon_03", ref:"Exodus 8:17", bg:"background", show:["moses_aaron_rod_raised","p03_lice","pharaoh_refusing"], css:{p03_lice:"scale:.58;transform-origin:58% 100%"},
    text:"Aaron smites the dust of the earth, and it becomes lice in man and beast. This time the magicians cannot copy it. They tell Pharaoh, “This is the finger of God.” His heart is hardened still."},
   {name:"Flies", icon:"icon_04", ref:"Exodus 8:22", bg:"background", show:["moses_aaron_rod_raised","p04_flies","pharaoh_pleading"], fx:{swarm:["p04_flies"]},
    text:"Grievous swarms of flies fill the houses of Pharaoh and all of Egypt. But not one swarm comes into the land of Goshen, where God's people live: “to the end thou mayest know that I am the LORD.”"},
   {name:"Cattle", icon:"icon_05", ref:"Exodus 9:6", bg:"background", show:["moses_aaron_rod_raised","p05_cattle_sick","pharaoh_refusing"], css:{p05_cattle_sick:"scale:.62;transform-origin:58% 92%"},
    text:"A very grievous murrain falls on the horses, asses, camels, oxen and sheep of Egypt. Of the cattle of the children of Israel, not one dies. Pharaoh sends to see it, and still his heart is hardened."},
   {name:"Boils", icon:"icon_06", ref:"Exodus 9:10", bg:"background", show:["moses_aaron_rod_raised","p06_boils","pharaoh_refusing"], css:{p06_boils:"scale:.6;transform-origin:56% 96%"},
    text:"Moses sprinkles ashes of the furnace toward heaven, and boils break out on man and beast. Even the magicians cannot stand before Moses because of the boils."},
   {name:"Hail and fire", icon:"icon_07", ref:"Exodus 9:23", bg:"background", show:["moses_aaron_rod_raised","p07_flattened_crops","p07_fire_ground_a","p07_hail","pharaoh_pleading"], frames:[["p07_fire_ground_a","p07_fire_ground_b"]], fx:{fall:["p07_hail"]}, css:{p07_flattened_crops:"scale:.7;transform-origin:50% 100%"},
    text:"The LORD sends thunder and hail, and fire runs along the ground: hail so grievous as never was in Egypt. Only in Goshen is there no hail. Pharaoh says, “I have sinned this time: the LORD is righteous.” But when the hail stops, he sins yet more."},
   {name:"Locusts", icon:"icon_08", ref:"Exodus 10:13", bg:"background", show:["moses_aaron_rod_raised","p08_fields_stripped","p08_locusts","pharaoh_pleading"], fx:{swarm:["p08_locusts"]}, css:{p08_fields_stripped:"scale:.75;transform-origin:50% 100%"},
    text:"An east wind brings the locusts. They cover the face of the whole earth so that the land is darkened, and they eat every herb and all the fruit the hail had left. There remains not any green thing in all the land of Egypt."},
   {name:"Darkness", icon:"icon_09", ref:"Exodus 10:23", bg:"background_dark", show:["moses_aaron_rod_raised","p09_goshen_lights","pharaoh_in_darkness"], fx:{pulse:["p09_goshen_lights"]}, hardBg:"background_dark",
    text:"Moses stretches forth his hand toward heaven, and there is thick darkness in all the land of Egypt for three days, darkness which may be felt. They see not one another. “But all the children of Israel had light in their dwellings.”"},
   {name:"The firstborn", icon:"icon_10", ref:"Exodus 12:31", bg:"background_night", show:["moses_aaron_standing","p10_distant_lamps","p10_mourning_house","pharaoh_pleading"], fx:{pulse:["p10_distant_lamps"]}, last:true,
    text:"At midnight the LORD smites all the firstborn in the land of Egypt, and there is a great cry in Egypt. Pharaoh rises up in the night and calls for Moses and Aaron: “Rise up, and get you forth from among my people… and go, serve the LORD.”"}
  ],
  steps:[]},
 {n:5, id:"passover", dir:"05_passover", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"rameses", place:"A house in Goshen", title:"The Passover",
  refs:"Exodus 12", vref:"Exodus 12:13", verse:"And when I see the blood, I will pass over you, and the plague shall not be upon you to destroy you, when I smite the land of Egypt.",
  people:["moses"], wonder:"Every family had to put the blood on their own door. Why might God have asked each household to do it themselves? (John 1:29)",
  frames:[["lamp_flame_a","lamp_flame_b"]], fx:{drift:["night_wind"]}, css:{blood_on_doorposts:"opacity:.7;mix-blend-mode:multiply"},
  steps:[
   {bg:"background_dusk", show:["father_with_lamb","son_watching"], text:"“This month shall be unto you the beginning of months.” Each household takes a lamb, without blemish, a male of the first year, and keeps it until the fourteenth day of the month.", btn:"Mark the door"},
   {bg:"background_dusk", show:["father_marking_door","blood_on_doorposts"], text:"In the evening the lamb is killed. They take a bunch of hyssop, dip it in the blood in the basin, and strike the lintel and the two side posts of the door. “And none of you shall go out at the door of his house until the morning.”", btn:"Night falls"},
   {bg:"background_inside", show:["night_wind","family_eating_in_haste","lamp_flame_a"], text:"They eat the lamb roast with fire, with unleavened bread and bitter herbs: loins girded, shoes on their feet, staff in hand, eating in haste. “It is the LORD's passover.” At midnight the LORD passes through the land, and where He sees the blood, He passes over the door.", btn:"Morning"},
   {bg:"background_dawn", show:["israel_leaving"], text:"Before the dough is leavened, Israel goes out, with their kneading troughs bound up in their clothes. The Egyptians give them jewels of silver and gold. Six hundred thousand men on foot, besides children, and a mixed multitude, journey from Rameses to Succoth. It is a night much to be observed unto the LORD."}
  ]},
 {n:6, id:"pillar", dir:"06_pillar", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"etham", place:"Etham, in the edge of the wilderness", title:"The Pillar of Cloud and Fire",
  refs:"Exodus 13:17–22", vref:"Exodus 13:21", verse:"And the LORD went before them by day in a pillar of a cloud, to lead them the way; and by night in a pillar of fire, to give them light.",
  people:["moses"], wonder:"God did not lead them by the short road (Exodus 13:17). Have you ever been led the long way for a reason?",
  frames:[["pillar_cloud_a","pillar_cloud_b"],["pillar_fire_a","pillar_fire_b","pillar_fire_c"],["campfires_a","campfires_b"]], fx:{pulse:["pillar_glow_night"]},
  css:{pillar_glow_night:"-webkit-mask-image:radial-gradient(60% 55% at 72% 88%,#000 35%,transparent 80%);mask-image:radial-gradient(60% 55% at 72% 88%,#000 35%,transparent 80%)"},
  steps:[
   {bg:"background_day", show:["pillar_cloud_a"], text:"God does not lead them by the way of the Philistines, though it is near, lest the people see war and turn back to Egypt. He leads them about, through the way of the wilderness of the Red Sea. Moses takes the bones of Joseph with him, as Joseph had asked.", btn:"Follow the cloud"},
   {bg:"background_day", show:["pillar_cloud_a","israel_marching","moses_leading"], text:"They journey from Succoth and camp in Etham, in the edge of the wilderness. The LORD goes before them by day in a pillar of a cloud, to lead them the way.", btn:"Night comes"},
   {bg:"background_night", show:["pillar_glow_night","pillar_fire_a","israel_marching"], text:"By night He goes before them in a pillar of fire, to give them light, so that they can go by day and night.", btn:"Make camp"},
   {bg:"background_night", show:["pillar_glow_night","pillar_fire_a","camp_night","campfires_a"], text:"“He took not away the pillar of the cloud by day, nor the pillar of fire by night, from before the people.” Wherever they camp, God's presence is in plain sight."}
  ]},
 {n:7, id:"red-sea", dir:"07_red_sea", photos:["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"], stop:"crossing", place:"The Red Sea, by Pi-hahiroth", title:"Crossing the Red Sea",
  refs:"Exodus 14–15", vref:"Exodus 14:21", verse:"And Moses stretched out his hand over the sea; and the LORD caused the sea to go back by a strong east wind all that night, and made the sea dry land, and the waters were divided.",
  people:["moses","miriam","pharaoh"], wonder:"“The LORD shall fight for you, and ye shall hold your peace.” What does it look like to stand still and trust?",
  part:true, frames:[], fx:{drift:["sea_closed","east_wind"], surge:["sea_waves_front"], spray:["wall_spray_left","wall_spray_right"], sway:["pillar_cloud_between"]},
  css:{sea_closed:"-webkit-mask-image:linear-gradient(#000 74%,transparent 86%);mask-image:linear-gradient(#000 74%,transparent 86%)", sea_waves_front:"-webkit-mask-image:linear-gradient(#000 80%,transparent 90%);mask-image:linear-gradient(#000 80%,transparent 90%)"},
  steps:[
   {show:["sea_closed","sea_waves_front","egyptian_army_far","pillar_cloud_between","israel_trapped","moses_rod_over_sea"], text:"Pharaoh changes his mind and chases them with six hundred chosen chariots. Israel is camped by the sea, and they see the Egyptians coming. They are sore afraid. Moses says, “Fear ye not, stand still, and see the salvation of the LORD… The LORD shall fight for you.” The pillar of cloud moves behind them, darkness to the Egyptians and light to Israel.", btn:"Stretch out the rod"},
   {show:["sea_closed","water_wall_left","water_wall_right","wall_spray_left","wall_spray_right","east_wind","pillar_cloud_between","israel_trapped","moses_rod_over_sea"], partStep:true, text:"Moses stretches out his hand over the sea, and the LORD causes the sea to go back by a strong east wind all that night. Drag across the sea, or press the button, to part the waters.", done:"The waters are divided. The floods stand upright as an heap, and the depths are congealed in the heart of the sea.", btn:"Walk through"},
   {show:["water_wall_left","water_wall_right","wall_spray_left","wall_spray_right","israel_crossing","chariots_in_path","moses_rod_over_sea"], text:"The children of Israel go into the midst of the sea upon the dry ground, and the waters are a wall unto them on their right hand and on their left. The Egyptians pursue them into the midst of the sea. In the morning watch the LORD troubles their host and takes off their chariot wheels.", btn:"The waters return"},
   {show:["water_wall_left","water_wall_right","chariots_in_path","moses_rod_over_sea"], text:"Moses stretches his hand over the sea again, and at the break of day the sea returns to its strength. The Egyptians flee against it, and the waters cover the chariots and the horsemen and all the host of Pharaoh that came into the sea after them. Not so much as one of them remains.", btn:"Sing to the LORD"},
   {bg:"background_far_shore", show:["israel_on_far_shore","women_dancing","miriam_with_timbrel"], text:"Thus the LORD saves Israel that day. Israel sees the great work of the LORD, fears the LORD, and believes. Miriam the prophetess takes a timbrel, all the women go out after her with timbrels and dances, and she sings: “Sing ye to the LORD, for he hath triumphed gloriously.”"}
  ]},
 {n:8, id:"marah", dir:"08_marah_elim", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"marah", place:"Marah, then Elim", title:"Bitter Water Made Sweet",
  refs:"Exodus 15:22–27", vref:"Exodus 15:26", verse:"…for I am the LORD that healeth thee.",
  people:["moses"], wonder:"Three days after singing by the sea, the people were complaining. Why do we forget so fast?",
  fx:{shimmer:["water_sweet"], sway:["palm_fronds"]}, css:{},
  steps:[
   {bg:"background_marah", show:["water_bitter","people_thirsty"], text:"Three days into the wilderness of Shur they find no water. At Marah they find water, but they cannot drink it, for it is bitter. The people murmur against Moses: “What shall we drink?”", btn:"Moses cries out"},
   {bg:"background_marah", show:["water_bitter","people_thirsty","moses_crying_out"], text:"Moses cries unto the LORD, and the LORD shows him a tree.", btn:"Cast in the tree"},
   {bg:"background_marah", show:["water_sweet","moses_casting_tree","people_drinking"], text:"When he casts the tree into the waters, the waters are made sweet. There the LORD makes a promise: if you will diligently hearken to my voice, “I am the LORD that healeth thee.”", btn:"Journey on to Elim"},
   {bg:"background_elim", show:["elim_camp","palm_fronds"], text:"They come to Elim, where there are twelve wells of water and threescore and ten palm trees, and they encamp there by the waters."}
  ]},
 {n:9, id:"manna", dir:"09_manna", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"sin", place:"The wilderness of Sin", title:"Manna and Quail",
  refs:"Exodus 16", vref:"Exodus 16:15", verse:"This is the bread which the LORD hath given you to eat.",
  people:["moses","aaron"], wonder:"Manna came one day at a time and could not be stored. What might God have been teaching them? (Matthew 6:11)",
  gather:true, fx:{fly:["quail_flying"], mist:["morning_dew"]},
  steps:[
   {bg:"background_evening", show:["people_murmuring","moses_aaron_answering"], text:"In the wilderness of Sin the whole congregation murmurs: “Would to God we had died by the hand of the LORD in the land of Egypt, when we sat by the flesh pots, and when we did eat bread to the full.” Moses answers, “Your murmurings are not against us, but against the LORD.”", btn:"At evening"},
   {bg:"background_evening", show:["quail_flying","quail_ground"], text:"“At even ye shall eat flesh, and in the morning ye shall be filled with bread.” At evening the quails come up and cover the camp.", btn:"In the morning"},
   {bg:"background_dawn", show:["morning_dew","manna_ground"], text:"In the morning the dew lies round about the camp. When the dew is gone up, there on the face of the wilderness lies a small round thing, as small as the hoar frost. They say to one another, “Manna” (What is it?), for they know not what it is.", btn:"Gather it"},
   {bg:"background_dawn", show:["manna_ground","people_gathering","manna_basket"], gatherStep:true, text:"“Gather of it every man according to his eating, an omer for every man.” Tap the scene to gather. On the sixth day they gather twice as much, for the seventh is a sabbath. It is like coriander seed, white, and the taste of it like wafers made with honey. They eat manna forty years."}
  ]},
 {n:10, id:"rock", dir:"10_water_from_rock", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"rephidim", place:"Rephidim, at the rock in Horeb", title:"Water from the Rock",
  refs:"Exodus 17:1–7", vref:"Exodus 17:6", verse:"…thou shalt smite the rock, and there shall come water out of it, that the people may drink.",
  people:["moses"], wonder:"Paul says the rock was a picture of Christ (1 Corinthians 10:4). What did the people need, and where did it come from?",
  frames:[["water_gushing_a","water_gushing_b"]], fx:{flow:["water_stream"]},
  css:{water_stream:"-webkit-mask-image:radial-gradient(48% 9% at 52% 92%,#000 40%,transparent 100%);mask-image:radial-gradient(48% 9% at 52% 92%,#000 40%,transparent 100%);opacity:.85"},
  steps:[
   {show:["people_angry","elders_with_moses","moses_rod_raised"], text:"At Rephidim there is no water for the people to drink. They chide with Moses: “Give us water.” “Wherefore is this that thou hast brought us up out of Egypt, to kill us and our children and our cattle with thirst?” Moses cries to the LORD, “They be almost ready to stone me.”", btn:"Go to the rock"},
   {show:["elders_with_moses","moses_striking"], text:"“Go on before the people, and take with thee of the elders of Israel; and thy rod… Behold, I will stand before thee there upon the rock in Horeb; and thou shalt smite the rock.”", btn:"Water!"},
   {show:["water_stream","water_gushing_a","elders_with_moses","moses_striking"], text:"Moses does so in the sight of the elders of Israel, and water comes out of the rock.", btn:"Let them drink"},
   {show:["water_stream","water_gushing_a","people_drinking"], text:"The people and their cattle drink. Moses calls the place Massah and Meribah, because they tempted the LORD, saying, “Is the LORD among us, or not?”"}
  ]},
 {n:11, id:"amalek", dir:"11_arms_raised", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"rephidim", place:"Rephidim, the hilltop and the valley", title:"Moses' Raised Arms",
  refs:"Exodus 17:8–16", vref:"Exodus 17:12", verse:"…and Aaron and Hur stayed up his hands, the one on the one side, and the other on the other side; and his hands were steady until the going down of the sun.",
  people:["moses","aaron","joshua"], wonder:"Even Moses could not hold his arms up alone. Who holds your arms up, and whose arms do you hold?",
  fx:{drift:["dust_cloud"]}, css:{joshua_leading:"scale:.6;transform-origin:30% 100%;translate:0 4%"},
  steps:[
   {show:["battle_israel_winning","dust_cloud","joshua_leading","moses_arms_raised"], text:"Amalek comes and fights with Israel in Rephidim. Joshua leads the men into battle, and Moses, Aaron and Hur go up to the top of the hill. When Moses holds up his hand, Israel prevails.", btn:"His arms grow tired"},
   {show:["battle_amalek_winning","dust_cloud","moses_arms_sinking"], text:"When he lets down his hand, Amalek prevails. Moses' hands are heavy.", btn:"Hold them up"},
   {show:["battle_israel_winning","dust_cloud","joshua_leading","aaron_hur_holding"], text:"They take a stone and put it under him, and he sits on it. Aaron and Hur stay up his hands, one on each side, and his hands are steady until the going down of the sun. Joshua discomfits Amalek.", btn:"Sunset"},
   {bg:"background_sunset", show:["altar_banner","aaron_hur_holding"], text:"Moses builds an altar and calls the name of it Jehovah-nissi: “The LORD is my banner.”"}
  ]},
 {n:12, id:"sinai", dir:"12_sinai", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"sinai", place:"The wilderness of Sinai, before the mount", title:"The Mountain in Smoke and Thunder",
  refs:"Exodus 19", vref:"Exodus 19:18", verse:"And mount Sinai was altogether on a smoke, because the LORD descended upon it in fire.",
  people:["moses"], wonder:"God told them, “Ye have seen… how I bare you on eagles' wings, and brought you unto myself.” Why did He bring them to Himself first, before giving the law?",
  frames:[["smoke_a","smoke_b"],["fire_summit_a","fire_summit_b"],["lightning_a","lightning_b"]], fx:{drift:["cloud_summit"], flash:["lightning_a","lightning_b"]},
  steps:[
   {show:["camp_washing"], text:"In the third month after leaving Egypt they come into the wilderness of Sinai and camp before the mount. God says, “Ye shall be a peculiar treasure unto me… a kingdom of priests, and an holy nation.” The people sanctify themselves and wash their clothes, ready for the third day.", btn:"The third day"},
   {show:["cloud_summit","lightning_a","boundary_line","people_at_boundary"], text:"Bounds are set round the mountain: no one may touch it. On the morning of the third day there are thunders and lightnings, a thick cloud upon the mount, and the voice of the trumpet exceeding loud, so that all the people in the camp tremble.", btn:"The LORD descends"},
   {show:["cloud_summit","smoke_a","fire_summit_a","lightning_a","boundary_line","people_at_boundary"], text:"Mount Sinai is altogether on a smoke, because the LORD descends upon it in fire. The smoke ascends as the smoke of a furnace, and the whole mount quakes greatly. The trumpet sounds long, and waxes louder and louder.", btn:"Moses goes up"},
   {show:["cloud_summit","smoke_a","fire_summit_a","moses_ascending","boundary_line","people_at_boundary"], text:"Moses speaks, and God answers him by a voice. The LORD calls Moses up to the top of the mount, and Moses goes up."}
  ]},
 {n:13, id:"commandments", dir:"13_ten_commandments", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"sinai", place:"The top of Mount Sinai", title:"The Ten Commandments",
  refs:"Exodus 20; 24:18; 31:18; 34:29", vref:"Exodus 20:2", verse:"I am the LORD thy God, which have brought thee out of the land of Egypt, out of the house of bondage.",
  people:["moses","joshua"], wonder:"The commandments begin with what God has already done: “which have brought thee out.” Why does that order matter?",
  tablets:true, fx:{drift:["glory_cloud"], turn:["glory_rays"]},
  steps:[
   {bg:"background_summit", show:["glory_rays","glory_cloud","moses_kneeling_summit"], text:"Moses goes into the midst of the cloud and is in the mount forty days and forty nights. God speaks all these words: “I am the LORD thy God, which have brought thee out of the land of Egypt, out of the house of bondage.”", btn:"The tablets"},
   {bg:"background_summit", show:["glory_rays","glory_cloud","tablets_blank"], tabletStep:[0,5], text:"Two tables of testimony, tables of stone, written with the finger of God. Tap the tablets to read the first five commandments.", btn:"Keep reading"},
   {bg:"background_summit", show:["glory_rays","glory_cloud","tablets_blank"], tabletStep:[5,10], text:"Tap again for the last five. Jesus summed them up: love the Lord thy God with all thy heart, and thy neighbour as thyself (Matthew 22:37–39).", btn:"Come down the mountain"},
   {bg:"background_descent", show:["joshua_waiting","moses_holding_tablets"], text:"Moses turns and goes down from the mount, with the two tables of the testimony in his hand, written on both their sides. Joshua, who has waited partway up the mountain, meets him on the way. (When Moses later comes down with the second tables, the skin of his face shines.)"}
  ]},
 {n:14, id:"calf", dir:"14_golden_calf", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"sinai", place:"The camp at the foot of Sinai", title:"The Golden Calf",
  refs:"Exodus 32", vref:"Exodus 32:26", verse:"Who is on the LORD's side? let him come unto me.",
  people:["aaron","moses","joshua"], wonder:"The people wanted a god they could see. Moses went back up and prayed for them (Exodus 32:31–32). What does that show about him?",
  frames:[["calf_burning_a","calf_burning_b"]], fx:{gleam:["calf_gleam"]},
  steps:[
   {show:["people_bringing_earrings","aaron_with_tool"], text:"Moses delays to come down. The people gather to Aaron: “Up, make us gods, which shall go before us.” Aaron says, “Break off the golden earrings… and bring them unto me.”", btn:"The calf"},
   {show:["moses_joshua_descending","altar_and_calf","calf_gleam","people_feasting_dancing"], text:"He fashions it with a graving tool into a molten calf, and they say, “These be thy gods, O Israel.” The people sit down to eat and drink, and rise up to play. Coming down the mount, Joshua hears a noise of war in the camp. Moses says, “It is the noise of them that sing.”", btn:"Moses sees it"},
   {show:["altar_and_calf","people_stopped","broken_tablets","moses_breaking_tablets"], text:"As soon as he comes near and sees the calf and the dancing, Moses' anger waxes hot. He casts the tables out of his hands and breaks them beneath the mount.", btn:"Burn the calf"},
   {show:["altar_and_calf","calf_burning_a","gold_dust_water","people_stopped"], text:"He takes the calf, burns it in the fire, grinds it to powder, strews it on the water, and makes the children of Israel drink of it. Then Moses returns to the LORD and pleads for the people: “Yet now, if thou wilt forgive their sin.” God later writes the law again on two new tables of stone (Exodus 34)."}
  ]},
 {n:15, id:"tabernacle", dir:"15_tabernacle", photos:["1.jpg","2.jpg","3.jpg","4.jpg"], stop:"sinai", place:"The camp at Sinai", title:"The Tabernacle and the Glory",
  refs:"Exodus 35–40", vref:"Exodus 40:34", verse:"Then a cloud covered the tent of the congregation, and the glory of the LORD filled the tabernacle.",
  people:["moses"], wonder:"“Let them make me a sanctuary; that I may dwell among them” (Exodus 25:8). Where does God dwell among His people now? (John 1:14)",
  fx:{drift:["glory_cloud_tent"], pulse:["glory_light"]},
  steps:[
   {show:["people_bringing_offerings","women_spinning"], text:"Everyone whose heart stirs him up brings the LORD's offering: gold, silver and brass, blue, purple and scarlet, fine linen, rams' skins and shittim wood. Wise-hearted women spin with their hands. They bring so much that Moses has to tell them to stop.", btn:"The craftsmen"},
   {show:["tabernacle_frames","craftsmen_working","women_spinning"], text:"Bezaleel and Aholiab, filled with the spirit of God in wisdom and understanding, make the ark, the table, the candlestick of pure gold, and every part of the tabernacle, just as the LORD commanded.", btn:"Raise the tabernacle"},
   {show:["tabernacle_complete","people_watching"], text:"On the first day of the first month of the second year, the tabernacle is reared up. Moses sets up the court round about, the altar and the laver, and hangs up the gate. “So Moses finished the work.”", btn:"The glory comes"},
   {show:["tabernacle_complete","glory_cloud_tent","glory_light","people_watching","moses_outside"], text:"Then a cloud covers the tent of the congregation, and the glory of the LORD fills the tabernacle. Moses is not able to enter, because the cloud abides on it. From then on, when the cloud is taken up, Israel goes onward in all their journeys."}
  ]}
];

window.COMMANDMENTS = [
  ["I", "Thou shalt have no other gods before me."],
  ["II", "Thou shalt not make unto thee any graven image."],
  ["III", "Thou shalt not take the name of the LORD thy God in vain."],
  ["IV", "Remember the sabbath day, to keep it holy."],
  ["V", "Honour thy father and thy mother."],
  ["VI", "Thou shalt not kill."],
  ["VII", "Thou shalt not commit adultery."],
  ["VIII", "Thou shalt not steal."],
  ["IX", "Thou shalt not bear false witness against thy neighbour."],
  ["X", "Thou shalt not covet."]
];
