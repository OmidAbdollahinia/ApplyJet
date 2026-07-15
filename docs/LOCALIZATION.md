# Localization

Apply Jet supports exactly English (`en`) and Persian (`fa`). Copy is maintained in `lib/i18n.ts` and localized content components.

Rules:

- Every interface route begins with its locale.
- The locale layout owns `lang` and `dir`.
- Persian is natural contemporary writing, not word-for-word translation.
- Proper names and established abbreviations such as IELTS may remain Latin.
- Directional arrows mirror; neutral icons do not.
- Language switching preserves the current path.
- New visible copy must ship in both languages in the same change.
