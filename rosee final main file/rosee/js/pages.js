/* Rosee prototype | pages.js: search bar, shop filters from the address (?c= and ?q=), contact form, page start-up */
$('#sort').onchange = render;
function goSearch() { const v = $('#q').value.trim(); if (v) earn('search', 10, 'First search today', true); if (PAGE != 'shop') { location.href = 'shop.html?q=' + encodeURIComponent(v); return } sq = v; f2 = 'all'; $('#sr').classList.remove('show'); render(); $('#shop').scrollIntoView() }
$('#q').addEventListener('input', e => {
    const v = e.target.value.trim(), l = $('#sr'); if (!v) { l.classList.remove('show'); return }
    const r = P.filter(p => inq(p, v));
    l.innerHTML = r.length ? r.slice(0, 5).map(p => `<li><button class="sri" data-act="sres" data-id="${p.id}"><div class="tile">${art(p.type, p.id)}</div><b style="font-weight:500">${p.name}</b><span class="pr">${peso(p.price)}</span></button></li>`).join('') + `<li><button class="sri" data-act="sall" style="color:var(--dusty);font-weight:500">See all ${r.length} result${r.length > 1 ? 's' : ''} in Shop</button></li>` : '<li class="sri">No products found. Try “lip”, “serum” or “blush”.</li>';
    l.classList.add('show')
});
$('#q').addEventListener('keydown', e => { if (e.key == 'Enter') { e.preventDefault(); if ($('#q').value.trim()) goSearch() } });
function doSend() { const f = $$('#cf input,#cf textarea'); if (f.some(x => !x.value.trim())) return toast('Please fill in your name, email and message'); if (!/^\S+@\S+\.\S+$/.test(f[1].value.trim())) return toast('Enter a valid email address'); $('#cf').reset(); toast("Thanks, we'll be in touch.") }

if (PAGE == 'shop') {
    const u = new URLSearchParams(location.search), c = u.get('c');
    if (['blush', 'bloom', 'you', 'limited', 'skin', 'makeup', 'deal'].includes(c)) f2 = c;
    sq = (u.get('q') || '').slice(0, 60); $('#q').value = sq; render()
}
if (PAGE == 'orders') renderOrders();
if (PAGE == 'coins') renderCoins();
