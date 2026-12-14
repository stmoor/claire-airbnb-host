# Clairy's host app (Painel do anfitrião)

The code of the host dashboard that the **clairy-airbnb-host** skill builds for an Airbnb host: scheduled messages, quick replies and listing texts, each with a copy button that pastes into Airbnb's editor with the automatic details (guest name, dates, Wi-Fi…) as real chips. The app's interface is in Brazilian Portuguese.

This repo holds only code and example config. Each host's own texts live in their messages doc and are filled into a copy of this project when the app is built; they are never committed here.

## Layout

```
index.html     page shell, with build markers for styles and scripts
manifest.txt   build order of every file below
build.py       joins everything into one HTML file
styles/        CSS by area, numbered in cascade order
config/        example config with FILL placeholders: listing.js, details.js,
               messages.js, listing-texts.js, quick-replies.js
core/          text escaping, detail chips, clipboard
components/    UI building blocks
cards/         message, listing-text and quick-reply cards (compose components only)
app/           state, render, events, tabs, mobile nav, header, start, sync
```

Only `config/` and the FILL lines of `index.html` change per host. To change how something looks or works for every host, edit the one component or style file it lives in.

## Build

```sh
git clone --depth 1 https://github.com/stmoor/claire-airbnb-host app-mylisting
# fill app-mylisting/config/*.js and the FILL lines of app-mylisting/index.html
python3 app-mylisting/build.py app-mylisting.html --app app-mylisting
```

`build.py` warns about any FILL left outside comments. Without Python, replace `<!-- build:styles -->` in `index.html` with `<style>` + the CSS files in manifest order + `</style>`, and `<!-- build:scripts -->` with `<script>{` + the JS files in manifest order + `}</script>`.

The full guide to filling and publishing (fields, listing photo, store sync) is in the skill's `references/page-copy-reference.md`.
