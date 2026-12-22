# JLy content maintenance

The product showcase, original colors, typography, animations and touch controls remain in place. New homepage sections live in app/brand-sections.jsx.

## Verified content
Edit app/data.js. Existing product names and photos are an illustrative prototype, not a verified catalog.
- Set category to Dessert, Salad or Savory after verification.
- Set bestSeller: true only on products confirmed as best sellers. These appear in the Menu filter, not a homepage bestseller section.
- Set isNew: true only for confirmed new items.
- Optional brandContent.news, offers, moments, reviews accept objects with title, description, optional image, alt and url fields. Empty sections remain hidden. Use genuine customer reviews with permission.
- Replace illustrative photos and temporary outlet records with official product photos, locations, hours and order links before launch.
- Confirm the previously provided order links, especially deep links, on mobile before publication.

## Local testing
Run npm install, npm run build, then npm run preview. Check desktop and mobile: hero rotation, swipe, search, modal focus, menu filters, long page scroll, FAQ details, reduced motion and external order links.
