// The Feasts of Israel Study: data shared by the page (index.html) and presenter mode (present-stage.html).
// Scripture is the King James Version, quoted exactly. Christ links are labeled:
//   k: 'scripture' = the New Testament itself makes the connection;  k: 'reading' = a reading many Bible teachers hold, not stated outright.

// The twelve months (month 1 = Abib, in spring). n = the name Scripture uses (with reference), or the month number where Scripture gives no name.
window.FE_MONTHS = [
  {n: 'Abib', alt: 'Nisan', ref: 'Exodus 13:4; Nehemiah 2:1', s: 'Barley harvest begins'},
  {n: 'Zif', alt: 'Iyar', ref: '1 Kings 6:1', s: 'Barley harvest'},
  {n: 'Sivan', alt: '', ref: 'Esther 8:9', s: 'Wheat harvest'},
  {n: '4th month', alt: 'Tammuz', ref: 'Jeremiah 39:2', s: 'Summer; grapes ripening'},
  {n: '5th month', alt: 'Ab', ref: '2 Kings 25:8', s: 'Summer fruit'},
  {n: 'Elul', alt: '', ref: 'Nehemiah 6:15', s: 'Grapes, figs, dates'},
  {n: 'Ethanim', alt: 'Tishri', ref: '1 Kings 8:2', s: 'Ingathering; early rain'},
  {n: 'Bul', alt: 'Heshvan', ref: '1 Kings 6:38', s: 'Ploughing and sowing'},
  {n: 'Chisleu', alt: 'Kislev', ref: 'Nehemiah 1:1', s: 'Rainy season'},
  {n: 'Tebeth', alt: '', ref: 'Esther 2:16', s: 'Winter rains'},
  {n: 'Sebat', alt: '', ref: 'Zechariah 1:7', s: 'Almond blossom'},
  {n: 'Adar', alt: '', ref: 'Ezra 6:15; Esther 3:7', s: 'Latter rain; flax'}
];

window.FE_FEASTS = [
  {id: 'passover', n: 'Passover', ic: 'ic_passover', img: 'fe_passover', m: 1, d: 14, len: 1, when: 'The 14th day of the first month, at even', season: 'spring',
    ref: 'Leviticus 23:5; Exodus 12', q: 'In the fourteenth day of the first month at even is the LORD\'s passover.', qr: 'Leviticus 23:5',
    kept: ['On the 10th day each household chose a lamb, "without blemish, a male of the first year" (Exodus 12:3, 5), and kept it until the 14th.',
      'It was killed "in the evening" of the 14th; its blood was put on "the two side posts and on the upper door post" with hyssop (12:7, 22).',
      'It was roasted whole and eaten that night with unleavened bread and bitter herbs, by people dressed to travel (12:8–11). "Neither shall ye break a bone thereof" (12:46).',
      'Once in the land, the lamb was killed only "at the place which the LORD thy God shall choose" (Deuteronomy 16:5–6).'],
    off: 'A lamb for each household (Exodus 12:3–4)',
    christ: [{k: 'scripture', t: '"For even Christ our passover is sacrificed for us" (1 Corinthians 5:7).'},
      {k: 'scripture', t: 'John the Baptist: "Behold the Lamb of God, which taketh away the sin of the world" (John 1:29). Peter: redeemed "with the precious blood of Christ, as of a lamb without blemish and without spot" (1 Peter 1:19).'},
      {k: 'scripture', t: 'At the cross the soldiers did not break His legs, "that the scripture should be fulfilled, A bone of him shall not be broken" (John 19:36; Exodus 12:46).'},
      {k: 'scripture', t: 'Jesus died at Passover and made the Passover meal the Lord\'s Supper: "This cup is the new testament in my blood" (Luke 22:15, 20).'}]},
  {id: 'unleavened', n: 'Unleavened Bread', ic: 'ic_unleavened', img: 'fe_unleavened', m: 1, d: 15, len: 7, when: 'The 15th to the 21st of the first month', season: 'spring', pilgrim: true,
    ref: 'Leviticus 23:6–8; Exodus 12:15–20', q: 'And on the fifteenth day of the same month is the feast of unleavened bread unto the LORD: seven days ye must eat unleavened bread.', qr: 'Leviticus 23:6',
    kept: ['All leaven was put out of the house before the feast; "whosoever eateth leavened bread from the first day until the seventh day, that soul shall be cut off from Israel" (Exodus 12:15).',
      'The first and seventh days were holy convocations with no servile work (Leviticus 23:7–8).',
      'It remembered the night they left Egypt in haste, "for it was not leavened; because they were thrust out of Egypt, and could not tarry" (Exodus 12:39).',
      'One of the three feasts when every man went up to appear before the LORD (Deuteronomy 16:16).'],
    off: 'Each of the seven days: 2 young bullocks, 1 ram, 7 lambs, and a goat for a sin offering, with their meat offerings (Numbers 28:17–24)',
    christ: [{k: 'scripture', t: '"Purge out therefore the old leaven, that ye may be a new lump, as ye are unleavened. For even Christ our passover is sacrificed for us: Therefore let us keep the feast… with the unleavened bread of sincerity and truth" (1 Corinthians 5:7–8).'},
      {k: 'reading', t: 'Many teachers see the sinless body of Christ in the unleavened bread, since leaven often pictures sin in Scripture (Matthew 16:6; Galatians 5:9), and Jesus said of the bread, "this is my body" (Luke 22:19).'}]},
  {id: 'firstfruits', n: 'Firstfruits', ic: 'ic_firstfruits', img: 'fe_firstfruits', m: 1, d: 16, len: 1, when: '"The morrow after the sabbath" in the week of Unleavened Bread', season: 'spring',
    ref: 'Leviticus 23:9–14', q: 'He shall wave the sheaf before the LORD, to be accepted for you: on the morrow after the sabbath the priest shall wave it.', qr: 'Leviticus 23:11',
    kept: ['The first sheaf of the barley harvest was brought to the priest and waved before the LORD (23:10–11).',
      'With it: a lamb of the first year for a burnt offering, a meat offering of two tenth deals of fine flour mingled with oil, and a drink offering of wine (23:12–13).',
      'No one could eat bread, parched corn or green ears from the new harvest until the sheaf had been offered (23:14).',
      'Its date is "the morrow after the sabbath" (23:11). Readers have long disagreed whether that sabbath is the weekly Sabbath, which makes it a Sunday, or the first day of Unleavened Bread, the 15th.'],
    off: '1 lamb of the first year for a burnt offering, with meat and drink offerings (Leviticus 23:12–13)',
    christ: [{k: 'scripture', t: '"But now is Christ risen from the dead, and become the firstfruits of them that slept… Christ the firstfruits; afterward they that are Christ\'s at his coming" (1 Corinthians 15:20, 23).'},
      {k: 'reading', t: 'Jesus rose "the first day of the week" (Mark 16:2), during the week of Unleavened Bread. If the sheaf was waved on the morrow after the weekly Sabbath, it was waved the very morning He rose.'}]},
  {id: 'weeks', n: 'Weeks (Pentecost)', ic: 'ic_weeks', img: 'fe_weeks', m: 3, d: 6, len: 1, when: 'Fifty days after Firstfruits', season: 'spring', pilgrim: true,
    ref: 'Leviticus 23:15–22; Deuteronomy 16:9–12', q: 'Even unto the morrow after the seventh sabbath shall ye number fifty days; and ye shall offer a new meat offering unto the LORD.', qr: 'Leviticus 23:16',
    kept: ['Israel counted seven full weeks from the waved sheaf; the fiftieth day was the feast (23:15–16). "Pentecost" is Greek for fiftieth.',
      'At the wheat harvest, two loaves of fine flour "baken with leaven" were waved before the LORD as firstfruits (23:17).',
      'The same chapter commands leaving the corners of the field and the gleanings "for the poor, and to the stranger" (23:22).',
      'One of the three feasts when every man went up to appear before the LORD (Deuteronomy 16:16).'],
    off: '7 lambs, 1 young bullock and 2 rams for a burnt offering, a kid of the goats for a sin offering and 2 lambs for peace offerings with the loaves (Leviticus 23:18–19); Numbers 28:27–30 adds the day\'s offering of 2 bullocks, 1 ram and 7 lambs',
    christ: [{k: 'scripture', t: '"And when the day of Pentecost was fully come, they were all with one accord in one place" (Acts 2:1). The Holy Spirit came, Peter preached Christ, "and the same day there were added unto them about three thousand souls" (2:41). That day the church, the body of Christ, began (1 Corinthians 12:13).'},
      {k: 'reading', t: 'Many teachers see the church in the two leavened loaves: one body made of Jew and Gentile (Ephesians 2:14–16), not sinless like Christ, yet accepted before God. Jewish tradition later linked the feast with the giving of the law at Sinai, which Exodus 19:1 places in the third month.'}]},
  {id: 'trumpets', n: 'Trumpets', ic: 'ic_trumpets', img: 'fe_trumpets', m: 7, d: 1, len: 1, when: 'The 1st day of the seventh month', season: 'fall',
    ref: 'Leviticus 23:23–25; Numbers 29:1–6', q: 'In the seventh month, in the first day of the month, shall ye have a sabbath, a memorial of blowing of trumpets, an holy convocation.', qr: 'Leviticus 23:24',
    kept: ['A day of rest and holy convocation at the new moon of the seventh month, "a day of blowing the trumpets unto you" (Numbers 29:1).',
      'Trumpets gathered the people, sounded alarms for war and marked the new moons and feasts (Numbers 10:1–10).',
      'It opened the seventh month, the month of the Day of Atonement and Tabernacles. Scripture gives no other explanation of what it remembered.'],
    off: '1 young bullock, 1 ram, 7 lambs and a kid of the goats, besides the new moon offerings (Numbers 29:2–6)',
    christ: [{k: 'reading', t: 'Because the spring feasts were fulfilled at Christ\'s first coming, many Bible-believing Baptists see the fall feasts as pointing to His second. Some connect Trumpets with the trumpet that calls the church home: "the Lord himself shall descend from heaven with a shout, with the voice of the archangel, and with the trump of God" (1 Thessalonians 4:16; 1 Corinthians 15:52). Others connect it with the great trumpet that will gather Israel back to her land (Isaiah 27:13; Matthew 24:31). The New Testament does not name the feast, so this is a reading, not a statement.'}]},
  {id: 'atonement', n: 'The Day of Atonement', ic: 'ic_atonement', img: 'fe_atonement', m: 7, d: 10, len: 1, when: 'The 10th day of the seventh month', season: 'fall',
    ref: 'Leviticus 16; 23:26–32', q: 'For on that day shall the priest make an atonement for you, to cleanse you, that ye may be clean from all your sins before the LORD.', qr: 'Leviticus 16:30',
    kept: ['The one day each year the high priest entered the holiest place behind the veil, in plain linen garments (Leviticus 16:2–4, 34).',
      'He offered a bullock for himself and his house, then cast lots over two goats: one "for the LORD", killed as a sin offering, and one "for the scapegoat" (16:6–10).',
      'Inside a cloud of incense he sprinkled the blood upon and before the mercy seat seven times (16:12–15).',
      'Laying both hands on the live goat, he confessed "all the iniquities of the children of Israel", and it was led away "unto a land not inhabited" (16:21–22).',
      'A day to "afflict your souls" (fasting) and do no work at all (23:27–32).'],
    off: 'For the people: 2 goats and 1 ram; for the high priest: 1 bullock and 1 ram (Leviticus 16:3, 5); plus 1 bullock, 1 ram, 7 lambs and a goat (Numbers 29:7–11)',
    christ: [{k: 'scripture', t: '"Into the second went the high priest alone once every year, not without blood" (Hebrews 9:7). "Neither by the blood of goats and calves, but by his own blood he entered in once into the holy place, having obtained eternal redemption for us" (9:12).'},
      {k: 'scripture', t: '"For it is not possible that the blood of bulls and of goats should take away sins" (Hebrews 10:4). "But this man, after he had offered one sacrifice for sins for ever, sat down on the right hand of God" (10:12).'},
      {k: 'scripture', t: 'When Jesus died, "the veil of the temple was rent in twain from the top to the bottom" (Matthew 27:51), and believers now have "boldness to enter into the holiest by the blood of Jesus" (Hebrews 10:19).'},
      {k: 'reading', t: 'Many teachers see the scapegoat as a picture of sin carried away: "As far as the east is from the west, so far hath he removed our transgressions from us" (Psalm 103:12); "the LORD hath laid on him the iniquity of us all" (Isaiah 53:6).'}]},
  {id: 'tabernacles', n: 'Tabernacles', ic: 'ic_tabernacles', img: 'fe_tabernacles', m: 7, d: 15, len: 8, when: 'The 15th to the 22nd of the seventh month', season: 'fall', pilgrim: true,
    ref: 'Leviticus 23:33–43; Numbers 29:12–38; Deuteronomy 16:13–15', q: 'Ye shall dwell in booths seven days… That your generations may know that I made the children of Israel to dwell in booths, when I brought them out of the land of Egypt.', qr: 'Leviticus 23:42–43',
    kept: ['Israel lived seven days in booths made of "boughs of goodly trees, branches of palm trees, and the boughs of thick trees, and willows of the brook" (23:40).',
      'Also called the feast of ingathering, "when thou hast gathered in thy labours out of the field" (Exodus 23:16): the end of the harvest year.',
      'The most joyful feast: "ye shall rejoice before the LORD your God seven days" (23:40); "thou shalt surely rejoice" (Deuteronomy 16:15). An eighth day followed as a solemn assembly (23:36).',
      'Every seventh year the law was read aloud to all Israel at this feast (Deuteronomy 31:10–13). In Nehemiah\'s day they kept it with "very great gladness" (Nehemiah 8:17).',
      'Seventy bullocks were offered over the seven days, thirteen on the first day and one fewer each day after (Numbers 29:12–34).'],
    off: 'Over seven days: 70 bullocks (13, 12, 11, 10, 9, 8, 7), 14 rams, 98 lambs and 7 goats; on the eighth day 1 bullock, 1 ram, 7 lambs and a goat (Numbers 29:12–38)',
    christ: [{k: 'scripture', t: '"In the last day, that great day of the feast, Jesus stood and cried, saying, If any man thirst, let him come unto me, and drink" (John 7:37). John names the feast: "the Jews\' feast of tabernacles was at hand" (7:2).'},
      {k: 'scripture', t: '"And the Word was made flesh, and dwelt among us" (John 1:14). The word for "dwelt" means to pitch a tent, the same idea as the booths.'},
      {k: 'scripture', t: 'Zechariah says that after the LORD\'s feet stand upon the mount of Olives and "the LORD shall be king over all the earth", the nations "shall even go up from year to year to worship the King, the LORD of hosts, and to keep the feast of tabernacles" (Zechariah 14:4, 9, 16). Read plainly, that is the kingdom Christ sets up at His return, when He reigns on the throne of David. And at the very end: "Behold, the tabernacle of God is with men, and he will dwell with them" (Revelation 21:3).'}]}
];

// Passover week, Exodus beside the Gospels. [day, exodus, gospels, gospel ref]
window.FE_OVERLAY = [
  ['About the 10th', 'Each household takes a lamb "without blemish" (Exodus 12:3, 5).', 'Jesus enters Jerusalem on a colt (John 12:1, 12–15): "six days before the passover" He was at Bethany, and the next day He rode in.', 'John 12:1–15'],
  ['11th–13th', 'The lamb is kept and watched "until the fourteenth day" (12:6).', 'Jesus teaches daily in the temple; priests, Pharisees, Herodians and Sadducees question Him and cannot trap Him: "no man was able to answer him a word" (Matthew 22:46).', 'Matthew 21–23'],
  ['14th', 'The lamb is killed "in the evening"; its blood marks the door; not a bone is broken (12:6–7, 46).', 'Jesus eats the Passover with His disciples, is betrayed, and is crucified; He dies about the ninth hour, and no bone is broken (Luke 22:15; Mark 15:34–37; John 19:36).', 'Luke 22; John 19'],
  ['15th', 'The feast of unleavened bread begins; Israel leaves Egypt "by night" (Deuteronomy 16:1).', 'His body lies in the tomb, sealed with a stone (Matthew 27:59–66).', 'Matthew 27:57–66'],
  ['The morrow after the sabbath', 'The sheaf of firstfruits is waved before the LORD (Leviticus 23:11).', '"Upon the first day of the week, very early in the morning" the tomb is empty: "He is not here, but is risen" (Luke 24:1, 6).', 'Luke 24:1–6']
];

// Feasts Jesus attended or is placed at in the Gospels
window.FE_GOSPELS = [
  ['Passover, age twelve', 'Luke 2:41–49', '"Wist ye not that I must be about my Father\'s business?"'],
  ['Passover', 'John 2:13–17', 'He drives the money changers out of the temple.'],
  ['"A feast of the Jews"', 'John 5:1–9', 'He heals the man at the pool of Bethesda.'],
  ['Passover "was nigh"', 'John 6:4–35', 'He feeds the five thousand and says, "I am the bread of life."'],
  ['Tabernacles', 'John 7:2–8:12', '"If any man thirst, let him come unto me, and drink"; "I am the light of the world."'],
  ['The feast of the dedication (not one of Leviticus 23)', 'John 10:22–30', '"My sheep hear my voice… and I give unto them eternal life."'],
  ['The last Passover', 'Luke 22:7–20', '"With desire I have desired to eat this passover with you before I suffer."']
];

// The Day of Atonement, step by step (Leviticus 16)
window.FE_ATONE = [
  ['He bathes and puts on linen', '16:4', 'Not his garments of glory and beauty, but plain white linen: "they are holy garments; therefore shall he wash his flesh in water, and so put them on."', 'fe_atonement'],
  ['A bullock for himself', '16:6, 11', 'Before he could make atonement for the people, the high priest needed atonement for his own sins. "Christ… needeth not daily, as those high priests, to offer up sacrifice, first for his own sins" (Hebrews 7:26–27).', 'fe_atonement'],
  ['A cloud of incense', '16:12–13', 'He takes coals from the altar and two handfuls of sweet incense behind the veil, "that the cloud of the incense may cover the mercy seat… that he die not."', 'fe_atonement'],
  ['Blood on the mercy seat', '16:14–16', 'He sprinkles the blood of the bullock, then of the LORD\'s goat, upon the mercy seat and before it seven times, "because of the uncleanness of the children of Israel."', 'veil'],
  ['The scapegoat', '16:20–22', '"Aaron shall lay both his hands upon the head of the live goat, and confess over him all the iniquities of the children of Israel… and shall send him away by the hand of a fit man into the wilderness."', 'fe_scapegoat'],
  ['Once a year, every year', '16:34', '"This shall be an everlasting statute unto you, to make an atonement for the children of Israel for all their sins once a year." Christ entered "once", by His own blood (Hebrews 9:12, 25–26).', 'veil']
];
