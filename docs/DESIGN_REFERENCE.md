# Design reference — awesome-design-md

**What it is:** [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) is a curated collection of real-world UI projects whose **Stitch-style `DESIGN.md` files** summarize tokens, layout, and component intent — useful for offline or agent-assisted pattern research without duplicating upstream content here.

**Local path (this workspace):** `reference/awesome-design-md` — added as a **git submodule** (`git submodule update --init reference/awesome-design-md` after clone).

**How to skim `DESIGN.md` files:** Search or browse under `reference/awesome-design-md/` for `DESIGN.md` (or paths noted in the upstream README). Open a file and scan **typography, color/spacing tokens, radii, and section structure** first; use component naming and layout bullets as prompts for `maxae-site/`, not as copy-paste source.

**MAXAE implementation:** Ship UI in **`maxae-site/`** (Vite + React). Strategy, IA, and trust-forward direction live in **`docs/MAXAE_REDESIGN_BRIEF.md`**.
