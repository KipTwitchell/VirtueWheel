# Virtue Wheel operations

## Environments

| Target | Source and approval | How to verify |
|---|---|---|
| Production | main, after a separately approved release | https://kiptwitchell.github.io/VirtueWheel/ |
| Integration | develop, feature PRs | Match the test banner to the first ten characters of the tested commit |
| Isolated test snapshot | Manually refresh from a clean develop checkout | https://virtue-wheel-test.leafymaze5.chatgpt.site |
| Development | feature/, fix/, content/ from develop | Run the checks and inspect screenshots before review |

The snapshot uses a separate origin and synthetic answers. It is owner-only. A new commit does not update that URL automatically. GitHub Actions artifacts are downloadable builds, not hosted previews. Keep WordPress, the existing Shame Schema prototype and both domains unchanged during testing.

## Reproduce

From a clean checkout with Python 3.12, run the following.

    python -m venv .venv
    . .venv/bin/activate
    pip install -r tests/requirements.txt
    python -m playwright install chromium
    python tests/check.py
    python scripts/stage.py

The suite uses its own loopback server. CHROME can override the local executable. The test build in dist includes only listed visitor assets and a build ID. For private review deploy that folder as a static snapshot. Never use the test banner build as the public release. The production site remains buildless.

Review screenshots in screenshots/ or download wheel-review from the Actions run. For assessments compare a fixed DejaVu Sans rendering and also inspect the native captures. Coarse RGB comparisons tolerate minor rendering differences. Review text, overlays and animation timing separately on a physical iPhone, including lock, Help, rotating through beliefs, skip and back controls. Only regenerate visual.json with UPDATE_VISUAL=1 python tests/check.py after reviewing intended changes and recording the reason in the PR.

## Feature inventory and coverage

| Surface | Implementation | Automated and remaining manual checks |
|---|---|---|
| Three tutorials and navigation | index.html | Index, completion and persistence. Manually check every slide transition and Help |
| Wheel and central hub | index.html, content/wheel.js | All 12 headings and complement lock. Check physical double taps, hub, cone, halves and quadrants by hand |
| Vice wheel and agency | index.html | Layer reveal and belief focus. Check vice collapse, adjacent and opposite selections on device |
| Letters | letters.html | Diligence route. Review all three adaptations with the authors |
| Periodic table, shades and tints | synonyms.html, virtue-words.js | Definition alignment and two-word comparison. Check search and shade appearance |
| Assessment | assess.html, reflection-items.js, reflection.js | 12 starter items, pair follow-up, optional beliefs, persistence, ties and unknowns. Review snapshot comparison and privacy |
| Use the Virtues | self-assessment.html, assessment-guide.md, assessment-prompt.md | Prompt and graphic inventory. Test clipboard fallback and review prompts against current teachings |
| Compatibility | simplicity.html, graphics/ | 36 parseable SVGs. Check links from older material and exports |

## Copyright and permissions

The controlling repository notice is [LICENSE.md](../LICENSE.md): © 2010–2026 Kip M. Twitchell and Abby Twitchell Platt. All rights reserved. The original project content and source code are not offered under an open-source license. Public GitHub access is subject to GitHub’s terms; the visitor-facing policy permits personal noncommercial study, including use of the provided conversation guide and graphics with AI. Preserve item-specific dates and third-party attributions. Review copyright ownership/licensing before adding material; record source and rights status in the conversion register or editorial review notes. Do not claim ownership of third-party content. Copyright does not reserve general concepts, facts, or other non-copyrightable material. The standard Developer Certificate of Origin (DCO) assumes an open-source license and is not the contribution policy for this proprietary project. Retain required Wheel regression and other branch protections; verify contributions' rights with the owners before merge.

## Content conversion

The public sitemap at https://virtuewheel.com/sitemap.xml supplied 498 unique URLs on 2026-12-19. Collection guesses and destinations are provisional. The register does not enumerate all attachments, unpublished posts or private sources. Reconcile a WordPress export and media inventory before cutover. Keep a private register for manuscript revisions, letters, journal sources and permissions. Track the book, slide decks, scripture essays, interactive Gospel harmony proposal, AI materials and Shame Schema prototype separately from page counts. Use public-safe identifiers only.

Process each row through Inventoried, Evaluated, Converted, Editorial review, Integrated, Approved and Published. Record consolidate/archive decisions, destination, dependencies, review and redirect status. Test old links and preserve citations. Keep changes in small batches. First compare docs/color-wheel.md with tutorial one. Next prioritize the book chapters, synonyms and measurement. Never redirect a source until its replacement and fallback are verified.

## Release and recovery

The v0.9.0 baseline is commit 1c3ddd4d8ccdc32a126ce230707e7064e446d1bc on baseline/v0.9.0. Check remote tags separately. Keep main unchanged while reviewing the v0.9.1 candidate. It adds regression and editorial controls, a shared wheel reference and the Principle synonym fix. The new Peculiar definition and Faith association need editorial review.

For each release, record version, source SHA, changes, checks, known limitations, previous SHA and authorization in release notes. Open a develop to main PR. Require passing checks, review the exact build with Kip and Abby, and record Kip’s explicit approval. Merge with a merge commit. Verify Pages succeeded, check deployed assets and click through key paths. Tag the verified production SHA, create GitHub release notes, retain a source ZIP and sync main back to develop. Keep v0.10 for further content extraction, v0.11 for assessment refinement, v0.12 for Shame Schema integration and v1.0 for approved public launch.

For a regression freeze promotion. Branch from main, revert the faulty release merge with git revert -m 1 MERGE_SHA, run checks and request an expedited rollback PR to main. For a single non-merge use git revert SHA. Verify the restored Pages site and reconcile develop. Never rewrite main or delete visitors’ stored answers. A code rollback cannot restore deleted browser data.

## Hosting handoff

Kip confirmed on 2026-12-21 Arizona that the Cloudflare Pages project is connected to this website repository and working at https://virtuewheel.pages.dev. This is a separate development host; GitHub Pages main remains the production site. Free tier only; no paid service or DNS change without explicit owner approval.

Intended configuration (dashboard values not independently inspected): Git integration for this repository only; framework None; build command `python3 scripts/stage.py`; output `dist`; repository root; develop as the Cloudflare project integration branch; feature branch previews enabled. Do not deploy private content. Verify actual dashboard branch controls and Cloudflare Access protection before treating previews as private; noindex is not access control.

For each experiment branch from develop, commit the change, run regression checks, and inspect the Cloudflare deployment for that exact SHA. Use the actual branch alias returned by Cloudflare (it may truncate the branch name). Cloudflare reported a successful Harmony preview at commit 8ba48c5 and branch alias https://feature-harmony-discovery-20.virtuewheel.pages.dev/harmony-lab.html; the immutable preview for that commit is https://aa2ced41.virtuewheel.pages.dev/harmony-lab.html. Check the TEST banner against the first ten characters of the commit and exercise the actual page on phone/iPad/desktop. Record immutable deployment URL if available, test results and limitations in the PR and private project handoff. If the preview is absent, inspect branch build controls and build logs in Cloudflare; a green GitHub check alone does not prove deployment. No merge to develop is required for experimental review. Keep existing isolated snapshot until replacement is verified; no apex or WordPress DNS changes. Never commit credentials.

## Harmony discovery laboratory (experimental)

`harmony-lab.html` is a direct-route exploratory feature, not a released study or a transfer of a private prototype. It uses twelve independently selected public Gospel reference groups, no manuscript text or private chart data. Explore event selection, narrative ordering, coverage and comparison on desktop and mobile; record emerging content requirements in the private editorial project. The illustrative order and related-passage groupings are not author-approved chronology. Rollback: omit the isolated feature from develop or revert its PR; no existing routes, stored data or production changes are required. Use the Cloudflare feature preview for device review once the deployment is verified.
