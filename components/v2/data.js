// Version 2 hero stages: a big title word, an arch colour and a one-line hook per dish.
// Dish names, notes and prices come from data/menu.js (sample content).
export const stages = [
  { id: "tikka-masala", word: "TIKKA", color: "#b3261e", hook: "Butter first, questions later.", tag: "Tandoor · Mild", bits: ["tomato","coriander","butter","chilli","cashew"] },
  { id: "biryani", word: "BIRYANI", color: "#c84b28", hook: "Sealed, slow, worth the wait.", tag: "Dum-cooked · Saffron", bits: ["saffron","lemon","coriander","cardamom","chilli"] },
  { id: "palak", word: "PALAK", color: "#0e6b47", hook: "Green, creamy, quietly spiced.", tag: "Vegetarian · Garlic", bits: ["garlic","coriander","butter","chilli","cardamom"] },
  { id: "paneer-karahi", word: "KARAHI", color: "#c23a72", hook: "Loud, sizzling, straight off the pan.", tag: "Vegetarian · Peppers", bits: ["pepper","tomato","chilli","garlic","coriander"] },
  { id: "dal-tadka", word: "DAL", color: "#d98a1f", hook: "The tadka goes in at the last second.", tag: "Vegan · Smoked chilli", bits: ["chilli","garlic","lemon","cardamom","coriander"] },
  { id: "samosa", word: "SAMOSA", color: "#2f5d8a", hook: "Crisp, golden, gone in two bites.", tag: "Vegan · Street snack", bits: ["chilli","coriander","lemon","garlic","cardamom"] },
];

// Restaurants shown in "One kitchen, eight cities", each paired with a signature dish.
export const cityRows = [
  { id: "zurich", dish: "tikka-masala", color: "#b3261e", line: "Open seven days, lunch and dinner." },
  { id: "grindelwald", dish: "biryani", color: "#c84b28", line: "Warm plates under the Eiger." },
  { id: "zermatt", dish: "palak", color: "#0e6b47", line: "Dinner with the Matterhorn outside." },
  { id: "wengen", dish: "paneer-karahi", color: "#c23a72", line: "A car-free village and a full tandoor." },
];

export const buildIds = ["tikka-masala", "biryani", "palak", "paneer-karahi", "dal-tadka", "samosa"];
