// ─── PRODUCT CATALOG ────────────────────────────────────────────────────
// For each product give EITHER:
//   asin:  "B0XXXXXXXX"  → links straight to that product page (best conversion)
//   query: "search text" → links to an Amazon search for it (works out of the box)
// Image: `cat` picks a photo; zoom/x/y crop it. Replace with your own `image` URL if you like.
window.PRODUCTS = [
  { id: "p1", name: "Noise-Cancelling Headphones", cat: "tech", query: "noise cancelling over ear wireless headphones",
    blurb: "All-day comfort, deep bass and a quiet commute.", badge: "Editor's pick", img: { zoom: 2, x: 28, y: 55 } },
  { id: "p2", name: "Smart Speaker", cat: "tech", query: "smart speaker with voice assistant",
    blurb: "Room-filling sound, music and home control by voice.", img: { zoom: 2.4, x: 88, y: 62 } },
  { id: "p3", name: "Wireless Earbuds", cat: "tech", query: "wireless earbuds bluetooth",
    blurb: "Pocketable audio for the gym, flights and calls.", img: { zoom: 3.2, x: 22, y: 65 } },

  { id: "p4", name: "Ceramic Bud Vase", cat: "home", query: "ceramic vase minimalist",
    blurb: "A quiet statement piece for dried stems and shelves.", img: { zoom: 2.3, x: 25, y: 60 } },
  { id: "p5", name: "Soy Wax Candle", cat: "home", query: "soy wax candle ceramic jar",
    blurb: "Slow, clean burn in a hand-glazed style vessel.", badge: "Gift idea", img: { zoom: 3, x: 42, y: 70 } },
  { id: "p6", name: "Woven Throw Blanket", cat: "home", query: "boho woven throw blanket fringe",
    blurb: "Chunky texture for the sofa. Soft, warm, washable.", img: { zoom: 2.2, x: 85, y: 75 } },

  { id: "p7", name: "Espresso Machine", cat: "kitchen", query: "espresso machine with milk frother",
    blurb: "Café-style shots at home without the café prices.", badge: "Best seller", img: { zoom: 2.2, x: 20, y: 45 } },
  { id: "p8", name: "Copper Frying Pan", cat: "kitchen", query: "copper tri-ply frying pan",
    blurb: "Fast, even heat that looks great on the hook.", img: { zoom: 2.4, x: 62, y: 40 } },
  { id: "p9", name: "Walnut Cutting Board", cat: "kitchen", query: "walnut wood cutting board with handle",
    blurb: "Knife-friendly end grain that doubles as a serving board.", img: { zoom: 2.4, x: 70, y: 85 } },
  { id: "p10", name: "Wooden Pepper Mill", cat: "kitchen", query: "wooden pepper mill grinder",
    blurb: "Adjustable ceramic grind for fresh pepper every time.", img: { zoom: 4, x: 83, y: 68 } },

  { id: "p11", name: "Non-Slip Yoga Mat", cat: "fitness", query: "non slip yoga mat with carry strap",
    blurb: "Grippy, cushioned and light enough to carry anywhere.", badge: "Editor's pick", img: { zoom: 2, x: 22, y: 65 } },
  { id: "p12", name: "Neoprene Dumbbells", cat: "fitness", query: "neoprene dumbbell set",
    blurb: "Compact home-gym weights with a comfortable grip.", img: { zoom: 2.6, x: 55, y: 85 } },
  { id: "p13", name: "Insulated Water Bottle", cat: "fitness", query: "insulated stainless steel water bottle 32 oz",
    blurb: "Ice-cold for 24 hours, hot for 12. Leak-proof lid.", img: { zoom: 3, x: 88, y: 48 } },
];

window.CATEGORIES = [
  { id: "tech", label: "Tech & Audio" },
  { id: "home", label: "Home" },
  { id: "kitchen", label: "Kitchen" },
  { id: "fitness", label: "Fitness" },
];
