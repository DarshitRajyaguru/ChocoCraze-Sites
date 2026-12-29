# The ChocoCraze Website (Multi-Page Build)

Based on the [CrowdZone](https://juice.designflux.io/) layout, customized for **The ChocoCraze** (`@choco_craze_2025`, H 703, Aakash Residency, Club 07 Road, Gandhinagar/Gujarat, India) with Zomato ordering links, INR (`₹`) pricing, GSAP scroll/entrance animations, and a custom cursor.

## Pages Included
- `index.html` — Home spotlight carousel, **Make It Yours** customizer, marquee, signature menu preview, counter gallery, 3-step ordering strip, custom order / reservation form, and cart drawer.
- `menu.html` — Full filterable dessert catalogue (`All`, `Mousses`, `Cheesecakes`, `Dessert Jars`, `Brownies`, `Dream Tin Cakes`, `Cold Coco`, `Gift Hampers`).
- `story.html` — Brand story, stats strip, counter gallery, CTA banner, and cart drawer.
- `assets/styles.css` — Shared design tokens, custom cursor, hero/card/drawer styles, and responsive rules.
- `assets/app.js` — Shared item catalog, `localStorage` cart state, custom cursor, GSAP animations, and filters.

## Replace Before Publishing
1. Add your product photos and logo under `assets/` (`chococraze-logo.png`, `chocolate-mousse.png`, `blueberry-cheesecake.png`, `dessert-jar.png`, `brownie.png`, `dream-tin-cake.png`, `cold-coco.png`, `gift-hamper.png`).
2. Update `ZOMATO_URL` and the phone number (`+91 XXXXX XXXXX`) in `assets/app.js` and the HTML files.