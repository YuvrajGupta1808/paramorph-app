# Change the product requirements

A docs pull request in `paramorph-studio`, `docs/remove-unused-app-features`. The [overview](../0025-remove-plugins-languages-extras.md) holds the goal and the order. Its checks do not apply here, because no code changes: the check is the review of the pull request.

It changes `docs/product-requirements.md`, and is merged after the plugins and the languages are gone from `develop`, so the document never withdraws a requirement early:

| Requirement | Now | After |
| --- | --- | --- |
| FORK-13 | Four languages, use as is | English only |
| FORK-16 | Plugins, switch off at first | Plugins, remove |
| FORK-17 | Chili3D's extras, remove | Adds the videos, which it does not name today |
| ACC-10 | A test plugin can't read the session | Withdrawn, because the app loads no plugins |

The four rows are marked as decided, because the owner decided them. FORK-17 also says that the links to Chili3D's pages are already gone.

The document does not define the word "withdrawn" today, so the same pull request adds it to the section on how to read the tables. The ACC-10 row stays, because IDs are fixed.
