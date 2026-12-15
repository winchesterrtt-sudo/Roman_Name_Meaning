# Roman Names and their Meanings (Roman Cognomina)

**Live page:** [Roman Names and their Meanings](https://www.winchesterrtt.com/roman-name-meaning) on Winchester Rogue Traders. More Roman research tools: [People of the Roman World](https://www.winchesterrtt.com/roman-names), [Roman Gods and Cults](https://www.winchesterrtt.com/roman-gods), [Roman History Timeline](https://www.winchesterrtt.com/roman-history-timeline) and the [Winchester Rogue Traders home page](https://www.winchesterrtt.com/).

A searchable list of 6,496 Roman names - 25 first names (praenomina), 2,562 family names (nomina) and 4,165 surnames (cognomina) - with what they meant, their language of origin, the kind of name, the feminine form and how many people in *People of the Roman World* bore them. By Mark Vickery; a companion to *People of the Roman World*.

## What you can search

- **Name:** any spelling or the feminine form (Secunda finds Secundus).
- **Meaning:** English words (red, lucky, wolf).
- **Filters:** kind of name, language of origin, only names with a meaning. Sort by most common or by name. Click a row for details.

## How the site works

There is no server and no database. `index.html` and `app.js` read one file, `data/cognomina.json` (about 1.2 MB), and search it in the browser. The file is built from `Roman_Cognomina.txt` by `scripts/build_site_data.py` in the `Roman_Cognomina` project folder.

## Sources and licence

Names and counts come from *People of the Roman World* (ancient writers and inscriptions: EDH, CC BY-SA 4.0; EDCS via LIST, CC BY 4.0; EDR, CC BY 4.0; RIB, CC BY 4.0). Meanings for the 500 most common names are written from the Latin and Greek words and checked against Lewis and Short and Liddell, Scott and Jones (Perseus Digital Library, CC BY-SA) and against Wiktionary (CC BY-SA 4.0) through kaikki.org; about 1,900 more were filled from Wiktionary and then checked one by one. Licensed CC BY-SA 4.0; see LICENSE.

## Updating the site

1. In the project folder run `python -I scripts\seed_cognomina.py`, `python -I scripts\apply_meanings.py`, `python -I scripts\check_wiktionary.py`.
2. Run `python -I scripts\build_site_data.py`.
3. Upload the changed files in `WebFiles` to the GitHub repository.
