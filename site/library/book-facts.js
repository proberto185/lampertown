// Lampertown Library: the "About this book" spread that opens before each book's stories.
// One entry per book (keyed by book number, counted from 0, like BOOKPAGES).
// Dates follow the same Ussher chronology as the shelf and the timeline.
//
// people: [id, name, role]. Each links into the hub: Follow a Life (#life-id) when the
//   person has a journey, otherwise their Family Tree (#tree-id).
// places: [map story id, short name, lon, lat, nudge x, nudge y]. The optional nudges (in page pixels) keep close pins apart. Each links to that story on the map (#story-id).
// map: the mini map picture and its edges in degrees [west, east, north, south]
//   (cropped from map/world.webp, which is drawn in straight lon/lat).
// happened: the timeline chapters (CHAPTERS ids) the book's events cover; written: the chapter it was written in.
window.BOOK_FACTS = {
  0: {
    idea: 'God made a good world. When sin broke it, He chose one family to bless every nation.',
    author: 'Moses', authorHref: '#life-moses',
    authorNote: 'Jewish and Christian tradition, and Jesus Himself, speak of these as the books of Moses (Luke 24:44).',
    where: 'In the wilderness',
    to: 'Israel, on the way to Canaan',
    covers: 'From Creation to the death of Joseph, about 2,370 years',
    purpose: 'To show a newly freed people where everything began: God the Maker of all things, how sin came into the world, and how God chose Abraham\'s family to carry His promise of a Saviour.',
    verse: 'In the beginning God created the heaven and the earth.',
    people: [
      ['adam', 'Adam', 'The first man'], ['eve', 'Eve', 'Mother of all living'],
      ['noah', 'Noah', 'Built the ark'], ['abraham', 'Abraham', 'Father of the faithful'],
      ['sarah', 'Sarah', 'Mother of the promised son'], ['isaac', 'Isaac', 'The son of promise'],
      ['rebekah', 'Rebekah', "Isaac's wife"], ['jacob', 'Jacob', 'Renamed Israel'],
      ['rachel', 'Rachel', "Joseph's mother"], ['joseph', 'Joseph', 'Sold as a slave; ruled Egypt']
    ],
    places: [
      ['eden', 'Eden', 46.7, 31.0, 5, 0], ['ararat', 'Mountains of Ararat', 44.3, 39.7],
      ['babel', 'Babel, in Shinar', 44.42, 32.54], ['ur', 'Ur of the Chaldees', 46.1, 30.96, -6, 0],
      ['lib-0-5', 'Mount Moriah', 35.235, 31.778, 0, 5], ['bethel', 'Bethel', 35.22, 31.93, 0, -6],
      ['joseph', 'Egypt', 31.25, 30.1]
    ],
    map: { img: 'bkmap0', w: 21.2, e: 50.0, n: 41.2, s: 28.6 },
    happened: ['fathers', 'flood', 'abraham', 'jacob', 'twelve'], written: 'wilderness'
  },
  1: {
    idea: 'God hears His people cry out, sets them free, and comes to live among them.',
    author: 'Moses', authorHref: '#life-moses',
    authorNote: 'The book itself says Moses wrote down the words of the LORD (Exodus 24:4).',
    where: 'At Mount Sinai',
    to: 'Israel, the people God had just set free',
    covers: "From Moses' birth to the tabernacle, about 80 years",
    purpose: 'So Israel would always remember how God rescued them from Egypt, made His covenant with them at Sinai, gave them His law, and showed them how to worship Him, and would know that He is the LORD.',
    verse: 'And when I see the blood, I will pass over you.',
    people: [
      ['moses', 'Moses', 'Led Israel out of Egypt'], ['aaron', 'Aaron', 'The first high priest'],
      ['miriam', 'Miriam', 'Sang at the sea'], ['jochebed', 'Jochebed', "Moses' mother"],
      ['pharaoh', 'Pharaoh', 'Would not let Israel go'], ['jethro', 'Jethro', "Moses' father-in-law"],
      ['zipporah', 'Zipporah', "Moses' wife"], ['joshua', 'Joshua', "Moses' young helper"]
    ],
    places: [
      ['passover', 'Goshen, by the Nile', 31.8, 30.75],
      ['redsea', 'The Red Sea', 32.55, 29.75], ['ex-manna', 'Wilderness of Sin', 33.3, 28.9],
      ['sinai', 'Mount Sinai (Horeb)', 33.97, 28.54]
    ],
    map: { img: 'bkmap1', w: 27.886, e: 37.714, n: 31.9, s: 27.6 },
    happened: ['exodus', 'wilderness'], written: 'wilderness'
  }
};
