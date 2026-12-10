// Restaurant details and brand copy come from goldenindia-wp.creatoro.in.
// Dish names, descriptions, drinks and all prices are SAMPLE content. Replace before launch.

const mains = "Starters & Mains";
const sides = "Sides & Drinks";
export const groups = [mains, sides];

export const dishes = [
  {
    id: "tikka-masala",
    name: "Tikka masala,",
    accent: "from the tandoor",
    note: "Charred tandoor pieces folded into a slow tomato gravy, finished with fresh coriander.",
    price: 32,
    group: mains,
    tint: "#33160c",
    image: "/dishes/tikka-masala.png",
    ingredients: ["Tomato", "Coriander", "Chilli"],
  },
  {
    id: "biryani",
    name: "Saffron biryani,",
    accent: "lemon and herbs",
    note: "Long-grain basmati cooked with saffron and whole spice, served with lemon and cucumber.",
    price: 29,
    group: mains,
    tint: "#33220b",
    image: "/dishes/biryani.png",
    ingredients: ["Saffron", "Lemon", "Tomato"],
  },
  {
    id: "palak",
    name: "Palak,",
    accent: "swirled cream",
    note: "Young spinach cooked down with garlic and cumin, with a ribbon of cream.",
    price: 27,
    group: mains,
    tint: "#1d2110",
    image: "/dishes/palak.png",
    ingredients: ["Garlic"],
  },
  {
    id: "paneer-karahi",
    name: "Paneer karahi,",
    accent: "sweet peppers",
    note: "Fresh paneer tossed in the pan with peppers, onion and ginger.",
    price: 28,
    group: mains,
    tint: "#35190b",
    image: "/dishes/paneer-karahi.png",
    ingredients: ["Tomato", "Chilli"],
  },
  {
    id: "dal-tadka",
    name: "Dal tadka,",
    accent: "smoked chilli",
    note: "Yellow lentils finished at the table with a hot tempering of cumin, garlic and red chilli.",
    price: 24,
    group: mains,
    tint: "#2e2009",
    image: "/dishes/dal-tadka.png",
    ingredients: ["Chilli", "Garlic", "Coriander"],
  },
  {
    id: "samosa",
    name: "Garden samosa,",
    accent: "crisp leaves",
    note: "Crisp pastry filled with potato and peas, on a bed of lettuce and tomato.",
    price: 14,
    group: mains,
    tint: "#14221f",
    image: "/dishes/samosa.png",
    ingredients: ["Tomato"],
  },
  {
    id: "kofta-curry",
    name: "Kofta curry,",
    accent: "red onion",
    note: "Golden vegetable dumplings simmered in a spiced onion and tomato sauce.",
    price: 28,
    group: mains,
    tint: "#35150c",
    image: "/dishes/kofta-curry.png",
    ingredients: ["Tomato", "Chilli", "Coriander"],
  },
  {
    id: "sev-chaat",
    name: "Sev chaat,",
    accent: "tamarind",
    note: "Crisp sev heaped over chutneys and yoghurt. Sweet, sour and loud.",
    price: 16,
    group: mains,
    tint: "#10222a",
    image: "/dishes/sev-chaat.png",
    ingredients: ["Coriander", "Tomato", "Chilli"],
  },
  {
    id: "jeera-rice",
    name: "Jeera rice",
    accent: "",
    note: "Basmati with toasted cumin.",
    price: 8,
    group: sides,
    tint: "#241a12",
    image: "/dishes/jeera-rice.png",
    ingredients: ["Coriander"],
  },
  {
    id: "samosa-platter",
    name: "Samosa platter",
    accent: "",
    note: "Samosas for the table with peppers and onion.",
    price: 19,
    group: sides,
    tint: "#33200c",
    image: "/dishes/samosa-platter.png",
    ingredients: ["Chilli", "Coriander"],
  },
  {
    id: "gulab",
    name: "Gulab jamun",
    accent: "",
    note: "A warm milk dumpling in cardamom syrup.",
    price: 10,
    group: sides,
    tint: "#2f120d",
    image: "/dishes/gulab.png",
    ingredients: ["Saffron"],
  },
  {
    id: "mango-lassi",
    name: "Mango lassi",
    accent: "",
    note: "Thick yoghurt and ripe mango.",
    price: 7,
    group: sides,
    tint: "#33220a",
    image: "/dishes/mango-lassi.jpg",
    ingredients: ["Saffron"],
    photo: true,
    crop: { objectPosition: "50% 100%", transformOrigin: "45% 54%", transform: "scale(2.2)" },
  },
  {
    id: "mint-lemonade",
    name: "Mint lemonade",
    accent: "",
    note: "Pressed lemon, crushed mint, a pinch of black salt.",
    price: 7,
    group: sides,
    tint: "#1b2410",
    image: "/dishes/mint-lemonade.jpg",
    ingredients: ["Lemon"],
    photo: true,
  },
  {
    id: "pom-cooler",
    name: "Pomegranate cooler",
    accent: "",
    note: "Pomegranate, soda and rose. No alcohol.",
    price: 8,
    group: sides,
    tint: "#300f18",
    image: "/dishes/pom-cooler.jpg",
    ingredients: ["Lemon"],
    photo: true,
  },
];

export const heroIds = ["tikka-masala", "biryani", "palak", "paneer-karahi", "dal-tadka", "samosa", "kofta-curry", "sev-chaat"];

export const dishById = (id) => dishes.find((d) => d.id === id);
export const fullName = (d) => (d.accent ? `${d.name} ${d.accent}` : d.name);

export const ingredients = [
  { name: "Tomato", sub: "Slow gravies", color: "#c9402f" },
  { name: "Coriander", sub: "Cut fresh", color: "#4f8a3a" },
  { name: "Chilli", sub: "Heat", color: "#a82418" },
  { name: "Saffron", sub: "Rice and syrup", color: "#e39a1f" },
  { name: "Lemon", sub: "Brightness", color: "#e8cc3a" },
  { name: "Garlic", sub: "The tempering", color: "#d9c9a3" },
];

export const drinks = [
  { name: "Sula Sauvignon Blanc", origin: "Nashik · white", pair: "sev-chaat", glass: 9, bottle: 48 },
  { name: "Grover Zampa Rosé", origin: "Karnataka · rosé", pair: "paneer-karahi", glass: 9, bottle: 46 },
  { name: "Sula Shiraz", origin: "Nashik · red", pair: "biryani", glass: 10, bottle: 52 },
  { name: "Fratelli Sette", origin: "Akluj · red", pair: "tikka-masala", glass: 14, bottle: 78 },
];

export const ORDER_URL = "https://order.goldenindia.ch/";
export const BOOKING_URL = "https://order.goldenindia.ch/booktable/all-location";
export const GIFT_URL = "https://order.goldenindia.ch/GiftCard";
export const SITE = "https://goldenindia-wp.creatoro.in";

export const restaurants = [
  { id: "zurich", city: "Zürich", address: "Schaffhauserstrasse 410, 8050 Zürich", phone: "+41 44 363 93 93" },
  { id: "wengen", city: "Wengen", address: "Wengiboden 1403, 3823 Wengen", phone: "+41 33 855 58 55" },
  { id: "leukerbad", city: "Leukerbad", address: "Troggaessi 3, 3954 Leukerbad", phone: "+41 27 30 35 555" },
  { id: "grindelwald", city: "Grindelwald", address: "Dorfstrasse 193, 3818 Grindelwald", phone: "+41 33 853 55 55" },
  { id: "zermatt", city: "Zermatt", address: "Bahnhofplatz 2, 3920 Zermatt", phone: "+41 27 458 55 55" },
  { id: "sursee", city: "Sursee", address: "Zeughausstrasse 37, 6210 Sursee", phone: "+41 41 422 42 55" },
  { id: "lausanne", city: "Lausanne", address: "Av. du Tribunal-Fédéral 1, 1005 Lausanne", phone: "+41 21 312 11 55" },
  { id: "fribourg", city: "Fribourg", address: "Rue de Lausanne 81, 1700 Fribourg", phone: "+41 26 303 79 25" },
];

// Copy taken from the live site (goldenindia-wp.creatoro.in). All eight restaurants share these hours.
export const HOURS = { days: "Monday to Sunday", lunch: "11:45 – 14:15", dinner: "17:30 – 22:00" };
export const copy = {
  heroTitle: "Golden flavours, Indian essence",
  welcome: "Welcome to a culinary journey through the vibrant flavours of India. Golden India is thoughtfully designed to take diners on a rich and immersive sensory experience.",
  legacy: [
    "At Golden India, we bring the authentic taste of India to the breathtaking Swiss Alps. Since our beginning, our mission has been simple: serve traditional Indian flavours with a modern touch, crafted from the freshest ingredients and a passion for excellence.",
    "From fragrant curries and sizzling tandoori to rich biryanis and freshly baked naan, every dish is made to honour India's rich culinary heritage while catering to the tastes of our diverse guests. At Golden India, it's more than just food: it's about creating memories, sharing culture, and offering a true taste of India in the heart of the Alps.",
  ],
  restaurantsTitle: "Serving tradition across cities",
  restaurantsText: "Explore our branches and enjoy the Golden Experience.",
  tradition: "At Golden India, we bring centuries of Indian culinary heritage to the Swiss Alps, combining authentic recipes, local ingredients, and a modern dining experience designed for every moment.",
  specialMenus: "Indulge in a curated culinary journey with our exclusive special menus, thoughtfully crafted to celebrate the rich heritage and vibrant flavours of Indian cuisine. Each dish is prepared using authentic spices, fresh ingredients, and time-honoured techniques to deliver a truly memorable dining experience.",
  cateringHome: "From intimate gatherings to grand celebrations, savour authentic Indian flavours crafted to make every event unforgettable.",
  contactTitle: "We'd love to hear from you",
  contactText: "Got a question for the team? Maybe you'd like to make a suggestion? Or just get in touch to say hello.",
  specialMenu: "From festive celebrations to quiet dinners, our special menu brings exclusive creations made with care, tradition, and a hint of surprise.",
  catering: "Whether it's a corporate gathering, a wedding celebration, or a private soirée, our catering team curates an unforgettable culinary journey. From custom-designed menus to live food stations, we bring the essence of India, beautifully plated and flawlessly served.",
};
export const occasions = [
  ["Weddings & Engagements", "Celebrate love with a royal Indian feast."],
  ["Corporate Events", "Professional menus that impress."],
  ["Festive Celebrations", "Traditional flavours for joyous moments."],
  ["Private Gatherings", "Intimate setups for close circles."],
];

export const slots = ["11:45", "12:30", "13:15", "17:30", "18:30", "19:30", "20:30"];
