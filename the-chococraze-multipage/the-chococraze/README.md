# The ChocoCraze — multi-page immersive website

A responsive standalone HTML/CSS/JavaScript website for The ChocoCraze, with GSAP, ScrollTrigger, Three.js and Lenis.

## Pages
- `index.html` — home / cinematic hero
- `menu.html` — dessert catalogue
- `story.html` — brand story and values
- `wholesale.html` — B2B, bulk and corporate gifting
- `contact.html` — Zomato, WhatsApp and Instagram links

## Run locally
1. Extract the ZIP and open this folder in VS Code.
2. Use VS Code Live Server (recommended) or another local static server.
3. Open `index.html`.

The site loads GSAP, Three.js, Lenis and Google Fonts from CDNs and uses a small number of remote sample product images. Internet access is required for those resources.

## Before publishing
- Replace `assets/images/hero-dessert.png` and sample remote imagery with approved, actual The ChocoCraze product photos.
- Confirm the menu, prices and product availability against the current Zomato outlet listing.
- Verify WhatsApp number, Instagram handle and Zomato URL.
- Add a favicon, Open Graph image, analytics/consent controls and privacy policy as required.
- Test on actual mobile devices and optimize final images to WebP/AVIF.

## Notes
The hero includes a visible generated dessert visual behind the Three.js scene, so it does not appear blank if WebGL is unavailable. The 3D scene, cursor follower, click ripple, magnetic links, image tilt, scroll reveals and responsive mobile navigation are progressively enhanced.

This is a front-end website. It does not include a backend, live stock, payment gateway, order management or CMS. Orders are handed off to Zomato and WhatsApp.
