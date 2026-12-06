import { AnnaAppRuntime } from "/static/anna-apps/_sdk/latest/index.js";

const TOOL_ID = "tool-dev-fridge-chef";
const $ = (id) => document.getElementById(id);

const I18N = {
  en: { title: "Fridge Chef", tabCook: "Cook", tabFavs: "Favorites", addPhoto: "Add a photo of your fridge or pantry",
    typedPh: "Or type what you have: eggs, spinach, rice...", diet: "Diet", time: "Time", servings: "Servings",
    avoidPh: "Avoid (allergies, dislikes)", detect: "Find ingredients", found: "What I found. Edit if needed.",
    addPh: "Add ingredient", back: "Back", suggest: "Suggest dinners", options: "Pick tonight's dinner", save: "Save",
    saved: "Saved", missing: "Missing (shopping list)", steps: "Steps", have: "You have", subs: "Substitutions",
    copyList: "Copy shopping list", copied: "Copied",
    noFavs: "No saved recipes yet.", needInput: "Add a photo or type some ingredients first.",
    working: "Working...", err: "Something went wrong. Try again.", quota: "You are out of credits for now.",
    noIng: "I could not find ingredients. Type them in.", remove: "Remove",
    disclaimer: "Check for allergens and cook meat, fish and eggs thoroughly. AI suggestions can be wrong. Use your judgment on food safety." },
  nb: { title: "Kjøleskapskokken", tabCook: "Lag mat", tabFavs: "Favoritter", addPhoto: "Legg til bilde av kjøleskapet eller skapet",
    typedPh: "Eller skriv hva du har: egg, spinat, ris...", diet: "Kosthold", time: "Tid", servings: "Porsjoner",
    avoidPh: "Unngå (allergier, misliker)", detect: "Finn ingredienser", found: "Dette fant jeg. Rediger om nødvendig.",
    addPh: "Legg til ingrediens", back: "Tilbake", suggest: "Foreslå middag", options: "Velg kveldens middag", save: "Lagre",
    saved: "Lagret", missing: "Mangler (handleliste)", steps: "Fremgangsmåte", have: "Du har", subs: "Erstatninger",
    copyList: "Kopier handleliste", copied: "Kopiert",
    noFavs: "Ingen lagrede oppskrifter ennå.", needInput: "Legg til et bilde eller skriv noen ingredienser først.",
    working: "Jobber...", err: "Noe gikk galt. Prøv igjen.", quota: "Du har ikke flere kreditter akkurat nå.",
    noIng: "Fant ingen ingredienser. Skriv dem inn.", remove: "Fjern",
    disclaimer: "Sjekk for allergener og stek kjøtt, fisk og egg grundig. KI kan ta feil. Bruk eget skjønn om matsikkerhet." },
};

let anna = null, lang = "en", imageB64 = null, imageMime = null, ingredients = [], options = [], current = null, favs = [];
const t = (k) => I18N[lang][k] || I18N.en[k] || k;

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((e) => (e.textContent = t(e.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((e) => (e.placeholder = t(e.dataset.i18nPh)));
}
function setStatus(msg) { $("status").textContent = msg || ""; }
function busy(on) { $("cook").classList.toggle("busy", on); if (on) setStatus(t("working")); }
function show(step) { for (const s of ["input", "chips", "options", "recipe"]) $("step-" + s).hidden = s !== step; }
function esc(s) { const d = document.createElement("div"); d.textContent = String(s ?? ""); return d.innerHTML; }

function explain(e) {
  if (e && e.code === "quota_exceeded") return t("quota");
  return t("err");
}

// Pull a JSON object out of a model reply, tolerating code fences or stray text.
function parseJson(text) {
  const s = String(text || "");
  const a = s.indexOf("{"), b = s.lastIndexOf("}");
  if (a < 0 || b < a) throw new Error("no json");
  return JSON.parse(s.slice(a, b + 1));
}

async function llm(content, maxTokens) {
  const r = await anna.llm.complete({ messages: [{ role: "user", content }], maxTokens });
  return parseJson(r.content.text);
}
function prefs() {
  return { diet: $("diet").value, minutes: Number($("mins").value), servings: Number($("servings").value) || 2,
    avoid: $("avoid").value.trim(), language: lang === "nb" ? "Norwegian (bokmål)" : "English" };
}

async function detect() {
  const typed = $("typed").value.trim();
  if (!imageB64 && !typed) return setStatus(t("needInput"));
  busy(true);
  try {
    const content = [{ type: "text", text:
      `You list food ingredients. Reply with JSON only: {"ingredients":["..."]}. ` +
      `Use short common names in ${prefs().language}. Include only food that is clearly visible or listed. ` +
      `User typed list (may be empty): ${typed || "none"}` }];
    if (imageB64) content.push({ type: "image", data: imageB64, mimeType: imageMime });
    const out = await llm(content, 600);
    ingredients = await normalize([...(out.ingredients || []), ...typed.split(/[,\n]/)]);
    if (!ingredients.length) { setStatus(t("noIng")); ingredients = []; }
    else setStatus("");
    renderChips(); show("chips");
  } catch (e) { setStatus(explain(e)); } finally { busy(false); if ($("status").textContent === t("working")) setStatus(""); }
}

async function normalize(list) {
  const clean = list.map((s) => String(s).trim()).filter(Boolean);
  try {
    const { result } = await anna.tools.invoke({ tool_id: TOOL_ID, method: "normalize_ingredients", args: { items: clean } });
    return result?.data?.items ?? result?.items ?? dedupe(clean);
  } catch { return dedupe(clean); }
}
function dedupe(a) { const seen = new Set(); return a.filter((x) => { const k = x.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }); }

function renderChips() {
  $("chips").innerHTML = "";
  ingredients.forEach((ing, i) => {
    const c = document.createElement("span"); c.className = "chip";
    c.innerHTML = `${esc(ing)} <b title="${esc(t("remove"))}" data-i="${i}">×</b>`;
    $("chips").appendChild(c);
  });
}

async function suggest() {
  if (!ingredients.length) return setStatus(t("noIng"));
  busy(true);
  try {
    const p = prefs();
    const out = await llm([{ type: "text", text:
      `Suggest 3 different dinners using mainly these ingredients: ${ingredients.join(", ")}. ` +
      `Diet: ${p.diet || "any"}. Max cooking time: ${p.minutes} minutes. Servings: ${p.servings}. ` +
      `Never include: ${p.avoid || "nothing special"}. Staples (salt, pepper, oil, water) may be assumed. ` +
      `Write in ${p.language}. Reply with JSON only: {"options":[{"name":"","summary":"","minutes":0,"missing_count":0}]}` }], 900);
    options = (out.options || []).slice(0, 3);
    if (!options.length) throw new Error("empty");
    $("optionList").innerHTML = "";
    options.forEach((o, i) => {
      const d = document.createElement("div"); d.className = "opt"; d.dataset.i = i;
      d.innerHTML = `<b>${esc(o.name)}</b><br>${esc(o.summary)}<br><small>${esc(o.minutes)} min</small>`;
      $("optionList").appendChild(d);
    });
    setStatus(""); show("options");
  } catch (e) { setStatus(explain(e)); } finally { busy(false); }
}

async function recipe(i) {
  const o = options[i]; if (!o) return;
  busy(true);
  try {
    const p = prefs();
    const out = await llm([{ type: "text", text:
      `Write the full recipe for "${o.name}" for ${p.servings} servings. The cook has: ${ingredients.join(", ")}. ` +
      `Diet: ${p.diet || "any"}. Never include: ${p.avoid || "nothing special"}. Write in ${p.language}. ` +
      `Reply with JSON only: {"name":"","minutes":0,"uses":["ingredients from the cook's list"],` +
      `"missing":["things to buy"],"steps":["..."],"substitutions":["..."]}` }], 1800);
    current = { ...out, servings: p.servings };
    renderRecipe(); setStatus(""); show("recipe");
  } catch (e) { setStatus(explain(e)); } finally { busy(false); }
}

function list(arr, tag) { return `<${tag}>${(arr || []).map((x) => `<li>${esc(x)}</li>`).join("")}</${tag}>`; }
function renderRecipe(r = current, el = $("recipe")) {
  el.innerHTML = `<h2>${esc(r.name)}</h2><p>${esc(r.minutes)} min, ${esc(r.servings)} ${esc(t("servings").toLowerCase())}</p>` +
    `<h3>${esc(t("have"))}</h3>${list(r.uses, "ul")}` +
    ((r.missing || []).length ? `<h3 class="miss">${esc(t("missing"))}</h3>${list(r.missing, "ul")}` +
      (el === $("recipe") ? `<button id="copyList">${esc(t("copyList"))}</button>` : "") : "") +
    `<h3>${esc(t("steps"))}</h3>${list(r.steps, "ol")}` +
    ((r.substitutions || []).length ? `<h3>${esc(t("subs"))}</h3>${list(r.substitutions, "ul")}` : "");
}

async function loadFavs() {
  try { const r = await anna.storage.get({ key: "fridge-chef:favs" }); favs = Array.isArray(r.value) ? r.value : []; } catch { favs = []; }
}
async function saveFavs() { try { await anna.storage.set({ key: "fridge-chef:favs", value: favs.slice(0, 40) }); } catch { setStatus(t("err")); } }
function renderFavs() {
  const box = $("favList"); box.innerHTML = favs.length ? "" : `<p>${esc(t("noFavs"))}</p>`;
  favs.forEach((r, i) => {
    const d = document.createElement("div"); d.className = "opt"; renderRecipe(r, d);
    const b = document.createElement("button"); b.textContent = t("remove"); b.dataset.del = i; d.appendChild(b); box.appendChild(d);
  });
}

function readPhoto(file) {
  if (!file) return;
  if (file.size > 20 * 1024 * 1024) return setStatus(t("err"));
  // Downscale to keep the call fast and cheap.
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    const s = Math.min(1, 1280 / Math.max(img.width, img.height));
    const c = document.createElement("canvas"); c.width = img.width * s; c.height = img.height * s;
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const data = c.toDataURL("image/jpeg", 0.8);
    imageB64 = data.split(",")[1]; imageMime = "image/jpeg";
    $("preview").src = data; $("preview").hidden = false; URL.revokeObjectURL(url);
  };
  img.onerror = () => setStatus(t("err"));
  img.src = url;
}

function wire() {
  $("lang").onchange = async (e) => { lang = e.target.value; applyLang(); renderFavs(); try { await anna.storage.set({ key: "fridge-chef:lang", value: lang }); } catch {} };
  $("photo").onchange = (e) => readPhoto(e.target.files[0]);
  $("detect").onclick = detect;
  $("suggest").onclick = suggest;
  $("addBtn").onclick = () => { const v = $("addIng").value.trim(); if (v) { ingredients = dedupe([...ingredients, v]); $("addIng").value = ""; renderChips(); } };
  $("chips").onclick = (e) => { const i = e.target.dataset?.i; if (i !== undefined) { ingredients.splice(Number(i), 1); renderChips(); } };
  $("optionList").onclick = (e) => { const o = e.target.closest(".opt"); if (o) recipe(Number(o.dataset.i)); };
  $("back1").onclick = () => show("input"); $("back2").onclick = () => show("chips"); $("back3").onclick = () => show("options");
  $("fav").onclick = async () => {
    if (!current) return;
    favs = [current, ...favs.filter((f) => f.name !== current.name)]; await saveFavs(); setStatus(t("saved")); renderFavs();
  };
  $("recipe").onclick = async (e) => {
    if (e.target.id !== "copyList" || !current) return;
    try { await navigator.clipboard.writeText((current.missing || []).map((x) => "- " + x).join("\n")); setStatus(t("copied")); }
    catch { setStatus(t("err")); }
  };
  $("favList").onclick = async (e) => { const i = e.target.dataset?.del; if (i !== undefined) { favs.splice(Number(i), 1); await saveFavs(); renderFavs(); } };
  document.querySelectorAll("#tabs button").forEach((b) => (b.onclick = () => {
    document.querySelectorAll("#tabs button").forEach((x) => x.classList.toggle("active", x === b));
    $("cook").hidden = b.dataset.tab !== "cook"; $("favs").hidden = b.dataset.tab !== "favs"; if (b.dataset.tab === "favs") renderFavs();
  }));
}

async function main() {
  try { anna = await AnnaAppRuntime.connect(); } catch { setStatus("Standalone preview (no host)."); }
  lang = (navigator.language || "en").toLowerCase().startsWith("nb") || (navigator.language || "").toLowerCase().startsWith("no") ? "nb" : "en";
  if (anna) {
    try { const s = await anna.storage.get({ key: "fridge-chef:lang" }); if (s.value === "en" || s.value === "nb") lang = s.value; } catch {}
    await loadFavs();
    await anna.window.set_title({ title: "Fridge Chef" });
  }
  $("lang").value = lang; applyLang(); wire();
  if (anna) await anna.window.ready?.({});
}
main();
