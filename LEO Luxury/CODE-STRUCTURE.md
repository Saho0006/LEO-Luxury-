# LEO code structure

## Pages
- `index.html` — home/storefront
- `category.html` — Best Sellers / Mens / Womens / Celebrity pages
- `product.html` — individual product page (kept separate)
- `cart.html` — shopping cart
- `checkout.html` — checkout
- `privacy.html` — privacy policy
- `terms.html` — terms and conditions
- `cookie-policy.html` — cookie policy
- `disclaimer.html` — disclaimers
- `accessibility.html` — accessibility statement

## JavaScript
- `index.js` — home catalogue and homepage interactions
- `category.js` — category-page product selection
- `product.js` — product detail and related products
- `common.js` — shared cart, UI, search and site behavior
- `legal.js` — legal-page behavior and cookie consent

## Styles
- `style.css` — main storefront styling
- `legal_shared.css` — shared legal-page styling

## Perfume photos
All customer-supplied perfume bottle photos belong in **one folder only**:
`perfume-bottles/`

The catalogue points to files in that folder using product IDs.
PNG, JPG, JPEG and WebP are supported. Missing photos automatically
fall back to the built-in LEO bottle graphic.
