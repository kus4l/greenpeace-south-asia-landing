# Greenpeace South Asia — Act Now Landing Page

A fully responsive frontend implementation of the Greenpeace South Asia "Act Now" landing page, built with vanilla HTML, CSS, and JavaScript (no frameworks).

---

## How to Run

1. Clone or download the repository.
2. Open `index.html` directly in any modern browser (Chrome, Firefox, Safari, Edge).
3. No build step, server, or dependency installation required.

---

## Approach

### HTML (`index.html`)
Semantic elements are used throughout: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<form>`, and `<ul>/<li>` for navigation. ARIA attributes (`aria-expanded`, `aria-controls`, `role="alert"`, `aria-live`) are included for screen-reader accessibility. The script tag uses `defer` and sits at the bottom of `<body>`.

### CSS (`css/styles.css`)
- **Mobile-first**: base styles target mobile (`< 768px`), with `@media (min-width: 768px)` and `@media (min-width: 1024px)` overrides layered on top.
- **Design tokens**: all colours, the font stack, and the max-width are defined as CSS custom properties at `:root`, making global changes a one-line edit.
- **Layout**: Flexbox is used for the header and nav; CSS Grid is used for the two-column hero, the social icons grid (3 × 2 → 6 × 1), and the three-column footer.
- **BEM naming**: classes follow `.block__element--modifier` (e.g., `.accordion__item--open`, `.form__input--error`).

### JavaScript (`js/main.js`)
Three isolated init functions are called on `DOMContentLoaded`:
- `initHamburgerMenu()` — toggles the mobile drawer and closes it on outside clicks.
- `initAccordion()` — uses event delegation on the parent container; ensures only one panel is open at a time via `max-height` CSS transition.
- `initFormValidation()` — validates required fields on submit, skips visually hidden fields (e.g., the email field on mobile), and clears errors on `input`.

---

## Challenges

### 1. Getting the banner to stretch full-width and stay centred
The banner section uses a CSS `background-image` with `background-size: cover` and `background-position: center`, which keeps the image cropped and centred at every viewport width. The difficulty was resisting the temptation to constrain it with `max-width` — any width limit causes the image to shrink rather than fill the screen edge-to-edge. The fix was to leave `width: 100%` on the element (the default block behaviour) and only control the minimum height and the overlay, letting the browser handle the crop automatically across breakpoints.

### 2. Finding a suitable font — Greenpeace uses a proprietary typeface
Greenpeace's brand uses a custom typeface that is not available on Google Fonts or any public CDN. Attempts to match it with common web-safe alternatives (Georgia, Times New Roman) looked noticeably off against the mockup. After testing several options, "Source" (Source Serif 4 / Source Sans 3 family) was chosen as it shares the same clean proportions and x-height as the brand font while being a freely available web font. It is referenced as `'Source', serif` in the `:root` token so it can be swapped in a single line if the real typeface is ever licensed.

---

## File Structure

```
/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
    ├── gp-logo.svg
    ├── background.jpg
    ├── facebook.png
    ├── instagram.png
    ├── threads.png
    ├── tiktok.png
    ├── whatsapp.png
    └── x.png
```

---

## Responsive Breakpoints

| Viewport | Width |
|---|---|
| Mobile (base) | < 768 px |
| Tablet | 768 px – 1023 px |
| Desktop | ≥ 1024 px |
