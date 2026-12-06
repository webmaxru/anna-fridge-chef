# Fridge Chef

Anna app. Photo of your fridge (or a typed list) in, tonight's dinner out.

Flow: detect ingredients (vision call, editable chips) -> 3 dinner options -> full recipe with steps, substitutions and shopping gaps -> save favorites. English and Norwegian UI.

- `bundle/` iframe UI (static SPA). Uses `anna.llm.complete` (billed to the user's credits), `anna.storage`.
- Run: `anna-app dev`. Check: `anna-app validate --strict`.

Status: v0.1.0 submitted to Anna review (slug fridge-chef). Not yet exercised with a live model.
Listing sources are in `listing/` (logo.svg, cover.html, LISTING.txt). Screenshots and cover are not hosted anywhere yet. TODO: share link (`share.*`), mobile checklist if declaring mobile.

## Updates from Instinct (patch to PR)

Instinct cannot push to this repo. It posts an issue whose body has the patch inside a ````patch block. When the repo owner adds the label `apply-patch`, `.github/workflows/apply-patch.yml` applies it on branch `patch/issue-N` and opens a pull request. Nothing merges by itself.

One-time setup: Settings > Actions > General > Workflow permissions > "Read and write permissions" and tick "Allow GitHub Actions to create and approve pull requests". Create the label `apply-patch`.
