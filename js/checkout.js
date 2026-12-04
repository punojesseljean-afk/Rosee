/* Rosee prototype | checkout.js: checkout pop-up (address, courier, payment, voucher), placing orders, order history */

    let co = { s: 0, p: 0, code: '', msg: '', coins: 0, pwOk: false }, ad = {};
    const subT = () => Object.entries(cart).reduce((a, [key, q]) => { const [i, k] = ck(key); 
    return a + priceOf(P[i], k) * q }, 0);

    const eta = (a, b) => { 
         const f = n => { 
            const d = new Date(); 
            d.setDate(d.getDate() + n); 
            return d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' }) }; 
            return b == 0 ? 'Today' : f(a) + ' – ' + f(b) };

function calc(c, sub, fee) { 
    const v = { ROSEE10: [300, () => Math.min(Math.round(sub * .1), 150)], '1212': [1000, () => 121], FREESHIP: [500, () => Math.min(fee, 79)] }[c]; if (!v) return null; 
         if (sub < v[0]) return { err: `Spend ${peso(v[0])} or more to use ${c}. Your subtotal is ${peso(sub)}.` }; 
         return { d: v[1]() 
         } 
    }
    
    function openCo() { 
        ad = ld('rad', {})[user.email] || { name: user.name, label: 'Home' }; 
        co = { s: 0, p: 0, code: '', msg: '', coins: 0, pwOk: false }; 
        closeAll(); 
        renderCo(); 
        $('#com').classList.add('show') 
    }

    function useCode(c) { 
        c = c.trim().toUpperCase(); 
        if (!c) { co.code = ''; 
        co.msg = '' } 

    else { 
        const r = calc(c, subT(), SHIP[co.s][1]); 
        if (!r) { co.code = ''; 
        co.msg = 'That code isn’t valid. Try one of the vouchers below.' 
    } 
        
        else if (r.err) { 
            co.code = ''; 
            co.msg = r.err 
        } else { 
            co.code = c; 
            co.msg = '✓ ' + c + ' applied. You save ' + peso(r.d) } } 
        renderCo() 
    }

function totals() {
    const sub = subT(), fee = SHIP[co.s][1]; 
    let d = 0; if (co.code) { 
        const r = calc(co.code, sub, fee); 
    if (r && r.d) d = r.d; 
    else co.code = '' 
}

    /* FREESHIP lowers shipping; other vouchers lower the merchandise. Coins may cover at most 20% of the merchandise left, never shipping. */
   
    const dm = co.code == 'FREESHIP' ? 0 : d, ds = d - dm, merch = sub - dm, maxU = Math.min(coinBal(), Math.floor(merch * COIN.cap * 100)), cu = Math.max(0, Math.min(co.coins || 0, maxU)), cv = cu / 100;
    const pay = Math.round((merch - cv + fee - ds) * 100) / 100, pf = co.p == 4 ? Math.round(pay * PL.fee * 100) / 100 : 0;
    return { sub, fee, d, cu, cv, maxU, pf, tot: Math.round((pay + pf) * 100) / 100 }
}

function renderCo() {
    const { sub, fee, d, tot, cu, cv, maxU, pf } = totals(), F = (k, ph, x = '') => `<input data-f="${k}" placeholder="${ph}" aria-label="${ph}" value="${esc(ad[k] || '')}" ${x}>`;
    $('#cok').innerHTML = `<button class="x" data-act="close">×</button>
    <h3 style="font-size:28px">Checkout</h3>

<div class="cos"><h4>Your items</h4>${Object.entries(cart).map(([key, q]) => { const [i, k] = ck(key), p = P[i]; 
    return `<div class="ordi">
    <span>${esc(p.name)}${varName(p, k) ? ` <small class="vn">· ${esc(varName(p, k))}</small>` : ''} × ${q}</span>
    <span>${peso(priceOf(p, k) * q)}</span>
    </div>` }).join('')}
</div>

<div class="cos">
    <h4>Delivery address</h4>

<div class="ag">${F('name', 'Full name')}${F('phone', 'Mobile number (09XXXXXXXXX)', 'inputmode="tel"')}${F('prov', 'Province')}${F('city', 'City / Municipality')}${F('brgy', 'Barangay')}${F('zip', 'Postal code', 'inputmode="numeric"')}
    <span style="grid-column:1/-1">${F('street', 'House no., street, building')}</span>
</div>

<div class="opts">${['Home', 'Office'].map(l => `<button type="button" class="${ad.label == l ? 'on' : ''}" data-act="lbl" data-v="${l}">${l}</button>`).join('')}</div>
</div>

<div class="cos">
    <h4>Delivery option</h4>
    ${SHIP.map((s, i) => `<button type="button" class="oc ${co.s == i ? 'on' : ''}" data-act="ship" data-i="${i}"><span><b>${s[0]}</b><small>Arrives ${eta(s[2], s[3])}${i == 3 ? ' · Pampanga &amp; Metro Manila' : ''}</small></span>
    <span class="pr">${peso(s[1])}</span></button>`).join('')}
</div>

<div class="cos">
    <h4>Payment method</h4>
    ${PAY.map((s, i) => `<button type="button" class="oc ${co.p == i ? 'on' : ''}" data-act="pay" data-i="${i}"><span><b>${s[0]}</b><small>${s[1]}${i == 4 ? ' · ' + plNote() : ''}</small></span>
    <span class="pr">${co.p == i ? '●' : '○'}</span></button>`).join('')}
</div>

<div class="cos">
    <h4>Voucher</h4>

<div style="display:flex;gap:8px">
    <input id="cc" placeholder="Enter voucher code" aria-label="Voucher code" value="${esc(co.code)}">
    <button type="button" class="btn" data-act="apply">Apply</button>
</div>

    <p style="font-size:13px;color:var(--dusty)">${esc(co.msg)}</p>

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));
    gap:8px">${VCH.map(v => `<button type="button" class="oc ${co.code == v[0] ? 'on' : ''}" data-act="chip" data-c="${v[0]}"><span><b>${v[0]}</b><small>${v[1]}<br>${v[2]}</small></span></button>`).join('')}
    </div>
</div>

<div class="cos">
    <h4>Coins</h4>
    <p style="font-size:13px">You have <b>${cStr(coinBal())}</b> coins (₱1 each). On this order you can use up to <b>${cStr(maxU)}</b>: 20% of the merchandise, never shipping.</p>
    <div style="display:flex;gap:8px">
    <input id="cin" type="number" min="0" step="0.01" placeholder="Coins to use" aria-label="Coins to use" value="${cu ? (cu / 100).toFixed(2) : ''}">
    <button type="button" class="btn alt" data-act="coinuse">Apply</button>
    <button type="button" class="btn alt" data-act="coinmax">Use max</button>
    </div>
</div>

<div class="sumb">
    <div>
    <span>Merchandise subtotal</span>
    <span>${peso(sub)}</span>
</div>
    <div>
    <span>Shipping (${SHIP[co.s][0]})</span>
    <span>${peso(fee)}</span>
</div>
    ${d ? `<div style="color:var(--dusty)"><span>Voucher ${co.code}</span>
    <span>−${peso(d)}</span></div>` : ''}${cu ? `<div style="color:var(--dusty)">
        <span>Coins used (${cStr(cu)})</span>
        <span>−${money(cv)}</span>
</div>` : ''}${pf ? `<div><span>Pay later fee (3.5%)</span>
    <span>${money(pf)}</span>
    </div>` : ''}<div class="tot">
    <span>Total</span>
    <span class="pr">${money(tot)}</span>
</div>${co.p == 4 ? `<div style="color:var(--dusty)">
    <span>Pay later</span>
    <span>You will pay ${money(tot)} by ${dueStr()}</span>
    </div>` : ''}</div>

<p id="coe" role="alert" style="color:var(--dusty);font-weight:500"></p>
    <button type="button" class="btn" data-act="place">${co.p == 4 ? 'Place pay-later order' : 'Place order'} · ${money(tot)}</button>
    <p style="font-size:12px;opacity:.7;text-align:center">Demo store: no real payment is taken, no courier is booked, and vouchers are checked in your browser.</p>`
}

function placeOrder() {
    const bad = m => { $('#coe').textContent = m; 
        $('#coe').scrollIntoView({ block: 'center' }); 
        toast(m) }, t = k => (ad[k] || '').trim();
    const miss = [['name', 'your full name'], ['phone', 'a mobile number'], ['prov', 'your province'], ['city', 'your city or municipality'], ['brgy', 'your barangay'], ['street', 'your house number and street'], ['zip', 'your postal code']].find(([k]) => !t(k));
   
    if (miss) return bad('Please enter ' + miss[1] + '.');
    if (!/^(09|\+639)\d{9}$/.test(t('phone').replace(/[\s-]/g, ''))) return bad('Enter a valid mobile number, like 09171234567.');
    if (!/^\d{4}$/.test(t('zip'))) return bad('Postal code must be 4 digits.');
    const T0 = totals();

    if (co.p == 4) { 
        if (!plData().ok) return plForm(); 
        if (plOverdue()) return bad('Pay later is locked until your overdue order is paid.'); 
        if (T0.tot > plLeft()) return bad('This order (' + money(T0.tot) + ') is more than your remaining limit (' + money(plLeft()) + ').'); 
        if (!co.pwOk) return plPw() 
    }

    const all = ld('rad', {}); all[user.email] = ad; sv('rad', all); earn('addr', 20, 'Saved delivery address');
    const T = totals(), tot = T.tot, s = SHIP[co.s], no = 'RS-' + Math.floor(100000 + Math.random() * 900000), items = Object.entries(cart).map(([key, q]) => { const [i, k] = ck(key); return { id: i, name: P[i].name, price: priceOf(P[i], k), qty: q, opt: varName(P[i], k) } }), due = co.p == 4 ? Date.now() + PL.days * 864e5 : 0; if (T.cu) spendCoins(T.cu, 'Used on ' + no); addSold(items); if (co.p != 4) earn('ord:' + no, 10, 'Order ' + no); sv('ro_' + user.email, [{ no, t: Date.now(), items, a: { name: ad.name, phone: ad.phone, line: [ad.street, ad.brgy, ad.city, ad.prov, ad.zip].join(', ') }, c: s[0], eta: eta(s[2], s[3]), p: PAY[co.p][0], sub: T.sub, fee: T.fee, d: T.d, code: co.code, tot, co: T.cu, pl: co.p == 4 ? 1 : 0, due, pf: T.pf, paid: co.p == 4 ? 0 : Date.now() }, ...orders()]); co.pwOk = false; cart = {}; render();
    $('#cok').innerHTML = `<button class="x" data-act="close">×</button><div style="text-align:center;display:grid;gap:8px"><div style="font-size:46px;color:var(--dusty)">✓</div><h3 style="font-size:28px">Order placed!</h3><p>Thank you, ${esc(ad.name)}. Order <b>${no}</b> is being prepared.</p></div><div class="sumb"><div><span>Deliver to</span><span style="text-align:right">${esc(ad.name)}<br>${esc(ad.street)}, ${esc(ad.brgy)}, ${esc(ad.city)}, ${esc(ad.prov)} ${esc(ad.zip)}</span></div><div><span>Courier</span><span>${s[0]}</span></div><div><span>Arrives</span><span>${eta(s[2], s[3])}</span></div><div><span>Payment</span><span>${PAY[co.p][0]}</span></div>${T.cu ? `<div><span>Coins used</span><span>${cStr(T.cu)} (−${money(T.cv)})</span></div>` : ''}${T.pf ? `<div><span>Pay later</span><span>Pay ${money(tot)} by ${dueStr(due)}</span></div>` : ''}<div class="tot"><span>Total</span><span class="pr">${money(tot)}</span></div></div><button type="button" class="btn" data-act="close">Continue shopping</button>`
}
document.addEventListener('input', e => { const f = e.target.dataset && e.target.dataset.f; if (f) ad[f] = e.target.value });

/* ---- order history (orders.html) ---- */
const status = x => { if (x.pl) return x.paid ? 'Paid' : x.due < Date.now() ? 'Overdue' : 'Pay later'; const m = (Date.now() - x.t) / 6e4; return m < 2 ? 'Preparing' : m < 5 ? 'Shipped' : 'Out for delivery' };
function renderOrders() {
    if (PAGE != 'orders') return; const el = $('#ol');
    if (!user) { el.innerHTML = '<p class="empty">Please log in to see your orders.<br><button class="btn" data-act="user" style="margin-top:12px">Log in or sign up</button></p>'; return }
    const o = orders(), row = (a, b, x = '') => `<div${x}><span>${a}</span><span>${b}</span></div>`;
    el.innerHTML = o.length ? o.map(x => `<article class="ord"><div class="ordh"><b>${esc(x.no)}</b><span>${new Date(x.t).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })}</span><span class="st ${status(x) == 'Overdue' ? 'bad' : ''}">${status(x)}</span></div>${x.items.map(i => `<div class="ordi"><span>${esc(i.name)}${i.opt ? ' <small class="vn">· ' + esc(i.opt) + '</small>' : ''} × ${i.qty}</span><span>${peso(i.price * i.qty)}</span></div>`).join('')}<div class="sumb">${row('Deliver to', '<span style="text-align:right">' + esc(x.a.name) + '<br>' + esc(x.a.line) + '</span>')}${row('Courier', esc(x.c) + ' · arrives ' + esc(x.eta))}${row('Payment', esc(x.p))}${row('Subtotal', money(x.sub))}${row('Shipping', money(x.fee))}${x.d ? row('Voucher ' + esc(x.code), '−' + money(x.d), ' style="color:var(--dusty)"') : ''}${x.co ? row('Coins used (' + cStr(x.co) + ')', '−' + money(x.co / 100), ' style="color:var(--dusty)"') : ''}${x.pl ? row('Pay later fee (3.5%)', money(x.pf)) + row(x.paid ? 'Paid on' : 'Pay by', x.paid ? dueStr(x.paid) : dueStr(x.due) + ` <button class="btn" style="padding:4px 14px" data-act="paynow" data-no="${esc(x.no)}">Pay now</button>`) : ''}<div class="tot"><span>Total</span><span class="pr">${money(x.tot)}</span></div></div></article>`).join('') : '<p class="empty">No orders yet. <a href="shop.html" class="link">Start shopping</a></p>'
}
