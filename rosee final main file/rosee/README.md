# Rosee (prototype)

Soft-pink beauty shop prototype. Plain HTML, CSS and JavaScript. No build step, no backend.

## Run it
Easiest: open `index.html`. For the most reliable result (especially in Firefox, which treats each local file as a separate site and would not carry your login and cart between pages), serve the folder:

    python3 -m http.server 8000     # then open http://localhost:8000

## Structure
    index.html        home: hero video, search, deals carousel
    shop.html         full grid, filters, sort  (?c=blush|bloom|you|limited|skin|makeup|deal  ?q=search)
    collections.html  Blush / Bloom / Be YOU
    about.html        brand story
    contact.html      contact form
    orders.html       My orders, pay-later due dates, Pay now (needs login)
    coins.html        My coins: balance, ways to earn, history (needs login)
    css/styles.css    all styling
    js/data.js        products, shipping, vouchers, copy (sample data: edit here)
    js/store.js       storage, accounts, per-account cart/wishlist/orders, cleaning of stored data
    js/layout.js      header, menu, panels, pop-ups, footer shared by every page + focus handling
    js/products.js    cards, carousel, shop grid, quick view, reviews, countdown
    js/coins.js       earning and spending coins, My coins page
    js/checkout.js    checkout (address, courier, payment, voucher, coins), orders
    js/paylater.js    Buy Now, Pay Later: verification, limit, fee, due dates
    js/app.js         click/keyboard handlers, sign-in
    js/pages.js       search bar, shop filters, contact form
    js/demo-data.js   TEST ACCOUNT. Delete this file and its <script> line in each page before going live.

Product photos: put images in `images/products/` (file names are listed in the README.txt there). Add `-2`, `-3`, `-4` to a name for extra gallery photos (thumbnails and hover zoom appear in the product pop-up). Products without a photo keep their drawn picture.
Add `makeup.mp4` next to `index.html` to replace the animated hero.

## Sizes and shades
Sizes change the price (50ml = listed price x 1.6 by default, set in `SIZE_MULT` in `js/data.js`; exact prices per option go in `VARIANT_PRICE`). Shades keep the same price. The cart, checkout and My orders all show the chosen size or shade, and the same product in two sizes sits on two cart lines.

## Coins, pay later, sold counts
- 1 coin = P1. At checkout coins can cover at most 20% of the merchandise left after vouchers, never shipping, so an order can never be free.
- Earn: daily login 0.30, first heart each day 0.10, first search each day 0.10, review of 20+ characters 0.30 (once per product), save address 0.20 (once), each paid order 0.10. All tasks together stop at 1.00 coin per day.
- Pay Later: 14 days, flat 3.5% fee, P3,000 limit (fee counts), one-time verification (details + demo code), password re-entered on every pay-later order. An overdue unpaid order locks Pay Later. Coins earned for the order are paid when it is paid.
- Sold counts: sample starting numbers (js/data.js, SOLD) that grow when orders are placed. Shop has a "Best selling" sort.
- All limits and numbers live in js/data.js (COIN, PL, SOLD, SHIP, VCH).

## Demo only (needs a real server to be real)
- Login: stored in this browser, not secure. Don't use real passwords.
- Prices and voucher codes: checked in the browser, so a determined visitor can change them.
- Payments (GCash, Maya, card, COD) and couriers: simulated. Nothing is charged or booked.
- Coins, pay-later limit and verification: stored in this browser, so a determined person could edit them. The demo code is shown on screen because no text message is sent.
- Sold counts: shared by this browser only, not by all shoppers.
- Photos in reviews: saved in this browser only. Videos last until the page is closed.
- Orders, carts, wishlists and reviews: per browser, not shared between devices.
