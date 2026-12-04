/* Rosee prototype | store.js: helpers, storage, accounts, per-account cart/wishlist/orders, cleaning of stored data */
const NIL = { classList: { add() { }, remove() { }, toggle() { }, contains() { return false } }, addEventListener() { }, setAttribute() { }, scrollIntoView() { }, scrollBy() { }, click() { }, focus() { }, closest() { return null }, querySelector() { return null }, querySelectorAll() { return [] } };
/* $ returns a harmless stand-in when an element is missing, so shared code can run on any page */
const $ = s => document.querySelector(s) || { ...NIL, style: {}, dataset: {}, value: '', textContent: '', innerHTML: '' };
const $$ = s => [...document.querySelectorAll(s)];
const PAGE = document.body.dataset.page || 'home';
const ld = (k, d) => { try { return JSON.parse(localStorage.getItem('rosee:' + k)) || d } catch (e) { return d } }, sv = (k, v) => { try { localStorage.setItem('rosee:' + k, JSON.stringify(v)) } catch (e) { } };
const peso = n => '₱' + n.toLocaleString();
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hp = async t => { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('rosee' + t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('') } catch (e) { let h = 5381; for (const c of 'rosee' + t) h = (h * 33) ^ c.charCodeAt(0); return 'x' + (h >>> 0).toString(16) } };

/* ---- cleaning: anything read from storage is checked before use ---- */
/* cart keys look like "2:1" (product 2, option 1); old plain keys count as option 0 */
const cleanCart = o => { const r = {}; if (o && typeof o == 'object') for (const [key, q] of Object.entries(o)) { const [i, k] = ck(key), n = Math.floor(+q); if (Number.isInteger(i) && P[i] && Number.isInteger(k) && k >= 0 && k < P[i].opts.length && n >= 1) { const kk = i + ':' + k; r[kk] = Math.min(10, (r[kk] || 0) + n) } } return r };
const cleanWish = a => Array.isArray(a) ? [...new Set(a.map(Number).filter(i => Number.isInteger(i) && P[i]))] : [];
const cleanAccts = o => { const r = {}; if (o && typeof o == 'object') for (const [e, a] of Object.entries(o)) if (/^\S+@\S+\.\S+$/.test(e) && a && typeof a.name == 'string' && typeof a.h == 'string') r[e] = { name: a.name.slice(0, 40), h: a.h.slice(0, 128) }; return r };
const cleanRv = o => { const r = {}; if (o && typeof o == 'object') for (const [k, a] of Object.entries(o)) { const i = +k; if (!P[i] || !Array.isArray(a)) continue; r[i] = a.slice(0, 50).filter(x => x && Number.isInteger(x.s) && x.s >= 1 && x.s <= 5 && typeof x.n == 'string' && typeof x.t == 'string').map(x => ({ e: String(x.e || '').slice(0, 80), v: x.v ? 1 : 0, n: x.n.slice(0, 40), s: x.s, t: x.t.slice(0, 1000), d: String(x.d || '').slice(0, 30), m: (Array.isArray(x.m) ? x.m : []).filter(m => m && m.type == 'image' && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(m.src)).slice(0, 4) })) } return r };
const cleanOrders = a => Array.isArray(a) ? a.filter(x => x && typeof x.no == 'string' && Array.isArray(x.items)).slice(0, 50).map(x => ({ no: x.no.slice(0, 20), t: +x.t || 0, items: x.items.slice(0, 40).map(i => ({ id: +i.id, name: String(i.name).slice(0, 80), price: +i.price || 0, qty: Math.min(10, Math.max(1, Math.floor(+i.qty) || 1)), opt: String(i.opt || '').slice(0, 40) })), a: { name: String(x.a && x.a.name || '').slice(0, 60), phone: String(x.a && x.a.phone || '').slice(0, 20), line: String(x.a && x.a.line || '').slice(0, 200) }, c: String(x.c || '').slice(0, 30), eta: String(x.eta || '').slice(0, 30), p: String(x.p || '').slice(0, 30), sub: +x.sub || 0, fee: +x.fee || 0, d: +x.d || 0, code: String(x.code || '').slice(0, 12), tot: +x.tot || 0, co: Math.max(0, Math.floor(+x.co) || 0), pl: x.pl ? 1 : 0, due: +x.due || 0, pf: +x.pf || 0, paid: +x.paid || 0 })) : [];

/* ---- state: accounts, session, and each account's own cart, wishlist and orders ---- */
let accts = cleanAccts(ld('ra', {}));
const sessionUser = () => { const u = ld('ru', null); return u && accts[u.email] ? { name: accts[u.email].name, email: u.email } : null };
let wish = [], cart = {}, user = sessionUser(), f1 = 'deal', f2 = 'all', mode = 'in';
function loadAccount() { if (user) { cart = cleanCart(ld('rc_' + user.email, {})); wish = cleanWish(ld('rw_' + user.email, [])) } else { cart = {}; wish = [] } }
function saveState() { if (user) { sv('rc_' + user.email, cart); sv('rw_' + user.email, wish) } }
const orders = () => user ? cleanOrders(ld('ro_' + user.email, [])) : [];
loadAccount();

/* ---- sold counts (shared by this browser) and money formatting ---- */
const cleanSold = o => { const r = {}; if (o && typeof o == 'object') for (const [k, n] of Object.entries(o)) { const i = +k; if (P[i] && Number.isFinite(+n) && +n > 0) r[i] = Math.min(Math.floor(+n), 1e6) } return r };
let soldExtra = cleanSold(ld('sold', {}));
const soldOf = i => SOLD[i] + (soldExtra[i] || 0);
const fmtSold = n => n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'k' : String(n);
const money = n => '₱' + n.toLocaleString(undefined, { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
function addSold(items) { items.forEach(i => { soldExtra[i.id] = (soldExtra[i.id] || 0) + i.qty }); sv('sold', soldExtra) }
