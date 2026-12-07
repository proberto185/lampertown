// The Twelve · Meet the people (Courtyard of Lives)
// All Scripture quotations are KJV.
//
// Map units are the hub's world map: x = (lon − 10) × 40, y = (43 − lat) × 40 on map/world.webp (1600 × 760),
// with map/land.webp laid over lon 34–36.6, lat 33.6–30.4 for the close-up of the land.
//
// Honesty levels used everywhere on this page:
//   N  Scripture names him there.
//   G  Scripture says "the twelve" or "his disciples" were there, so he is counted with them.
//   T  Scripture does not give the name; Christian tradition identifies him (for example, "the disciple whom Jesus loved" is traditionally John).
//   A  Scripture says he was not there (left behind, not taken, gone, or dead).
//   (blank) not mentioned, or not yet called.
// After Jesus: route legs with s:1 come from Scripture (solid lines). Legs without it are church tradition (dotted lines), each with its source.

window.TW_PLACES = {
  bethabara: {n: 'Bethabara beyond Jordan', s: 'Bethabara', lon: 35.555, lat: 31.837, note: 'Where John was baptizing (John 1:28). The exact spot east of the Jordan is uncertain.'},
  bethsaida: {n: 'Bethsaida', lon: 35.630, lat: 32.910, dir: 'e'},
  capernaum: {n: 'Capernaum', lon: 35.575, lat: 32.881, dir: 'n', la: 'w'},
  shore: {n: 'The shore of the Sea of Galilee', s: 'the Sea of Galilee', lon: 35.560, lat: 32.868, dir: 'w'},
  cana: {n: 'Cana of Galilee', lon: 35.342, lat: 32.747, dir: 'w'},
  mountain: {n: 'A mountain in Galilee', s: 'a mountain in Galilee', lon: 35.520, lat: 32.900, note: 'Scripture says only "a mountain" (Luke 6:12). The hills above Capernaum are a common suggestion.'},
  sychar: {n: "Jacob's well, Sychar", lon: 35.285, lat: 32.209},
  gadara: {n: 'The country of the Gadarenes', lon: 35.650, lat: 32.826},
  lake: {n: 'On the Sea of Galilee', lon: 35.590, lat: 32.840},
  feeding: {n: 'A hillside near Bethsaida', lon: 35.640, lat: 32.890},
  caesarea_ph: {n: 'Caesarea Philippi', lon: 35.694, lat: 33.248},
  tabor: {n: 'A high mountain', lon: 35.390, lat: 32.687, note: 'Scripture says "an high mountain apart" (Matthew 17:1). Tradition says Mount Tabor; some suggest Mount Hermon.'},
  samaria_v: {n: 'A village of the Samaritans', lon: 35.300, lat: 32.450},
  tyre: {n: 'The borders of Tyre and Sidon', lon: 35.205, lat: 33.270},
  bethany: {n: 'Bethany', lon: 35.261, lat: 31.771},
  jericho: {n: 'The road to Jericho', lon: 35.444, lat: 31.858},
  temple: {n: 'The temple, Jerusalem', lon: 35.235, lat: 31.778},
  upper: {n: 'The upper room, Jerusalem', s: 'the upper room', lon: 35.229, lat: 31.772},
  gethsemane: {n: 'Gethsemane', lon: 35.240, lat: 31.779},
  olivet: {n: 'The Mount of Olives', lon: 35.244, lat: 31.778},
  caiaphas: {n: "The high priest's palace", lon: 35.230, lat: 31.771},
  golgotha: {n: 'Golgotha', lon: 35.229, lat: 31.778},
  tomb: {n: 'The garden tomb', lon: 35.230, lat: 31.779},
  akeldama: {n: 'Aceldama, the field of blood', lon: 35.232, lat: 31.767},
  tiberias: {n: 'The Sea of Tiberias', lon: 35.549, lat: 32.873},
  galmount: {n: 'A mountain in Galilee', lon: 35.500, lat: 32.860, note: '"Into a mountain where Jesus had appointed them" (Matthew 28:16). Which mountain is not said.'},
  kerioth: {n: 'Kerioth (likely)', lon: 35.130, lat: 31.320, dir: 'e', note: '"Iscariot" is usually explained as "man of Kerioth," a town in southern Judah (Joshua 15:25). Scripture does not explain the name.'},
  jerusalem: {n: 'Jerusalem', lon: 35.232, lat: 31.778},
  samaria: {n: 'Samaria', lon: 35.190, lat: 32.280},
  lydda: {n: 'Lydda', lon: 34.895, lat: 31.951},
  joppa: {n: 'Joppa', lon: 34.752, lat: 32.054},
  caesarea: {n: 'Caesarea', lon: 34.890, lat: 32.500},
  antioch: {n: 'Antioch', lon: 36.160, lat: 36.200},
  patmos: {n: 'Patmos', lon: 26.550, lat: 37.310},
  ephesus: {n: 'Ephesus', lon: 27.340, lat: 37.940, dir: 'w'},
  hierapolis: {n: 'Hierapolis', lon: 29.125, lat: 37.925, dir: 'e'},
  rome: {n: 'Rome', lon: 12.480, lat: 41.890},
  corinth: {n: 'Corinth', lon: 22.880, lat: 37.910},
  patras: {n: 'Patras, Greece', lon: 21.730, lat: 38.250},
  scythia: {n: 'Scythia', lon: 33.500, lat: 46.500, off: 'n', note: 'The lands north of the Black Sea, beyond the top of this map.'},
  armenia: {n: 'Armenia', lon: 44.500, lat: 40.100},
  edessa: {n: 'Edessa', lon: 38.790, lat: 37.160},
  parthia: {n: 'Parthia', lon: 54.000, lat: 36.500, off: 'e', note: 'The Parthian empire, east of the Tigris, beyond the edge of this map.'},
  persia: {n: 'Persia', lon: 52.900, lat: 29.900, off: 'e', note: 'Beyond the edge of this map.'},
  india: {n: 'India', lon: 80.270, lat: 13.030, off: 'e', note: 'Mylapore, near Chennai, where tradition places Thomas\'s death. Far beyond the edge of this map.'},
  spain: {n: 'Spain', lon: -8.540, lat: 42.880, off: 'w', note: 'Santiago de Compostela, far beyond the edge of this map.'},
  ethiopia: {n: 'Ethiopia', lon: 33.000, lat: 17.000, off: 's', note: 'The ancient kingdom south of Egypt, beyond the edge of this map.'},
  alexandria: {n: 'Egypt', lon: 29.920, lat: 31.200},
  colchis: {n: 'Colchis, on the Black Sea', lon: 41.700, lat: 42.100},
  judea: {n: 'Judea', lon: 35.100, lat: 31.600},
  syria: {n: 'Syria', lon: 37.200, lat: 35.000}
};

// sym: the emblem drawn on the card (each from a verse, not from later legend).
window.TW = [
 {id: 'peter', hub: 'peter', name: 'Simon Peter', short: 'Peter', aka: 'Simon · Cephas · Simon Bar-jona', sym: 'keys', symWhy: '"I will give unto thee the keys of the kingdom of heaven" (Matthew 16:19).',
  line: 'The fisherman who spoke first, fell hardest and was restored', col: '#b5482f',
  family: 'Son of Jona (John 1:42; Matthew 16:17). Brother of Andrew (John 1:40). He was married: Jesus healed his wife\'s mother (Mark 1:30), and Paul mentions Peter travelling with his wife (1 Corinthians 9:5).',
  home: 'bethsaida', home2: 'capernaum', homeNote: 'From Bethsaida (John 1:44); he kept a house in Capernaum (Mark 1:21, 29).',
  before: 'A fisherman on the Sea of Galilee, in partnership with James and John (Luke 5:10).',
  called: [{ev: 'lamb', how: 'Andrew brought him to Jesus, who named him Cephas, "a stone" (John 1:42).'}, {ev: 'nets', how: '"Follow me, and I will make you fishers of men" (Matthew 4:19).'}],
  words: [['Thou art the Christ, the Son of the living God.', 'Matthew 16:16'], ['Lord, to whom shall we go? thou hast the words of eternal life.', 'John 6:68'], ['Lord, thou knowest all things; thou knowest that I love thee.', 'John 21:17']],
  after: [
   {p: 'jerusalem', s: 1, t: 'Preached at Pentecost; three thousand were baptized (Acts 2). Healed the lame man at the temple gate with John (Acts 3).'},
   {p: 'samaria', s: 1, t: 'Sent with John to the new believers in Samaria (Acts 8:14).'},
   {p: 'lydda', s: 1, t: 'Healed Aeneas (Acts 9:32–35).'},
   {p: 'joppa', s: 1, t: 'Raised Tabitha; saw the sheet let down from heaven (Acts 9:36–10:16).'},
   {p: 'caesarea', s: 1, t: 'Preached to Cornelius, the first Gentile household to believe (Acts 10).'},
   {p: 'jerusalem', s: 1, t: 'Imprisoned by Herod and freed by an angel (Acts 12). Spoke at the council (Acts 15).'},
   {p: 'antioch', s: 1, t: 'Ate with Gentile believers; Paul rebuked him there (Galatians 2:11).'},
   {p: 'rome', t: 'Died in Rome under Nero, crucified.', src: 'Clement of Rome (about AD 96) speaks of his martyrdom; Origen, quoted by Eusebius, says he asked to be crucified head downward. Peter writes from "Babylon" (1 Peter 5:13), which many read as a name for Rome.'}
  ],
  death: 'Jesus foretold "by what death he should glorify God" (John 21:18–19). Tradition: crucified at Rome.'},

 {id: 'andrew', hub: 'andrew', name: 'Andrew', short: 'Andrew', aka: "Simon Peter's brother", sym: 'fish', symWhy: '"There is a lad here, which hath five barley loaves, and two small fishes" (John 6:9).',
  line: 'The first to follow, always bringing someone to Jesus', col: '#2f6f8a',
  family: 'Son of Jona and brother of Simon Peter (John 1:40–42).',
  home: 'bethsaida', home2: 'capernaum', homeNote: 'From Bethsaida (John 1:44); shared the house in Capernaum with Simon (Mark 1:29).',
  before: 'A disciple of John the Baptist (John 1:35–40), and a fisherman (Matthew 4:18).',
  called: [{ev: 'lamb', how: 'Heard John say "Behold the Lamb of God," followed Jesus, and then fetched his brother (John 1:35–41).'}, {ev: 'nets', how: 'Called from casting his net with Simon (Mark 1:16–18).'}],
  words: [['We have found the Messias, which is, being interpreted, the Christ.', 'John 1:41'], ['There is a lad here, which hath five barley loaves, and two small fishes: but what are they among so many?', 'John 6:9']],
  after: [
   {p: 'jerusalem', s: 1, t: 'Named with the eleven in the upper room (Acts 1:13). Scripture says no more of him.'},
   {p: 'scythia', t: 'Preached in Scythia, north of the Black Sea.', src: 'Origen, quoted by Eusebius (Church History 3.1).'},
   {p: 'patras', t: 'Martyred at Patras in Greece, crucified.', src: 'The Acts of Andrew (2nd–3rd century). The X-shaped cross is a much later medieval tradition.'}
  ],
  death: 'Not recorded in Scripture. Tradition: crucified at Patras, Greece.'},

 {id: 'james-z', hub: 'james-z', name: 'James', short: 'James', aka: 'son of Zebedee · a son of thunder', sym: 'sword', symWhy: '"He killed James the brother of John with the sword" (Acts 12:2).',
  line: 'One of the three closest to Jesus, and the first of the Twelve to die for Him', col: '#7a3d8c',
  family: 'Son of Zebedee, brother of John (Matthew 4:21). Their mother came with Jesus from Galilee and stood near the cross (Matthew 20:20; 27:56). Jesus named the brothers Boanerges, "the sons of thunder" (Mark 3:17).',
  home: 'capernaum', homeNote: 'Fishing near Capernaum with his father\'s hired servants (Mark 1:19–21). Scripture does not name his hometown.',
  before: 'A fisherman with his father Zebedee, partner with Simon (Luke 5:10).',
  called: [{ev: 'nets', how: 'Called from mending nets in the boat; he left his father with the hired servants (Mark 1:19–20).'}],
  words: [['Lord, wilt thou that we command fire to come down from heaven, and consume them, even as Elias did?', 'Luke 9:54 (with John)'], ['We are able.', 'Matthew 20:22 (with John)']],
  after: [
   {p: 'jerusalem', s: 1, t: 'Named in the upper room (Acts 1:13). Killed with the sword by Herod Agrippa, about AD 44 (Acts 12:2): the first of the Twelve to die for Christ.'},
   {p: 'spain', t: 'Said to have preached in Spain before his death, and his remains to have been carried there.', src: 'Medieval tradition (from about the 7th–9th centuries), centred on Santiago de Compostela. Scripture places his death in Jerusalem.'}
  ],
  death: 'Killed with the sword by Herod (Acts 12:2).'},

 {id: 'john-a', hub: 'john-a', name: 'John', short: 'John', aka: 'son of Zebedee · a son of thunder · traditionally "the disciple whom Jesus loved"', sym: 'scroll', symWhy: '"What thou seest, write in a book, and send it unto the seven churches" (Revelation 1:11).',
  line: 'The son of thunder who became the apostle of love', col: '#a87a12',
  family: 'Son of Zebedee, brother of James (Matthew 4:21). From the cross Jesus gave His mother into the care of "the disciple whom Jesus loved" (John 19:26–27), whom tradition and most readers identify as John.',
  home: 'capernaum', homeNote: 'Fishing near Capernaum with his father and brother (Mark 1:19–21). Scripture does not name his hometown.',
  before: 'A fisherman with Zebedee and James. Likely the unnamed disciple of John the Baptist who followed Jesus with Andrew (John 1:35–40).',
  called: [{ev: 'lamb', how: 'Probably the unnamed second disciple who followed Jesus with Andrew (John 1:35–40). Scripture does not give his name there.', t: 1}, {ev: 'nets', how: 'Called from the boat with his brother (Mark 1:19–20).'}],
  words: [['Master, we saw one casting out devils in thy name; and we forbad him, because he followeth not with us.', 'Luke 9:49'], ['For we cannot but speak the things which we have seen and heard.', 'Acts 4:20 (with Peter)']],
  after: [
   {p: 'jerusalem', s: 1, t: 'With Peter at the temple and before the council (Acts 3–4).'},
   {p: 'samaria', s: 1, t: 'Sent with Peter to Samaria (Acts 8:14–25).'},
   {p: 'jerusalem', s: 1, t: 'Back in Jerusalem, a "pillar" of the church when Paul visited (Galatians 2:9).'},
   {p: 'ephesus', t: 'Lived and led the church at Ephesus into old age.', src: 'Irenaeus (about AD 180), who learned from Polycarp, John\'s own disciple; also Polycrates of Ephesus.'},
   {p: 'patmos', s: 1, t: 'Exiled on Patmos "for the word of God," where he saw the Revelation (Revelation 1:9).'},
   {p: 'ephesus', t: 'Returned to Ephesus and died there in the reign of Trajan.', src: 'Irenaeus and Eusebius (Church History 3.23).'}
  ],
  death: 'Not recorded in Scripture. Tradition: died of old age at Ephesus, the only one of the Twelve not martyred.'},

 {id: 'philip', hub: 'philip', name: 'Philip', short: 'Philip', aka: 'of Bethsaida', sym: 'bread', symWhy: '"Two hundred pennyworth of bread is not sufficient for them" (John 6:7).',
  line: '"Come and see": the friend who brought Nathanael', col: '#3f7a3a',
  family: 'Scripture names none of his family.',
  home: 'bethsaida', homeNote: '"Philip was of Bethsaida, the city of Andrew and Peter" (John 1:44).',
  before: 'Not recorded.',
  called: [{ev: 'philip', how: 'Jesus found him and said, "Follow me" (John 1:43).'}],
  words: [['We have found him, of whom Moses in the law, and the prophets, did write, Jesus of Nazareth, the son of Joseph.', 'John 1:45'], ['Come and see.', 'John 1:46'], ['Lord, shew us the Father, and it sufficeth us.', 'John 14:8']],
  after: [
   {p: 'jerusalem', s: 1, t: 'Named with the eleven in the upper room (Acts 1:13). This is not the Philip of Acts 8, who was one of the seven deacons (Acts 6:5).'},
   {p: 'hierapolis', t: 'Died and was buried at Hierapolis in Phrygia, with his daughters.', src: 'Polycrates of Ephesus (about AD 190), quoted by Eusebius (Church History 3.31). Ancient writers sometimes mixed him up with Philip the evangelist.'}
  ],
  death: 'Not recorded in Scripture. Tradition: died at Hierapolis.'},

 {id: 'bartholomew', name: 'Bartholomew', short: 'Bartholomew', aka: 'traditionally Nathanael of Cana', sym: 'fig', symWhy: '"When thou wast under the fig tree, I saw thee" (John 1:48), said to Nathanael.',
  line: 'An Israelite "in whom is no guile"', col: '#6e7a20',
  family: 'Not recorded. "Bartholomew" means "son of Tolmai."',
  home: 'cana', homeNote: 'Nathanael was "of Cana in Galilee" (John 21:2). The Gospels never say outright that Nathanael and Bartholomew are the same man; they are linked because John names Nathanael where the other Gospels name Bartholomew, beside Philip.', homeT: 1,
  before: 'Not recorded.',
  called: [{ev: 'philip', how: 'If he is Nathanael: Philip found him and said "Come and see," and Jesus said He had seen him under the fig tree (John 1:45–51).', t: 1}],
  words: [['Can there any good thing come out of Nazareth?', 'John 1:46 (as Nathanael)'], ['Rabbi, thou art the Son of God; thou art the King of Israel.', 'John 1:49 (as Nathanael)']],
  after: [
   {p: 'jerusalem', s: 1, t: 'Named in the upper room (Acts 1:13).'},
   {p: 'india', t: 'Left a copy of Matthew\'s Gospel in Hebrew in "India."', src: 'Pantaenus, as reported by Eusebius (Church History 5.10). "India" may mean southern Arabia or Ethiopia.'},
   {p: 'armenia', t: 'Martyred in Armenia.', src: 'Later tradition; the Armenian Church honours him with Thaddaeus as its founders.'}
  ],
  death: 'Not recorded in Scripture. Tradition: martyred in Armenia.'},

 {id: 'thomas', hub: 'thomas', name: 'Thomas', short: 'Thomas', aka: 'Didymus, "the twin"', sym: 'hand', symWhy: '"Reach hither thy hand, and thrust it into my side" (John 20:27).',
  line: 'Brave enough to die with Him, honest enough to doubt', col: '#2f5a8a',
  family: 'Called Didymus, "twin" (John 11:16). His twin is never named.',
  home: null, homeNote: 'Scripture does not say where he was from. Like the others he was a Galilean (Acts 2:7).',
  before: 'Not recorded.',
  called: [{ev: 'chosen', how: 'His calling is not described; he first appears in the list of the Twelve (Matthew 10:3).'}],
  words: [['Let us also go, that we may die with him.', 'John 11:16'], ['Lord, we know not whither thou goest; and how can we know the way?', 'John 14:5'], ['My Lord and my God.', 'John 20:28']],
  after: [
   {p: 'jerusalem', s: 1, t: 'Named in the upper room (Acts 1:13).'},
   {p: 'parthia', t: 'Preached in Parthia.', src: 'Origen, quoted by Eusebius (Church History 3.1).'},
   {p: 'india', t: 'Preached in India and was martyred near Chennai.', src: 'The Acts of Thomas (3rd century) and the long tradition of the Thomas Christians of India.'},
   {p: 'edessa', t: 'His remains were later honoured at Edessa.', src: 'Ephrem the Syrian and other 4th-century writers.'}
  ],
  death: 'Not recorded in Scripture. Tradition: killed with a spear in India.'},

 {id: 'matthew', hub: 'matthew', name: 'Matthew', short: 'Matthew', aka: 'Levi, son of Alphaeus', sym: 'coins', symWhy: '"He saw a man, named Matthew, sitting at the receipt of custom" (Matthew 9:9).',
  line: 'The tax collector who left his table and threw a feast', col: '#8a6d12',
  family: 'Son of Alphaeus (Mark 2:14). James is also called "son of Alphaeus," but Scripture never calls Matthew and James brothers.',
  home: 'capernaum', homeNote: 'His tax booth was at Capernaum (Mark 2:1, 14).',
  before: 'A publican, collecting taxes and customs (Matthew 9:9; 10:3).',
  called: [{ev: 'levi', how: '"Follow me. And he arose, and followed him" (Matthew 9:9). Then he held a great feast for Jesus in his house (Luke 5:29).'}],
  words: [],
  wordsNote: 'Scripture records no words of his. His Gospel, which the early church received as his, is his voice.',
  after: [
   {p: 'jerusalem', s: 1, t: 'Named in the upper room (Acts 1:13).'},
   {p: 'judea', t: 'Preached first among the Hebrews and wrote his Gospel for them before leaving.', src: 'Eusebius (Church History 3.24), following Papias and Irenaeus.'},
   {p: 'ethiopia', t: 'Went on to Ethiopia.', src: 'Rufinus and Socrates (4th–5th century). Other traditions say Persia or Parthia.'}
  ],
  death: 'Not recorded in Scripture. Later traditions differ.'},

 {id: 'james-a', name: 'James son of Alphaeus', short: 'James', aka: 'traditionally "James the less"', sym: 'staff', symWhy: 'Scripture records nothing he said or did alone. The staff stands for the mission all twelve were sent on: "take nothing for their journey, save a staff only" (Mark 6:8).',
  line: 'Faithful, and almost silent in the record', col: '#5a6a70',
  family: 'Son of Alphaeus (Matthew 10:3). Often identified with "James the less," son of a Mary who stood near the cross (Mark 15:40), but Scripture does not say so.',
  home: null, homeNote: 'Not recorded.',
  before: 'Not recorded.',
  called: [{ev: 'chosen', how: 'His calling is not described; he first appears in the list of the Twelve (Mark 3:18).'}],
  words: [], wordsNote: 'Scripture records no words of his.',
  after: [
   {p: 'jerusalem', s: 1, t: 'Named in the upper room (Acts 1:13). He is not James the Lord\'s brother, who led the Jerusalem church (Galatians 1:19).'},
   {p: 'syria', t: 'Later traditions place his ministry in Syria or Egypt.', src: 'Late and uncertain; he is often confused with James the Lord\'s brother.'}
  ],
  death: 'Not recorded. Traditions are late and uncertain.'},

 {id: 'thaddaeus', name: 'Thaddaeus', short: 'Thaddaeus', aka: 'Lebbaeus · Judas "not Iscariot"', sym: 'house', symWhy: '"We will come unto him, and make our abode with him" (John 14:23), Jesus\' answer to his question.',
  line: 'The other Judas, who asked one honest question', col: '#8a4a2a',
  family: 'Luke calls him "Judas the brother of James" (Luke 6:16, KJV); the Greek says only "Judas of James," which may mean son of James.',
  home: null, homeNote: 'Not recorded.',
  before: 'Not recorded.',
  called: [{ev: 'chosen', how: 'His calling is not described. Matthew calls him "Lebbaeus, whose surname was Thaddaeus" (Matthew 10:3); Luke and Acts call him Judas (Luke 6:16; Acts 1:13).'}],
  words: [['Lord, how is it that thou wilt manifest thyself unto us, and not unto the world?', 'John 14:22']],
  after: [
   {p: 'jerusalem', s: 1, t: 'Named in the upper room (Acts 1:13).'},
   {p: 'edessa', t: 'Sent to King Abgar of Edessa, who was healed and believed.', src: 'Eusebius (Church History 1.13), from the archives of Edessa. Eusebius calls this Thaddaeus "one of the seventy."'},
   {p: 'armenia', t: 'Preached in Armenia.', src: 'Armenian tradition.'},
   {p: 'persia', t: 'Martyred in Persia with Simon the Zealot.', src: 'Western tradition (the Passion of Simon and Jude).'}
  ],
  death: 'Not recorded. Tradition: martyred in Persia with Simon.'},

 {id: 'simon-z', name: 'Simon the Zealot', short: 'Simon', aka: 'Simon Zelotes · "the Canaanite" (KJV)', sym: 'flame', symWhy: 'His name means "the zealous one" (Luke 6:15). The KJV\'s "Canaanite" (Matthew 10:4) comes from the Aramaic word for zealous, not from Canaan.',
  line: 'A zealous man sitting at the same table as a tax collector', col: '#9a3a1a',
  family: 'Not recorded.',
  home: null, homeNote: 'Not recorded.',
  before: 'Called "Zelotes" (Luke 6:15; Acts 1:13), likely from the Zealots, Jews who resisted Rome, or simply for his zeal.',
  called: [{ev: 'chosen', how: 'His calling is not described; he first appears in the list of the Twelve (Luke 6:15).'}],
  words: [], wordsNote: 'Scripture records no words of his.',
  after: [
   {p: 'jerusalem', s: 1, t: 'Named in the upper room (Acts 1:13).'},
   {p: 'alexandria', t: 'Preached in Egypt.', src: 'Some later Eastern traditions.'},
   {p: 'persia', t: 'Martyred in Persia with Thaddaeus (Jude).', src: 'Western tradition (the Passion of Simon and Jude).'}
  ],
  death: 'Not recorded. Tradition: martyred in Persia.'},

 {id: 'judas', hub: 'judas', name: 'Judas Iscariot', short: 'Judas', aka: 'son of Simon (John 6:71)', sym: 'bag', symWhy: '"He was a thief, and had the bag, and bare what was put therein" (John 12:6).',
  line: 'Chosen, trusted with the bag, and the one who betrayed Him', col: '#4a4a4a', dark: 1,
  family: 'Son of Simon Iscariot (John 6:71; 13:26).',
  home: 'kerioth', homeNote: '"Iscariot" probably means "man of Kerioth," a town in Judah (Joshua 15:25). If so, he was the only one of the Twelve not from Galilee. Scripture does not explain the name.', homeT: 1,
  before: 'Not recorded. Among the Twelve he kept the money bag (John 13:29).',
  called: [{ev: 'chosen', how: 'Named last in every list, "which also betrayed him" (Matthew 10:4).'}],
  words: [['Why was not this ointment sold for three hundred pence, and given to the poor?', 'John 12:5'], ['What will ye give me, and I will deliver him unto you?', 'Matthew 26:15'], ['I have sinned in that I have betrayed the innocent blood.', 'Matthew 27:4']],
  after: [
   {p: 'akeldama', s: 1, t: 'Threw the silver into the temple and hanged himself; the priests bought the potter\'s field with it, called Aceldama, "the field of blood" (Matthew 27:3–8; Acts 1:18–19).'}
  ],
  death: 'Hanged himself (Matthew 27:5; Acts 1:18).'},

 {id: 'matthias', name: 'Matthias', short: 'Matthias', aka: 'chosen to take Judas\'s place', sym: 'lots', symWhy: '"They gave forth their lots; and the lot fell upon Matthias" (Acts 1:26).', extra: 1,
  line: 'With Jesus from the start, numbered with the eleven', col: '#3a6a5a',
  family: 'Not recorded.',
  home: null, homeNote: 'Not recorded.',
  before: 'A follower of Jesus from John\'s baptism to the ascension, and a witness of the resurrection (Acts 1:21–22).',
  called: [{ev: 'matthias', how: 'Chosen by lot after prayer, from two men, and "numbered with the eleven apostles" (Acts 1:23–26).'}],
  words: [], wordsNote: 'Scripture records no words of his.',
  after: [
   {p: 'jerusalem', s: 1, t: 'Numbered with the apostles at Pentecost (Acts 1:26; 2:14).'},
   {p: 'judea', t: 'Preached in Judea.', src: 'Some early traditions.'},
   {p: 'colchis', t: 'Preached on the Black Sea coast (Colchis).', src: 'Later Eastern traditions; uncertain.'}
  ],
  death: 'Not recorded. Traditions differ.'}
];

// The calling, in the order Scripture gives it. who: ids who join at this step; codes as above.
window.TW_CALLS = [
 {id: 'lamb', place: 'bethabara', title: '"Behold the Lamb of God"', ref: 'John 1:35–42',
  text: 'Two disciples of John the Baptist hear him point to Jesus and follow Him. One is Andrew. Andrew runs to find his brother Simon: "We have found the Messias." Jesus looks at Simon and names him Cephas, a stone.',
  who: {andrew: 'N', peter: 'N', 'john-a': 'T'}, note: 'The second disciple is not named. Tradition says it was John, who never names himself in his Gospel.'},
 {id: 'philip', place: 'bethsaida', title: '"Come and see"', ref: 'John 1:43–51',
  text: 'The next day, heading into Galilee, Jesus finds Philip: "Follow me." Philip finds Nathanael, who scoffs at Nazareth, until Jesus tells him He saw him under the fig tree.',
  who: {philip: 'N', bartholomew: 'T'}, note: 'Philip was of Bethsaida (John 1:44), but where Jesus found him is not said. Nathanael is traditionally Bartholomew; he was from Cana (John 21:2).'},
 {id: 'nets', place: 'shore', title: 'Fishers of men', ref: 'Matthew 4:18–22 · Mark 1:16–20 · Luke 5:1–11',
  text: 'By the Sea of Galilee Jesus calls Simon and Andrew from casting their net, then James and John from mending theirs. Luke tells of the great catch that came first. They leave the nets, the boat and their father, and follow.',
  who: {peter: 'N', andrew: 'N', 'james-z': 'N', 'john-a': 'N'}},
 {id: 'levi', place: 'capernaum', title: 'Up from the tax table', ref: 'Matthew 9:9–13 · Mark 2:14–17 · Luke 5:27–32',
  text: 'Passing the tax booth at Capernaum, Jesus says to Matthew (Levi), "Follow me." He leaves everything and throws a great feast, full of publicans and sinners.',
  who: {matthew: 'N'}},
 {id: 'chosen', place: 'mountain', title: 'The Twelve are named', ref: 'Mark 3:13–19 · Luke 6:12–16 · Matthew 10:1–4',
  text: 'Jesus goes up into a mountain and prays all night. In the morning He calls His disciples and chooses twelve, "whom also he named apostles," that they should be with Him and that He might send them forth to preach.',
  who: {thomas: 'N', 'james-a': 'N', thaddaeus: 'N', 'simon-z': 'N', judas: 'N', bartholomew: 'N'},
  note: 'Five of the Twelve have no calling story at all. They first appear here, in the list.'},
 {id: 'matthias', place: 'upper', title: 'One to take his place', ref: 'Acts 1:15–26',
  text: 'After the ascension, Peter stands up among about 120 believers. Someone must take Judas\'s place, a man who was with them from John\'s baptism to the ascension. They pray and cast lots, and the lot falls on Matthias.',
  who: {matthias: 'N'}}
];

// Who was there. who: code per id. Anyone not listed is blank (not mentioned or not yet called).
// link: m-<id> opens the Miracles of Jesus step by step; e-<id> opens that moment in Passion Week.
(function () {
const ALL12 = ['peter', 'andrew', 'james-z', 'john-a', 'philip', 'bartholomew', 'thomas', 'matthew', 'james-a', 'thaddaeus', 'simon-z', 'judas'];
const W = (base, over) => { const o = {}; (base || []).forEach(k => o[k] = 'G'); return Object.assign(o, over || {}); };
const SIX = ['peter', 'andrew', 'james-z', 'john-a', 'philip', 'bartholomew'];
const EARLY = {peter: 'G', andrew: 'G', philip: 'G', 'john-a': 'T', bartholomew: 'T'};
const ELEVEN = ALL12.filter(k => k !== 'judas');
window.TW_EVENTS = [
 {id: 'lamb', place: 'bethabara', title: 'Following the Lamb', ref: 'John 1:35–42', era: 'Beginnings', call: 1, who: {andrew: 'N', peter: 'N', 'john-a': 'T'}, text: 'Andrew and an unnamed disciple follow Jesus; Andrew brings Simon.'},
 {id: 'philip', place: 'bethsaida', title: '"Come and see"', ref: 'John 1:43–51', era: 'Beginnings', call: 1, who: {philip: 'N', bartholomew: 'T'}, text: 'Philip is called and brings Nathanael.'},
 {id: 'cana', place: 'cana', title: 'Water into wine', ref: 'John 2:1–11', era: 'Beginnings', who: Object.assign({}, EARLY), link: 'm-cana', text: '"His disciples" are at the wedding, and after the first sign they "believed on him" (John 2:11). At this point that means the first few who followed Him (John 1).'},
 {id: 'well', place: 'sychar', title: "At Jacob's well", ref: 'John 4:8, 27–38', era: 'Beginnings', who: Object.assign({}, EARLY), text: 'The disciples have gone into town to buy food. They come back amazed to find Him talking with a Samaritan woman, and He tells them to look on the fields, white to harvest.'},
 {id: 'nets', place: 'shore', title: 'Called from the nets', ref: 'Mark 1:16–20', era: 'Beginnings', call: 1, who: {peter: 'N', andrew: 'N', 'james-z': 'N', 'john-a': 'N'}, link: 'm-catch', text: 'Two pairs of brothers leave their boats to follow Him.'},
 {id: 'synagogue', place: 'capernaum', title: "Peter's house in Capernaum", ref: 'Mark 1:21–31', era: 'Beginnings', who: {peter: 'N', andrew: 'N', 'james-z': 'N', 'john-a': 'N'}, link: 'm-motherinlaw', text: 'From the synagogue Jesus goes into the house of Simon and Andrew, "with James and John," and heals Simon\'s wife\'s mother.'},
 {id: 'levi', place: 'capernaum', title: "Levi's feast", ref: 'Mark 2:14–17', era: 'Beginnings', call: 1, who: W(SIX, {matthew: 'N', 'john-a': 'G', bartholomew: 'T'}), text: 'Matthew is called, and Jesus and His disciples eat at his house with publicans and sinners.'},
 {id: 'chosen', place: 'mountain', title: 'The Twelve chosen', ref: 'Mark 3:13–19', era: 'Beginnings', call: 1, who: Object.fromEntries(ALL12.map(k => [k, 'N'])), text: 'After a night of prayer, Jesus names all twelve.'},
 {id: 'storm', place: 'lake', title: 'Peace, be still', ref: 'Mark 4:35–41', era: 'Galilee', who: W(ALL12), link: 'm-storm', text: '"His disciples" wake Him in the storm: "Master, carest thou not that we perish?"'},
 {id: 'gadara', place: 'gadara', title: 'The man among the tombs', ref: 'Mark 5:1–20', era: 'Galilee', who: W(ALL12), link: 'm-gadara', text: 'They cross the lake together; the Twelve watch the swine run down into the sea.'},
 {id: 'jairus', place: 'capernaum', title: "Jairus' daughter", ref: 'Mark 5:37–43', era: 'Galilee', who: Object.assign(Object.fromEntries(ALL12.map(k => [k, 'A'])), {peter: 'N', 'james-z': 'N', 'john-a': 'N'}), link: 'm-jairus', text: '"He suffered no man to follow him, save Peter, and James, and John." The first time the three go where the others do not.'},
 {id: 'sent', place: 'capernaum', title: 'Sent out two by two', ref: 'Matthew 10:1–15 · Mark 6:7–13', era: 'Galilee', who: Object.fromEntries(ALL12.map(k => [k, 'N'])), text: 'Jesus gives the Twelve power and sends them in pairs through the towns of Israel. Matthew names them two by two. Judas went too.'},
 {id: 'five-thousand', place: 'feeding', title: 'Five loaves and two fishes', ref: 'John 6:5–13', era: 'Galilee', who: W(ALL12, {philip: 'N', andrew: 'N'}), link: 'm-five-thousand', text: 'Jesus tests Philip: "Whence shall we buy bread?" Andrew finds the boy with the loaves. The Twelve gather twelve baskets of leftovers.'},
 {id: 'water', place: 'lake', title: 'Walking on the water', ref: 'Matthew 14:22–33', era: 'Galilee', who: W(ALL12, {peter: 'N'}), link: 'm-water', text: 'All of them see Him on the water. Only Peter steps out of the boat.'},
 {id: 'words', place: 'capernaum', title: '"To whom shall we go?"', ref: 'John 6:66–71', era: 'Galilee', who: W(ALL12, {peter: 'N', judas: 'N'}), text: 'Many disciples turn back. Peter answers for the Twelve, and Jesus says, "Have not I chosen you twelve, and one of you is a devil?"'},
 {id: 'tyre', place: 'tyre', title: 'Beyond the borders', ref: 'Matthew 15:21–28', era: 'Galilee', who: W(ALL12), link: 'm-syrophoenician', text: '"His disciples" want Him to send the Canaanite mother away. Jesus praises her great faith.'},
 {id: 'confession', place: 'caesarea_ph', title: "Peter's confession", ref: 'Matthew 16:13–23', era: 'Galilee', who: W(ALL12, {peter: 'N'}), text: '"But whom say ye that I am?" Peter: "Thou art the Christ." Soon after, when Peter rebukes Him for speaking of the cross, Jesus must rebuke Peter.'},
 {id: 'transfig', place: 'tabor', title: 'The Transfiguration', ref: 'Matthew 17:1–9', era: 'Galilee', who: Object.assign(Object.fromEntries(ALL12.map(k => [k, 'A'])), {peter: 'N', 'james-z': 'N', 'john-a': 'N'}), text: 'Jesus takes Peter, James and John up a high mountain, and they see His glory with Moses and Elijah. The other nine stay below.'},
 {id: 'boy', place: 'tabor', title: 'Meanwhile, below the mountain', ref: 'Mark 9:14–29', era: 'Galilee', who: W(ALL12.filter(k => !['peter', 'james-z', 'john-a'].includes(k)), {peter: 'N', 'james-z': 'N', 'john-a': 'N'}), link: 'm-boy-spirit', text: 'The nine left behind could not cast out the spirit. "Why could not we cast him out?" "This kind can come forth by nothing, but by prayer and fasting."'},
 {id: 'coin', place: 'capernaum', title: 'The coin in the fish', ref: 'Matthew 17:24–27', era: 'Galilee', who: {peter: 'N'}, link: 'm-coin-fish', text: 'Peter alone is sent fishing for the temple tax.'},
 {id: 'fire', place: 'samaria_v', title: 'Sons of thunder', ref: 'Luke 9:51–56', era: 'Journey', who: W(ALL12, {'james-z': 'N', 'john-a': 'N'}), text: 'A Samaritan village refuses Him. James and John want to call down fire. Jesus rebukes them.'},
 {id: 'lazarus', place: 'bethany', title: 'Going back to Judea', ref: 'John 11:7–16', era: 'Journey', who: W(ALL12, {thomas: 'N'}), link: 'm-lazarus', text: 'The disciples warn that the Jews want to stone Him. Thomas says, "Let us also go, that we may die with him."'},
 {id: 'greatest', place: 'jericho', title: 'Who will sit at His right hand?', ref: 'Matthew 20:17–28', era: 'Journey', who: W(ALL12, {'james-z': 'N', 'john-a': 'N'}), text: 'On the road up to Jerusalem, the mother of James and John asks for the best seats for her sons. The other ten are indignant.'},
 {id: 'bartimaeus', place: 'jericho', title: 'Blind Bartimaeus', ref: 'Mark 10:46–52', era: 'Journey', who: W(ALL12), link: 'm-bartimaeus', text: 'Leaving Jericho "with his disciples and a great number of people."'},
 {id: 'anoint', place: 'bethany', title: 'Anointed at Bethany', ref: 'John 12:1–8 · Matthew 26:8', era: 'Passion Week', who: W(ALL12, {judas: 'N'}), link: 'e-anoint', text: 'Mary pours costly ointment on Jesus. Judas complains it should have been sold for the poor.'},
 {id: 'greeks', place: 'temple', title: '"Sir, we would see Jesus"', ref: 'John 12:20–22', era: 'Passion Week', who: {philip: 'N', andrew: 'N'}, text: 'Greeks come to Philip; Philip tells Andrew; Andrew and Philip tell Jesus.'},
 {id: 'olivet', place: 'olivet', title: 'Teaching on the Mount of Olives', ref: 'Mark 13:3–4', era: 'Passion Week', who: {peter: 'N', 'james-z': 'N', 'john-a': 'N', andrew: 'N'}, link: 'e-olivet', text: 'Peter, James, John and Andrew ask Him privately when the temple will fall.'},
 {id: 'silver', place: 'temple', title: 'Thirty pieces of silver', ref: 'Matthew 26:14–16', era: 'Passion Week', who: {judas: 'N'}, link: 'e-silver', text: 'Judas goes to the chief priests: "What will ye give me?"'},
 {id: 'prepare', place: 'upper', title: 'Preparing the Passover', ref: 'Luke 22:8–13', era: 'Passion Week', who: {peter: 'N', 'john-a': 'N'}, text: 'Jesus sends Peter and John to follow a man carrying a pitcher of water to the upper room.'},
 {id: 'supper', place: 'upper', title: 'The Last Supper', ref: 'John 13–14', era: 'Passion Week', who: W(ALL12, {peter: 'N', judas: 'N', thomas: 'N', philip: 'N', thaddaeus: 'N', 'john-a': 'T'}), link: 'e-supper', text: 'Jesus washes their feet. Peter protests. "The disciple whom Jesus loved" leans on His chest. Judas takes the sop and goes out, "and it was night." Thomas, Philip and the other Judas each speak up (John 14:5, 8, 22).'},
 {id: 'geth', place: 'gethsemane', title: 'Gethsemane', ref: 'Mark 14:32–42', era: 'Passion Week', who: W(ELEVEN, {peter: 'N', 'james-z': 'N', 'john-a': 'N', judas: 'A'}), link: 'e-geth', text: 'Eight wait at the entrance. Peter, James and John go further in and fall asleep. Judas is gone.'},
 {id: 'arrest', place: 'gethsemane', title: 'The arrest', ref: 'Mark 14:43–50 · John 18:10', era: 'Passion Week', who: W(ELEVEN, {judas: 'N', peter: 'N'}), link: 'e-arrest', text: 'Judas arrives with a kiss. Peter draws a sword and cuts off Malchus\'s ear. "And they all forsook him, and fled."'},
 {id: 'denial', place: 'caiaphas', title: "In the high priest's courtyard", ref: 'John 18:15–27', era: 'Passion Week', who: {peter: 'N', 'john-a': 'T'}, link: 'e-denial', text: 'Peter follows "afar off" with "another disciple" known to the high priest, and denies Jesus three times.'},
 {id: 'field', place: 'akeldama', title: "Judas's end", ref: 'Matthew 27:3–10', era: 'Passion Week', who: {judas: 'N'}, text: 'Judas throws the silver into the temple and hangs himself.'},
 {id: 'cross', place: 'golgotha', title: 'At the cross', ref: 'John 19:25–27', era: 'Passion Week', who: {'john-a': 'T', judas: 'A'}, link: 'e-cross', text: '"The disciple whom Jesus loved" stands by the cross with Jesus\' mother. No other one of the Twelve is named there.'},
 {id: 'tomb', place: 'tomb', title: 'Running to the tomb', ref: 'John 20:1–10', era: 'Risen', who: {peter: 'N', 'john-a': 'T', judas: 'A'}, link: 'e-risen', text: 'Peter and "the other disciple" race to the empty tomb. The other disciple outruns Peter.'},
 {id: 'evening', place: 'upper', title: 'Sunday evening', ref: 'John 20:19–24', era: 'Risen', who: W(ELEVEN, {thomas: 'A', judas: 'A'}), link: 'e-evening', text: 'Jesus stands among them: "Peace be unto you." "But Thomas… was not with them when Jesus came."'},
 {id: 'thomas', place: 'upper', title: 'Eight days later', ref: 'John 20:26–29', era: 'Risen', who: W(ELEVEN, {thomas: 'N', judas: 'A'}), text: 'This time Thomas is there. "My Lord and my God."'},
 {id: 'breakfast', place: 'tiberias', title: 'Breakfast by the sea', ref: 'John 21:1–19', era: 'Risen', who: {peter: 'N', thomas: 'N', bartholomew: 'T', 'james-z': 'N', 'john-a': 'N', judas: 'A'}, link: 'm-second-catch', text: 'Seven go fishing: Peter, Thomas, Nathanael, the sons of Zebedee and two others not named. Jesus asks Peter three times, "Lovest thou me?"'},
 {id: 'commission', place: 'galmount', title: 'Go ye therefore', ref: 'Matthew 28:16–20', era: 'Risen', who: W(ELEVEN, {judas: 'A'}), text: '"The eleven disciples went away into Galilee, into a mountain." Some worshipped; some doubted.'},
 {id: 'ascension', place: 'olivet', title: 'The ascension', ref: 'Acts 1:9–14', era: 'Risen', who: Object.assign(Object.fromEntries(ELEVEN.map(k => [k, 'N'])), {judas: 'A'}), text: 'They watch Him taken up, then go back to the upper room. Luke names all eleven.'},
 {id: 'matthias', place: 'upper', title: 'Matthias chosen', ref: 'Acts 1:15–26', era: 'Risen', call: 1, who: Object.assign(Object.fromEntries(ELEVEN.map(k => [k, 'G'])), {peter: 'N', matthias: 'N', judas: 'A'}), text: 'The lot falls on Matthias, and the Twelve are twelve again.'},
 {id: 'pentecost', place: 'jerusalem', title: 'Pentecost', ref: 'Acts 2:1–14', era: 'Risen', who: W(ELEVEN.concat('matthias'), {peter: 'N', judas: 'A'}), text: '"Peter, standing up with the eleven," preaches the first sermon of the church.'}
];
window.TW_ALL12 = ALL12;
})();
