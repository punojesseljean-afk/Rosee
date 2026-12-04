/* Rosee prototype | coins.js: earning coins, spending coins, the My coins page */
const day = () => new Date().toLocaleDateString('en-CA');
const cStr = u => (u / 100).toFixed(2);
const cleanCoins = o => {
    o = o && typeof o == 'object' ? o : {}; const keys = x => { const r = {}; if (x && typeof x == 'object') for (const k of Object.keys(x).slice(0, 500)) r[String(k).slice(0, 40)] = 1; return r };
    return { bal: Math.max(0, Math.floor(+o.bal) || 0), day: String(o.day || ''), got: Math.max(0, Math.min(COIN.daily, Math.floor(+o.got) || 0)), once: keys(o.once), dk: keys(o.dk), log: (Array.isArray(o.log) ? o.log : []).slice(0, 60).map(x => ({ t: +x.t || 0, l: String(x.l || '').slice(0, 70), a: Math.floor(+x.a) || 0 })) }
};
const coinData = () => user ? cleanCoins(ld('cn_' + user.email, {})) : cleanCoins({});
const saveCoins = c => { if (user) sv('cn_' + user.email, c) };
const coinBal = () => coinData().bal;
/* earn(): each task pays once (per day for daily tasks), and a day's tasks stop at COIN.daily */
function earn(key, amt, label, daily = false, quiet = false) {
    if (!user) return 0; const c = coinData(), d = day();
    if (c.day != d) { c.day = d; c.got = 0; c.dk = {} }
    const seen = daily ? c.dk : c.once; if (seen[key]) return 0;
    const g = Math.min(amt, COIN.daily - c.got); if (g <= 0) return 0;
    seen[key] = 1; c.got += g; c.bal += g; c.log.unshift({ t: Date.now(), l: label, a: g }); saveCoins(c);
    if (!quiet) toast('+' + cStr(g) + ' coins: ' + label); return g
}
function spendCoins(u, label) { const c = coinData(); c.bal = Math.max(0, c.bal - u); c.log.unshift({ t: Date.now(), l: label, a: -u }); saveCoins(c) }
function renderCoins() {
    if (PAGE != 'coins') return; const el = $('#cl2');
    if (!user) { el.innerHTML = '<p class="empty">Log in to collect coins.<br><button class="btn" data-act="user" style="margin-top:12px">Log in or sign up</button></p>'; return }
    const c = coinData(), today = c.day == day(), got = today ? c.got : 0;
    const done = t => t[0] == 'addr' ? c.once.addr : (today && c.dk[t[0]]);
    el.innerHTML = `<div class="sumb"><div><span>Your coins</span><b class="pr" style="font-size:26px">${cStr(c.bal)}</b></div><div><span>Worth</span><span>${money(c.bal / 100)} off at checkout</span></div><div><span>Earned today</span><span>${cStr(got)} of ${cStr(COIN.daily)} daily maximum</span></div></div>
 <p style="font-size:13px;margin:12px 0">1 coin = ₱1. At checkout, coins can cover up to 20% of your merchandise total (after vouchers) and never shipping, so an order can never become free. Demo only: coins live in this browser.</p>
 <h3 class="serif" style="font-size:24px;margin:8px 0">Ways to earn</h3>${COIN.tasks.map(t => `<div class="ordi"><span><b>${t[1]}</b><br><small>${t[3]}</small></span><span class="pr">${done(t) ? '✓ Done' : '+' + cStr(t[2])}</span></div>`).join('')}
 <h3 class="serif" style="font-size:24px;margin:16px 0 8px">History</h3>${c.log.length ? c.log.map(x => `<div class="ordi"><span>${esc(x.l)}<br><small>${new Date(x.t).toLocaleString('en-PH', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</small></span><span class="${x.a < 0 ? '' : 'pr'}">${x.a < 0 ? '−' : '+'}${cStr(Math.abs(x.a))}</span></div>`).join('') : '<p class="empty">No coin activity yet.</p>'}`
}
