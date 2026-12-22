import { AnnaAppRuntime } from "/static/anna-apps/_sdk/latest/index.js";
import { INGREDIENTS, BY_ID, CATEGORIES, resolveIngredient, label, normalise } from "./data/ingredients.js";
import { RECIPES, TAGS } from "./data/recipes.js";

const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };

/* ------------------------------------------------------------------ text */

const S = {
  en: {
    app: "Fridge Chef",
    tabPantry: "Pantry", tabCook: "Cook", tabShopping: "Shopping", tabMore: "More",
    pantryTitle: "What is in the kitchen",
    pantryIntro: "Add what you have. Everything here works without the model, and nothing on this screen spends credits.",
    addPh: "Add an ingredient: eggs, milk, potatoes", qty: "Amount", unit: "Unit", bestBefore: "Best before",
    add: "Add", empty: "Nothing in the pantry yet. Add a few things, then open Cook.",
    useSoon: "Use soon", expired: "Past its date", remove: "Remove", used: "Used it",
    items: "items", item: "item",
    cookTitle: "What you can cook",
    diet: "Diet", anyDiet: "Any", maxTime: "Max time", anyTime: "Any time", servings: "Servings",
    canCookNow: "You have everything", missingOne: "1 missing", missingMany: "missing",
    have: "You have", missing: "To buy", steps: "Method", subs: "Swaps", back: "Back",
    open: "Open recipe", save: "Save", saved: "Saved", removeFav: "Remove",
    addMissing: "Add the missing to the shopping list", added: "Added to the shopping list",
    noMatches: "No dish fits yet. Add a few more ingredients, or widen the time or diet filter.",
    cookHint: "Sorted by what you can cook now, then by what needs using up first.",
    shoppingTitle: "Shopping list", shoppingEmpty: "Nothing on the list. Open a recipe and add what is missing.",
    clearDone: "Clear ticked", copy: "Copy list", copied: "Copied", copyFail: "Copy did not work here. Select the text and copy it yourself.",
    ticked: "ticked", shopCount: "{left} of {total} left",
    moreTitle: "AI, when you want it",
    moreIntro: "The pantry, matching, scaling and shopping list never use credits. These three actions do, and each one says how much before it runs.",
    photoTitle: "Read a photo of the fridge",
    photoHelp: "Takes a photo of a shelf, a fridge or a cupboard and adds what it sees to your pantry. You confirm the list before anything is added.",
    photoPick: "Choose a photo", photoRead: "Read the photo",
    inventTitle: "Invent a dish from what I have",
    inventHelp: "Writes one dinner from your pantry, with steps and a shopping list for anything missing.",
    inventRun: "Invent a dish",
    adaptTitle: "Adapt a saved recipe",
    adaptHelp: "Takes a saved recipe and rewrites it dairy-free, vegan or without an oven.",
    adaptRun: "Adapt the saved recipe",
    estimate: "About {n} credits", confirm: "This will use about {n} credits. Continue?", continue: "Continue", cancel: "Cancel",
    spent: "That used {n} credits.", spentUnknown: "Done.", working: "Working", stopWaiting: "Stop waiting",
    stopped: "Stopped waiting. The request may still finish and cost credits.",
    err: "That did not work. Try again in a moment.", quota: "You are out of credits for now. Everything in the pantry and the shopping list still works.",
    noPhoto: "Choose a photo first.", found: "This is what I see. Untick anything that is wrong.",
    addFound: "Add these to the pantry", nothingFound: "No food in that photo. Try a closer one.",
    savedTitle: "Saved recipes",
    noSaved: "No saved recipes yet. Open a recipe and press Save.",
    offline: "Running without the host: the pantry and shopping list are kept in this window only.",
    disclaimer: "Check for allergens and cook meat, fish and eggs thoroughly. AI suggestions can be wrong. Use your own judgment on food safety.",
    localOnly: "Local, no credits", needPantry: "Add something to the pantry first.",
  },
  nb: {
    app: "Kjøleskapskokken",
    tabPantry: "Lager", tabCook: "Lag mat", tabShopping: "Handle", tabMore: "Mer",
    pantryTitle: "Hva du har i kjøkkenet",
    pantryIntro: "Legg inn det du har. Alt her virker uten modellen, og ingenting på denne skjermen bruker kreditter.",
    addPh: "Legg til en ingrediens: egg, melk, poteter", qty: "Mengde", unit: "Enhet", bestBefore: "Holdbar til",
    add: "Legg til", empty: "Ingenting i kjøleskapet ennå. Legg inn noen varer, og åpne Lag mat.",
    useSoon: "Bruk snart", expired: "Utgått", remove: "Fjern", used: "Brukt opp",
    items: "varer", item: "vare",
    cookTitle: "Det du kan lage",
    diet: "Kosthold", anyDiet: "Alt", maxTime: "Maks tid", anyTime: "Ingen grense", servings: "Porsjoner",
    canCookNow: "Du har alt", missingOne: "1 mangler", missingMany: "mangler",
    have: "Du har", missing: "Må kjøpes", steps: "Fremgangsmåte", subs: "Erstatninger", back: "Tilbake",
    open: "Åpne oppskrift", save: "Lagre", saved: "Lagret", removeFav: "Fjern",
    addMissing: "Legg det som mangler i handlelisten", added: "Lagt i handlelisten",
    noMatches: "Ingen rett passer ennå. Legg inn flere varer, eller utvid tid eller kosthold.",
    cookHint: "Sortert etter det du kan lage nå, deretter etter det som må brukes først.",
    shoppingTitle: "Handleliste", shoppingEmpty: "Listen er tom. Åpne en oppskrift og legg til det som mangler.",
    clearDone: "Fjern avkrysset", copy: "Kopier listen", copied: "Kopiert", copyFail: "Kopiering virket ikke her. Merk teksten og kopier selv.",
    ticked: "avkrysset", shopCount: "{left} av {total} igjen",
    moreTitle: "KI, når du vil",
    moreIntro: "Kjøleskap, matching, skalering og handleliste bruker aldri kreditter. Disse tre handlingene gjør det, og hver av dem sier hvor mye før den kjører.",
    photoTitle: "Les av et bilde av kjøleskapet",
    photoHelp: "Tar et bilde av en hylle, et kjøleskap eller et skap og legger det den ser inn i kjøleskapet ditt. Du bekrefter listen før noe legges til.",
    photoPick: "Velg et bilde", photoRead: "Les bildet",
    inventTitle: "Finn på en rett av det jeg har",
    inventHelp: "Skriver en middag fra kjøleskapet ditt, med fremgangsmåte og handleliste for det som mangler.",
    inventRun: "Finn på en rett",
    adaptTitle: "Tilpass en lagret oppskrift",
    adaptHelp: "Tar en lagret oppskrift og skriver den om til melkefri, vegansk eller uten stekeovn.",
    adaptRun: "Tilpass den lagrede oppskriften",
    estimate: "Cirka {n} kreditter", confirm: "Dette bruker cirka {n} kreditter. Fortsette?", continue: "Fortsett", cancel: "Avbryt",
    spent: "Det brukte {n} kreditter.", spentUnknown: "Ferdig.", working: "Jobber", stopWaiting: "Slutt å vente",
    stopped: "Sluttet å vente. Forespørselen kan fortsatt bli fullført og koste kreditter.",
    err: "Det virket ikke. Prøv igjen om litt.", quota: "Du har ikke flere kreditter nå. Kjøleskapet og handlelisten virker fortsatt.",
    noPhoto: "Velg et bilde først.", found: "Dette ser jeg. Fjern haken på det som er feil.",
    addFound: "Legg disse i kjøleskapet", nothingFound: "Ingen mat i bildet. Prøv et nærmere bilde.",
    savedTitle: "Lagrede oppskrifter",
    noSaved: "Ingen lagrede oppskrifter ennå. Åpne en oppskrift og trykk Lagre.",
    offline: "Kjører uten vert: kjøleskap og handleliste holdes bare i dette vinduet.",
    disclaimer: "Sjekk for allergener og stek kjøtt, fisk og egg grundig. KI kan ta feil. Bruk eget skjønn om matsikkerhet.",
    localOnly: "Lokalt, ingen kreditter", needPantry: "Legg inn noe i kjøleskapet først.",
  },
};

const UNITS = [
  ["g", "g", "g"], ["kg", "kg", "kg"], ["dl", "dl", "dl"], ["l", "l", "l"], ["ml", "ml", "ml"],
  ["ss", "tbsp", "ss"], ["ts", "tsp", "ts"], ["stk", "pcs", "stk"], ["skiver", "slices", "skiver"],
  ["boks", "can", "boks"], ["neve", "handful", "neve"], ["klype", "pinch", "klype"], ["pkg", "pack", "pakke"],
];

/* ------------------------------------------------------------------ state */

let anna = null;
let lang = "en";
let view = "pantry";
let pantry = [];
let shopping = [];
let saved = [];
let filters = { diet: "", maxMin: 0, serves: 2 };
let current = null;       // { recipe, serves }
let aiPhoto = null;       // { data, mime }
let aiFound = null;       // candidate ingredients from the photo
let busyTimer = null;
let stopRequested = false;

const t = (k, vars) => {
  const s = (S[lang] && S[lang][k]) || S.en[k] || k;
  return vars ? s.replace(/\{(\w+)\}/g, (_, v) => (vars[v] ?? "")) : s;
};
const unitLabel = (u) => { const row = UNITS.find((x) => x[0] === u); return row ? (lang === "nb" ? row[2] : row[1]) : u; };
const unitText = (u) => (u === "stk" || u === "pcs" ? "" : unitLabel(u));
const fmtDate = (iso) => {
  const d = new Date(iso + "T12:00:00");
  if (isNaN(d)) return iso;
  try { return d.toLocaleDateString(lang === "nb" ? "nb-NO" : "en-GB", { day: "numeric", month: "short" }); } catch { return iso; }
};
const qtyText = (qty, unit) => {
  const q = fmtQty(qty, unit);
  if (!q) return "";
  const u = unitText(unit);
  return u ? `${q} ${u}` : `×${q}`;
};
const esc = (s) => String(s ?? "");

/* --------------------------------------------------------------- storage */

async function load(key, fallback) {
  if (!anna) return fallback;
  try { const r = await anna.storage.get({ key: "fridge-chef:" + key }); return r && r.value !== undefined && r.value !== null ? r.value : fallback; }
  catch { return fallback; }
}
async function save(key, value) {
  if (!anna) return;
  try { await anna.storage.set({ key: "fridge-chef:" + key, value }); } catch { /* the window keeps working without persistence */ }
}
const persistAll = () => Promise.all([save("pantry", pantry), save("shopping", shopping), save("saved", saved), save("filters", filters), save("lang", lang)]);

/* ----------------------------------------------------------------- utils */

function daysUntil(dateStr) {
  if (!dateStr) return null;
  const then = new Date(dateStr + "T12:00:00");
  if (isNaN(then)) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  return Math.round((then - today) / 86400000);
}

function fmtQty(qty, unit) {
  if (qty === undefined || qty === null || qty === "" || isNaN(Number(qty))) return "";
  let q = Number(qty);
  if (unit === "g" || unit === "ml") q = q >= 100 ? Math.round(q / 10) * 10 : Math.round(q);
  else if (unit === "kg" || unit === "l") q = Math.round(q * 100) / 100;
  else q = Math.round(q * 2) / 2;
  return String(q).replace(".", lang === "nb" ? "," : ".");
}

function scaleQty(qty, recipeServes, wantedServes) {
  const n = Number(qty);
  if (!isFinite(n)) return qty;
  return (n * wantedServes) / (recipeServes || 2);
}

/* --------------------------------------------------------------- matcher */

function pantryIds() { return new Set(pantry.map((p) => p.id)); }

function urgencyOf(ids) {
  let urgent = 0;
  for (const p of pantry) {
    if (!ids.has(p.id)) continue;
    const d = daysUntil(p.best_before);
    if (d !== null && d <= 3) urgent += 1;
  }
  return urgent;
}

function match(recipe) {
  const have = [], missing = [];
  for (const [id, qty, unit] of recipe.ing) {
    const ing = BY_ID[id];
    if (!ing) continue;
    if (ing.staple || pantryIds().has(id)) have.push({ id, qty, unit });
    else missing.push({ id, qty, unit });
  }
  return { have, missing };
}

function ranked() {
  const out = [];
  for (const r of RECIPES) {
    if (filters.diet && !r.tags.includes(filters.diet)) continue;
    if (filters.maxMin && r.min > filters.maxMin) continue;
    const { have, missing } = match(r);
    if (!have.length) continue;
    out.push({ recipe: r, have, missing, urgent: urgencyOf(new Set(have.map((h) => h.id))) });
  }
  out.sort((a, b) =>
    a.missing.length - b.missing.length ||
    b.urgent - a.urgent ||
    a.recipe.min - b.recipe.min ||
    a.recipe[lang] .localeCompare(b.recipe[lang]));
  return out;
}

/* -------------------------------------------------------------- shopping */

function addMissingToShopping(recipe, serves) {
  let added = 0;
  for (const [id, qty, unit] of recipe.ing) {
    const ing = BY_ID[id];
    if (!ing || ing.staple) continue;
    if (pantryIds().has(id)) continue;
    const q = scaleQty(qty, recipe.serves, serves);
    const same = shopping.find((s) => s.id === id && s.unit === unit && !s.done);
    if (same) { same.qty = Number(same.qty || 0) + Number(q || 0); }
    else shopping.push({ id, unit, qty: Number(q) || 0, done: false });
    added += 1;
  }
  save("shopping", shopping);
  return added;
}

function shoppingText() {
  const byCat = new Map();
  for (const item of shopping) {
    const ing = BY_ID[item.id];
    const cat = ing ? ing.cat : "other";
    if (!byCat.has(cat)) byCat.set(cat, []);
    byCat.get(cat).push(item);
  }
  const lines = [];
  for (const [cat, items] of byCat) {
    lines.push((CATEGORIES[cat] || CATEGORIES.other)[lang] || cat);
    for (const item of items) {
      const q = fmtQty(item.qty, item.unit);
      lines.push(`- ${item.done ? "[x]" : "[ ]"} ${q ? qtyText(item.qty, item.unit) + " " : ""}${label(item.id, lang)}`);
    }
    lines.push("");
  }
  return lines.join("\n").trim();
}

/* ------------------------------------------------------------- rendering */

function setTab(name) {
  view = name;
  status("");
  document.querySelectorAll("#tabs button").forEach((b) => {
    const on = b.dataset.tab === name;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
  for (const v of ["pantry", "cook", "shopping", "more", "recipe"]) {
    const node = $("view-" + v);
    if (node) node.hidden = v !== view;
  }
  if (name === "pantry") renderPantry();
  if (name === "cook") renderCook();
  if (name === "shopping") renderShopping();
  if (name === "more") renderMore();
  window.scrollTo(0, 0);
}

function status(msg, isError) {
  const node = $("status");
  node.textContent = msg || "";
  node.classList.toggle("error", !!isError);
}

function renderPantry() {
  const list = $("pantryList");
  list.innerHTML = "";
  const sorted = [...pantry].sort((a, b) => {
    const da = daysUntil(a.best_before), db = daysUntil(b.best_before);
    if (da !== null && db !== null && da !== db) return da - db;
    if (da !== null && db === null) return -1;
    if (da === null && db !== null) return 1;
    return label(a.id, lang).localeCompare(label(b.id, lang));
  });
  $("pantryCount").textContent = `${sorted.length} ${sorted.length === 1 ? t("item") : t("items")}`;
  if (!sorted.length) { list.appendChild(el("p", "empty", t("empty", { n: RECIPES.length }))); return; }
  for (const item of sorted) {
    const ing = BY_ID[item.id];
    const row = el("div", "item");
    const d = daysUntil(item.best_before);
    if (d !== null && d < 0) row.classList.add("expired");
    else if (d !== null && d <= 2) row.classList.add("soon");

    const main = el("div", "item-main");
    main.appendChild(el("span", "item-name", label(item.id, lang)));
    const meta = [];
    if (item.qty) meta.push(qtyText(item.qty, item.unit));
    if (ing && ing.cat) meta.push((CATEGORIES[ing.cat] || CATEGORIES.other)[lang]);
    if (meta.length) main.appendChild(el("span", "item-meta", meta.join(" · ")));
    if (d !== null) {
      const badge = el("span", "badge " + (d < 0 ? "bad" : d <= 2 ? "warn" : ""), d < 0 ? t("expired") : d <= 2 ? t("useSoon") : fmtDate(item.best_before));
      main.appendChild(badge);
    }
    row.appendChild(main);

    const actions = el("div", "item-actions");
    const used = el("button", "ghost", t("used"));
    used.onclick = () => { pantry = pantry.filter((p) => p !== item); persistAll(); renderPantry(); };
    const del = el("button", "ghost quiet", t("remove"));
    del.onclick = () => { pantry = pantry.filter((p) => p !== item); persistAll(); renderPantry(); };
    actions.append(used, del);
    row.appendChild(actions);
    list.appendChild(row);
  }
}

function renderCook() {
  $("diet").value = filters.diet;
  $("maxTime").value = String(filters.maxMin);
  $("serves").value = String(filters.serves);
  const list = $("cookList");
  list.innerHTML = "";
  if (!pantry.length) { list.appendChild(el("p", "empty", t("needPantry"))); return; }
  const rows = ranked().slice(0, 40);
  if (!rows.length) { list.appendChild(el("p", "empty", t("noMatches"))); return; }
  for (const r of rows) {
    const card = el("button", "card");
    card.type = "button";
    const head = el("div", "card-head");
    head.appendChild(el("span", "card-title", r.recipe[lang]));
    const ready = r.missing.length === 0;
    head.appendChild(el("span", "pill " + (ready ? "ready" : ""), ready ? t("canCookNow") : `${r.missing.length} ${t("missingMany")}`));
    card.appendChild(head);
    const sub = el("div", "card-sub");
    sub.appendChild(el("span", "", `${r.recipe.min} min`));
    sub.appendChild(el("span", "", `${r.recipe.serves} ${t("servings").toLowerCase()}`));
    for (const tag of r.recipe.tags.slice(0, 2)) sub.appendChild(el("span", "tag", (TAGS[tag] || {})[lang] || tag));
    card.appendChild(sub);
    if (r.missing.length) {
      const miss = r.missing.slice(0, 3).map((m) => label(m.id, lang)).join(", ");
      card.appendChild(el("p", "card-missing", t("missing") + ": " + miss + (r.missing.length > 3 ? ` +${r.missing.length - 3}` : "")));
    }
    card.onclick = () => openRecipe(r.recipe);
    list.appendChild(card);
  }
}

function renderShopping() {
  const list = $("shopList");
  list.innerHTML = "";
  const done = shopping.filter((s) => s.done).length;
  $("shopCount").textContent = shopping.length ? t("shopCount", { left: shopping.length - done, total: shopping.length }) : "";
  if (!shopping.length) { list.appendChild(el("p", "empty", t("shoppingEmpty"))); return; }
  const byCat = new Map();
  for (const item of shopping) {
    const ing = BY_ID[item.id];
    const cat = ing ? ing.cat : "other";
    if (!byCat.has(cat)) byCat.set(cat, []);
    byCat.get(cat).push(item);
  }
  for (const [cat, items] of byCat) {
    list.appendChild(el("h3", "shop-cat", (CATEGORIES[cat] || CATEGORIES.other)[lang]));
    for (const item of items) {
      const row = el("label", "shop-row" + (item.done ? " done" : ""));
      const box = el("input");
      box.type = "checkbox";
      box.checked = !!item.done;
      box.onchange = () => { item.done = box.checked; save("shopping", shopping); renderShopping(); };
      const q = fmtQty(item.qty, item.unit);
      row.append(box, el("span", "shop-name", label(item.id, lang)), el("span", "shop-qty", qtyText(item.qty, item.unit)));
      list.appendChild(row);
    }
  }
}

function renderRecipe() {
  const wrap = $("recipeBody");
  wrap.innerHTML = "";
  if (!current) return;
  const { recipe, serves } = current;
  const head = el("div", "recipe-head");
  head.appendChild(el("h2", "", recipe[lang]));
  const sub = el("div", "card-sub");
  sub.appendChild(el("span", "", `${recipe.min} min`));
  sub.appendChild(el("span", "", `${serves} ${t("servings").toLowerCase()}`));
  for (const tag of recipe.tags) sub.appendChild(el("span", "tag", (TAGS[tag] || {})[lang] || tag));
  head.appendChild(sub);
  wrap.appendChild(head);

  const { have, missing } = match(recipe);
  wrap.appendChild(el("h3", "", t("have")));
  const ul1 = el("ul", "ing-list");
  for (const h of have) ul1.appendChild(el("li", "", `${qtyText(scaleQty(h.qty, recipe.serves, serves), h.unit)} ${label(h.id, lang)}`.trim()));
  wrap.appendChild(ul1);

  if (missing.length) {
    wrap.appendChild(el("h3", "missing-head", t("missing")));
    const ul2 = el("ul", "ing-list missing");
    for (const m of missing) ul2.appendChild(el("li", "", `${qtyText(scaleQty(m.qty, recipe.serves, serves), m.unit)} ${label(m.id, lang)}`.trim()));
    wrap.appendChild(ul2);
    const add = el("button", "primary", t("addMissing"));
    add.onclick = () => { const n = addMissingToShopping(recipe, serves); status(n ? t("added") : t("canCookNow")); };
    wrap.appendChild(add);
  }

  wrap.appendChild(el("h3", "", t("steps")));
  const ol = el("ol", "steps");
  for (const s of recipe.steps[lang] || recipe.steps.en) {
    const li = el("li");
    const lab = el("label", "step");
    const box = el("input");
    box.type = "checkbox";
    box.onchange = () => li.classList.toggle("done", box.checked);
    lab.append(box, el("span", "", s));
    li.appendChild(lab);
    ol.appendChild(li);
  }
  wrap.appendChild(ol);

  if (recipe.subs && recipe.subs[lang]) {
    wrap.appendChild(el("h3", "", t("subs")));
    wrap.appendChild(el("p", "subs", recipe.subs[lang]));
  }

  const row = el("div", "row-actions");
  const saveBtn = el("button", "", saved.includes(recipe.id) ? t("saved") : t("save"));
  saveBtn.disabled = saved.includes(recipe.id);
  saveBtn.onclick = () => {
    if (!saved.includes(recipe.id)) saved = [recipe.id, ...saved].slice(0, 60);
    save("saved", saved);
    saveBtn.textContent = t("saved");
    saveBtn.disabled = true;
    renderMore();
  };
  const back = el("button", "ghost", t("back"));
  back.onclick = () => setTab("cook");
  row.append(saveBtn, back);
  wrap.appendChild(row);
}

function openRecipe(recipe) {
  current = { recipe, serves: filters.serves || recipe.serves };
  for (const v of ["pantry", "cook", "shopping", "more", "recipe"]) $("view-" + v).hidden = v !== "recipe";
  renderRecipe();
  window.scrollTo(0, 0);
}

function renderMore() {
  $("photoCost").textContent = t("estimate", { n: AI_PHOTO_COST });
  $("inventCost").textContent = t("estimate", { n: AI_INVENT_COST });
  $("adaptCost").textContent = t("estimate", { n: AI_ADAPT_COST });
  const box = $("savedList");
  box.innerHTML = "";
  if (!saved.length) { box.appendChild(el("p", "empty", t("noSaved"))); return; }
  for (const id of saved) {
    const r = RECIPES.find((x) => x.id === id);
    if (!r) continue;
    const b = el("button", "card small");
    b.type = "button";
    b.appendChild(el("span", "card-title", r[lang]));
    b.appendChild(el("span", "card-sub-text", `${r.min} min`));
    b.onclick = () => openRecipe(r);
    box.appendChild(b);
  }
}

/* -------------------------------------------------------------------- AI */

const AI_PHOTO_COST = 4;
const AI_INVENT_COST = 6;
const AI_ADAPT_COST = 3;

function explain(err) {
  const code = err && (err.code || (err.error && err.error.code));
  if (code === "quota_exceeded" || code === -32011) return t("quota");
  return t("err");
}

function startBusy(label) {
  stopRequested = false;
  const started = Date.now();
  status(label + "…");
  $("busy").hidden = false;
  clearInterval(busyTimer);
  busyTimer = setInterval(() => {
    const s = Math.round((Date.now() - started) / 1000);
    status(`${label}… ${s}s`);
  }, 1000);
}
function endBusy() { clearInterval(busyTimer); busyTimer = null; $("busy").hidden = true; }

async function callModel(content, maxTokens) {
  if (!anna) throw new Error("no-host");
  const r = await anna.llm.complete({ messages: [{ role: "user", content }], maxTokens });
  const text = (r && r.content && r.content.text) || "";
  const credits = r && r.usage && typeof r.usage.credits === "number" ? r.usage.credits : null;
  return { text, credits };
}

function parseJson(text) {
  const s = String(text || "");
  const a = s.indexOf("{"), b = s.lastIndexOf("}");
  if (a < 0 || b < a) throw new Error("no-json");
  return JSON.parse(s.slice(a, b + 1));
}

function confirmCost(n, run) {
  const box = $("confirm");
  box.innerHTML = "";
  box.hidden = false;
  box.appendChild(el("p", "", t("confirm", { n })));
  const yes = el("button", "primary", t("continue"));
  const no = el("button", "ghost", t("cancel"));
  yes.onclick = () => { box.hidden = true; run(); };
  no.onclick = () => { box.hidden = true; };
  box.append(yes, no);
}

function reportSpent(credits) {
  if (credits === null) return status(t("spentUnknown"));
  status(t("spent", { n: Math.round(credits * 10) / 10 }));
}

async function runPhoto() {
  if (!aiPhoto) return status(t("noPhoto"), true);
  confirmCost(AI_PHOTO_COST, async () => {
    startBusy(t("photoRead"));
    try {
      const content = [{ type: "text", text: `List the food ingredients visible in this photo. Reply with JSON only: {"ingredients":["..."]}. Use short common names in ${lang === "nb" ? "Norwegian" : "English"}. At most 25 items. Ignore packaging text that is not food.` }];
      content.push({ type: "image", data: aiPhoto.data, mimeType: aiPhoto.mime });
      const { text, credits } = await callModel(content, 500);
      if (stopRequested) return;
      const out = parseJson(text);
      const found = [];
      for (const raw of out.ingredients || []) {
        const id = resolveIngredient(raw);
        if (id && !found.some((f) => f.id === id)) found.push({ id, raw });
      }
      if (!found.length) { status(t("nothingFound"), true); return; }
      aiFound = found;
      renderFound();
      reportSpent(credits);
    } catch (e) { status(explain(e), true); }
    finally { endBusy(); }
  });
}

function renderFound() {
  const box = $("found");
  box.innerHTML = "";
  box.hidden = false;
  box.appendChild(el("p", "", t("found")));
  for (const f of aiFound) {
    const row = el("label", "found-row");
    const box2 = el("input");
    box2.type = "checkbox";
    box2.checked = true;
    box2.dataset.id = f.id;
    row.append(box2, el("span", "", label(f.id, lang)), el("span", "item-meta", f.raw));
    box.appendChild(row);
  }
  const add = el("button", "primary", t("addFound"));
  add.onclick = () => {
    const ids = [...box.querySelectorAll("input[type=checkbox]")].filter((c) => c.checked).map((c) => c.dataset.id);
    for (const id of ids) if (!pantry.some((p) => p.id === id)) pantry.push({ id, qty: "", unit: "stk", best_before: "" });
    persistAll();
    box.hidden = true;
    aiFound = null;
    status("");
    setTab("pantry");
  };
  box.appendChild(add);
}

async function runInvent() {
  if (!pantry.length) return status(t("needPantry"), true);
  confirmCost(AI_INVENT_COST, async () => {
    startBusy(t("inventRun"));
    try {
      const names = pantry.map((p) => label(p.id, lang)).join(", ");
      const prompt = `Invent one dinner for ${filters.serves} people using mainly these ingredients: ${names}. ` +
        `Diet: ${filters.diet || "any"}. Max ${filters.maxMin || 40} minutes. Staples such as salt, pepper and oil can be assumed. ` +
        `Write in ${lang === "nb" ? "Norwegian" : "English"}. Reply with JSON only: {"name":"","minutes":0,"uses":[""],"missing":[""],"steps":[""],"substitutions":[""]}`;
      const { text, credits } = await callModel([{ type: "text", text: prompt }], 1400);
      if (stopRequested) return;
      const out = parseJson(text);
      current = { recipe: {
        id: "ai-" + Date.now(), en: out.name, nb: out.name, min: out.minutes || 30, serves: filters.serves || 2,
        tags: [], ing: (out.uses || []).map((u) => { const id = resolveIngredient(u); return id ? [id, "", "stk"] : null; }).filter(Boolean),
        steps: { en: out.steps || [], nb: out.steps || [] },
        subs: { en: (out.substitutions || []).join(" "), nb: (out.substitutions || []).join(" ") },
        ai: true, aiMissing: out.missing || [],
      }, serves: filters.serves || 2 };
      for (const v of ["pantry", "cook", "shopping", "more", "recipe"]) $("view-" + v).hidden = v !== "recipe";
      renderRecipe();
      if (out.missing && out.missing.length) {
        const p = el("p", "subs", t("missing") + ": " + out.missing.join(", "));
        $("recipeBody").appendChild(p);
      }
      reportSpent(credits);
    } catch (e) { status(explain(e), true); }
    finally { endBusy(); }
  });
}

async function runAdapt() {
  if (!saved.length) return status(t("noSaved"), true);
  const recipe = RECIPES.find((r) => r.id === saved[0]);
  if (!recipe) return status(t("noSaved"), true);
  confirmCost(AI_ADAPT_COST, async () => {
    startBusy(t("adaptRun"));
    try {
      const prompt = `Rewrite this recipe so it works without dairy, or vegan if it is already dairy-free. Keep it short and practical. ` +
        `Recipe: ${recipe.en}. Ingredients: ${recipe.ing.map(([id, q, u]) => `${q} ${u} ${id}`).join(", ")}. ` +
        `Write in ${lang === "nb" ? "Norwegian" : "English"}. Reply with JSON only: {"steps":[""],"substitutions":[""]}`;
      const { text, credits } = await callModel([{ type: "text", text: prompt }], 900);
      if (stopRequested) return;
      const out = parseJson(text);
      current = { recipe: { ...recipe, id: recipe.id + "-adapted", steps: { en: out.steps || recipe.steps.en, nb: out.steps || recipe.steps.nb },
        subs: { en: (out.substitutions || []).join(" "), nb: (out.substitutions || []).join(" ") } }, serves: filters.serves || recipe.serves };
      for (const v of ["pantry", "cook", "shopping", "more", "recipe"]) $("view-" + v).hidden = v !== "recipe";
      renderRecipe();
      reportSpent(credits);
    } catch (e) { status(explain(e), true); }
    finally { endBusy(); }
  });
}

/* ------------------------------------------------------------------ wire */

function readPhoto(file) {
  if (!file) return;
  if (file.size > 20 * 1024 * 1024) return status(t("err"), true);
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = () => {
    const s = Math.min(1, 1280 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * s);
    c.height = Math.round(img.height * s);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const data = c.toDataURL("image/jpeg", 0.8);
    aiPhoto = { data: data.split(",")[1], mime: "image/jpeg" };
    const prev = $("photoPreview");
    prev.src = data;
    prev.hidden = false;
    $("photoRead").disabled = false;
    URL.revokeObjectURL(url);
  };
  img.onerror = () => status(t("err"), true);
  img.src = url;
}

function addFromInput() {
  const raw = $("addName").value.trim();
  if (!raw) return;
  const id = resolveIngredient(raw);
  const qty = $("addQty").value.trim();
  const unit = $("addUnit").value;
  const best = $("addBest").value;
  if (!id) {
    status(`${raw}: ${t("err")}`, true);
    return;
  }
  const existing = pantry.find((p) => p.id === id);
  if (existing) {
    if (qty) { existing.qty = Number(existing.qty || 0) + Number(qty) || qty; existing.unit = unit; }
    if (best) existing.best_before = best;
  } else {
    pantry.push({ id, qty: qty || "", unit, best_before: best || "" });
  }
  $("addName").value = "";
  $("addQty").value = "";
  $("addBest").value = "";
  status("");
  persistAll();
  renderPantry();
}

function wire() {
  document.querySelectorAll("#tabs button").forEach((b) => { b.onclick = () => setTab(b.dataset.tab); });
  $("addBtn").onclick = addFromInput;
  $("addName").addEventListener("keydown", (e) => { if (e.key === "Enter") addFromInput(); });

  $("diet").onchange = (e) => { filters.diet = e.target.value; save("filters", filters); renderCook(); };
  $("maxTime").onchange = (e) => { filters.maxMin = Number(e.target.value); save("filters", filters); renderCook(); };
  $("serves").onchange = (e) => { filters.serves = Math.max(1, Math.min(12, Number(e.target.value) || 2)); save("filters", filters); renderCook(); };

  $("clearDone").onclick = () => { shopping = shopping.filter((s) => !s.done); save("shopping", shopping); renderShopping(); };
  $("copyList").onclick = async () => {
    const text = shoppingText();
    try { await navigator.clipboard.writeText(text); status(t("copied")); }
    catch {
      const ta = $("copyFallback");
      ta.value = text;
      ta.hidden = false;
      ta.focus();
      ta.select();
      status(t("copyFail"), true);
    }
  };

  $("photoInput").onchange = (e) => readPhoto(e.target.files[0]);
  $("photoRead").onclick = runPhoto;
  $("inventRun").onclick = runInvent;
  $("adaptRun").onclick = runAdapt;
  $("stopBtn").onclick = () => { stopRequested = true; endBusy(); status(t("stopped")); };

  $("lang").onchange = (e) => { lang = e.target.value; save("lang", lang); applyText(); renderAll(); };
}

function fillUnits() {
  const sel = $("addUnit");
  const keep = sel.value || "stk";
  sel.innerHTML = "";
  for (const [value, en, nb] of UNITS) {
    const o = document.createElement("option");
    o.value = value;
    o.textContent = lang === "nb" ? nb : en;
    sel.appendChild(o);
  }
  sel.value = keep;
}

function fillDatalist() {
  const dl = $("ingList");
  dl.innerHTML = "";
  const seen = new Set();
  for (const ing of INGREDIENTS) {
    for (const name of [ing[lang], ing.en, ...ing.aliases]) {
      if (!name || seen.has(name)) continue;
      seen.add(name);
      const o = document.createElement("option");
      o.value = name;
      dl.appendChild(o);
    }
  }
}

function applyText() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((n) => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((n) => { n.placeholder = t(n.dataset.i18nPh); });
  $("lang").value = lang;
  fillUnits();
  fillDatalist();
}

function renderAll() {
  renderPantry();
  renderCook();
  renderShopping();
  renderMore();
  if (current) renderRecipe();
}

async function main() {
  try { anna = await AnnaAppRuntime.connect(); } catch { anna = null; }

  const nav = (navigator.language || "en").toLowerCase();
  lang = nav.startsWith("nb") || nav.startsWith("no") ? "nb" : "en";

  pantry = await load("pantry", []);
  shopping = await load("shopping", []);
  saved = await load("saved", []);
  filters = await load("filters", filters);
  const storedLang = await load("lang", null);
  if (storedLang === "en" || storedLang === "nb") lang = storedLang;

  if (!Array.isArray(pantry)) pantry = [];
  if (!Array.isArray(shopping)) shopping = [];
  if (!Array.isArray(saved)) saved = [];

  applyText();
  wire();
  setTab("pantry");
  if (anna) {
    try { await anna.window.set_title({ title: t("app") }); } catch { /* older hosts */ }
    try { await anna.window.ready({}); } catch { /* older hosts */ }
  } else {
    status(t("offline"));
  }
}

main();
