# notthepotato.github.io

My project portfolio, served by GitHub Pages at <https://notthepotato.github.io>.

## Editing it

Everything on the page comes from **`projects.js`**:

- `featured`: the big rows with a picture, a description and links.
- `more`: the table of other GitHub projects.
- `bench`: things in progress that don't have a public repo yet.
- `filters`: the pads on the circuit board. A project shows up under a pad when its `tags` include that pad's `id`. The board has room for 8 pads.

A link can open the page with a filter already on: `https://notthepotato.github.io/?skill=fpga`, with any `id` from `filters`.

The About section (your intro, links and the two drawings) is written straight into `index.html`, and its pictures live in `img/`.

Change the file, commit, push, and the site updates in a minute or two. Browsers keep old copies for a while, so bump the `?v=` number on the `style.css`, `projects.js` and `app.js` links in `index.html` whenever you change one of those files.

Pictures are loaded straight from each project's own repo (`raw.githubusercontent.com/...`), so a project's README images can be reused without copying them here.

## Files

| File | What it does |
|---|---|
| `index.html` | Page structure |
| `style.css` | Colors, type and layout |
| `app.js` | Draws the circuit board, the project list and the filters |
| `projects.js` | The content |
| `img/` | The drawings in the header and About section, and the DIY-Toaster gallery (`img/toaster/`, with small previews in `thumbs/`) |
| `picorv-lab/index.html` | PicoRV Lab without a Pico: a copy of [`web/index.html`](https://github.com/notthepotato/picorv-lab/blob/master/web/index.html) from its repo. Copy it over again when that one changes |
| `bios-deck/index.html` | THE BIOS Deck's demo, made by `demo/build.py` in [its repo](https://github.com/notthepotato/THE-Bios-Deck). Copy it over again when the firmware's menu changes |
| `cyberdeck/` | CYBERDECK and VESPER in the browser, made by `demo/build.py` in [Mini-Cyberdeck](https://github.com/notthepotato/Mini-Cyberdeck#development). `py/` is Pyodide 0.28.3. Build it again when either program changes |
| `human-detector/index.html` | The CYD Human Detector's demo: a copy of [`docs/demo.html`](https://github.com/notthepotato/CYD-Human-Detector/blob/master/docs/demo.html) from its repo, made by `tools/demo/build.py` there. Copy it over again when that one changes |
| `road-scanner/index.html` | Road Scanner's camera alerts as a web page. It lives only here; the alert rules match `ScannerModel.swift` in [the app](https://github.com/notthepotato/IOS-Police-Scanner), so change both |
| `favicon.svg` | Tab icon |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

To preview locally, open `index.html` in a browser.

## License

MIT, see [LICENSE](LICENSE). Except `human-detector/`, the heart beat sensor's demo: that's under the [PolyForm Noncommercial License](https://github.com/notthepotato/CYD-Human-Detector/blob/master/LICENSE), like the sensor itself. Selling it needs permission.
