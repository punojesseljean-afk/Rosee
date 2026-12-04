/* Rosee prototype | layout.js: header, menu, panels, pop-ups and footer shared by every page, plus focus handling */
(function(){
const TOP=`<div class="demo-bar">Prototype demo: nothing here is real. No real payments, couriers or secure accounts.</div>
<header id="hd">
 <a class="brand" href="index.html" aria-label="Rosee home"><span class="logo"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 3c3 3 6 5 6 9a6 6 0 0 1-12 0c0-4 3-6 6-9z" fill="#fff"/></svg></span>Rosee</a>
 <div class="slogan">Blush. Bloom. Be YOU</div>
 <div class="tools">
  <button class="ib" data-act="wish" aria-label="Wishlist"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/></svg><span class="badge" id="wb"></span></button>
  <button class="ib" data-act="user" aria-label="Log in or sign up"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7"/></svg></button>
  <button class="ib" id="mb" data-act="menu" aria-label="Menu" aria-expanded="false"><span class="bars"><i></i><i></i><i></i></span></button>
 </div>
</header>

<nav id="menu" aria-label="Main"><a href="index.html">Home</a><a href="shop.html">Shop</a><a href="collections.html">Collections</a><a href="about.html">About</a><a href="contact.html">Contact</a></nav>
<div id="dim" data-act="close"></div>
`;
const BOTTOM=`

<footer><div class="serif" style="font-size:22px">Rosee</div><i>Blush. Bloom. Be YOU</i><nav><a href="index.html">Home</a><a href="shop.html">Shop</a><a href="collections.html">Collections</a><a href="contact.html">Contact</a></nav>© 2026 Rosee<p class="proto"><b>Prototype notice:</b> accounts, prices, vouchers, payments and couriers are simulated in your browser. Photos you add are saved only in this browser, and videos only until you leave the page.</p></footer>

<button id="cartb" data-act="cart" aria-label="Open cart"><svg viewBox="0 0 24 24"><path d="M3 4h3l2.500 11h9.500l2-8H7"/><circle cx="10" cy="19.500" r="1.500"/><circle cx="17" cy="19.500" r="1.500"/></svg><span class="badge" id="cb"></span></button>

<aside class="panel" id="wp" role="dialog" aria-modal="true" aria-label="Wishlist"><div class="ph"><h3>Wishlist</h3><button class="x" style="position:static" data-act="close">×</button></div><div class="pb" id="wl"></div></aside>

<aside class="panel" id="cp" role="dialog" aria-modal="true" aria-label="Your cart"><div class="ph"><h3>Your cart</h3><button class="x" style="position:static" data-act="close">×</button></div><div class="pb" id="cl"></div><div class="pf"><div style="display:flex;justify-content:space-between"><b>Total</b><b class="pr" id="ct"></b></div><button class="btn" data-act="out">Checkout</button></div></aside>

<div class="modal" id="um"><div role="dialog" aria-modal="true" aria-label="Log in or sign up" class="mb"><button class="x" data-act="close">×</button><div class="mt"><button class="tab on" data-m="in">Log in</button><button class="tab" data-m="up">Sign up</button></div><p id="nt" role="alert" style="display:none;background:var(--blush);color:var(--dusty);border-radius:12px;padding:8px 12px;font-size:14px"></p><form id="uf" style="display:grid;gap:12px"><input id="un" placeholder="Your name" aria-label="Name" style="display:none"><input id="ue" type="email" required placeholder="Email" aria-label="Email"><input id="up" type="password" required minlength="6" placeholder="Password (6+ characters)" aria-label="Password"><button type="button" class="btn" id="ub" data-act="login">Log in</button></form><p style="font-size:12px;opacity:.7">Demo only: this login is not secure and works only in this browser. Please don't use a real password.</p></div></div>

<div class="modal" id="com"><div role="dialog" aria-modal="true" aria-label="Checkout" class="mb co" id="cok"></div></div>

<div class="modal" id="am"><div role="dialog" aria-modal="true" aria-label="Your account" class="mb"><button class="x" data-act="close">×</button><h3 id="ah" style="font-size:24px"></h3><p id="ae"></p><p id="ac" style="font-weight:500;color:var(--dusty)"></p><a class="btn alt" href="coins.html">My coins</a> <a class="btn alt" href="orders.html">My orders</a><button type="button" class="btn" data-act="logout">Log out</button></div></div>

<div class="modal" id="qm"><div role="dialog" aria-modal="true" aria-label="Product details" class="mb qv" id="qb"></div></div>

<div id="toast" role="status"></div>
`;
document.body.insertAdjacentHTML('afterbegin',TOP);
document.body.insertAdjacentHTML('beforeend',BOTTOM);
const here=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('#menu a').forEach(a=>{if(a.getAttribute('href')==here)a.classList.add('cur')});
/* focus: move into an open pop-up, keep Tab inside it, and return focus when it closes */
const FOC='button,[href],input:not([type=hidden]),select,textarea,[tabindex]:not([tabindex="-1"])';
const openLayer=()=>document.querySelector('.modal.show .mb,.panel.show');
let opener=null,wasOpen=false;
const obs=new MutationObserver(()=>{const L=openLayer();
 if(L&&!wasOpen){wasOpen=true;opener=document.activeElement}
 if(L){if(!L.contains(document.activeElement)){const f=L.querySelector(FOC);(f||L).focus()}}
 else if(wasOpen){wasOpen=false;if(opener&&opener.focus)opener.focus()}});
document.querySelectorAll('.modal,.panel').forEach(e=>obs.observe(e,{attributes:true,attributeFilter:['class']}));
document.addEventListener('keydown',e=>{if(e.key!='Tab')return;const L=openLayer();if(!L)return;
 const f=[...L.querySelectorAll(FOC)].filter(x=>x.offsetParent!==null);if(!f.length){e.preventDefault();return}
 const a=f[0],z=f[f.length-1],out=!L.contains(document.activeElement);
 if(e.shiftKey&&(document.activeElement==a||out)){e.preventDefault();z.focus()}
 else if(!e.shiftKey&&(document.activeElement==z||out)){e.preventDefault();a.focus()}});
})();
