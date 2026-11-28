// Lampertown — FAMILY RECORDS
// Only what Scripture states. Each entry: id: [father, mother, [spouses], tribe founder (when only the tribe is named), reference, note]
// A tribe link is drawn dotted: "descended from, generations not recorded."
// People who are not on the timeline but connect families are named in FAM_NAMES.

window.FAM_NAMES = {
  cush:"Cush", "haran-t":"Haran", "nahor-b":"Nahor (Abraham's brother)", milcah:"Milcah", bethuel:"Bethuel", tamar:"Tamar",
  reuben:"Reuben", "simeon-j":"Simeon", dan:"Dan", naphtali:"Naphtali", gad:"Gad", asher:"Asher", issachar:"Issachar", zebulun:"Zebulun",
  ephraim:"Ephraim", "manasseh-j":"Manasseh (son of Joseph)", bilhah:"Bilhah", zilpah:"Zilpah", asenath:"Asenath",
  jochebed:"Jochebed", gershom:"Gershom", eliezer:"Eliezer", izhar:"Izhar", nun:"Nun", jephunneh:"Jephunneh", kenaz:"Kenaz",
  beor:"Beor", gera:"Gera", anath:"Anath", lapidoth:"Lapidoth", abinoam:"Abinoam", "heber-k":"Heber the Kenite", "joash-a":"Joash the Abiezrite",
  gilead:"Gilead", manoah:"Manoah", elkanah:"Elkanah", kish:"Kish", eliam:"Eliam", uriah:"Uriah the Hittite", naamah:"Naamah", nebat:"Nebat",
  elimelech:"Elimelech", mahlon:"Mahlon", omri:"Omri", ethbaal:"Ethbaal", shaphat:"Shaphat", ahaziah:"Ahaziah", amaziah:"Amaziah",
  "jehoshaphat-n":"Jehoshaphat son of Nimshi", amittai:"Amittai", pethuel:"Pethuel", beeri:"Beeri", amoz:"Amoz", abi:"Abi", cushi:"Cushi",
  "hilkiah-a":"Hilkiah (priest of Anathoth)", buzi:"Buzi", hamutal:"Hamutal", jehoiakim:"Jehoiakim", berechiah:"Berechiah", jair:"Jair",
  abihail:"Abihail", ahasuerus:"Ahasuerus", seraiah:"Seraiah", hachaliah:"Hachaliah", phanuel:"Phanuel", jona:"Jona", zebedee:"Zebedee",
  "alphaeus-m":"Alphaeus", "simon-i":"Simon Iscariot", aquila:"Aquila", eunice:"Eunice", lois:"Lois", alexander_r:"Alexander", rufus:"Rufus",
  hophni:"Hophni", phinehas_e:"Phinehas (son of Eli)", ithamar:"Ithamar", nadab:"Nadab", abihu:"Abihu"
};

window.FAM = {
  // --- Creation to the Flood (Genesis 4–5) ---
  cain:["adam","eve",[],null,"Genesis 4:1"], abel:["adam","eve",[],null,"Genesis 4:2"],
  adam:[null,null,["eve"],null,"Genesis 2:7","Formed by God from the dust."], eve:[null,null,["adam"],null,"Genesis 2:22","Made from Adam's rib."],
  seth:["adam","eve",[],null,"Genesis 4:25"], enos:["seth",null,[],null,"Genesis 4:26"], cainan:["enos",null,[],null,"Genesis 5:9"],
  mahalaleel:["cainan",null,[],null,"Genesis 5:12"], jared:["mahalaleel",null,[],null,"Genesis 5:15"], enoch:["jared",null,[],null,"Genesis 5:18"],
  methuselah:["enoch",null,[],null,"Genesis 5:21"], lamech:["methuselah",null,[],null,"Genesis 5:25"], noah:["lamech",null,[],null,"Genesis 5:28–29"],
  // --- The nations (Genesis 10–11) ---
  shem:["noah",null,[],null,"Genesis 5:32"], ham:["noah",null,[],null,"Genesis 5:32"], japheth:["noah",null,[],null,"Genesis 5:32"],
  cush:["ham",null,[],null,"Genesis 10:6"], nimrod:["cush",null,[],null,"Genesis 10:8"],
  arphaxad:["shem",null,[],null,"Genesis 11:10"], salah:["arphaxad",null,[],null,"Genesis 11:12"], eber:["salah",null,[],null,"Genesis 11:14"],
  peleg:["eber",null,[],null,"Genesis 11:16"], reu:["peleg",null,[],null,"Genesis 11:18"], serug:["reu",null,[],null,"Genesis 11:20"],
  nahor:["serug",null,[],null,"Genesis 11:22"], terah:["nahor",null,[],null,"Genesis 11:24"],
  // --- The patriarchs ---
  abraham:["terah",null,["sarah","hagar"],null,"Genesis 11:26"], "nahor-b":["terah",null,["milcah"],null,"Genesis 11:26"], "haran-t":["terah",null,[],null,"Genesis 11:26"],
  sarah:["terah",null,["abraham"],null,"Genesis 20:12","Abraham's half-sister: the daughter of his father, not of his mother."],
  lot:["haran-t",null,[],null,"Genesis 11:27","Abraham's nephew."], milcah:["haran-t",null,["nahor-b"],null,"Genesis 11:29"],
  hagar:[null,null,["abraham"],null,"Genesis 16:3","An Egyptian handmaid."], ishmael:["abraham","hagar",[],null,"Genesis 16:15"],
  melchizedek:[null,null,[],null,"Hebrews 7:3","Without father, without mother, without descent: no family is recorded."],
  isaac:["abraham","sarah",["rebekah"],null,"Genesis 21:2–3"],
  bethuel:["nahor-b","milcah",[],null,"Genesis 22:22–23"], rebekah:["bethuel",null,["isaac"],null,"Genesis 24:15"], laban:["bethuel",null,[],null,"Genesis 24:29; 28:5"],
  esau:["isaac","rebekah",[],null,"Genesis 25:25"], jacob:["isaac","rebekah",["leah","rachel","bilhah","zilpah"],null,"Genesis 25:26"],
  leah:["laban",null,["jacob"],null,"Genesis 29:16"], rachel:["laban",null,["jacob"],null,"Genesis 29:16"],
  bilhah:[null,null,["jacob"],null,"Genesis 30:3–4","Rachel's handmaid."], zilpah:[null,null,["jacob"],null,"Genesis 30:9","Leah's handmaid."],
  reuben:["jacob","leah",[],null,"Genesis 29:32"], "simeon-j":["jacob","leah",[],null,"Genesis 29:33"], levi:["jacob","leah",[],null,"Genesis 29:34"],
  judah:["jacob","leah",["tamar"],null,"Genesis 29:35"], issachar:["jacob","leah",[],null,"Genesis 30:18"], zebulun:["jacob","leah",[],null,"Genesis 30:20"],
  dan:["jacob","bilhah",[],null,"Genesis 30:6"], naphtali:["jacob","bilhah",[],null,"Genesis 30:8"],
  gad:["jacob","zilpah",[],null,"Genesis 30:11"], asher:["jacob","zilpah",[],null,"Genesis 30:13"],
  joseph:["jacob","rachel",["asenath"],null,"Genesis 30:24"], benjamin:["jacob","rachel",[],null,"Genesis 35:18"],
  asenath:[null,null,["joseph"],null,"Genesis 41:45"], ephraim:["joseph","asenath",[],null,"Genesis 41:52"], "manasseh-j":["joseph","asenath",[],null,"Genesis 41:51"],
  tamar:[null,null,["judah"],null,"Genesis 38:6"], pharez:["judah","tamar",[],null,"Genesis 38:29"],
  job:[null,null,[],null,"Job 1:1","A man in the land of Uz; his family line is not recorded."],
  // --- Levi to Moses and the priests ---
  kohath:["levi",null,[],null,"Exodus 6:16"], amram:["kohath",null,["jochebed"],null,"Exodus 6:18"], izhar:["kohath",null,[],null,"Exodus 6:18"],
  jochebed:["levi",null,["amram"],null,"Numbers 26:59","A daughter of Levi."],
  aaron:["amram","jochebed",[],null,"Exodus 6:20"], moses:["amram","jochebed",["zipporah"],null,"Exodus 6:20"], miriam:["amram","jochebed",[],null,"Numbers 26:59"],
  jethro:[null,null,[],null,"Exodus 3:1","Priest of Midian."], zipporah:["jethro",null,["moses"],null,"Exodus 2:21"],
  gershom:["moses","zipporah",[],null,"Exodus 2:22"], eliezer:["moses","zipporah",[],null,"Exodus 18:4"],
  nadab:["aaron",null,[],null,"Exodus 6:23"], abihu:["aaron",null,[],null,"Exodus 6:23"], eleazar:["aaron",null,[],null,"Exodus 6:23"], ithamar:["aaron",null,[],null,"Exodus 6:23"],
  phinehas:["eleazar",null,[],null,"Exodus 6:25"], korah:["izhar",null,[],null,"Numbers 16:1"],
  pharaoh:[null,null,[],null,"Exodus 1:8","Not named in Scripture."],
  // --- Judah's line to David (Ruth 4:18–22; Matthew 1:3–6) ---
  hezron:["pharez",null,[],null,"Ruth 4:18"], ram:["hezron",null,[],null,"Ruth 4:19"], amminadab:["ram",null,[],null,"Ruth 4:19"],
  nahshon:["amminadab",null,[],null,"Ruth 4:20"], salmon:["nahshon",null,["rahab"],null,"Ruth 4:20"],
  rahab:[null,null,["salmon"],null,"Matthew 1:5","A woman of Jericho who joined Israel."],
  boaz:["salmon","rahab",["ruth"],null,"Matthew 1:5"], elimelech:[null,null,["naomi"],null,"Ruth 1:2"],
  naomi:[null,null,["elimelech"],null,"Ruth 1:2"], mahlon:["elimelech","naomi",["ruth"],null,"Ruth 1:2; 4:10"],
  ruth:[null,null,["mahlon","boaz"],null,"Ruth 1:4","A Moabitess; her family is not named."],
  obed:["boaz","ruth",[],null,"Ruth 4:13,17"], jesse:["obed",null,[],null,"Ruth 4:22"], david:["jesse",null,["bathsheba"],null,"Ruth 4:22"],
  // --- Conquest and judges ---
  nun:[null,null,[],"ephraim","1 Chronicles 7:20–27"], joshua:["nun",null,[],null,"Numbers 13:8,16"],
  jephunneh:[null,null,[],"judah","Numbers 13:6"], caleb:["jephunneh",null,[],null,"Numbers 13:6"],
  kenaz:[null,null,[],null,"Judges 1:13","Caleb's younger brother."], othniel:["kenaz",null,[],null,"Judges 1:13"],
  beor:[null,null,[],null,"Numbers 22:5"], balaam:["beor",null,[],null,"Numbers 22:5"],
  gera:[null,null,[],"benjamin","Judges 3:15"], ehud:["gera",null,[],null,"Judges 3:15"],
  anath:[null,null,[],null,"Judges 3:31"], shamgar:["anath",null,[],null,"Judges 3:31"],
  lapidoth:[null,null,["deborah"],null,"Judges 4:4"], deborah:[null,null,["lapidoth"],null,"Judges 4:4","Her parents are not named."],
  abinoam:[null,null,[],"naphtali","Judges 4:6"], barak:["abinoam",null,[],null,"Judges 4:6"],
  "heber-k":[null,null,["jael"],null,"Judges 4:17"], jael:[null,null,["heber-k"],null,"Judges 4:17"],
  "joash-a":[null,null,[],"manasseh-j","Judges 6:11,15"], gideon:["joash-a",null,[],null,"Judges 6:11"],
  gilead:[null,null,[],null,"Judges 11:1"], jephthah:["gilead",null,[],null,"Judges 11:1"],
  manoah:[null,null,[],"dan","Judges 13:2"], samson:["manoah",null,[],null,"Judges 13:24"],
  eli:[null,null,[],"ithamar","1 Samuel 1:9; 1 Chronicles 24:3","High priest; his line came through Aaron's son Ithamar."],
  hophni:["eli",null,[],null,"1 Samuel 1:3"], phinehas_e:["eli",null,[],null,"1 Samuel 1:3"],
  elkanah:[null,null,["hannah"],"kohath","1 Samuel 1:1; 1 Chronicles 6:33–38"], hannah:[null,null,["elkanah"],null,"1 Samuel 1:2"],
  samuel:["elkanah","hannah",[],null,"1 Samuel 1:20"],
  // --- The kingdom ---
  kish:[null,null,[],"benjamin","1 Samuel 9:1"], saul:["kish",null,[],null,"1 Samuel 9:2"], jonathan:["saul",null,[],null,"1 Samuel 14:1"],
  goliath:[null,null,[],null,"1 Samuel 17:4","A Philistine of Gath."], nathan:[null,null,[],null,"2 Samuel 7:2","The prophet; his family is not recorded."],
  eliam:[null,null,[],null,"2 Samuel 11:3"], uriah:[null,null,["bathsheba"],null,"2 Samuel 11:3"],
  bathsheba:["eliam",null,["uriah","david"],null,"2 Samuel 11:3"], absalom:["david",null,[],null,"2 Samuel 3:3"],
  solomon:["david","bathsheba",["naamah"],null,"2 Samuel 12:24"], hiram:[null,null,[],null,"1 Kings 5:1","King of Tyre."],
  sheba:[null,null,[],null,"1 Kings 10:1"], naamah:[null,null,["solomon"],null,"1 Kings 14:21","An Ammonitess."],
  rehoboam:["solomon","naamah",[],null,"1 Kings 14:21"], abijah:["rehoboam",null,[],null,"1 Kings 14:31"], asa:["abijah",null,[],null,"1 Kings 15:8"],
  jehoshaphat:["asa",null,[],null,"1 Kings 22:41"], jehoram:["jehoshaphat",null,["athaliah"],null,"2 Kings 8:16"],
  nebat:[null,null,[],"ephraim","1 Kings 11:26"], jeroboam:["nebat",null,[],null,"1 Kings 11:26"],
  omri:[null,null,[],null,"1 Kings 16:23"], ahab:["omri",null,["jezebel"],null,"1 Kings 16:28–29"],
  ethbaal:[null,null,[],null,"1 Kings 16:31","King of the Zidonians."], jezebel:["ethbaal",null,["ahab"],null,"1 Kings 16:31"],
  athaliah:["ahab",null,["jehoram"],null,"2 Kings 8:18,26"], ahaziah:["jehoram","athaliah",[],null,"2 Kings 8:24–26"],
  joash:["ahaziah",null,[],null,"2 Kings 11:2"], amaziah:["joash",null,[],null,"2 Kings 14:1"], uzziah:["amaziah",null,[],null,"2 Kings 15:1","Also called Azariah."],
  jotham:["uzziah",null,[],null,"2 Kings 15:32"], ahaz:["jotham",null,[],null,"2 Kings 16:1"], abi:[null,null,["ahaz"],null,"2 Kings 18:2"],
  hezekiah:["ahaz","abi",[],null,"2 Kings 18:1–2"], manasseh:["hezekiah",null,[],null,"2 Kings 20:21"], amon:["manasseh",null,[],null,"2 Kings 21:18"],
  josiah:["amon",null,[],null,"2 Kings 21:24"], hamutal:[null,null,["josiah"],null,"2 Kings 23:31"], jehoiakim:["josiah",null,[],null,"2 Kings 23:34"],
  zedekiah:["josiah","hamutal",[],null,"2 Kings 24:17–18"], jeconiah:["jehoiakim",null,[],null,"2 Kings 24:6","Matthew 1:11 skips Jehoiakim."],
  // --- Prophets and others of the kingdoms ---
  elijah:[null,null,[],null,"1 Kings 17:1","The Tishbite; his parents are not named."],
  shaphat:[null,null,[],null,"1 Kings 19:16"], elisha:["shaphat",null,[],null,"1 Kings 19:16"],
  naaman:[null,null,[],null,"2 Kings 5:1"], "jehoshaphat-n":[null,null,[],null,"2 Kings 9:2"], jehu:["jehoshaphat-n",null,[],null,"2 Kings 9:2"],
  amittai:[null,null,[],null,"Jonah 1:1"], jonah:["amittai",null,[],null,"Jonah 1:1"], pethuel:[null,null,[],null,"Joel 1:1"], joel:["pethuel",null,[],null,"Joel 1:1"],
  amos:[null,null,[],null,"Amos 1:1","A herdman of Tekoa."], beeri:[null,null,[],null,"Hosea 1:1"], hosea:["beeri",null,[],null,"Hosea 1:1"],
  amoz:[null,null,[],null,"Isaiah 1:1"], isaiah:["amoz",null,[],null,"Isaiah 1:1"], micah:[null,null,[],null,"Micah 1:1","The Morasthite."],
  sennacherib:[null,null,[],null,"2 Kings 18:13"], nahum:[null,null,[],null,"Nahum 1:1","The Elkoshite."],
  cushi:[null,null,[],null,"Zephaniah 1:1"], zephaniah:["cushi",null,[],null,"Zephaniah 1:1"],
  "hilkiah-a":[null,null,[],"aaron","Jeremiah 1:1","Of the priests in Anathoth."], jeremiah:["hilkiah-a",null,[],null,"Jeremiah 1:1"],
  habakkuk:[null,null,[],null,"Habakkuk 1:1"],
  // --- Exile and return ---
  nebuchadnezzar:[null,null,[],null,"Daniel 1:1"], belshazzar:["nebuchadnezzar",null,[],null,"Daniel 5:2","Called his father in Daniel 5."],
  daniel:[null,null,[],"judah","Daniel 1:6","Of the children of Judah."], three:[null,null,[],"judah","Daniel 1:6"],
  buzi:[null,null,[],"aaron","Ezekiel 1:3","Ezekiel was a priest."], ezekiel:["buzi",null,[],null,"Ezekiel 1:3"],
  darius:["ahasuerus",null,[],null,"Daniel 9:1","Son of an Ahasuerus of the Medes."], cyrus:[null,null,[],null,"Ezra 1:1","King of Persia."],
  shealtiel:["jeconiah",null,[],null,"Matthew 1:12"], zerubbabel:["shealtiel",null,[],null,"Ezra 3:2"],
  haggai:[null,null,[],null,"Haggai 1:1"], berechiah:[null,null,[],null,"Zechariah 1:1"], zechariah:["berechiah",null,[],null,"Zechariah 1:1"],
  jair:[null,null,[],"benjamin","Esther 2:5"], mordecai:["jair",null,[],null,"Esther 2:5"],
  abihail:[null,null,[],null,"Esther 2:15","Mordecai's uncle."], ahasuerus:[null,null,["esther"],null,"Esther 2:17"],
  esther:["abihail",null,["ahasuerus"],null,"Esther 2:15","Mordecai's cousin, raised as his daughter."],
  artaxerxes:[null,null,[],null,"Ezra 7:1"], seraiah:[null,null,[],"aaron","Ezra 7:1–5"], ezra:["seraiah",null,[],null,"Ezra 7:1"],
  hachaliah:[null,null,[],null,"Nehemiah 1:1"], nehemiah:["hachaliah",null,[],null,"Nehemiah 1:1"], malachi:[null,null,[],null,"Malachi 1:1"],
  alexander:[null,null,[],null,"","Not named in Scripture."], antiochus:[null,null,[],null,"","Not named in Scripture."], maccabeus:[null,null,[],null,"","Not named in Scripture."],
  // --- Matthew 1:13–16 ---
  abiud:["zerubbabel",null,[],null,"Matthew 1:13"], eliakim:["abiud",null,[],null,"Matthew 1:13"], azor:["eliakim",null,[],null,"Matthew 1:13"],
  zadok:["azor",null,[],null,"Matthew 1:14"], achim:["zadok",null,[],null,"Matthew 1:14"], eliud:["achim",null,[],null,"Matthew 1:14"],
  "eleazar-m":["eliud",null,[],null,"Matthew 1:15"], matthan:["eleazar-m",null,[],null,"Matthew 1:15"], "jacob-m":["matthan",null,[],null,"Matthew 1:15"],
  "joseph-n":["jacob-m",null,["mary"],null,"Matthew 1:16"],
  mary:[null,null,["joseph-n"],null,"Luke 1:27,36","Of the house of David; a cousin of Elisabeth."],
  jesus:["joseph-n","mary",[],null,"Matthew 1:16; Luke 1:35","Born of Mary; Joseph was his father by law, not by birth."],
  "james-l":["joseph-n","mary",[],null,"Galatians 1:19; Mark 6:3","The Lord's brother."],
  // --- Around Jesus ---
  herod:[null,null,[],null,"Matthew 2:1"], simeon:[null,null,[],null,"Luke 2:25"],
  phanuel:[null,null,[],"asher","Luke 2:36"], anna:["phanuel",null,[],null,"Luke 2:36"],
  zacharias:[null,null,["elisabeth"],"aaron","Luke 1:5","A priest of the course of Abia."], elisabeth:[null,null,["zacharias"],"aaron","Luke 1:5","Of the daughters of Aaron."],
  "john-b":["zacharias","elisabeth",[],null,"Luke 1:13,57"], magi:[null,null,[],null,"Matthew 2:1"],
  jona:[null,null,[],null,"John 1:42"], peter:["jona",null,[],null,"John 1:42; Matthew 16:17"], andrew:["jona",null,[],null,"John 1:40–42"],
  zebedee:[null,null,[],null,"Matthew 4:21"], "james-z":["zebedee",null,[],null,"Matthew 4:21"], "john-a":["zebedee",null,[],null,"Matthew 4:21"],
  "alphaeus-m":[null,null,[],null,"Mark 2:14"], matthew:["alphaeus-m",null,[],null,"Mark 2:14","Called Levi."], thomas:[null,null,[],null,"John 11:16"],
  magdalene:[null,null,[],null,"Luke 8:2"], martha:[null,null,[],null,"John 11:1"], lazarus:[null,null,[],null,"John 11:1–2"],
  nicodemus:[null,null,[],null,"John 3:1"], caiaphas:[null,null,[],null,"John 18:13","Son-in-law of Annas."], pilate:[null,null,[],null,"Luke 3:1"],
  "simon-i":[null,null,[],null,"John 6:71"], judas:["simon-i",null,[],null,"John 6:71"], barabbas:[null,null,[],null,"Mark 15:7"],
  "simon-c":[null,null,[],null,"Mark 15:21"], alexander_r:["simon-c",null,[],null,"Mark 15:21"], rufus:["simon-c",null,[],null,"Mark 15:21"],
  "joseph-a":[null,null,[],null,"Luke 23:50"],
  // --- The early church ---
  stephen:[null,null,[],null,"Acts 6:5"], philip:[null,null,[],null,"Acts 21:8","He had four daughters who prophesied."],
  barnabas:[null,null,[],"levi","Acts 4:36","A Levite of Cyprus."], cornelius:[null,null,[],null,"Acts 10:1"], dorcas:[null,null,[],null,"Acts 9:36"],
  paul:[null,null,[],"benjamin","Philippians 3:5","Of the tribe of Benjamin."], silas:[null,null,[],null,"Acts 15:22"], luke:[null,null,[],null,"Colossians 4:14"],
  lydia:[null,null,[],null,"Acts 16:14"], aquila:[null,null,["priscilla"],null,"Acts 18:2"], priscilla:[null,null,["aquila"],null,"Acts 18:2"],
  lois:[null,null,[],null,"2 Timothy 1:5"], eunice:[null,"lois",[],null,"2 Timothy 1:5"], timothy:[null,"eunice",[],null,"Acts 16:1; 2 Timothy 1:5","His father was a Greek."],
  apollos:[null,null,[],null,"Acts 18:24"]
};
// Siblings Scripture names without naming parents
window.FAM_SIBS = [["martha","lazarus","mary-b"]];
window.FAM_NAMES["mary-b"] = "Mary of Bethany";

// ===================== ROUND 2: the wider family =====================
// Genesis 4, 10, 11, 19, 22, 25, 36 and 38; Exodus 6; 1 Samuel 14; 2 Samuel 3; 1 Chronicles 2–3 and 6; the books of Kings.
// Same rule as above: only what Scripture states. Nations named as peoples ("the Jebusite", "Ludim") are left out.
(function () {
const F = window.FAM, N = window.FAM_NAMES;
const add = (o) => Object.keys(o).forEach(k => { if (F[k]) throw new Error('FAM id already used: ' + k); F[k] = o[k]; });
const names = (o) => Object.assign(N, o);
const sp = (id, ...s) => { F[id][2] = [...new Set([...(F[id][2] || []), ...s])]; };
const mo = (id, m) => { F[id][1] = m; };
const fa = (id, f, ref) => { F[id][0] = f; F[id][3] = null; if (ref) F[id][4] = ref; };
const tr = (id, t) => { if (!F[id][0] && !F[id][1]) F[id][3] = t; };
const kids = (father, mother, ids, ref, notes = {}) => { const o = {}; ids.forEach(k => o[k] = [father, mother, [], null, ref].concat(notes[k] ? [notes[k]] : [])); add(o); };

// --- Cain's line (Genesis 4:17–22) ---
names({"enoch-c":"Enoch (son of Cain)", irad:"Irad", mehujael:"Mehujael", methusael:"Methusael", "lamech-c":"Lamech (of Cain's line)",
  "adah-l":"Adah (wife of Lamech)", zillah:"Zillah", jabal:"Jabal", jubal:"Jubal", "tubal-cain":"Tubal-cain", "naamah-c":"Naamah (sister of Tubal-cain)"});
add({"enoch-c":["cain",null,[],null,"Genesis 4:17","Cain built a city and named it after him."],
  irad:["enoch-c",null,[],null,"Genesis 4:18"], mehujael:["irad",null,[],null,"Genesis 4:18"], methusael:["mehujael",null,[],null,"Genesis 4:18"],
  "lamech-c":["methusael",null,["adah-l","zillah"],null,"Genesis 4:18–19"],
  "adah-l":[null,null,["lamech-c"],null,"Genesis 4:19"], zillah:[null,null,["lamech-c"],null,"Genesis 4:19"]});
kids("lamech-c","adah-l",["jabal","jubal"],"Genesis 4:20–21",{jabal:"Father of those who dwell in tents and keep cattle.", jubal:"Father of all who handle the harp and organ."});
kids("lamech-c","zillah",["tubal-cain","naamah-c"],"Genesis 4:22",{"tubal-cain":"An instructer of every artificer in brass and iron."});

// --- The Table of Nations (Genesis 10) ---
names({gomer:"Gomer", magog:"Magog", madai:"Madai", javan:"Javan", tubal:"Tubal", meshech:"Meshech", tiras:"Tiras",
  ashkenaz:"Ashkenaz", riphath:"Riphath", togarmah:"Togarmah", elishah:"Elishah", tarshish:"Tarshish", kittim:"Kittim", dodanim:"Dodanim",
  mizraim:"Mizraim (Egypt)", phut:"Phut", canaan:"Canaan", seba:"Seba", "havilah-c":"Havilah (son of Cush)", sabtah:"Sabtah", raamah:"Raamah",
  sabtechah:"Sabtechah", "sheba-r":"Sheba (son of Raamah)", "dedan-r":"Dedan (son of Raamah)", sidon:"Sidon", heth:"Heth",
  elam:"Elam", asshur:"Asshur", lud:"Lud", aram:"Aram", uz:"Uz", hul:"Hul", gether:"Gether", mash:"Mash", joktan:"Joktan",
  almodad:"Almodad", sheleph:"Sheleph", hazarmaveth:"Hazarmaveth", jerah:"Jerah", hadoram:"Hadoram", uzal:"Uzal", diklah:"Diklah",
  obal:"Obal", abimael:"Abimael", "sheba-j":"Sheba (son of Joktan)", ophir:"Ophir", "havilah-j":"Havilah (son of Joktan)", jobab:"Jobab"});
kids("japheth",null,["gomer","magog","madai","javan","tubal","meshech","tiras"],"Genesis 10:2");
kids("gomer",null,["ashkenaz","riphath","togarmah"],"Genesis 10:3");
kids("javan",null,["elishah","tarshish","kittim","dodanim"],"Genesis 10:4",{});
kids("ham",null,["mizraim","phut","canaan"],"Genesis 10:6",{mizraim:"Mizraim is the Hebrew name for Egypt.", canaan:"Cursed by Noah (Genesis 9:25); father of the peoples of Canaan."});
kids("cush",null,["seba","havilah-c","sabtah","raamah","sabtechah"],"Genesis 10:7");
kids("raamah",null,["sheba-r","dedan-r"],"Genesis 10:7");
kids("canaan",null,["sidon","heth"],"Genesis 10:15",{sidon:"His firstborn; the city of Sidon bears his name.", heth:"Father of the Hittites (the children of Heth)."});
kids("shem",null,["elam","asshur","lud","aram"],"Genesis 10:22",{asshur:"Father of Assyria.", aram:"Father of the Syrians (Aram)."});
kids("aram",null,["uz","hul","gether","mash"],"Genesis 10:23");
kids("eber",null,["joktan"],"Genesis 10:25",{joktan:"Peleg's brother."});
kids("joktan",null,["almodad","sheleph","hazarmaveth","jerah","hadoram","uzal","diklah","obal","abimael","sheba-j","ophir","havilah-j","jobab"],"Genesis 10:26–29");

// --- Terah's family: Nahor, Haran and Lot (Genesis 11, 19, 22) ---
names({iscah:"Iscah", moab:"Moab", "ben-ammi":"Ben-ammi", huz:"Huz", buz:"Buz", kemuel:"Kemuel", chesed:"Chesed", hazo:"Hazo",
  pildash:"Pildash", jidlaph:"Jidlaph", "aram-k":"Aram (son of Kemuel)", reumah:"Reumah", tebah:"Tebah", gaham:"Gaham", thahash:"Thahash",
  "maachah-n":"Maachah (son of Nahor)"});
kids("haran-t",null,["iscah"],"Genesis 11:29");
kids("lot",null,["moab","ben-ammi"],"Genesis 19:37–38",{moab:"Father of the Moabites.", "ben-ammi":"Father of the children of Ammon."});
kids("nahor-b","milcah",["huz","buz","kemuel","chesed","hazo","pildash","jidlaph"],"Genesis 22:21–22");
kids("kemuel",null,["aram-k"],"Genesis 22:21");
add({reumah:[null,null,["nahor-b"],null,"Genesis 22:24","Nahor's concubine."]}); sp("nahor-b","reumah");
kids("nahor-b","reumah",["tebah","gaham","thahash","maachah-n"],"Genesis 22:24");

// --- Abraham's other sons; Ishmael's sons (Genesis 25) ---
names({keturah:"Keturah", zimran:"Zimran", jokshan:"Jokshan", medan:"Medan", midian:"Midian", ishbak:"Ishbak", shuah:"Shuah",
  "sheba-k":"Sheba (son of Jokshan)", "dedan-k":"Dedan (son of Jokshan)", ephah:"Ephah", epher:"Epher", "hanoch-m":"Hanoch (son of Midian)",
  abidah:"Abidah", eldaah:"Eldaah", nebajoth:"Nebajoth", kedar:"Kedar", adbeel:"Adbeel", mibsam:"Mibsam", mishma:"Mishma", dumah:"Dumah",
  massa:"Massa", hadar:"Hadar", tema:"Tema", jetur:"Jetur", naphish:"Naphish", kedemah:"Kedemah", bashemath:"Bashemath (daughter of Ishmael)"});
add({keturah:[null,null,["abraham"],null,"Genesis 25:1"]}); sp("abraham","keturah");
kids("abraham","keturah",["zimran","jokshan","medan","midian","ishbak","shuah"],"Genesis 25:2",{midian:"Father of the Midianites."});
kids("jokshan",null,["sheba-k","dedan-k"],"Genesis 25:3");
kids("midian",null,["ephah","epher","hanoch-m","abidah","eldaah"],"Genesis 25:4");
kids("ishmael",null,["nebajoth","kedar","adbeel","mibsam","mishma","dumah","massa","hadar","tema","jetur","naphish","kedemah"],"Genesis 25:13–15",{kedar:"Father of the Kedarites of the desert."});
add({bashemath:["ishmael",null,["esau"],null,"Genesis 36:3","Sister of Nebajoth; called Mahalath in Genesis 28:9."]});

// --- Esau, who is Edom (Genesis 36) ---
names({"adah-e":"Adah (wife of Esau)", "elon-h":"Elon the Hittite", aholibamah:"Aholibamah", anah:"Anah", zibeon:"Zibeon the Hivite",
  eliphaz:"Eliphaz", "reuel-e":"Reuel (son of Esau)", jeush:"Jeush", jaalam:"Jaalam", "korah-e":"Korah (son of Esau)", teman:"Teman",
  omar:"Omar", zepho:"Zepho", gatam:"Gatam", "kenaz-e":"Kenaz (son of Eliphaz)", timna:"Timna", amalek:"Amalek", nahath:"Nahath",
  "zerah-e":"Zerah (son of Reuel)", "shammah-e":"Shammah (son of Reuel)", mizzah:"Mizzah"});
add({"elon-h":[null,null,[],"heth","Genesis 26:34; 36:2"], "adah-e":["elon-h",null,["esau"],null,"Genesis 36:2"],
  zibeon:[null,null,[],null,"Genesis 36:2"], anah:["zibeon",null,[],null,"Genesis 36:2,24"], aholibamah:["anah",null,["esau"],null,"Genesis 36:2"]});
sp("esau","adah-e","aholibamah","bashemath");
add({eliphaz:["esau","adah-e",["timna"],null,"Genesis 36:4"], "reuel-e":["esau","bashemath",[],null,"Genesis 36:4"],
  timna:[null,null,["eliphaz"],null,"Genesis 36:12","Eliphaz's concubine."]});
kids("esau","aholibamah",["jeush","jaalam","korah-e"],"Genesis 36:5");
kids("eliphaz",null,["teman","omar","zepho","gatam","kenaz-e"],"Genesis 36:11",{teman:"The land of Teman in Edom bears his name."});
kids("eliphaz","timna",["amalek"],"Genesis 36:12",{amalek:"Father of the Amalekites."});
kids("reuel-e",null,["nahath","zerah-e","shammah-e","mizzah"],"Genesis 36:13");

// --- Jacob's household: Dinah; Judah's sons; Levi's sons (Genesis 30, 38, 46; Exodus 6) ---
names({dinah:"Dinah", bathshua:"Bath-shua (Shua's daughter)", er:"Er", onan:"Onan", shelah:"Shelah", zarah:"Zarah", hamul:"Hamul",
  gershon:"Gershon", merari:"Merari", libni:"Libni", shimi:"Shimi", "hebron-k":"Hebron (son of Kohath)", uzziel:"Uzziel", mahli:"Mahli",
  mushi:"Mushi", nepheg:"Nepheg", zichri:"Zichri", "mishael-u":"Mishael (son of Uzziel)", elzaphan:"Elzaphan", zithri:"Zithri",
  assir:"Assir", "elkanah-k":"Elkanah (son of Korah)", abiasaph:"Abiasaph", elisheba:"Elisheba"});
add({dinah:["jacob","leah",[],null,"Genesis 30:21"],
  bathshua:[null,null,["judah"],"canaan","Genesis 38:2; 1 Chronicles 2:3","The daughter of Shua, a Canaanite."]});
sp("judah","bathshua");
add({er:["judah","bathshua",["tamar"],null,"Genesis 38:3,6"]}); sp("tamar","er");
kids("judah","bathshua",["onan","shelah"],"Genesis 38:4–5");
kids("judah","tamar",["zarah"],"Genesis 38:30",{zarah:"Pharez's twin; the scarlet thread was on his hand."});
kids("pharez",null,["hamul"],"Genesis 46:12");
kids("levi",null,["gershon","merari"],"Exodus 6:16");
kids("gershon",null,["libni","shimi"],"Exodus 6:17");
kids("kohath",null,["hebron-k","uzziel"],"Exodus 6:18");
kids("merari",null,["mahli","mushi"],"Exodus 6:19");
kids("izhar",null,["nepheg","zichri"],"Exodus 6:21");
kids("uzziel",null,["mishael-u","elzaphan","zithri"],"Exodus 6:22");
kids("korah",null,["assir","elkanah-k","abiasaph"],"Exodus 6:24");
add({elisheba:["amminadab",null,["aaron"],null,"Exodus 6:23","Sister of Naashon; wife of Aaron."]}); sp("aaron","elisheba");
["nadab","abihu","eleazar","ithamar"].forEach(k => mo(k,"elisheba"));

// --- Samuel's line back to Korah (1 Chronicles 6:33–38) ---
names({jeroham:"Jeroham", eliel:"Eliel", toah:"Toah", zuph:"Zuph", "elkanah-2":"Elkanah (son of Mahath)", mahath:"Mahath", amasai:"Amasai",
  "elkanah-3":"Elkanah (son of Joel)", "joel-a":"Joel (son of Azariah)", "azariah-z":"Azariah (son of Zephaniah)", "zephaniah-t":"Zephaniah (son of Tahath)",
  tahath:"Tahath", "assir-e":"Assir (son of Ebiasaph)", "joel-s":"Joel (son of Samuel)", abiah:"Abiah", heman:"Heman the singer"});
add({"assir-e":["abiasaph",null,[],null,"1 Chronicles 6:37"], tahath:["assir-e",null,[],null,"1 Chronicles 6:37"],
  "zephaniah-t":["tahath",null,[],null,"1 Chronicles 6:36"], "azariah-z":["zephaniah-t",null,[],null,"1 Chronicles 6:36"],
  "joel-a":["azariah-z",null,[],null,"1 Chronicles 6:36"], "elkanah-3":["joel-a",null,[],null,"1 Chronicles 6:36"],
  amasai:["elkanah-3",null,[],null,"1 Chronicles 6:35"], mahath:["amasai",null,[],null,"1 Chronicles 6:35"],
  "elkanah-2":["mahath",null,[],null,"1 Chronicles 6:35"], zuph:["elkanah-2",null,[],null,"1 Chronicles 6:35"],
  toah:["zuph",null,[],null,"1 Chronicles 6:34"], eliel:["toah",null,[],null,"1 Chronicles 6:34"], jeroham:["eliel",null,[],null,"1 Chronicles 6:34"]});
fa("elkanah","jeroham","1 Samuel 1:1; 1 Chronicles 6:33–38");
kids("samuel",null,["joel-s","abiah"],"1 Samuel 8:2",{"joel-s":"Samuel's firstborn; judged in Beersheba."});
kids("joel-s",null,["heman"],"1 Chronicles 6:33",{heman:"A singer in David's house of the LORD."});

// --- The high priests from Phinehas to the return (1 Chronicles 6:4–15; Ezra 7:1–5; Haggai 1:1) ---
names({abishua:"Abishua", bukki:"Bukki", uzzi:"Uzzi", zerahiah:"Zerahiah", meraioth:"Meraioth", "amariah-1":"Amariah", "ahitub-z":"Ahitub (father of Zadok)",
  ahimaaz:"Ahimaaz", "azariah-1":"Azariah (son of Ahimaaz)", johanan:"Johanan", "azariah-2":"Azariah (priest in Solomon's temple)",
  "amariah-2":"Amariah (son of Azariah)", "ahitub-2":"Ahitub (son of Amariah)", "zadok-2":"Zadok (son of Ahitub)", "shallum-p":"Shallum the priest",
  "azariah-3":"Azariah (son of Hilkiah)", jehozadak:"Jehozadak"});
const priests = [["abishua","phinehas"],["bukki","abishua"],["uzzi","bukki"],["zerahiah","uzzi"],["meraioth","zerahiah"],["amariah-1","meraioth"],
  ["ahitub-z","amariah-1"],["zadok-p","ahitub-z"],["ahimaaz","zadok-p"],["azariah-1","ahimaaz"],["johanan","azariah-1"],["azariah-2","johanan"],
  ["amariah-2","azariah-2"],["ahitub-2","amariah-2"],["zadok-2","ahitub-2"],["shallum-p","zadok-2"],["hilkiah-p","shallum-p"],["azariah-3","hilkiah-p"]];
priests.forEach(([k,f]) => add({[k]:[f,null,[],null,"1 Chronicles 6:4–14"]}));
F["zadok-p"].push("Priest under David; anointed Solomon (1 Kings 1:39).");
F["hilkiah-p"][4] = "1 Chronicles 6:13; 2 Kings 22:4"; F["hilkiah-p"].push("Found the book of the law in Josiah's day.");
fa("seraiah","azariah-3","1 Chronicles 6:14; Ezra 7:1"); F.seraiah[5] = "Chief priest; slain at Riblah (2 Kings 25:18–21).";
add({jehozadak:["seraiah",null,[],null,"1 Chronicles 6:14–15","Carried away to Babylon."], "joshua-hp":["jehozadak",null,[],null,"Haggai 1:1"]});

// --- Eli's house (1 Samuel 4, 14, 22) ---
names({ahitub:"Ahitub (son of Phinehas)", ahimelech:"Ahimelech", abiathar:"Abiathar", ichabod:"Ichabod"});
kids("phinehas_e",null,["ichabod","ahitub"],"1 Samuel 4:21; 14:3");
kids("ahitub",null,["ahimelech"],"1 Samuel 22:9");
kids("ahimelech",null,["abiathar"],"1 Samuel 22:20");

// --- The judges (Judges 8–12) ---
names({abimelech:"Abimelech", "puah-t":"Puah (father of Tola)", dodo:"Dodo", tola:"Tola", "jair-g":"Jair the Gileadite", ibzan:"Ibzan",
  elon:"Elon the Zebulonite", hillel:"Hillel the Pirathonite", abdon:"Abdon"});
add({abimelech:["gideon",null,[],null,"Judges 8:31","Son of Gideon's concubine in Shechem."],
  dodo:[null,null,[],"issachar","Judges 10:1"], "puah-t":["dodo",null,[],null,"Judges 10:1"], tola:["puah-t",null,[],null,"Judges 10:1"],
  "jair-g":[null,null,[],null,"Judges 10:3","A Gileadite."], ibzan:[null,null,[],null,"Judges 12:8","Of Bethlehem."],
  elon:[null,null,[],"zebulun","Judges 12:11"], hillel:[null,null,[],"ephraim","Judges 12:13,15","Of Pirathon, in the land of Ephraim."],
  abdon:["hillel",null,[],null,"Judges 12:13"]});

// --- Saul's house (1 Samuel 9, 14; 2 Samuel 2, 4, 9) ---
names({abiel:"Abiel", ner:"Ner", abner:"Abner", "ahinoam-s":"Ahinoam (wife of Saul)", ishui:"Ishui", melchishua:"Melchishua", merab:"Merab",
  michal:"Michal", ishbosheth:"Ish-bosheth", mephibosheth:"Mephibosheth", micha:"Micha"});
add({abiel:[null,null,[],"benjamin","1 Samuel 9:1"], ner:["abiel",null,[],null,"1 Samuel 14:51"],
  abner:["ner",null,[],null,"1 Samuel 14:50","Captain of Saul's host; Saul's cousin."],
  "ahinoam-s":[null,null,["saul"],null,"1 Samuel 14:50"]});
fa("kish","abiel","1 Samuel 9:1; 14:51"); sp("saul","ahinoam-s");
kids("saul",null,["ishui","melchishua","merab","michal","ishbosheth"],"1 Samuel 14:49; 2 Samuel 2:8");
sp("michal","david");
kids("jonathan",null,["mephibosheth"],"2 Samuel 4:4",{mephibosheth:"Lame in his feet; ate at David's table."});
kids("mephibosheth",null,["micha"],"2 Samuel 9:12");

// --- David's house (2 Samuel 3:2–5; 1 Chronicles 2:13–17; 3:1–9) ---
names({eliab:"Eliab", "abinadab-j":"Abinadab (son of Jesse)", shimma:"Shimma", nethaneel:"Nethaneel", raddai:"Raddai", ozem:"Ozem",
  zeruiah:"Zeruiah", "abigail-j":"Abigail (David's sister)", joab:"Joab", abishai:"Abishai", asahel:"Asahel", "jether-i":"Jether the Ishmeelite",
  amasa:"Amasa", "ahinoam-j":"Ahinoam of Jezreel", "abigail-c":"Abigail of Carmel", "maacah-t":"Maacah (daughter of Talmai)", talmai:"Talmai king of Geshur",
  haggith:"Haggith", abital:"Abital", eglah:"Eglah", amnon:"Amnon", chileab:"Chileab", adonijah:"Adonijah", shephatiah:"Shephatiah",
  ithream:"Ithream", "tamar-d":"Tamar (daughter of David)", shimea:"Shimea", shobab:"Shobab", "nathan-d":"Nathan (son of David)"});
kids("jesse",null,["eliab","abinadab-j","shimma","nethaneel","raddai","ozem","zeruiah","abigail-j"],"1 Chronicles 2:13–16",{eliab:"David's eldest brother."});
add({"jether-i":[null,null,["abigail-j"],"ishmael","1 Chronicles 2:17","An Ishmeelite."], "maacah-t":["talmai",null,["david"],null,"2 Samuel 3:3"],
  talmai:[null,null,[],null,"2 Samuel 3:3","King of Geshur."], "ahinoam-j":[null,null,["david"],null,"2 Samuel 3:2"],
  "abigail-c":[null,null,["david"],null,"2 Samuel 3:3","Formerly the wife of Nabal."], haggith:[null,null,["david"],null,"2 Samuel 3:4"],
  abital:[null,null,["david"],null,"2 Samuel 3:4"], eglah:[null,null,["david"],null,"2 Samuel 3:5"]});
sp("abigail-j","jether-i");
kids(null,"zeruiah",["joab","abishai","asahel"],"1 Chronicles 2:16",{joab:"Captain of David's army."});
kids("jether-i","abigail-j",["amasa"],"1 Chronicles 2:17");
sp("david","michal","ahinoam-j","abigail-c","maacah-t","haggith","abital","eglah");
kids("david","ahinoam-j",["amnon"],"2 Samuel 3:2",{amnon:"David's firstborn."});
kids("david","abigail-c",["chileab"],"2 Samuel 3:3");
mo("absalom","maacah-t");
kids("david","maacah-t",["tamar-d"],"2 Samuel 13:1",{"tamar-d":"Absalom's sister."});
kids("david","haggith",["adonijah"],"2 Samuel 3:4");
kids("david","abital",["shephatiah"],"2 Samuel 3:4");
kids("david","eglah",["ithream"],"2 Samuel 3:5");
kids("david","bathsheba",["shimea","shobab","nathan-d"],"1 Chronicles 3:5",{"nathan-d":"Luke traces the line of Jesus through Nathan (Luke 3:31)."});

// --- Queens and mothers of the kings of Judah (Kings and Chronicles) ---
names({"maachah-a":"Maachah (daughter of Absalom)", azubah:"Azubah", zibiah:"Zibiah of Beersheba", jehoaddan:"Jehoaddan of Jerusalem",
  jecholiah:"Jecholiah of Jerusalem", jerusha:"Jerusha", hephzibah:"Hephzibah", meshullemeth:"Meshullemeth", jedidah:"Jedidah",
  zebudah:"Zebudah", nehushta:"Nehushta", "jehoahaz-j":"Jehoahaz (king of Judah)", jehoshabeath:"Jehoshabeath", jehoiada:"Jehoiada",
  "zechariah-j":"Zechariah (son of Jehoiada)"});
const queen = (id, king, son, ref, note) => { add({[id]:[null,null,[king],null,ref].concat(note ? [note] : [])}); sp(king,id); mo(son,id); };
add({"maachah-a":["absalom",null,["rehoboam"],null,"2 Chronicles 11:20–21; 1 Kings 15:2","Absalom (Abishalom)'s daughter; Rehoboam loved her above all his wives."]});
sp("rehoboam","maachah-a"); mo("abijah","maachah-a");
queen("azubah","asa","jehoshaphat","1 Kings 22:42","The daughter of Shilhi.");
queen("zibiah","ahaziah","joash","2 Kings 12:1");
queen("jehoaddan","joash","amaziah","2 Kings 14:2");
queen("jecholiah","amaziah","uzziah","2 Kings 15:2");
queen("jerusha","uzziah","jotham","2 Kings 15:33","The daughter of Zadok.");
queen("hephzibah","hezekiah","manasseh","2 Kings 21:1");
queen("meshullemeth","manasseh","amon","2 Kings 21:19","The daughter of Haruz of Jotbah.");
queen("jedidah","amon","josiah","2 Kings 22:1","The daughter of Adaiah of Boscath.");
queen("zebudah","josiah","jehoiakim","2 Kings 23:36","The daughter of Pedaiah of Rumah.");
queen("nehushta","jehoiakim","jeconiah","2 Kings 24:8","The daughter of Elnathan of Jerusalem.");
add({"jehoahaz-j":["josiah","hamutal",[],null,"2 Kings 23:30–31"]});
add({jehoshabeath:["jehoram",null,["jehoiada"],null,"2 Chronicles 22:11","Hid the infant Joash from Athaliah."],
  jehoiada:[null,null,["jehoshabeath"],null,"2 Chronicles 22:11","The priest who crowned Joash."]});
kids("jehoiada","jehoshabeath",["zechariah-j"],"2 Chronicles 24:20",{"zechariah-j":"Stoned in the court of the LORD's house."});

// --- The kings of Israel, the northern kingdom (1 and 2 Kings) ---
names({"nadab-i":"Nadab (king of Israel)", "ahijah-b":"Ahijah of Issachar", baasha:"Baasha", "elah-i":"Elah (king of Israel)", zimri:"Zimri",
  "ahaziah-i":"Ahaziah (king of Israel)", "jehoram-i":"Jehoram (Joram) of Israel", "jehoahaz-i":"Jehoahaz (king of Israel)",
  "jehoash-i":"Jehoash (king of Israel)", jeroboam2:"Jeroboam II", "zachariah-i":"Zachariah (king of Israel)", jabesh:"Jabesh",
  shallum:"Shallum", gadi:"Gadi", menahem:"Menahem", pekahiah:"Pekahiah", remaliah:"Remaliah", pekah:"Pekah", "elah-h":"Elah (father of Hoshea)",
  hoshea:"Hoshea"});
add({"nadab-i":["jeroboam",null,[],null,"1 Kings 14:20; 15:25"], "ahijah-b":[null,null,[],"issachar","1 Kings 15:27"],
  baasha:["ahijah-b",null,[],null,"1 Kings 15:27","Slew Nadab and ended Jeroboam's house."], "elah-i":["baasha",null,[],null,"1 Kings 16:8"],
  zimri:[null,null,[],null,"1 Kings 16:9","Captain of half the chariots; reigned seven days."],
  "ahaziah-i":["ahab","jezebel",[],null,"1 Kings 22:51–52"], "jehoram-i":["ahab","jezebel",[],null,"2 Kings 3:1; 9:22","Also called Joram."],
  "jehoahaz-i":["jehu",null,[],null,"2 Kings 10:35"], "jehoash-i":["jehoahaz-i",null,[],null,"2 Kings 13:9"],
  jeroboam2:["jehoash-i",null,[],null,"2 Kings 13:13; 14:23"], "zachariah-i":["jeroboam2",null,[],null,"2 Kings 14:29","The fourth generation of Jehu (2 Kings 15:12)."],
  jabesh:[null,null,[],null,"2 Kings 15:10"], shallum:["jabesh",null,[],null,"2 Kings 15:10"], gadi:[null,null,[],null,"2 Kings 15:14"],
  menahem:["gadi",null,[],null,"2 Kings 15:14"], pekahiah:["menahem",null,[],null,"2 Kings 15:22"], remaliah:[null,null,[],null,"2 Kings 15:25"],
  pekah:["remaliah",null,[],null,"2 Kings 15:25"], "elah-h":[null,null,[],null,"2 Kings 15:30"], hoshea:["elah-h",null,[],null,"2 Kings 15:30"]});

// --- The Herods and the rulers of Acts (only the ties the New Testament states) ---
names({archelaus:"Archelaus", "herod-a":"Herod Antipas", "philip-t":"Philip the tetrarch", "philip-h":"Philip (Herod's brother)", herodias:"Herodias",
  annas:"Annas", felix:"Felix", drusilla:"Drusilla"});
add({archelaus:["herod",null,[],null,"Matthew 2:22","Reigned in Judaea in the room of his father Herod."],
  "herod-a":[null,null,["herodias"],null,"Luke 3:1; Mark 6:17","Tetrarch of Galilee."], "philip-t":[null,null,[],null,"Luke 3:1","Tetrarch of Ituraea; Antipas's brother."],
  "philip-h":[null,null,["herodias"],null,"Mark 6:17"], herodias:[null,null,["philip-h","herod-a"],null,"Mark 6:17","His brother Philip's wife."],
  annas:[null,null,[],null,"John 18:13","Father-in-law of Caiaphas; high priest with him (Luke 3:2)."],
  felix:[null,null,["drusilla"],null,"Acts 24:24","Governor of Judaea."], drusilla:[null,null,["felix"],null,"Acts 24:24","A Jewess; Felix's wife."]});
window.FAM_SIBS.push(["herod-a","philip-t"], ["herod-a","philip-h"]);

// --- Peoples traced back to a forefather: drawn dotted, generations not recorded ---
tr("ruth","moab"); tr("naamah","ben-ammi"); tr("uriah","heth"); tr("ethbaal","sidon"); tr("hagar","mizraim"); tr("asenath","mizraim");
tr("jethro","midian"); tr("pharaoh","mizraim");
})();
