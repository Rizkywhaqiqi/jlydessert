# JLy Dessert — Sweet Moments

A fresh Next.js site based on the revised 2026 JLy brand guidelines. The previous website is preserved in main and other existing branches until review.

## Run
npm install
npm run dev
npm run build

## Content
Official brand palette: #F3EEEA, #EBE3D5, #B0A695, #776B5D.
Product and lifestyle photos come from the supplied brand guideline; the Salad Bowl and Spicy Tuna Mentai photos are crops from the supplied Instagram reference. Product names not supplied as official SKUs are descriptive previews. No fictional prices, reviews, addresses or ordering links are included. Ordering links, WhatsApp, the Daranante menu file and the outlet map search are configured in app/data.js. Product buttons open a service chooser. Only WhatsApp receives a prefilled product question. Confirm current pricing and branch availability with the chosen service.


## Motion experience
The home page uses 24 alpha WebP assets in `public/jly/motion`, generated using the supplied JLy product references. These are concept images; verify exact food presentation and topping details with the brand before production. The FoodMotion component renders five independent, vertically stacked product sections (no sticky stage). An IntersectionObserver and shared requestAnimationFrame update each nearby section's own scroll progress, with a static reduced-motion fallback. The menu, story, What's On, outlets and contact are separate routes. No new animation dependency or external image requests.
