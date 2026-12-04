/* Rosee prototype | data.js: products, shipping, vouchers, copy (sample data) */

const CL = [
   ['#C9677F', '#F2B8C6'], 
   ['#D98A9B', '#F7CBD5'], 
   ['#B8536C', '#E58FA8'], 
   ['#D98C72', '#F8D3C2'], 
   ['#C97BA0', '#EBB4CF'], 
   ['#D4747A', '#F5B1B3']
];

const A = {
   lip: (c, d) => `<path d="M40 40V24q10-14 20 0v16z" fill="${c}"/><path d="M44 36V26q6-8 10-2" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="34" y="40" width="32" height="44" rx="5" fill="#fff"/><rect x="34" y="48" width="32" height="7" fill="${d}"/><rect x="39" y="58" width="4" height="22" rx="2" fill="${d}" opacity=".35"/>`,
   jar: (c, d) => `<rect x="22" y="26" width="56" height="18" rx="7" fill="${c}"/><rect x="28" y="30" width="22" height="4" rx="2" fill="#fff" opacity=".45"/><rect x="18" y="44" width="64" height="40" rx="13" fill="#fff"/><rect x="30" y="56" width="40" height="16" rx="8" fill="${d}"/><circle cx="50" cy="64" r="4" fill="${c}"/>`,
   comp: (c, d) => `<circle cx="50" cy="50" r="38" fill="#fff"/><circle cx="50" cy="50" r="28" fill="${d}"/><circle cx="50" cy="50" r="17" fill="${c}" opacity=".55"/><ellipse cx="40" cy="38" rx="8" ry="4" fill="#fff" opacity=".6" transform="rotate(-35 40 38)"/>`,
   bottle: (c, d) => `<rect x="43" y="8" width="14" height="10" rx="3" fill="${c}"/><rect x="39" y="16" width="22" height="14" rx="4" fill="${c}"/><rect x="45" y="30" width="10" height="9" fill="#fff"/><rect x="26" y="38" width="48" height="50" rx="15" fill="#fff"/><rect x="34" y="52" width="32" height="22" rx="8" fill="${d}"/><rect x="31" y="44" width="4" height="34" rx="2" fill="${d}" opacity=".4"/>`,
   tube: (c, d) => `<rect x="38" y="10" width="24" height="16" rx="4" fill="${c}"/><path d="M33 26h34l-5 60H38z" fill="#fff"/><path d="M35 44h30l-1.500 14H36.500z" fill="${d}"/><rect x="39" y="30" width="3" height="40" rx="1.500" fill="${d}" opacity=".4"/>`,
   brush: (c, d) => `<rect x="46" y="42" width="8" height="46" rx="4" fill="#fff"/><rect x="45" y="40" width="10" height="10" fill="${c}"/><path d="M50 6c13 11 14 26 0 36-14-10-13-25 0-36z" fill="${d}"/><path d="M47 14c-3 8-2 14 1 20" stroke="#fff" stroke-opacity=".5" stroke-width="2.500" fill="none" stroke-linecap="round"/>`
};
/* ---- product photos: drop your images in images/products/ (see the README there) ----
   The page looks for images/products/<product-name>.jpg (then .png, .jpeg, .webp).
   If no photo is found, the drawn illustration below is shown instead. */
const IMG_DIR = 'images/products/';
/* ======== PRODUCT IMAGES: change the file path next to each product ========
   Save your photo in the images/products folder, then type its file name below.
   (If a file is missing, the drawn picture is shown instead.) */
const IMG = {
   0: 'images/products/lipcream.png',            // Petal Tint Lip Cream
   1: 'images/products/blushvelvet.png',            // Blush Velvet Compact
   2: 'images/products/serum.png',                // Bloom Glow Serum
   3: 'images/products/mist.png',                  // Rosewater Mist
   4: 'images/products/moisturizer.png',         // Cloud Cream Moisturizer
   5: 'images/products/lip-duo.png',                  // Be YOU Lip Duo
   6: 'images/products/highlighter.png',             // Sunrise Highlighter
   7: 'images/products/brush set.png',            // Soft Focus Brush Set
   8: 'images/products/cleansing balm.png',            // Petal Cleansing Balm
   9: 'images/products/lip oil.png',                    // Rose Lip Oil
   10: 'images/products/night mask.png',               // Bloom Night Mask
   11: 'images/products/palette.png',           // Limited Rosé Palette
   12: 'images/products/cheek blush.png',              // Cheek Blush Stick
   13: 'images/products/foam wash.png',               // Gentle Foam Wash
   14: 'images/products/limited.png',         // Bloom Limited Gift Box
   15: 'images/products/setting spray.png',             // Dewy Setting Spray
};
/* ============================================================== */
const slug = n => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const NEXT_EXT = "var x=['png','jpeg','webp'],n=+this.dataset.n||0;if(n<x.length){this.dataset.n=n+1;this.src=this.src.slice(0,this.src.lastIndexOf('.')+1)+x[n]}else this.remove()";
const photo = i => `<img class="pimg" src="${IMG[i] || IMG_DIR + slug(P[i].name) + '.jpg'}" alt="" loading="lazy" onerror="${NEXT_EXT}">`;
/* Extra photos for the product pop-up gallery: <main photo name>-2.jpg, -3.jpg, -4.jpg. Only the ones that exist are shown. */
const photoSrc = i => IMG[i] || IMG_DIR + slug(P[i].name) + '.jpg';
const extraSrc = (i, k) => photoSrc(i).replace(/\.\w+$/, '-' + k + '.jpg');
const TH_ON = "var t=this.closest('.thumbs');this.closest('button').hidden=false;t.classList.toggle('multi',t.querySelectorAll('button:not([hidden])').length>1)";
const art = (t, i = 0) => { const [c, d] = CL[i % 6]; return `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="92" rx="28" ry="3.500" fill="${c}" opacity=".2"/>${A[t](c, d)}</svg>` + (P[i] ? photo(i) : '') };
const L = ['Rose', 'Peach', 'Berry', 'Nude'], S = ['30ml', '50ml'];
const P = [
   ['Petal Tint Lip Cream', 349, 449, 'makeup', 'lip', 'blush', 1, 'Weightless color with a soft matte finish.', L],
   ['Blush Velvet Compact', 499, 0, 'makeup', 'comp', 'blush', 0, 'A silky powder blush for a natural flush.', L],
   ['Bloom Glow Serum', 699, 899, 'skin', 'bottle', 'bloom', 1, 'A light serum for a fresh, dewy look.', S],
   ['Rosewater Mist', 299, 0, 'skin', 'bottle', 'bloom', 0, 'A cooling spritz for any time of day.', S],
   ['Cloud Cream Moisturizer', 549, 699, 'skin', 'jar', 'bloom', 1, 'Whipped, quick-absorbing daily hydration.', S],
   ['Be YOU Lip Duo', 599, 0, 'limited', 'lip', 'you', 0, 'Two limited shades in one set.', L],
   ['Sunrise Highlighter', 449, 0, 'makeup', 'comp', 'you', 0, 'A soft glow for cheekbones and brow bones.', L],
   ['Soft Focus Brush Set', 399, 0, 'makeup', 'brush', 'you', 0, 'Gentle, dense brushes for blending.', ['Set of 3']],
   ['Petal Cleansing Balm', 379, 0, 'skin', 'jar', 'bloom', 0, 'Melts makeup and leaves skin soft.', S],
   ['Rose Lip Oil', 229, 299, 'makeup', 'tube', 'blush', 1, 'A glossy, nourishing tint for lips.', L],
   ['Bloom Night Mask', 649, 0, 'skin', 'jar', 'bloom', 0, 'An overnight mask for a rested look.', S],
   ['Limited Rosé Palette', 899, 0, 'limited', 'comp', 'you', 0, 'Nine warm pinks, limited run.', ['Palette']],
   ['Cheek Blush Stick', 329, 0, 'makeup', 'tube', 'blush', 0, 'Swipe-on color you can blend with fingers.', L],
   ['Gentle Foam Wash', 249, 0, 'skin', 'tube', 'bloom', 0, 'A soft foam for everyday cleansing.', S],
   ['Bloom Limited Gift Box', 799, 999, 'limited', 'jar', 'bloom', 1, 'Serum, mist and mask in a pretty box.', ['Gift box']],
   ['Dewy Setting Spray', 199, 0, 'makeup', 'bottle', 'blush', 1, 'Locks in your look with a fresh finish.', S]
].map((a, i) => ({ id: i, name: a[0], price: a[1], old: a[2], cat: a[3], type: a[4], col: a[5], deal: a[6], desc: a[7], opts: a[8] }));
const TABS = [['deal', '12.12 Deals!'], ['limited', 'Limited Editions'], ['skin', 'Skin Care'], ['makeup', 'Makeup']];
const TW = { lip: 'lipstick lip', jar: 'cream jar mask balm moisturizer', comp: 'blush powder palette highlighter', bottle: 'serum spray mist', tube: 'tint stick wash cleanser', brush: 'brush tools' }, CW = { skin: 'skin care skincare', limited: 'limited edition', makeup: 'makeup' };
const HOW = { lip: 'Apply from the center of the lips outward and blend with a fingertip. Layer for more color.', jar: 'Smooth a small amount over clean skin. Use morning and night, or as directed on the pack.', comp: 'Tap off extra powder, then sweep onto the cheeks with a soft brush. Build up gradually.', bottle: 'Apply a few drops or sprays to clean skin and follow with moisturizer.', tube: 'Apply a small amount and blend with fingertips or a sponge. Rinse or set as needed.', brush: 'Use light, circular motions to blend product evenly.' };
const HI = { lip: ['Comfortable wear', 'Buildable color', 'Easy to blend'], jar: ['Smooth texture', 'Everyday use', 'Non-greasy feel'], comp: ['Blendable', 'Soft pigment', 'Travel size'], bottle: ['Lightweight', 'Fresh feel', 'Easy to use'], tube: ['Compact', 'Easy to blend', 'Everyday use'], brush: ['Soft bristles', 'Even blending', 'Easy to clean'] };
const CN = { blush: 'Blush', bloom: 'Bloom', you: 'Be YOU' };
const SEED = [['Mia R.', 5, 'Super soft on the skin and the color is so pretty. Will buy again!'], ['Jhen D.', 4, 'Lovely texture and it lasts all day. The packaging is cute too.'], ['Ana L.', 5, 'Gentle and not sticky. My new daily favorite.'], ['Kyla P.', 3, 'Nice, but I wish it came in more shades.']];
/* shipping, payment, vouchers */
const SHIP = [['J&T Express', 49, 3, 5], ['Flash Express', 55, 3, 4], ['LBC Express', 79, 2, 3], ['Lalamove Same-Day', 149, 0, 0]];
const PAY = [['GCash', 'Pay with the GCash app'], ['Maya', 'Pay with the Maya app'], ['Credit / Debit Card', 'Visa or Mastercard'], ['Cash on Delivery', 'Pay the rider when your order arrives'], ['Buy Now, Pay Later', 'Pay in 14 days with a 3.5% fee']];
const VCH = [['ROSEE10', '10% off, up to ₱150', 'Min. spend ₱300'], ['1212', '₱121 off', 'Min. spend ₱1,000'], ['FREESHIP', 'Free shipping up to ₱79', 'Min. spend ₱500']];

/* sold counts: sample starting numbers (they grow when orders are placed) */
const SOLD = [1243, 876, 2310, 540, 1650, 320, 780, 410, 690, 1980, 260, 150, 930, 1120, 205, 1480];
/* coins: 1 coin = P1. Amounts are stored in hundredths of a coin. */
const COIN = { cap: .2, daily: 100, tasks: [['login', 'Daily login', 30, 'Once per day'], ['wish', 'Heart a product', 10, 'First heart each day'], ['search', 'Search for a product', 10, 'First search each day'], ['rev', 'Write a review (20+ characters)', 30, 'Once per product'], ['addr', 'Save your delivery address', 20, 'One time'], ['ord', 'Place and pay for an order', 10, 'Once per order']] };
/* buy now, pay later */
const PL = { fee: .035, days: 14, limit: 3000, age: 18 };

/* ------------------------------------------------------------------
   SIZES AND SHADES: prices per option
   - Shades (Rose, Peach...) cost the same as the listed price.
   - A size costs the listed price (which is the first size) times SIZE_MULT. Example: a P699 serum in 30ml is P1,118 in 50ml.
   - For an exact price on one option, add it to VARIANT_PRICE as 'product number:option', e.g. {'2:50ml':1099}.
   ------------------------------------------------------------------ */
const SIZE_MULT = { '30ml': 1, '50ml': 1.6 };
const VARIANT_PRICE = {};
const ck = key => { const [a, b] = String(key).split(':'); return [+a, +b || 0] };            /* cart key "2:1" = product 2, option 1 */
const priceOf = (p, k = 0) => { const o = p.opts[k] || p.opts[0], v = VARIANT_PRICE[p.id + ':' + o]; return v != null ? v : Math.round(p.price * (SIZE_MULT[o] || 1)) };
const oldOf = (p, k = 0) => { const o = p.old ? Math.round(p.old * (SIZE_MULT[p.opts[k] || p.opts[0]] || 1)) : 0; return o > priceOf(p, k) ? o : 0 };
const varName = (p, k = 0) => p.opts.length > 1 ? (/ml$/.test(p.opts[0]) ? 'Size' : 'Shade') + ': ' + (p.opts[k] || p.opts[0]) : '';
const varies = p => new Set(p.opts.map((_, k) => priceOf(p, k))).size > 1;
