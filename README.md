# StoryKeeper White Label Marketing Site

Production-ready static marketing website focused on qualified partner demo requests.

## File structure

- `index.html`
- `services.html`
- `how-it-works.html`
- `use-cases.html`
- `contact.html`
- `css/styles.css`
- `js/main.js`
- `js/contact-form.js`
- `assets/` (logo + favicon placeholder paths)

## Run locally

No build tools required.

1. Open `index.html` directly in a browser, or
2. Serve the folder with a static server for best behavior:

```bash
python3 -m http.server 8080
```

Then open: `http://localhost:8080`

## Notes

- Fully responsive with mobile navigation.
- Vanilla JS used only for mobile menu, FAQ accordion, and contact form validation.
- Form currently runs client-side success state and is ready to wire to Formspree, Netlify Forms, or a custom endpoint.
- Image URLs currently point to provided remote assets and can be swapped for local files in `assets/` later.
