// Where's the Gospel? · the scarlet thread at the end of every Lampertown story and study.
// Every lesson ends with one sentence tying it to the gospel, and a link to The Way Home (way-home/).
//   GOSPEL.line(piece, id)   the sentence for that lesson (falls back to the piece's own line, '*')
//   GOSPEL.card(piece, id)   the visitor card: red thread, the sentence, "Walk The Way Home ›"
//   GOSPEL.more(piece, id)   the same, for a presenter step's "More to share"
//   GOSPEL.url               the absolute address of The Way Home
// present-kit.js adds GOSPEL.more to the last step of every presented lesson that doesn't already link The Way Home.
// All Scripture KJV. Edit the sentences here; every page reads them from this one file.
(() => {
  const me = document.currentScript;
  const ROOT = me && me.src ? new URL('.', me.src).href : '/';
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

  const L = {
    creation: {
      '*': 'The Word who spoke light into the darkness is Jesus (John 1:1–4), and the God who said “Let there be light” still shines His light into every heart that trusts Him (2 Corinthians 4:6).'},
    fall: {
      '*': 'Sin shut us out of the garden, but in the same chapter God promised the seed of the woman who would crush the serpent: Jesus, who wore the curse’s thorns so we could come home.'},
    nativity: {
      '*': 'The baby in the manger came to do what no one else could: “thou shalt call his name JESUS: for he shall save his people from their sins” (Matthew 1:21).'},
    christmas: {
      '*': 'The baby in the manger came to do what no one else could: “thou shalt call his name JESUS: for he shall save his people from their sins” (Matthew 1:21).'},
    scarlet: {
      '*': '“For all the promises of God in him are yea, and in him Amen” (2 Corinthians 1:20). Every promise on the thread is kept in Jesus, and He offers His promise to you today.'},

    covenants: {
      '*': 'Every covenant on the road arrives at the cross. Jesus is the seed promised to Abraham, the King promised to David, and the Mediator of the new covenant, who said, "This cup is the new testament in my blood, which is shed for you" (Luke 22:20).',
      road: 'God bound Himself by covenant again and again, and kept every word. "For all the promises of God in him are yea, and in him Amen" (2 Corinthians 1:20).',
      abraham: 'Only God passed between the pieces. Salvation rests on His oath, not our strength: Abraham "believed in the LORD; and he counted it to him for righteousness" (Genesis 15:6; Romans 4:3).',
      sinai: 'The law showed what God requires; Jesus kept it and bore its curse for us: "Christ hath redeemed us from the curse of the law, being made a curse for us" (Galatians 3:13).',
      david: 'The throne promised to David belongs to Jesus: "of his kingdom there shall be no end" (Luke 1:33).',
      newc: 'The new covenant promises what only God can give: a new heart and sins remembered no more (Jeremiah 31:33–34), sealed in the blood of Jesus.'},

    exodus: {
      '*': 'Exodus is a rescue story, and it points to a greater rescue: Jesus, the Lamb of God, sets people free from sin.',
      basket: 'God kept baby Moses safe when Pharaoh ordered the boys killed. Centuries later He kept baby Jesus safe from Herod, because Jesus came to be the greater Deliverer.',
      bush: 'The God who said “I AM THAT I AM” came down to rescue His people. Jesus used the same name, “Before Abraham was, I am” (John 8:58), and He came down to rescue us from sin.',
      pharaoh: 'Pharaoh would not let God’s people go, and sin holds people the same way. Jesus came to set captives free: “If the Son therefore shall make you free, ye shall be free indeed” (John 8:36).',
      plagues: 'Each plague showed that the gods of Egypt were nothing and the LORD alone saves. The last plague, and the lamb’s blood that answered it, points straight to Jesus.',
      passover: 'Death passed over every house marked by the lamb’s blood. “Christ our passover is sacrificed for us” (1 Corinthians 5:7): His blood covers everyone who trusts Him.',
      pillar: 'God did not send Israel out alone; He went before them day and night. Jesus is “the light of the world,” and He promises, “he that followeth me shall not walk in darkness” (John 8:12).',
      'red-sea': 'Israel could not save themselves at the sea; they could only “stand still, and see the salvation of the LORD” (Exodus 14:13). Salvation in Jesus is the same: His work, received by faith.',
      marah: 'A tree made the bitter water sweet. Jesus bore our sins “in his own body on the tree” (1 Peter 2:24), so the bitterness of sin can be turned into new life.',
      manna: 'God fed His people bread from heaven every morning. Jesus said, “I am the bread of life: he that cometh to me shall never hunger” (John 6:35).',
      rock: 'Water poured from the rock Moses struck. Paul wrote, “that Rock was Christ” (1 Corinthians 10:4): Jesus was struck for us so that living water could flow to us.',
      amalek: 'The battle was won by the one praying on the hill, not by Israel’s strength. Jesus “ever liveth to make intercession” for everyone who comes to God by Him (Hebrews 7:25).',
      sinai: 'At Sinai the people trembled and stood far off. Through Jesus we come near instead: “ye are come unto mount Sion… and to Jesus the mediator of the new covenant” (Hebrews 12:22–24).',
      commandments: 'The Ten Commandments show God’s perfect standard and how far short we fall (Romans 3:23). Jesus kept the law perfectly and died for law-breakers, so we are made right by faith in Him.',
      calf: 'Moses offered to be blotted out for Israel’s sin, but he could not atone for it. Jesus could: “Christ was once offered to bear the sins of many” (Hebrews 9:28).',
      tabernacle: 'God came to live among His people in the tabernacle. In Jesus “the Word was made flesh, and dwelt among us” (John 1:14), and through Him we can come near to God.'},

    miracles: {
      '*': 'Every miracle was a sign pointing to who Jesus is: the Son of God, who came to save.',
      catch: 'Peter fell down and said, “Depart from me; for I am a sinful man, O Lord” (Luke 5:8). Jesus did not leave; He called him. Jesus welcomes sinners who see their need of Him.',
      motherinlaw: 'Jesus lifted her up and she rose to serve. Matthew says His healings fulfilled Isaiah, “Himself took our infirmities” (Matthew 8:17): the same Saviour would bear our sins.',
      roof: 'Before Jesus healed the man’s legs, He said, “Son, thy sins be forgiven thee” (Mark 2:5). Forgiveness was His greatest gift, and He still gives it to everyone who comes to Him in faith.',
      centurion: 'The centurion said, “I am not worthy,” and simply trusted Jesus’ word (Luke 7:6–7). That is how anyone is saved: not by being worthy, but by trusting Jesus.',
      storm: '“What manner of man is this, that even the wind and the sea obey him?” (Mark 4:41). He is the Son of God, strong enough to save you from a greater storm: sin and death.',
      gadara: 'No chain could hold the man, but one word from Jesus set him free. Then Jesus sent him home to tell “how great things the Lord hath done for thee” (Mark 5:19).',
      'five-thousand': 'Jesus fed thousands with five loaves, then told the crowd, “I am the bread of life” (John 6:35). He is the food our souls need most.',
      water: 'As Peter sank he cried, “Lord, save me,” and immediately Jesus caught him (Matthew 14:30–31). Everyone who calls on Him that way will be saved (Romans 10:13).',
      jairus: 'Jesus told Jairus, “Be not afraid, only believe” (Mark 5:36), and raised his daughter from death. He is “the resurrection, and the life” for everyone who belongs to Him (John 11:25).',
      'touched-hem': 'Jesus told her, “Daughter, thy faith hath made thee whole; go in peace” (Mark 5:34). Faith reaches out to Jesus, and He gives what we could never earn.',
      'synagogue-spirit': 'Even the unclean spirit knew Him: “the Holy One of God” (Mark 1:24). Jesus came “that he might destroy the works of the devil” (1 John 3:8).',
      'withered-hand': 'Jesus told the man to stretch out a hand he could not move, and as he obeyed it was made whole. We come to Jesus with nothing to offer, and He makes us whole.',
      'two-blind': 'Jesus asked, “Believe ye that I am able to do this?” They said, “Yea, Lord” (Matthew 9:28). He asks us the same question, and He still opens eyes that sin has blinded.',
      'mute-spoke': 'The crowds said, “It was never so seen in Israel” (Matthew 9:33). Jesus came to undo what sin and the devil have done, and to give us a voice to praise God.',
      'blind-mute': 'The people asked, “Is not this the son of David?” (Matthew 12:23). He is the promised King, “a stronger than” every enemy that holds us (Luke 11:22).',
      'coin-fish': 'Jesus paid a tax He did not owe. On the cross He paid a far greater debt He did not owe: the debt of our sin.',
      'second-catch': 'After Peter denied Him three times, the risen Jesus restored him with breakfast and three questions: “lovest thou me?” (John 21:15–17). His forgiveness is big enough for our worst failures.',
      cana: 'Jesus turned water into wine at a wedding, “and his disciples believed on him” (John 2:11). He came to bring a joy that never runs out.',
      nobleman: 'The father “believed the word that Jesus had spoken” and went home before he saw anything (John 4:50). Saving faith trusts His word too: “He that believeth on me hath everlasting life” (John 6:47).',
      nain: 'Jesus stopped a funeral and gave a son back to his mother. He has power over death itself, and He conquered it for us when He rose again.',
      leper: 'Jesus touched a man no one would touch and made him clean. Sin makes us unclean before God, and only “the blood of Jesus Christ his Son cleanseth us from all sin” (1 John 1:7).',
      'boy-spirit': 'The father cried, “Lord, I believe; help thou mine unbelief” (Mark 9:24). You don’t need perfect faith to come to Jesus. You need to come to Him.',
      syrophoenician: 'She was not from Israel, yet she trusted Jesus and received His mercy. He came for the whole world: “whosoever believeth in him should not perish, but have everlasting life” (John 3:16).',
      ephphatha: 'Jesus said, “Be opened” (Mark 7:34), and the man heard and spoke plainly. He still opens ears closed to God, so we can hear the good news and believe (Romans 10:17).',
      'four-thousand': 'Jesus had compassion on a hungry crowd, many from far away, and fed them all. His compassion reaches every people, and He is the bread that gives eternal life.',
      'bethsaida-blind': 'Jesus healed this man in two touches, and right after, Peter saw who Jesus really is: “Thou art the Christ” (Mark 8:29). Ask Him to help you see Him clearly.',
      'ten-lepers': 'Ten were healed, but one came back to give thanks, and Jesus told him, “thy faith hath made thee whole” (Luke 17:19). Jesus wants more than our healing. He wants us.',
      'bent-woman': 'Jesus called her “a daughter of Abraham” and loosed her from eighteen years of bondage (Luke 13:16). He came to set free everyone bound by sin.',
      dropsy: 'Jesus taught at that dinner that “he that humbleth himself shall be exalted” (Luke 14:11). We come to God humbly, by His grace, not by our record.',
      bethesda: 'The man had no one to help him into the water, but Jesus healed him with a word. Later Jesus said, “He that heareth my word, and believeth on him that sent me, hath everlasting life” (John 5:24).',
      'born-blind': '“One thing I know, that, whereas I was blind, now I see” (John 9:25), and the man worshipped Jesus. Jesus is “the light of the world” for everyone who believes (John 9:5).',
      lazarus: 'Before He called Lazarus out of the tomb, Jesus said, “I am the resurrection, and the life: he that believeth in me, though he were dead, yet shall he live” (John 11:25).',
      bartimaeus: 'Bartimaeus cried, “Jesus, thou son of David, have mercy on me” (Mark 10:47), and would not be quiet. Mercy is what we all need, and Jesus gives it to everyone who calls.',
      'fig-tree': 'A tree full of leaves but no fruit was a warning about looking religious without real faith. Jesus’ answer was, “Have faith in God” (Mark 11:22). Real fruit grows from trusting Him.',
      malchus: 'Even while He was being arrested, Jesus healed a man who came to take Him. That is the gospel: He laid down His life for His enemies (Romans 5:8–10).'},

    parables: {
      '*': 'Jesus told these stories to show us His kingdom, and He is the way in: everyone who comes to Him is welcomed home like the lost son.',
      1: 'Jesus is “the light of the world” (John 8:12). When we trust Him, His light shines through us so that others see it and glorify the Father.',
      2: 'Jesus is the rock to build on: “other foundation can no man lay than that is laid, which is Jesus Christ” (1 Corinthians 3:11).',
      3: 'Jesus doesn’t patch up an old life: “if any man be in Christ, he is a new creature” (2 Corinthians 5:17).',
      4: 'Jesus gives new hearts, not just new rules. God promised, “A new heart also will I give you” (Ezekiel 36:26), and He keeps that promise in Christ.',
      5: 'The seed is the word of God, and the good news of Jesus is at its heart. Hear it, receive it, and trust the Saviour it tells about (Romans 10:17).',
      6: 'At the harvest God will separate the wheat from the tares. Today is the day to belong to Him: “behold, now is the day of salvation” (2 Corinthians 6:2).',
      7: 'The kingdom began with one Man, a cross and an empty tomb, and it has grown into every nation. There is room in its branches for you.',
      8: 'The gospel works from the inside out. When Jesus comes into a life, He changes everything it touches.',
      9: 'Jesus is the treasure. Knowing Him is worth more than anything we could ever give up (Philippians 3:8).',
      10: 'Jesus is the pearl of great price, and the greater wonder is that He gave everything for us: “though he was rich, yet for your sakes he became poor” (2 Corinthians 8:9).',
      11: 'One day every person will be sorted, righteous or wicked. No one is righteous by their own goodness, but God counts everyone who believes in Jesus as righteous (Romans 3:22).',
      12: 'Jesus is the Good Shepherd who came looking for you: “the good shepherd giveth his life for the sheep” (John 10:11).',
      13: 'Our debt of sin was too big to ever pay, and God forgave it through Jesus. Forgiven people forgive, “even as God for Christ’s sake hath forgiven you” (Ephesians 4:32).',
      14: 'Eternal life is a gift, not wages: “the gift of God is eternal life through Jesus Christ our Lord” (Romans 6:23). It is never too late to come.',
      15: 'Tax collectors and sinners entered the kingdom because they repented and believed (Matthew 21:31–32). The door is still open to anyone who turns to Jesus.',
      16: 'The Father sent His beloved Son, and they killed Him. But “the stone which the builders rejected” became the head of the corner (Matthew 21:42): Jesus rose, and He is our salvation.',
      17: 'God invites everyone to His Son’s feast, and the garment He requires is His own gift: “he hath covered me with the robe of righteousness” (Isaiah 61:10), given to all who trust Jesus.',
      18: 'Jesus is coming back. The way to be ready is to trust Him now, so that day is a homecoming.',
      19: 'No one can borrow someone else’s faith. Each of us must come to Jesus ourselves, and the time to come is now.',
      20: 'The greatest thing God has entrusted to us is the good news of Jesus. Receive it, then don’t bury it: share it.',
      21: 'Only God makes the seed grow, and only God gives new life. Salvation is His work, received by faith: “it is the gift of God: not of works” (Ephesians 2:8–9).',
      22: 'The Master will return at an hour we don’t know. Trust Him today, and you will be ready whenever He comes.',
      23: 'The woman who loved much knew she had been forgiven much. Jesus told her, “Thy faith hath saved thee; go in peace” (Luke 7:50).',
      24: 'Jesus showed mercy like the Samaritan’s, at the cost of His own life, to people who were His enemies (Romans 5:10). Then He says, “Go, and do thou likewise” (Luke 10:37).',
      25: 'We can come boldly to God in prayer because Jesus opened the way: “we have boldness and access with confidence by the faith of him” (Ephesians 3:12).',
      26: '“For what shall it profit a man, if he shall gain the whole world, and lose his own soul?” (Mark 8:36). Being rich toward God begins with receiving Jesus.',
      27: 'In this story the master comes home and serves his servants (Luke 12:37). Jesus did that: He came “to minister, and to give his life a ransom for many” (Mark 10:45).',
      28: 'Much has been given to us in Jesus. Be faithful with it until He comes, beginning with trusting Him and telling others about Him.',
      29: 'God is patient, “not willing that any should perish, but that all should come to repentance” (2 Peter 3:9). His patience is your invitation today.',
      30: 'The table is ready, and the invitation is “Come; for all things are now ready” (Luke 14:17). Don’t make excuses: come to Jesus.',
      31: 'Following Jesus costs everything, but He paid the full cost of our salvation first. We count the cost and come, because He is worth it.',
      32: '“There is joy in the presence of the angels of God over one sinner that repenteth” (Luke 15:10). That one could be you.',
      33: 'The father ran to the son who came home with nothing. That is how God welcomes everyone who turns to Him through Jesus: “this my son was dead, and is alive again” (Luke 15:24).',
      34: 'Money can’t buy what matters most. Eternal life comes “without money and without price” (Isaiah 55:1), freely given in Jesus.',
      35: 'Abraham said some would not be persuaded “though one rose from the dead” (Luke 16:31). But One did rise: Jesus. His word is enough to believe.',
      36: 'We can never earn credit with God, which is why salvation must be by grace (Ephesians 2:8–9). We serve Him because He saved us, not so that He will.',
      37: 'God is no unjust judge; He is a loving Father who gave His Son. “He that spared not his own Son… how shall he not with him also freely give us all things?” (Romans 8:32).',
      38: 'The tax collector prayed, “God be merciful to me a sinner,” and went home justified (Luke 18:13–14). That is how anyone is made right with God: by His mercy, not our good deeds.',
      39: 'The nobleman went away to receive a kingdom and then returned. Jesus ascended and will come again as King; until then, trust Him and be faithful with what He gives.'},

    passion: {
      '*': 'Everything in this week leads to the cross and the empty tomb: “Christ died for our sins… and that he rose again the third day” (1 Corinthians 15:3–4).',
      d0: 'Mary poured out her best on Jesus, anointing Him for His burial (Mark 14:8). He was about to pour out His life for her, and for us.',
      d1: 'The crowds shouted “Hosanna,” which means “save now.” Jesus rode in to save, but not the way they expected: by going to the cross.',
      d2: 'Jesus cleared the temple, for “My house shall be called of all nations the house of prayer” (Mark 11:17). By His death He opened the way to God for every nation.',
      d3: 'Jesus answered every challenge and spoke of His coming again. The One with all authority was about to give His life as a ransom for many.',
      d4: 'Judas sold Jesus for thirty pieces of silver. We were redeemed with something far more precious: “the precious blood of Christ” (1 Peter 1:18–19).',
      d5: 'At the Last Supper Jesus said, “this is my blood of the new testament, which is shed for many for the remission of sins” (Matthew 26:28).',
      d6: 'On the cross Jesus said, “It is finished” (John 19:30). The debt of sin was paid in full, for everyone who trusts Him.',
      d7: 'The tomb was sealed and the city was silent. But God had promised He would not leave His Holy One in the grave (Psalm 16:10; Acts 2:27).',
      d8: 'He is risen! Jesus “was delivered for our offences, and was raised again for our justification” (Romans 4:25), and everyone who trusts Him has peace with God.'},

    paul: {
      '*': 'Paul carried one message across the empire: Christ died for our sins and rose again, and everyone who believes in Him is saved (1 Corinthians 15:3–4).',
      'journey-1': 'In Antioch of Pisidia Paul preached, “through this man is preached unto you the forgiveness of sins: and by him all that believe are justified” (Acts 13:38–39).',
      'journey-2': 'In Philippi the jailer asked, “what must I do to be saved?” Paul answered, “Believe on the Lord Jesus Christ, and thou shalt be saved” (Acts 16:30–31).',
      'journey-3': 'In Ephesus Paul taught Jews and Greeks alike “repentance toward God, and faith toward our Lord Jesus Christ” (Acts 20:21).',
      rome: 'Even in chains in Rome, Paul kept “teaching those things which concern the Lord Jesus Christ” (Acts 28:31). He was not ashamed of the gospel, “the power of God unto salvation” (Romans 1:16).'},

    well: {
      '*': 'Jesus is the well that never runs dry: “whosoever drinketh of the water that I shall give him shall never thirst” (John 4:14).',
      hagar: 'The God who saw Hagar in the wilderness sees you too, and He sent His Son “to seek and to save that which was lost” (Luke 19:10).',
      oath: 'Abraham swore an oath at the well, and God has sworn a greater one. His promise of salvation in Christ cannot fail (Hebrews 6:17–20).',
      prayer: 'God answered the servant’s prayer before he had finished praying. He is the God who hears, and “whosoever shall call upon the name of the Lord shall be saved” (Romans 10:13).',
      digging: 'Isaac dug again the wells his enemies had stopped up. Sin stops up our way to God, but Jesus opened “a new and living way” (Hebrews 10:20).',
      stone: 'Jacob rolled the heavy stone away so the flock could drink. One day an angel rolled away a greater stone, and the empty tomb opened the way to life (Matthew 28:2).',
      midian: 'Moses ran from Egypt and found rest at a well. Jesus says, “Come unto me, all ye that labour and are heavy laden, and I will give you rest” (Matthew 11:28).',
      wilderness: 'God made bitter water sweet and gave His people springs in the desert. The Rock that went with them “was Christ” (1 Corinthians 10:4).',
      david: 'David poured out the water his men risked their lives for, because it cost too much to drink. Jesus “poured out his soul unto death” for us, the costliest gift of all (Isaiah 53:12).',
      living: 'Jesus told the woman at the well, “whosoever drinketh of the water that I shall give him shall never thirst” (John 4:14). He offers that living water to you.',
      river: '“And whosoever will, let him take the water of life freely” (Revelation 22:17). The invitation is open, and it is free.'},

    churches: {
      '*': 'Jesus still stands at the door and knocks (Revelation 3:20). The One who walks among the lampstands invites you to open to Him.',
      patmos: 'John saw the risen Jesus, “alive for evermore,” holding “the keys of hell and of death” (Revelation 1:18). This is the Saviour who speaks to every church.',
      ephesus: 'Ephesus had good works but had left its first love. Come back to Jesus Himself: “We love him, because he first loved us” (1 John 4:19).',
      smyrna: 'To a suffering church Jesus, the One “which was dead, and is alive,” said, “be thou faithful unto death, and I will give thee a crown of life” (Revelation 2:8, 10).',
      pergamos: 'Jesus promised the overcomer “hidden manna” and a new name (Revelation 2:17). He is the bread from heaven, and He gives a new name to all who trust Him (John 6:51).',
      thyatira: 'The Son of God sees through every compromise, yet He promises the faithful “the morning star” (Revelation 2:28). That star is Jesus Himself (Revelation 22:16).',
      sardis: 'Sardis had “a name that thou livest, and art dead” (Revelation 3:1). Only Jesus gives real life, and He will not blot His people out of the book of life (3:5).',
      philadelphia: 'Jesus told a weak church, “I have set before thee an open door, and no man can shut it” (Revelation 3:8). He is the door, and it is open to you.',
      laodicea: 'Laodicea thought it needed nothing. Jesus offered gold, white raiment and eyesalve, then said, “Behold, I stand at the door, and knock” (Revelation 3:18, 20).',
      door: '“If any man hear my voice, and open the door, I will come in to him” (Revelation 3:20). Jesus is knocking; you can open to Him today.'},

    vine: {
      '*': 'No one can grow this fruit alone. It grows from abiding in Jesus, the true Vine (John 15:5), and life in Him begins by trusting Him.',
      love: '“God commendeth his love toward us, in that, while we were yet sinners, Christ died for us” (Romans 5:8). We love because He loved us first.',
      joy: 'Real joy begins when sins are forgiven. There is joy in heaven over one sinner who repents (Luke 15:7), and that joy can be yours in Jesus.',
      peace: '“Being justified by faith, we have peace with God through our Lord Jesus Christ” (Romans 5:1). Peace with God comes before the peace of God.',
      longsuffering: 'God’s own patience is why anyone is saved: He “is longsuffering to us-ward, not willing that any should perish” (2 Peter 3:9).',
      gentleness: 'Jesus says, “I am meek and lowly in heart: and ye shall find rest unto your souls” (Matthew 11:29). His gentleness draws sinners in.',
      goodness: '“The goodness of God leadeth thee to repentance” (Romans 2:4). His goodness in Jesus calls you home.',
      faith: 'We are saved “by grace… through faith; and that not of yourselves: it is the gift of God” (Ephesians 2:8). Faithfulness grows from that first trust in Jesus.',
      meekness: 'Jesus came “meek, and sitting upon an ass” (Matthew 21:5), the King who humbled Himself to the cross (Philippians 2:8). Meekness grows in those who bow to Him.',
      temperance: '“The grace of God that bringeth salvation” also teaches us to live soberly and righteously (Titus 2:11–12). Self-control is the fruit of new life in Christ, not the root of it.'},

    armor: {
      '*': 'Every piece of this armor is God’s gift, not our achievement: we are saved by grace through faith (Ephesians 2:8–9), and then we stand in His strength.',
      belt: 'Jesus said, “I am the way, the truth, and the life” (John 14:6). The armor starts with Him.',
      breastplate: 'Our own righteousness is “as filthy rags” (Isaiah 64:6). This breastplate is Christ’s righteousness, given to everyone who believes (2 Corinthians 5:21).',
      shoes: 'These shoes carry “the gospel of peace”: the good news that Jesus made “peace through the blood of his cross” (Colossians 1:20).',
      shield: 'Faith is a shield because faith holds on to Jesus. We are saved through faith in Him, and by that same faith we stand (Ephesians 2:8).',
      helmet: 'The helmet is salvation itself, God’s gift through Jesus. You can’t put it on until you receive it, by believing in Him (Romans 10:9).',
      sword: 'The sword of the Spirit is the word of God, and the heart of that word is the gospel, “the power of God unto salvation to every one that believeth” (Romans 1:16).',
      prayer: 'We can pray boldly because Jesus opened the way: “through him we both have access by one Spirit unto the Father” (Ephesians 2:18).'},

    ark: {
      '*': 'There was one ark and one door, and everyone inside was saved. Jesus is that door: “by me if any man enter in, he shall be saved” (John 10:9). The judgment that fell on the world fell on Him, so that all who are in Him are kept safe.',
      grace: 'Noah was saved the way we are: he “found grace,” and grace came first. “By grace are ye saved through faith; and that not of yourselves: it is the gift of God” (Ephesians 2:8).',
      design: 'The ark had one door in its side. Jesus said, “I am the door: by me if any man enter in, he shall be saved” (John 10:9). There is one way in, and it is open.',
      shut: 'The LORD shut Noah in, and the waters of judgment could not reach him. In Christ “there is therefore now no condemnation” (Romans 8:1), and no one can pluck His own out of His hand (John 10:28).',
      remember: 'God kept His covenant with Noah, and He keeps the new covenant made in the blood of Jesus (Luke 22:20): “all the promises of God in him are yea, and in him Amen” (2 Corinthians 1:20).'},

    david: {
      '*': 'Goliath said one man would fight for his whole people. David went down alone, and all Israel shared his victory. Jesus is the Champion who faced the enemy we could not face, and "through death... destroy[ed] him that had the power of death, that is, the devil" (Hebrews 2:14).',
      battle: '"The battle is the LORD\u2019s" (1 Samuel 17:47). Salvation is God\u2019s work, not ours: "not by works of righteousness which we have done, but according to his mercy he saved us" (Titus 3:5).',
      measure: 'David won "with a sling and with a stone" and "no sword in the hand of David" (17:50). God chose the weak things to confound the mighty, "that no flesh should glory in his presence" (1 Corinthians 1:27–29).'},

    prophets: {
      '*': 'Every prophet was a lamp, and every lamp pointed to the Light. "God, who at sundry times and in divers manners spake in time past unto the fathers by the prophets, hath in these last days spoken unto us by his Son" (Hebrews 1:1–2).',
      watchmen: 'The prophets carried God\u2019s words; Jesus is the Word made flesh (John 1:14). "This is my beloved Son: hear him" (Mark 9:7).',
      storm: 'God warned because He loved. "The Lord is… not willing that any should perish, but that all should come to repentance" (2 Peter 3:9). Jesus bore the judgment the prophets warned of, so that all who turn to Him are spared.',
      kept: 'Micah named the town, Zechariah described the donkey, and Isaiah saw the wounds. "All the promises of God in him are yea, and in him Amen" (2 Corinthians 1:20).',
      light: 'John was a lamp; Jesus is the Light. "He that followeth me shall not walk in darkness, but shall have the light of life" (John 8:12).'},

    feasts: {
      '*': 'Every feast was "a shadow of things to come; but the body is of Christ" (Colossians 2:17). He is our Passover Lamb (1 Corinthians 5:7), the firstfruits of the resurrection (1 Corinthians 15:20), and the High Priest who entered once by His own blood (Hebrews 9:12).',
      shadows: '"Which are a shadow of things to come; but the body is of Christ" (Colossians 2:17). The feasts were appointments, and Jesus is the One they were waiting for.',
      spring: '"For even Christ our passover is sacrificed for us" (1 Corinthians 5:7), and "now is Christ risen from the dead, and become the firstfruits of them that slept" (1 Corinthians 15:20).',
      atonement: '"Neither by the blood of goats and calves, but by his own blood he entered in once into the holy place, having obtained eternal redemption for us" (Hebrews 9:12).',
      fall: '"If any man thirst, let him come unto me, and drink" (John 7:37), Jesus cried on the great day of Tabernacles. "And, behold, I come quickly" (Revelation 22:12).'},

    tabernacle: {
      '*': 'The tabernacle showed how a holy God could live among sinful people. Jesus is the Lamb, the Door and the torn veil, and through Him the way into God’s presence is open to everyone who believes (Hebrews 10:19–20).'},

    library: {
      '*': 'Every book of the Bible is part of one story, and it is about Jesus (Luke 24:27).',
      b1: 'Genesis gives the first promise of a Saviour, the seed of the woman (3:15), and God’s promise to Abraham, “in thee shall all families of the earth be blessed” (12:3), kept in Jesus.',
      b2: 'The Passover lamb and the rescue from Egypt point to Jesus: “Christ our passover is sacrificed for us” (1 Corinthians 5:7).',
      b3: '“Without shedding of blood is no remission” (Hebrews 9:22). Every sacrifice in Leviticus pointed ahead to Jesus, the once-for-all offering.',
      b4: 'The bronze serpent lifted up in the wilderness healed all who looked. Jesus said, “so must the Son of man be lifted up: that whosoever believeth in him should not perish” (John 3:14–15).',
      b5: 'Moses promised “a Prophet… like unto me” whom the people must hear (18:15). Peter said that Prophet is Jesus (Acts 3:22–26).',
      b6: 'Joshua led God’s people into the land of rest. Jesus, whose name is the same as Joshua’s, leads us into the true rest that remains for the people of God (Hebrews 4:8–10).',
      b7: 'Israel kept falling into sin and crying out for a deliverer. Every judge saved for a while; Jesus is the Deliverer who saves forever (Hebrews 7:25).',
      b8: 'Boaz, a kinsman-redeemer, paid the price to redeem Ruth. Jesus is our Redeemer, who bought us “with the precious blood of Christ” (1 Peter 1:18–19).',
      b9: 'God chose the youngest shepherd and anointed him king. Jesus is the greater Son of David, the Good Shepherd and the Christ, God’s Anointed King (Luke 1:32).',
      b10: 'God promised David a son whose throne would last forever (7:16). Gabriel told Mary that promise is kept in Jesus (Luke 1:32–33).',
      b11: 'Solomon was wise, yet his kingdom split apart. Jesus said, “a greater than Solomon is here” (Matthew 12:42): a King whose kingdom will never end.',
      b12: 'The kings failed and the people went into exile, but God kept David’s line alive. Through it He brought Jesus, the King who never fails.',
      b13: 'The long family lists of Chronicles run through David, and Matthew carries that same line forward to “Jesus, who is called Christ” (Matthew 1:16).',
      b14: '“If my people… shall humble themselves, and pray… then will I hear from heaven, and will forgive their sin” (7:14). God’s forgiveness comes in full through Jesus.',
      b15: 'God brought His people home and rebuilt His house. In Jesus He brings exiles home to Himself and builds them into His spiritual house (1 Peter 2:5).',
      b16: 'The wall was rebuilt, and the people confessed their sins and heard God’s law read. Only Jesus can rebuild a broken life from the inside.',
      b17: 'Esther risked her life to stand before the king for her people. Jesus gave His life, and now “we have an advocate with the Father, Jesus Christ the righteous” (1 John 2:1).',
      b18: 'In his suffering Job said, “I know that my redeemer liveth” (19:25). That living Redeemer is Jesus, who rose from the dead.',
      b19: 'Psalm 22 describes the cross a thousand years early, and Psalm 16 the empty tomb. Jesus said the psalms were written about Him (Luke 24:44).',
      b20: '“The fear of the LORD is the beginning of wisdom” (9:10), and Christ Himself “is made unto us wisdom, and righteousness” (1 Corinthians 1:30).',
      b21: 'Life “under the sun” is vanity without God. Jesus gives what the Preacher was searching for: “life… more abundantly” (John 10:10).',
      b22: 'A song of faithful love between bride and groom. The New Testament calls Christ the Bridegroom, who “loved the church, and gave himself for it” (Ephesians 5:25).',
      b23: '“He was wounded for our transgressions… and with his stripes we are healed” (53:5). Isaiah saw the suffering Saviour 700 years before the cross.',
      b24: 'God promised a new covenant: “I will forgive their iniquity, and I will remember their sin no more” (31:34). Jesus made that covenant in His blood (Luke 22:20).',
      b25: 'In the ruins of Jerusalem Jeremiah still wrote, “his compassions fail not. They are new every morning” (3:22–23). The cross is where those mercies shine brightest.',
      b26: 'God promised, “A new heart also will I give you, and a new spirit will I put within you” (36:26). That is the new birth Jesus offers (John 3:3–7).',
      b27: 'Daniel saw “one like the Son of man” given a kingdom that would never pass away (7:13–14). Jesus called Himself the Son of man, and His kingdom will never end.',
      b28: 'Hosea bought back his unfaithful wife. God buys back unfaithful people too: “ye are bought with a price,” the life of His Son (1 Corinthians 6:20).',
      b29: '“Whosoever shall call on the name of the LORD shall be delivered” (2:32). Peter and Paul both preached this promise about Jesus (Acts 2:21; Romans 10:13).',
      b30: 'God promised to “raise up the tabernacle of David that is fallen” (9:11). James said it is fulfilled as people from every nation come to Christ (Acts 15:14–17).',
      b31: 'Obadiah ends, “the kingdom shall be the LORD’S” (1:21). In Jesus that kingdom has come near, and it is open to everyone who trusts Him.',
      b32: 'Jonah prayed, “Salvation is of the LORD” (2:9), and Jesus said His three days in the grave would be the sign of Jonah (Matthew 12:40).',
      b33: 'Micah named Bethlehem as the birthplace of the Ruler “whose goings forth have been from of old, from everlasting” (5:2). That Ruler is Jesus.',
      b34: '“Behold upon the mountains the feet of him that bringeth good tidings, that publisheth peace!” (1:15). The best good tidings of all are the gospel of Jesus (Romans 10:15).',
      b35: '“The just shall live by his faith” (2:4). The New Testament quotes it to show that we are made right with God by faith in Christ (Romans 1:17).',
      b36: '“The LORD thy God in the midst of thee is mighty; he will save” (3:17). In Jesus, God came into our midst to save.',
      b37: 'Haggai promised, “The glory of this latter house shall be greater than of the former” (2:9). The greater glory came when Jesus Himself walked into the temple.',
      b38: '“Behold, thy King cometh unto thee… lowly, and riding upon an ass” (9:9). Jesus fulfilled it on Palm Sunday, on His way to the cross (Matthew 21:4–5).',
      b39: 'The Old Testament ends waiting for “the Sun of righteousness… with healing in his wings” (4:2). John the Baptist came to prepare the way, and then Jesus came.',
      b40: 'Matthew begins with the King’s family tree and tells why He came: “he shall save his people from their sins” (1:21). He came to be the Saviour King.',
      b41: 'Mark shows Jesus the Servant: “the Son of man came not to be ministered unto, but to minister, and to give his life a ransom for many” (10:45).',
      b42: '“For the Son of man is come to seek and to save that which was lost” (19:10). Luke is full of lost people Jesus found.',
      b43: 'John wrote his Gospel “that ye might believe that Jesus is the Christ, the Son of God; and that believing ye might have life through his name” (20:31).',
      b44: '“Neither is there salvation in any other: for there is none other name under heaven given among men, whereby we must be saved” (4:12).',
      b45: '“For all have sinned, and come short of the glory of God” (3:23), but “the gift of God is eternal life through Jesus Christ our Lord” (6:23).',
      b46: 'Paul delivered the gospel “first of all”: Christ died for our sins, was buried, and rose again the third day (15:3–4).',
      b47: '“For he hath made him to be sin for us, who knew no sin; that we might be made the righteousness of God in him” (5:21).',
      b48: '“A man is not justified by the works of the law, but by the faith of Jesus Christ” (2:16). Freedom comes through grace, not rule-keeping.',
      b49: '“For by grace are ye saved through faith; and that not of yourselves: it is the gift of God: not of works” (2:8–9).',
      b50: 'Jesus humbled Himself “unto death, even the death of the cross,” and God highly exalted Him (2:8–9). Paul counted everything loss to know Him (3:8).',
      b51: 'God “hath delivered us from the power of darkness, and hath translated us into the kingdom of his dear Son: in whom we have redemption through his blood” (1:13–14).',
      b52: 'The Thessalonians “turned to God from idols” to wait for “Jesus, which delivered us from the wrath to come” (1:9–10).',
      b53: 'Jesus is coming again, “to be glorified in his saints, and to be admired in all them that believe” (1:10).',
      b54: '“Christ Jesus came into the world to save sinners; of whom I am chief” (1:15). If He could save Paul, He can save anyone.',
      b55: 'Jesus “hath abolished death, and hath brought life and immortality to light through the gospel” (1:10).',
      b56: '“Not by works of righteousness which we have done, but according to his mercy he saved us” (3:5).',
      b57: 'Paul wrote of a runaway slave’s debt, “put that on mine account” (1:18). That is what Jesus did for us: our debt was put on His account.',
      b58: 'Jesus is the better High Priest and the better sacrifice: “by one offering he hath perfected for ever them that are sanctified” (10:14).',
      b59: 'Real faith shows itself in how we live (2:17). It begins with God, who “of his own will begat he us with the word of truth” (1:18).',
      b60: '“For Christ also hath once suffered for sins, the just for the unjust, that he might bring us to God” (3:18).',
      b61: 'The Lord is “not willing that any should perish, but that all should come to repentance” (3:9). His patience is an open door.',
      b62: '“If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness” (1:9).',
      b63: 'Walking in truth and love begins with the truth that “Jesus Christ is come in the flesh” (1:7) to save us.',
      b64: 'John had “no greater joy than to hear that my children walk in truth” (1:4). That walk begins by receiving Jesus, who is the truth.',
      b65: 'Jude ends with praise to Him “that is able to keep you from falling, and to present you faultless” (1:24). Jesus keeps those He saves.',
      b66: 'Revelation shows the Lamb who was slain and “hast redeemed us to God by thy blood out of every kindred, and tongue” (5:9), and it ends with an open invitation to come (22:17).'}
  };

  const url = ROOT + 'way-home/index.html';
  const line = (piece, id) => { const p = L[piece] || {}; return (id != null && p[id]) || p['*'] || 'Every story in the Bible points to Jesus, who came to bring us home to God.'; };

  let styled = false;
  function style() {
    if (styled || !document.head) return; styled = true;
    const s = document.createElement('style');
    s.textContent = `
.gspl{display:flex;gap:12px;align-items:flex-start;margin:14px 0 6px;padding:12px 14px;border-radius:12px;text-align:left;
  background:linear-gradient(#2c1512,#1d0e0c);border:1px solid #8c2f2a;box-shadow:0 2px 10px rgba(0,0,0,.25);color:#f3e6cf;font:15px/1.5 Nunito,system-ui,sans-serif}
.gspl img{width:34px;height:34px;flex:none;margin-top:2px}
.gspl .gk{display:block;font:800 11.5px/1.2 Nunito,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#f0a39a;margin:0}
.gspl .gp{margin:5px 0 9px;color:#f3e6cf;font:inherit}
.gspl .ga{display:inline-block;background:linear-gradient(#f2c063,#c27a22);color:#24180a;border:1px solid #a9661a;border-radius:999px;padding:6px 14px;font:800 14px/1.2 Nunito,system-ui,sans-serif;text-decoration:none}
.gspl .ga:hover{filter:brightness(1.08)}
.gspl .ga:focus-visible{outline:3px solid #f2d58e;outline-offset:2px}
.gspl.sm{font-size:14px;padding:10px 12px}.gspl.sm img{width:28px;height:28px}`;
    document.head.appendChild(s);
  }

  const card = (piece, id, o = {}) => { style();
    return `<aside class="gspl${o.small ? ' sm' : ''}" aria-label="Where's the Gospel?"><img src="${ROOT}scarlet-thread/ui/icon_red_thread.webp" alt="">`
      + `<div><b class="gk">Where’s the Gospel?</b><p class="gp">${esc(line(piece, id))}</p>`
      + `<a class="ga" href="${url}"${o.newTab ? ' target="_blank" rel="noopener"' : ''}>Walk The Way Home ›</a></div></aside>`; };

  const more = (piece, id) => `<h4>Where’s the Gospel?</h4><p>${esc(line(piece, id))}</p><p><a href="${url}" target="_blank" rel="noopener">Walk The Way Home ›</a></p>`;

  window.GOSPEL = {line, card, more, url, lines: L};
})();
