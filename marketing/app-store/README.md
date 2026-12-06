# App Store screenshots

Captioned 1320×2868 screenshots (iPhone 6.9") for the TrainIQ and StrengthIQ App Store listings.

- `slides.mjs`: headline, subhead and source capture for each image, in listing order. `*word*` marks the one red word.
- `template.html`: the layout (charcoal background, cream text, signal red, Space Grotesk and Inter, phone frame).
- `render.mjs`: renders every slide with headless Chrome into `out/<app>/`. It stops with an error if a headline runs past two lines or a subhead wraps.

Source captures come from `public/<app>/assets/screenshots/`. This folder has its own `package.json`, separate from the site's.

```bash
cd marketing/app-store && npm install && npm run render
```

Uses the installed Google Chrome; without it, run `npx playwright install chromium` once.
