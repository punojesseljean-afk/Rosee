/* Rosee prototype | paylater.js: Buy Now, Pay Later (demo): verification, limit, fee, due dates */
const cleanPL = o => { o = o && typeof o == 'object' ? o : {}; return { ok: o.ok ? 1 : 0, name: String(o.name || '').slice(0, 60), phone: String(o.phone || '').slice(0, 20), idt: String(o.idt || '').slice(0, 30), last4: String(o.last4 || '').slice(0, 4) } };
const plData = () => user ? cleanPL(ld('pl_' + user.email, {})) : cleanPL({});
const plUsed = () => orders().filter(o => o.pl && !o.paid).reduce((a, o) => a + o.tot, 0);
const plLeft = () => Math.max(0, PL.limit - plUsed());
const plOverdue = () => orders().some(o => o.pl && !o.paid && o.due < Date.now());
const dueStr = t => new Date(t || Date.now() + PL.days * 864e5).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' });
const plNote = () => !plData().ok ? 'Verification needed' : plOverdue() ? 'Locked: overdue order' : money(plLeft()) + ' of ' + money(PL.limit) + ' left';
let plv = { code: '', tries: 0, data: {} };
const plBox = h => { $('#cok').innerHTML = `<button class="x" data-act="close">×</button>${h}` };
const plErr = '<p id="coe" role="alert" style="color:var(--dusty);font-weight:500"></p>';
function plForm(msg = '') {
    plBox(`<h3 style="font-size:26px">Verify to use Pay Later</h3>
        <p style="font-size:13px">Demo only: please use made-up details. We keep only the ID type and the last 4 characters of the number.</p><div class="ag"><input id="pn" placeholder="Full name" aria-label="Full name" value="${esc(ad.name || '')}"><input id="pm" placeholder="Mobile number (09XXXXXXXXX)" aria-label="Mobile number" inputmode="tel" value="${esc(ad.phone || '')}"><label style="font-size:13px">Date of birth<input id="pd" type="date" aria-label="Date of birth"></label><label style="font-size:13px">ID type<select id="pt" aria-label="ID type" style="width:100%"><option>National ID</option><option>Driver's licence</option><option>Passport</option><option>UMID</option></select></label><span style="grid-column:1/-1"><input id="pi" placeholder="ID number (made up)" aria-label="ID number" autocomplete="off"></span></div><p id="coe" role="alert" style="color:var(--dusty);font-weight:500">${esc(msg)}</p><button type="button" class="btn" data-act="plsend">Send verification code</button><button type="button" class="btn alt" data-act="plback">Back to checkout</button>`)
}
function plSend() {

    const v = id => $('#' + id).value.trim(), bad = m => { $('#coe').textContent = m };
    const name = v('pn'), ph = v('pm').replace(/[\s-]/g, ''), dob = new Date(v('pd')), idn = v('pi').replace(/\s/g, '');
    if (!name) return bad('Please enter your full name.');
    if (!/^(09|\+639)\d{9}$/.test(ph)) return bad('Enter a valid mobile number, like 09171234567.');
    if (isNaN(dob)) return bad('Please enter your date of birth.');
    const age = (Date.now() - dob) / 31557600000; if (age < PL.age) return bad('You must be ' + PL.age + ' or older to use Pay Later.'); if (age > 110) return bad('Please check your date of birth.');
    if (!/^[A-Za-z0-9-]{6,20}$/.test(idn)) return bad('Enter an ID number (6 to 20 letters or digits).');
    plv = { code: String(Math.floor(100000 + Math.random() * 900000)), tries: 0, data: { name: name.slice(0, 60), phone: ph.slice(0, 20), idt: v('pt'), last4: idn.slice(-4) } }; plCode()
}
function plCode(msg = '') { plBox(`<h3 style="font-size:26px">Enter your code</h3><p>We "sent" a 6-digit code to ${esc(plv.data.phone)}. Demo only: no text message is sent, so your code is <b>${plv.code}</b>.</p><input id="pc" inputmode="numeric" maxlength="6" placeholder="6-digit code" aria-label="Verification code" autocomplete="off"><p id="coe" role="alert" style="color:var(--dusty);font-weight:500">${esc(msg)}</p><button type="button" class="btn" data-act="plverify">Verify</button><button type="button" class="btn alt" data-act="plback">Back to checkout</button>`) }
function plVerify() {
    if ($('#pc').value.trim() == plv.code) { sv('pl_' + user.email, { ok: 1, ...plv.data }); toast('Verified! Pay Later is ready. Your limit is ' + money(PL.limit)); co.p = 4; renderCo() }
    else if (++plv.tries >= 3) plForm('Too many wrong codes. Please start again.'); else plCode('That code is not right. ' + (3 - plv.tries) + ' tries left.')
}
function plPw() { plBox(`<h3 style="font-size:26px">Confirm it's you</h3><p>Enter your account password to approve this pay-later order.</p><input id="plp" type="password" placeholder="Password" aria-label="Password" autocomplete="current-password"><p id="coe" role="alert" style="color:var(--dusty);font-weight:500"></p><button type="button" class="btn" data-act="plconfirm">Approve order</button><button type="button" class="btn alt" data-act="plback">Back to checkout</button>`) }
async function plConfirm() { const h = await hp($('#plp').value); if (accts[user.email] && accts[user.email].h == h) { co.pwOk = true; placeOrder() } else $('#coe').textContent = 'That password is not right.' }
function payNow(no) { const o = orders(), x = o.find(y => y.no == no); if (!x || !x.pl || x.paid) return; x.paid = Date.now(); sv('ro_' + user.email, o); earn('ord:' + no, 10, 'Order ' + no + ' paid'); toast('Paid ' + money(x.tot) + '. Your pay-later limit is back.'); renderOrders() }
document.addEventListener('keydown', e => { if (e.key != 'Enter') return; const id = e.target.id; if (id == 'plp') plConfirm(); else if (id == 'pc') plVerify(); else if (id == 'cin') $('[data-act=coinuse]').click() });
