/* Rosee prototype | app.js: pop-up helpers, sign-in, and the click/keyboard handlers shared by every page */
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(t.h); t.h = setTimeout(() => t.classList.remove('show'), 2200) }
function closeAll() { $('#sr').classList.remove('show'); $$('.panel,#menu,#dim').forEach(e => e.classList.remove('show')); $$('.modal').forEach(e => e.classList.remove('show')); $('#hd').classList.remove('open'); $('#mb').setAttribute('aria-expanded', false) }
function openP(id) { closeAll(); $(id).classList.add('show'); $('#dim').classList.add('show') }
function need(w) { pendQ = $('#qm').classList.contains('show') ? cq : null; closeAll(); $('[data-m=in]').click(); const n = $('#nt'); n.textContent = 'Please log in or sign up to ' + w + '. New here? Choose Sign up.'; n.style.display = ''; $('#um').classList.add('show') }
function setUser() { $('[data-act=user]').style.background = user ? 'var(--blush)' : '' }

document.addEventListener('click', e => {
    const m = e.target.closest('[data-m]'); 
    if (m) { mode = m.dataset.m; 
        $$('[data-m]').forEach(b => b.classList.toggle('on', b == m)); 
        $('#un').style.display = mode == 'up' ? '' : 'none'; 
        $('#ub').textContent = mode == 'up' ? 'Create account' : 'Log in'; 
return }

    if (e.target.classList.contains('modal')) return closeAll();
    const b = e.target.closest('[data-act]'); 
    if (!b) { if (!e.target.closest('#menu,#hd,.mb,.panel,.sw')) closeAll(); 
return }

    const a = b.dataset.act, id = +b.dataset.id;
    const G = { add: 'add items to your cart', hb: 'save items to your wishlist', wr: 'write a review', out: 'check out', wish: 'view your wishlist', cart: 'view your cart' };
    if (G[a] && !user) return need(G[a]);
    if (a == 'menu') { const o = !$('#menu').classList.contains('show'); 
        closeAll(); if (o) { $('#menu').classList.add('show'); 
        $('#dim').classList.add('show'); 
        $('#hd').classList.add('open'); 
        b.setAttribute('aria-expanded', 
    true)  
    } 
}
    else if (a == 'close') closeAll();
    else if (a == 'wish') openP('#wp'); 
    else if (a == 'cart') openP('#cp');
    else if (a == 'user') { if (user) { closeAll(); 
        $('#ah').textContent = 'Hi, ' + user.name + '!'; 
        $('#ae').textContent = user.email; 
        $('#ac').textContent = 'Coins: ' + cStr(coinBal()) + ' (worth ' + money(coinBal() / 100) + ')'; 
        $('#am').classList.add('show') } else { closeAll(); 
        $('#nt').style.display = 'none'; 
        $('#um').classList.add('show') } }

    else if (a == 'f1') { f1 = b.dataset.v; render() } 
    else if (a == 'f2') { f2 = b.dataset.v; render() }
    else if (a == 'hb') { const had = wish.includes(id); 
        wish = had ? wish.filter(x => x != id) : [...wish, id]; 
        render(); 
        if (!had) $$(`.hb[data-id="${id}"]`).forEach(h => h.classList.add('pop')); 
        toast(had ? 'Removed from wishlist' : 'Saved to wishlist'); 
        if (!had) earn('wish', 10, 'First heart today', true) 
    }

    else if (a == 'add') 
        { const k = b.dataset.qv ? qopt : 0, key = id + ':' + k; 
    if ((cart[key] || 0) >= 10) return toast('You can buy up to 10 of each item'); 
        cart[key] = (cart[key] || 0) + 1; 
        render(); 
        toast('Added to cart: ' + P[id].name + (varName(P[id], k) ? ' (' + P[id].opts[k] + ')' : '')) 
    }

    else if (a == 'q') { const key = b.dataset.key; if (!cart[key]) return; 
        cart[key] = Math.min(10, cart[key] + +b.dataset.d); 
        if (cart[key] < 1) delete cart[key]; 
        render() 
    }

    else if (a == 'qv') qv(id);
    else if (a == 'sres') qv(id);
    else if (a == 'gth') { 
        const src = b.querySelector('img').src, gm = document.querySelector('#qb .gm'); 
        let m = gm.querySelector('.pimg'); 
        if (!m) { m = document.createElement('img');
             m.className = 'pimg'; 
             m.alt = ''; gm.prepend(m) } m.src = src; 
             $$('.thumbs button').forEach(x => x.classList.toggle('on', x == b)) 
    }

    else if (a == 'coinuse') { 
        co.coins = Math.min(Math.round((parseFloat($('#cin').value) || 0) * 100), totals().maxU); 
        renderCo() 
    }

    else if (a == 'coinmax') { 
        co.coins = totals().maxU; 
        renderCo() 
    }

    else if (a == 'plsend') plSend();
    else if (a == 'plverify') plVerify();
    else if (a == 'plconfirm') plConfirm();
    else if (a == 'plback') renderCo();
    else if (a == 'paynow') payNow(b.dataset.no);
    else if (a == 'ship') { 
        co.s = +b.dataset.i; 
        renderCo() 
    }

    else if (a == 'pay') { 
        const i = +b.dataset.i; 
        if (i == 4 && plOverdue()) return toast('Pay later is locked until your overdue order is paid.'); 
        co.p = i; if (i == 4 && !plData().ok) return plForm(); 
        renderCo() 
    }

    else if (a == 'lbl') { 
        ad.label = b.dataset.v; 
        renderCo() 
    }

    else if (a == 'apply') useCode($('#cc').value);
    else if (a == 'chip') useCode(b.dataset.c);
    else if (a == 'place') placeOrder();
    else if (a == 'login') doLogin();
    else if (a == 'post') doPost();
    else if (a == 'send') doSend();

    else if (a == 'logout') { 
        user = null; 
        sv('ru', null); 
        loadAccount(); 
        setUser(); 
        closeAll(); 
        render(); 
        toast('You are logged out') 
    }

    else if (a == 'sall') goSearch();
    else if (a == 'sclr') { 
        sq = ''; $('#q').value = ''; 
        render() 
    }

    else if (a == 'wr') { 
        $('#rf').classList.toggle('show'); 
        $('#rf').scrollIntoView({ block: 'center', behavior: 'smooth' }) 
    }

    else if (a == 'gor') $('#rv').scrollIntoView({ behavior: 'smooth' });

    else if (a == 'star') { 
        cs = +b.dataset.v; 
        $$('.pick button').forEach((x, k) => x.classList.toggle('on', k < cs)) 
    }

    else if (a == 'rmm') { 
        pm.splice(+b.dataset.i, 1); 
        showPv() 
    }

    else if (a == 'opt') { 
        qopt = +b.dataset.k || 0; 
        b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x == b)); 
        $('#qp').innerHTML = priceHTML(P[cq], qopt); $('#vl').textContent = varName(P[cq], qopt) 
    }

    else if (a == 'sl' || a == 'sr') $('#row').scrollBy({ left: a == 'sl' ? -420 : 420, behavior: 'smooth' });
    else if (a == 'out') { 
        if (!Object.keys(cart).length) return toast('Your cart is empty'); 
        openCo() 
    }
});

document.addEventListener('submit', e => e.preventDefault());
document.addEventListener('keydown', e => { 
    if (e.key == 'Enter' && e.target.closest && e.target.closest('#uf')) 
        { e.preventDefault(); doLogin() } 
    if (e.key == 'Escape') closeAll(); 
    if (e.key == 'Enter' && e.target.matches('.tile[data-act=qv]')) qv(+e.target.dataset.id) });
document.addEventListener('change', async e => {
    if (e.target.id != 'rm') return;
    for (const f of e.target.files) {
        if (pm.length >= 4) { toast('You can add up to 4 files'); break }
        if (f.type.startsWith('image/')) { const d = await shrink(f); 
        if (d) pm.push({ type: 'image', src: d }); 
    else toast('That image could not be read') 
}
        else if (f.type.startsWith('video/')) { 
            if (f.size > 30e6) toast('Videos must be under 30 MB'); 
            else pm.push({ type: 'video', src: URL.createObjectURL(f) }) 
        }
    }
    e.target.value = ''; showPv()
});

const err = m => { const n = $('#nt'); 
    n.textContent = m; 
    n.style.display = ''; 
    toast(m) };

async function doLogin() {
    const em = $('#ue').value.trim().toLowerCase(), pw = $('#up').value;
    if (!/^\S+@\S+\.\S+$/.test(em)) return err('Enter a valid email address.');
    if (pw.length < 6) return err('Password must be at least 6 characters.');
    const h = await hp(pw);

    if (mode == 'up') {
        if (accts[em]) return err('That email already has an account. Please log in.');
        accts[em] = { name: ($('#un').value.trim() || em.split('@')[0]).slice(0, 40), h }; sv('ra', accts)
    }
    
    else if (!accts[em] || accts[em].h != h) return err('Email or password is incorrect. Check for typos, or choose Sign up if you are new.');
    $('#nt').style.display = 'none'; 
        user = { name: accts[em].name, email: em }; 
        sv('ru', { email: em }); loadAccount(); 
        setUser(); 
        closeAll(); 
        $('#uf').reset(); 
        render(); const g = earn('login', 30, 'Daily login', true, true); toast('Welcome, ' + user.name + '!' + (g ? ' +' + cStr(g) + ' coins for logging in today.' : ''));
    if (pendQ != null) { qv(pendQ); pendQ = null }
}

addEventListener('scroll', () => $('#hd').classList.toggle('sc', scrollY > 10), { passive: true });
setUser(); 
render(); 
earn('login', 30, 'Daily login', true);

/* product gallery: the zoom follows the pointer */
document.addEventListener('mousemove', e => { 
    const g = e.target.closest && e.target.closest('.gm'); 
    if (!g) return; const r = g.getBoundingClientRect(); 
    g.style.setProperty('--x', (e.clientX - r.left) / r.width * 100 + '%'); 
    g.style.setProperty('--y', (e.clientY - r.top) / r.height * 100 + '%') });