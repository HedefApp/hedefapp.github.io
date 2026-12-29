# HedefApp website

The site at https://hedefapp.github.io: a single static page in five languages.

- `index.html`, `stil.css`: the page
- `app/`: the app itself for iPhone, iPad and browsers. **Built from the app repository** (`scripts/web/build.sh`), do not edit by hand
- `.nojekyll`: without it GitHub Pages does not serve `app/_expo`
- `privacy/`: privacy policy in English and Turkish. The app and Play Console link to this address, keep it
- `tr/`: Turkish address for sharing; link previews read it, visitors go on to the main page
- `metinler.js`: all text, one block per language
- `img/`: app screens, named `<language>-<screen>.webp`
- `fonts/`: Figtree (SIL Open Font License, see `fonts/OFL.txt`)
- `app-ads.txt`: read by AdMob from the root of this address. **Do not move or delete it, and do not rename this repository**, or the address changes.
