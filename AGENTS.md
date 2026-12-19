# Working on the Virtue Wheel

Production is main. Never commit directly to main or publish without Kip’s explicit release approval. Start from the latest remote develop. Read this file on develop even if main is older. Work on a short-lived feature/, fix/ or content/ branch. Use pull requests to develop. Preserve the baseline and avoid force pushes. Keep unrelated changes out of releases.

Before edits record the affected behavior and rollback. Preserve existing routes, saved responses, tutorial progress and copyright. Maintain content/wheel.js in clockwise order. Keep AI materials, graphics and tests consistent. Never change assessment item IDs or rating meanings without a migration and a compatibility test.

This repository and all its branches are public. Keep journals, identifying drafts, private reviewer notes, real answers, credentials and unapproved personal source material outside Git. Use fictional test data. Update docs/conversion.csv for editorial work and retain source links.

The project is proprietary, not open source. Follow LICENSE.md: reserve the owners’ copyright in original material; preserve copyright and attribution; check ownership, licenses, and permission for every imported quotation, graphic, or dependency. Do not grant a new license, add an open-source license, or certify a contribution under an open-source license unless separately and explicitly authorized. Preserve limited personal-study permissions for the designated AI materials.

Run python tests/check.py and python scripts/stage.py. Inspect phone and desktop screenshots. Investigate failures. Never refresh visual expectations just to pass. Report checks, limitations, test URL and exact commit. Update docs/operations.md when behavior or deployment changes. Refresh the isolated test site from the tested develop commit. Do not confuse an artifact or snapshot with continuous deployment.

For releases follow docs/operations.md. Require a separate develop to main PR, confirmed approval, a clean regression run and a rollback point. Never enable automatic production merges.
