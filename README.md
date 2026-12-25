# MS Doors & Windows

Static Netlify site for MS Doors & Windows, Kosovo. The front end uses plain HTML, CSS and vanilla JavaScript; `products.json` drives the catalog, product template, advisor and catalog-aware assistant.

## Main pages

- `index.html` — homepage, collections, projects, developments, partners and contact.
- `catalog.html` — category tabs, data-driven product cards and offline rule-based AI advisor.
- `product.html?id=...` — one product template with facts, CTA and interactive hotspot viewer.
- `404.html` — branded fallback page.

## Owner TODOs before launch

- Confirm the placeholder statistic `Garanci*` and its value in `app.js` (`TODO: owner to confirm`).
- Confirm all catalog technical facts with the supplier. Any uncertain cross-section, chamber, glazing, gasket, reinforcement or weld copy is explicitly marked `TODO` in the UI/data.
- Add the supplied profile cross-section images to `assets/catalog/` and set the matching `image` path in `products.json`. The current build intentionally shows a clean placeholder when an image is absent.
- Add any additional partner logos to `assets/partners/`, then add them to the partner markup in `index.html` so they enter the seamless marquee. Existing real-color logos remain in `assets/company1.png`, `assets/company3.png` and `assets/company4.png`.
- Confirm the opening-hours wording if the business wants fixed hours displayed. The site currently promises a response usually within one working day.
- Contact forms are sent asynchronously to Formspree at `https://formspree.io/f/xpwlnaqw`; the catalog advisor and assistant inputs are kept separate from lead submissions.
- The chat proxy is available at `/api/chat` on Vercel and `/.netlify/functions/chat` on Netlify. Configure the server-only environment variable `groq_api_key` in Vercel or Netlify. `GROQ_API_KEY` and the legacy `ms_groq_api_key` are accepted as fallbacks. If no key is configured, the assistant continues with the offline catalog rules and a safe navigation fallback.

## Media notes

The optimized hero poster/loop and existing optimized project/collection WebP files are used where available. Remaining supplied PNG/JPG assets are retained as fallbacks so existing content is not lost. The hero video uses `preload="metadata"`, a poster, desktop-only playback and `prefers-reduced-motion`/data-saver safeguards.
