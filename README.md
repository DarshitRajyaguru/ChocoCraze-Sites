# The ChocoCraze Website

A showcase site for **The ChocoCraze** (`@choco_craze_2025`), a small-batch dessert kitchen. The site shows products only: no prices and no online ordering.

## Pages
- `index.html`: product slider with spinning badge and thumbnail rail, draggable menu track, photo gallery, story block, Find Us, and call-to-action.
- `menu.html`: full catalogue with category filters and a photo lightbox.
- `story.html`: brand story, stats, and follow / Zomato call-to-action.

## Files
- `assets/style.css`: colours, header, slider, cards, animations, responsive rules.
- `assets/app.js`: product catalogue (`CC_ITEMS`), slider, drag track, filters, lightbox, cursor, and scroll animations.
- `assets/cutouts/`: product photos with the background removed (WebP, transparent). Used in the slider, cards, and story page.
- `assets/images/`: original product photos. Used in the gallery and lightbox.

## Before you publish, replace these placeholders
1. Phone number: `+91 00000 00000` and `tel:+910000000000`, in every page (footer, and the Call card on the home page).
2. Zomato link: `https://www.zomato.com/`, in every page. Replace it with the exact restaurant page URL.

## Adding or changing products
Add a cutout (transparent PNG or WebP) to `assets/cutouts/` and the original photo to `assets/images/`, both named after the product id. Then add an entry to `CC_ITEMS` in `assets/app.js`. The slider, menu, gallery, and filters update automatically.
