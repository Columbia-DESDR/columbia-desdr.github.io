# DESDR Main Website

The website for DESDR (Decision Engine for Socioeconomic Disaster Risk), live at <https://columbia-desdr.github.io>.

It is a single-page React app made with [Create React App](https://create-react-app.dev/) (`react-scripts` 5) and deployed to GitHub Pages. The repo also holds a separate Python script, `chirps_pipeline.py`, which prepares satellite data for Sliders. You don't need it to run the website.

---

## 1. Prerequisites

| Tool | Version | Check | Install |
|------|---------|-------|---------|
| Git | any recent | `git --version` | <https://git-scm.com/downloads> (macOS: `xcode-select --install`) |
| Node.js | 18 LTS or newer (tested on 22) | `node -v` | <https://nodejs.org> or `nvm install --lts` |
| npm | 9+ (comes with Node) | `npm -v` | Installed with Node |

You only need Python 3.9+ if you want to run the CHIRPS pipeline. See [section 6](#6-optional-chirps-data-pipeline-python).

> **Tip:** [nvm](https://github.com/nvm-sh/nvm) makes it easy to switch Node versions:
> `nvm install 22 && nvm use 22`

---

## 2. Clone the `erica-website` branch

**Option A: clone only this branch (fastest)**

```bash
git clone --branch erica-website --single-branch https://github.com/Columbia-DESDR/columbia-desdr.github.io.git
cd columbia-desdr.github.io
```

**Option B: clone the whole repo, then switch to the branch**

```bash
git clone https://github.com/Columbia-DESDR/columbia-desdr.github.io.git
cd columbia-desdr.github.io
git checkout erica-website
```

**If you already have the repo cloned:**

```bash
git fetch origin
git checkout erica-website
git pull
```

Run `git branch --show-current` to confirm you're on the right branch. It should print `erica-website`.

---

## 3. Install dependencies

From the repo root:

```bash
npm install
```

This reads `package.json` and `package-lock.json` and creates `node_modules/`, which git ignores. The main packages are:

| Package | Purpose |
|---------|---------|
| `react`, `react-dom` (18) | UI library |
| `react-router-dom` (6) | Client-side routing (`HashRouter`) |
| `react-scripts` (5) | Create React App build, dev server, lint and test tooling |
| `gh-pages` (dev) | Publishes the `build/` folder to the `gh-pages` branch |
| `@testing-library/*`, `web-vitals` | Testing and performance helpers from the CRA template |

Notes:
- npm may print deprecation or `npm audit` warnings. These come from `react-scripts` dependencies and are expected, so **don't** run `npm audit fix --force`, which can break the build.
- If the install fails, delete the installed files and try again: `rm -rf node_modules && npm install`.
- To get exactly the versions in the lockfile, use `npm ci` instead of `npm install`.

---

## 4. Run the site locally

```bash
npm start
```

- This opens <http://localhost:3000> and reloads the page automatically when you save a file.
- The site uses **hash routing**, so pages live at URLs like:
  - `http://localhost:3000/#/` (home)
  - `http://localhost:3000/#/showcase` (all tools)
  - `http://localhost:3000/#/showcase/sliders` (one tool's page)
- If port 3000 is in use, CRA offers to use another port. You can also choose one with `PORT=3001 npm start`.
- Stop the server with `Ctrl + C`.

### Other commands

| Command | What it does |
|---------|--------------|
| `npm run build` | Makes an optimized production build in `build/` (ignored by git) |
| `npx serve -s build` | Serves that production build locally so you can check it before deploying |
| `npm test` | Runs the Jest test runner in watch mode |
| `npm run deploy` | Builds the site and **publishes it to the live site** (see [section 7](#7-deployment)) |

---

## 5. Website architecture

```
columbia-desdr.github.io/
├── public/
│   ├── index.html        # HTML shell; React mounts into <div id="root">
│   └── favicon.ico
├── src/
│   ├── index.js          # Entry point: renders <App /> into #root
│   ├── App.js            # Router + page layout (NavBar / routes / Footer)
│   ├── index.css         # All site styling (one global stylesheet)
│   ├── constants.js      # ★ Site content: tools, deployments, people, pubs, partners
│   ├── components/
│   │   ├── NavBar.js     # Top nav; section links + Showcase dropdown
│   │   ├── Footer.js
│   │   ├── useReveal.js  # Scroll-in animation hook
│   │   └── index.js      # Barrel export
│   ├── pages/
│   │   ├── Home.js       # Landing page: hero, impact, workflow, team, pubs, partners, contact
│   │   ├── Showcase.js   # Grid of every tool and where it's deployed
│   │   ├── ToolPage.js   # Detail page for one tool, chosen by URL slug
│   │   └── index.js      # Barrel export
│   └── images/           # Logos, headshots, product screenshots (imported in constants.js)
├── chirps_pipeline.py    # Separate Python CHIRPS → Sliders data script
├── requirements.txt      # Python dependencies for the pipeline
├── package.json          # npm scripts + JS dependencies
└── package-lock.json
```

### How it fits together

1. **`App.js`** wraps everything in a `HashRouter`. The routes are:

   | Route | Component |
   |-------|-----------|
   | `/` | `Home` |
   | `/showcase` | `Showcase` |
   | `/showcase/:slug` | `ToolPage` |
   | `/survey-your-way`, `/reptile`, `/sliders` | Old URLs that redirect to `/showcase/<slug>` |
   | anything else | Redirects to `/` |

   We use `HashRouter` (URLs with `#/…`) because GitHub Pages can only serve static files. With hash URLs, deep links and page refreshes work without any server configuration.

2. **`constants.js` holds the site's content.** Pages contain almost no hard-coded text. They read these exports:

   | Export | Used for |
   |--------|----------|
   | `toolkit` | Main tools (NOKi/TwoWay, Reptile, Sliders) and the supporting data pipelines. It drives the Home workflow section, the Showcase grid, each `ToolPage`, the NavBar dropdown and the Footer links. |
   | `impact` | The headline numbers in the Home "Impact" band |
   | `useCases`, `partners`, `sponsors` | Home page sections |
   | `principalInvestigators`, `members` | Team section |
   | `publications` | Publications list (shown newest first) |
   | `contact` | Contact email |

3. **Countries are counted automatically.** Home builds its list of countries from every `toolkit[].deployed[].country` value. To make a deployment count toward that list, give it a `country` field.

4. **Navigating the Home page.** NavBar's section links (Impact, Publications, Partners, …) scroll to elements on the Home page by `id`. If you're on another route, they go back to Home first.

### Common edits

- **Add a Sliders country:** add an entry to the Sliders `deployed` array in `src/constants.js`:
  ```js
  {name: 'Kenya', country: 'Kenya', link: sliders('Sliders-kenya', 'config')},
  ```
  The `sliders(repo, path)` helper builds `https://columbia-desdr.github.io/<repo>/<path>`. Name country repos `Sliders-<countryname>`.
- **Add a tool:** add an object to `toolkit` with a unique `slug`. Its Showcase card, `/showcase/<slug>` page, nav entry and footer link are created automatically. Set `supporting: true` for helper tools such as pipelines.
- **Add a person or logo:** put the image in `src/images/`, `import` it at the top of `constants.js`, and reference it in the right array.
- **Add a publication:** append it to `publications`. The list is shown in reverse order, so the newest entry goes last.
- **Change styling:** edit `src/index.css`.

---

## 6. (Optional) CHIRPS data pipeline (Python)

`chirps_pipeline.py` downloads CHIRPS rainfall data from Google Earth Engine and formats it for Sliders. It is **not** part of the website build.

```bash
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt    # earthengine-api, pandas, geopandas, fiona, requests

python3 -c "import ee; ee.Authenticate()"   # one-time Google sign-in
```

You also need a Google Cloud project that is registered for Earth Engine. Set its ID in `initialize_earth_engine()` in the script. Full setup steps, macOS SSL certificate fixes and usage examples are in the docstring at the top of `chirps_pipeline.py`.

Example:

```bash
python3 chirps_pipeline.py --use-gee-boundaries --country-name "Madagascar" \
  --admin-level 2 --admin-names "Toliary-II,Manakara Atsimo"
```

Output CSVs are written to `./output/` by default. Don't commit them.

> `geopandas`/`fiona` need GDAL. If `pip install` fails on them, try `conda install -c conda-forge geopandas` or (macOS) `brew install gdal` first.

---

## 7. Deployment

> ⚠️ **`npm run deploy` publishes to the live site, whatever branch you're on.** It builds the current folder and pushes `build/` to the `gh-pages` branch, which GitHub Pages serves at <https://columbia-desdr.github.io>.

Before you deploy changes from `erica-website`:

1. Check the site locally with `npm start` and with a production build (`npm run build && npx serve -s build`).
2. Get the branch reviewed and merged into `main` through a pull request.
3. Deploy from an up-to-date `main`:
   ```bash
   git checkout main && git pull
   npm install
   npm run deploy
   ```

You need push access to the repo to deploy. The live site usually updates within a minute or two.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `react-scripts: command not found` | Dependencies aren't installed. Run `npm install`. |
| Odd build or module errors after switching branches | `rm -rf node_modules && npm install` |
| A page is blank or shows the Home page | Check that the URL includes `#/`, e.g. `/#/showcase/sliders` |
| An image doesn't show | Make sure it's in `src/images/` and imported in `constants.js`. Import paths are case-sensitive. |
| Deploy fails | Check that you have push access and that GitHub Pages is set to serve from `gh-pages` (repo Settings → Pages) |
| External link broken | Check that the target URL (e.g. the `Sliders-<country>` repo's Pages site) exists |
