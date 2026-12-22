// Ingredient dictionary: canonical ids, English and Norwegian names, what people type,
// the shop section it belongs to, and whether it counts as a pantry staple.
// A staple is assumed to be in the kitchen and never counted as missing.

export const CATEGORIES = {
  produce: { en: "Fruit and veg", nb: "Frukt og grønt" },
  dairy: { en: "Dairy", nb: "Meieri" },
  meat: { en: "Meat", nb: "Kjøtt" },
  fish: { en: "Fish", nb: "Fisk" },
  pantry: { en: "Cupboard", nb: "Tørrvarer" },
  bakery: { en: "Bakery", nb: "Bakervarer" },
  frozen: { en: "Frozen", nb: "Frysevarer" },
  spices: { en: "Spices", nb: "Krydder" },
  other: { en: "Other", nb: "Annet" },
};

// [id, english, norwegian, category, staple, extra aliases]
const rows = [
  ["egg", "egg", "egg", "dairy", false, "eggs, free range eggs, høner"],
  ["milk", "milk", "melk", "dairy", false, "whole milk, semi skimmed milk, lettmelk, helmelk"],
  ["cream", "cream", "fløte", "dairy", false, "double cream, heavy cream, kremfløte, matfløte"],
  ["sour-cream", "sour cream", "rømme", "dairy", false, "creme fraiche, crème fraîche, seterrømme"],
  ["yoghurt", "yoghurt", "yoghurt", "dairy", false, "yogurt, greek yoghurt, gresk yoghurt"],
  ["butter", "butter", "smør", "dairy", false, "margarine, margarin"],
  ["cheese", "cheese", "ost", "dairy", false, "grated cheese, cheddar, norvegia, jarlsberg"],
  ["parmesan", "parmesan", "parmesan", "dairy", false, "pecorino, parmigiano"],
  ["feta", "feta", "feta", "dairy", false, "feta cheese, salatost"],
  ["mozzarella", "mozzarella", "mozzarella", "dairy", false, "buffalo mozzarella"],
  ["cottage-cheese", "cottage cheese", "cottage cheese", "dairy", false, "kesam"],
  ["onion", "onion", "løk", "produce", false, "onions, red onion, rødløk, kepaløk, shallot, sjalottløk"],
  ["spring-onion", "spring onion", "vårløk", "produce", false, "scallion, green onion, purre"],
  ["leek", "leek", "purre", "produce", false, "leeks"],
  ["garlic", "garlic", "hvitløk", "produce", false, "garlic cloves, hvitløksfedd"],
  ["ginger", "ginger", "ingefær", "produce", false, "fresh ginger, ingefærrot"],
  ["chili", "chili", "chili", "produce", false, "chilli, red chili, green chili, chilifrukt, jalapeno"],
  ["tomato", "tomato", "tomat", "produce", false, "tomatoes, cherry tomatoes, cherrytomater, plum tomatoes"],
  ["cucumber", "cucumber", "agurk", "produce", false, "agurker"],
  ["bell-pepper", "bell pepper", "paprika", "produce", false, "red pepper, green pepper, peppers, paprika frukt"],
  ["carrot", "carrot", "gulrot", "produce", false, "carrots, gulrøtter"],
  ["potato", "potato", "potet", "produce", false, "potatoes, poteter, new potatoes, mandelpotet"],
  ["sweet-potato", "sweet potato", "søtpotet", "produce", false, "sweet potatoes, søtpoteter"],
  ["broccoli", "broccoli", "brokkoli", "produce", false, "broccolini"],
  ["cauliflower", "cauliflower", "blomkål", "produce", false, "blomkålhode"],
  ["spinach", "spinach", "spinat", "produce", false, "baby spinach, fersk spinat, babyspinat"],
  ["kale", "kale", "grønnkål", "produce", false, "cavolo nero"],
  ["cabbage", "cabbage", "kål", "produce", false, "white cabbage, hvitkål, red cabbage, rødkål, savoy"],
  ["mushroom", "mushroom", "sjampinjong", "produce", false, "mushrooms, sopp, champignon, button mushrooms"],
  ["courgette", "courgette", "squash", "produce", false, "zucchini, zucchini squash"],
  ["aubergine", "aubergine", "aubergine", "produce", false, "eggplant"],
  ["pumpkin", "pumpkin", "gresskar", "produce", false, "butternut squash, butternut"],
  ["celery", "celery", "selleri", "produce", false, "celery sticks, stangselleri"],
  ["fennel", "fennel", "fennikel", "produce", false, "fennel bulb"],
  ["lemon", "lemon", "sitron", "produce", false, "lemons, sitroner, lemon juice"],
  ["lime", "lime", "lime", "produce", false, "limes"],
  ["avocado", "avocado", "avokado", "produce", false, "avocados"],
  ["apple", "apple", "eple", "produce", false, "apples, epler"],
  ["banana", "banana", "banan", "produce", false, "bananas, bananer"],
  ["orange", "orange", "appelsin", "produce", false, "oranges, appelsiner"],
  ["berries", "berries", "bær", "produce", false, "blueberries, blåbær, strawberries, jordbær, raspberries, bringebær"],
  ["peas", "fresh peas", "erter", "produce", false, "sugar snaps, sukkererter"],
  ["green-beans", "green beans", "bønner", "produce", false, "haricots verts, snittebønner"],
  ["asparagus", "asparagus", "asparges", "produce", false, "green asparagus"],
  ["radish", "radish", "reddik", "produce", false, "radishes"],
  ["corn", "sweetcorn", "mais", "produce", false, "corn on the cob, maisskiver"],
  ["parsley", "parsley", "persille", "produce", false, "flat leaf parsley, bladpersille"],
  ["basil", "basil", "basilikum", "produce", false, "fresh basil, fersk basilikum"],
  ["coriander", "coriander", "koriander", "produce", false, "cilantro, fersk koriander"],
  ["dill", "dill", "dill", "produce", false, "fresh dill, fersk dill"],
  ["mint", "mint", "mynte", "produce", false, "fresh mint"],
  ["thyme", "thyme", "timian", "produce", false, "fresh thyme, fersk timian"],
  ["rosemary", "rosemary", "rosmarin", "produce", false, "fresh rosemary"],
  ["minced-beef", "minced beef", "kjøttdeig", "meat", false, "ground beef, beef mince, mince, karbonadedeig, minced meat, kjøttdeig av storfe"],
  ["minced-pork", "minced pork", "svinekjøttdeig", "meat", false, "ground pork, pork mince"],
  ["chicken", "chicken", "kylling", "meat", false, "chicken breast, kyllingfilet, chicken thighs, kyllinglår, chicken fillet"],
  ["pork", "pork", "svin", "meat", false, "pork chops, koteletter, pork fillet, svinestek"],
  ["beef", "beef", "storfe", "meat", false, "steak, biff, beef strips, strimlet biff, entrecote"],
  ["lamb", "lamb", "lam", "meat", false, "lamb chops, lammekoteletter, lammelår"],
  ["bacon", "bacon", "bacon", "meat", false, "bacon strips, baconskiver, pancetta"],
  ["sausage", "sausage", "pølse", "meat", false, "sausages, pølser, chorizo, salami"],
  ["ham", "ham", "skinke", "meat", false, "cooked ham, kokt skinke, prosciutto, spekeskinke"],
  ["meatballs", "meatballs", "kjøttboller", "meat", false, "kjøttkaker, falafel"],
  ["salmon", "salmon", "laks", "fish", false, "salmon fillet, laksfilet, smoked salmon, røkelaks"],
  ["cod", "cod", "torsk", "fish", false, "cod fillet, torskefilet, skrei, pollock, sei"],
  ["tuna", "tuna", "tunfisk", "fish", false, "canned tuna, tunfisk på boks"],
  ["shrimp", "shrimp", "reker", "fish", false, "prawns, king prawns, scampi"],
  ["mackerel", "mackerel", "makrell", "fish", false, "smoked mackerel, røkt makrell"],
  ["rice", "rice", "ris", "pantry", false, "white rice, jasmine rice, basmati, jasminris, langkornet ris, sushi rice"],
  ["pasta", "pasta", "pasta", "pantry", false, "spaghetti, penne, fusilli, macaroni, makaroni, tagliatelle"],
  ["noodles", "noodles", "nudler", "pantry", false, "egg noodles, rice noodles, risnudler, ramen"],
  ["couscous", "couscous", "couscous", "pantry", false, "bulgur, quinoa"],
  ["oats", "oats", "havregryn", "pantry", false, "oatmeal, rolled oats, havregrøt"],
  ["flour", "flour", "mel", "pantry", false, "plain flour, wheat flour, hvetemel, all purpose flour"],
  ["bread", "bread", "brød", "bakery", false, "slices of bread, brødskiver, toast, loff, baguette"],
  ["tortilla", "tortilla", "tortilla", "bakery", false, "wraps, tortilla wraps, lefse, pita, pitabrød"],
  ["breadcrumbs", "breadcrumbs", "strøkavring", "pantry", false, "panko, griljermel"],
  ["canned-tomatoes", "canned tomatoes", "hermetiske tomater", "pantry", false, "tinned tomatoes, chopped tomatoes, passata, hakkede tomater, hakka tomater, knuste tomater, tomatpuré, tomato puree"],
  ["coconut-milk", "coconut milk", "kokosmelk", "pantry", false, "coconut cream, kokoskrem"],
  ["stock", "stock", "kraft", "pantry", false, "stock cube, bouillon, buljong, kyllingkraft, grønnsakskraft"],
  ["lentils", "lentils", "linser", "pantry", false, "red lentils, røde linser, green lentils"],
  ["chickpeas", "chickpeas", "kikerter", "pantry", false, "garbanzo beans, kikert"],
  ["beans", "beans", "bønner på boks", "pantry", false, "black beans, kidney beans, svarte bønner, cannellini, hvite bønner"],
  ["soy-sauce", "soy sauce", "soyasaus", "pantry", false, "soya sauce, tamari"],
  ["fish-sauce", "fish sauce", "fiskesaus", "pantry", false, "nam pla"],
  ["olive-oil", "olive oil", "olivenolje", "pantry", true, "oil, cooking oil, rapsolje, vegetabilsk olje"],
  ["vinegar", "vinegar", "eddik", "pantry", true, "balsamic, hvitvinseddik, apple cider vinegar"],
  ["honey", "honey", "honning", "pantry", true, "syrup, sirup, maple syrup, lønnesirup"],
  ["sugar", "sugar", "sukker", "pantry", true, "brown sugar, brunt sukker, icing sugar"],
  ["mustard", "mustard", "sennep", "pantry", true, "dijon, whole grain mustard"],
  ["mayonnaise", "mayonnaise", "majones", "pantry", false, "mayo, aioli"],
  ["ketchup", "ketchup", "ketchup", "pantry", true, "tomato ketchup"],
  ["peanut-butter", "peanut butter", "peanøttsmør", "pantry", false, "peanut butter smooth, crunchy"],
  ["nuts", "nuts", "nøtter", "pantry", false, "walnuts, valnøtter, cashews, cashewnøtter, hazelnuts, hasselnøtter, pine nuts, pinjekjerner"],
  ["almonds", "almonds", "mandler", "pantry", false, "flaked almonds, mandelspon"],
  ["raisins", "raisins", "rosiner", "pantry", false, "sultanas, dried apricots, aprikoser"],
  ["chocolate", "chocolate", "sjokolade", "pantry", false, "dark chocolate, mørk sjokolade, chocolate chips"],
  ["cocoa", "cocoa", "kakao", "pantry", false, "cocoa powder, kakaopulver"],
  ["vanilla", "vanilla", "vanilje", "pantry", true, "vanilla sugar, vaniljesukker, vanilla extract"],
  ["baking-powder", "baking powder", "bakepulver", "pantry", true, "baking soda, natron"],
  ["yeast", "yeast", "gjær", "pantry", false, "dry yeast, tørrgjær, fersk gjær"],
  ["salt", "salt", "salt", "spices", true, "sea salt, havsalt, flaksalt"],
  ["pepper", "pepper", "pepper", "spices", true, "black pepper, sort pepper, peppercorns"],
  ["paprika-spice", "paprika powder", "paprikapulver", "spices", true, "smoked paprika, røkt paprika"],
  ["cumin", "cumin", "spisskummen", "spices", true, "ground cumin, cummin"],
  ["coriander-spice", "ground coriander", "korianderfrø", "spices", true, "coriander seeds"],
  ["curry-powder", "curry powder", "karri", "spices", true, "curry paste, karripasta, garam masala"],
  ["turmeric", "turmeric", "gurkemeie", "spices", true, "gurkemeiepulver"],
  ["cinnamon", "cinnamon", "kanel", "spices", true, "ground cinnamon, kanelstang"],
  ["cardamom", "cardamom", "kardemomme", "spices", true, "ground cardamom"],
  ["chili-flakes", "chili flakes", "chiliflak", "spices", true, "red pepper flakes, cayenne, kajennepepper"],
  ["oregano", "oregano", "oregano", "spices", true, "dried oregano, tørket oregano"],
  ["bay-leaf", "bay leaf", "laurbærblad", "spices", true, "bay leaves, laurbær"],
  ["nutmeg", "nutmeg", "muskat", "spices", true, "ground nutmeg"],
  ["frozen-peas", "frozen peas", "frosne erter", "frozen", false, "petit pois, erter i fryser"],
  ["frozen-veg", "frozen vegetables", "grønnsaksblanding", "frozen", false, "mixed vegetables, wok mix, wokblanding"],
  ["frozen-berries", "frozen berries", "frosne bær", "frozen", false, "frozen blueberries, frosne blåbær"],
  ["ice-cream", "ice cream", "iskrem", "frozen", false, "vanilla ice cream, vaniljeis"],
  ["olives", "olives", "oliven", "pantry", false, "black olives, svarte oliven, green olives, grønne oliven"],
  ["water", "water", "vann", "other", true, "kaldt vann"],
];

export const INGREDIENTS = rows.map(([id, en, nb, cat, staple, aliases]) => ({
  id,
  en,
  nb,
  cat,
  staple: !!staple,
  aliases: String(aliases || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean),
}));

export const BY_ID = Object.fromEntries(INGREDIENTS.map((i) => [i.id, i]));

// Everything a person might type for one ingredient, lowercased.
const LOOKUP = (() => {
  const map = new Map();
  for (const ing of INGREDIENTS) {
    for (const key of [ing.en, ing.nb, ing.id.replace(/-/g, " "), ...ing.aliases]) {
      const k = normalise(key);
      if (k && !map.has(k)) map.set(k, ing.id);
    }
  }
  return map;
})();

export function normalise(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9æøå\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Singular-ish forms so "eggs", "tomatoes" and "gulrøtter" land on the same ingredient.
function variants(word) {
  const out = new Set([word]);
  const add = (s) => { if (s && s.length > 2) out.add(s); };
  if (word.endsWith("ies")) add(word.slice(0, -3) + "y");
  if (word.endsWith("oes")) add(word.slice(0, -2));
  if (word.endsWith("es")) add(word.slice(0, -2));
  if (word.endsWith("s")) add(word.slice(0, -1));
  if (word.endsWith("er")) add(word.slice(0, -2)), add(word.slice(0, -1));
  if (word.endsWith("ene")) add(word.slice(0, -3));
  if (word.endsWith("en")) add(word.slice(0, -2));
  return [...out];
}

// Match a free-text entry to a canonical ingredient, or null.
export function resolveIngredient(text) {
  const n = normalise(text);
  if (!n) return null;
  if (LOOKUP.has(n)) return LOOKUP.get(n);
  for (const v of variants(n)) if (LOOKUP.has(v)) return LOOKUP.get(v);
  // A typed phrase such as "2 eggs" or "500 g potatoes".
  const words = n.split(" ").filter((w) => !/^\d+([.,]\d+)?$/.test(w) && !UNITS.has(w));
  for (let i = words.length - 1; i >= 0; i--) {
    for (const v of variants(words[i])) if (LOOKUP.has(v)) return LOOKUP.get(v);
  }
  // Last resort: a multi-word alias whose words all appear in the phrase, in order.
  for (const [key, id] of LOOKUP) {
    if (!key.includes(" ")) continue;
    const parts = key.split(" ");
    let at = 0;
    let hits = 0;
    for (const part of parts) {
      const found = words.indexOf(part, at);
      if (found < 0) break;
      at = found + 1;
      hits += 1;
    }
    if (hits === parts.length) return id;
  }
  return null;
}

export const UNITS = new Set(["g", "kg", "dl", "l", "ml", "ss", "ts", "stk", "pcs", "piece", "pieces", "cloves", "fedd", "slices", "skiver", "can", "boks", "boks", "pkg", "pakke", "handful", "neve", "pinch", "klype"]);

export function label(id, lang) {
  const ing = BY_ID[id];
  if (!ing) return id;
  return lang === "nb" ? ing.nb : ing.en;
}
