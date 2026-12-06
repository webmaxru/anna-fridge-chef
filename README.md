# Fridge Chef

Anna app. Photo of your fridge (or a typed list) in, tonight's dinner out.

Flow: detect ingredients (vision call, editable chips) -> 3 dinner options -> full recipe with steps, substitutions and shopping gaps -> save favorites. English and Norwegian UI.

- `bundle/` iframe UI (static SPA). Uses `anna.llm.complete` (billed to the user's credits), `anna.storage`.
- `executas/fridge-chef/` small Python executa: `normalize_ingredients`.
- Run: `anna-app dev`. Check: `anna-app validate --strict`.

Status: validated with `anna-app validate --strict`. Not yet exercised in `anna-app dev` with a real model, and not submitted for review.
TODO before submit: listing assets (icon, screenshots), share link (`share.*`), mobile checklist if declaring mobile.
