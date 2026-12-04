/* DEMO ONLY: delete this file, and its <script> line in every page, before going live. */
(async()=>{
 if(!accts['demo@rosee.test']){accts['demo@rosee.test']={name:'Demo Shopper',h:await hp('Rosee123')};sv('ra',accts)}
 const m=document.querySelector('#um .mb');
 if(m&&!m.querySelector('.test-hint'))m.insertAdjacentHTML('beforeend','<p class="test-hint" style="font-size:13px;background:var(--blush);border-radius:12px;padding:8px 12px">Test account: <b>demo@rosee.test</b> / <b>Rosee123</b><br><button type="button" class="btn alt" data-act="demo" style="margin-top:6px;padding:5px 14px">Log in as test user</button></p>');
})();
document.addEventListener('click',e=>{if(e.target.closest('[data-act=demo]')){$('[data-m=in]').click();$('#ue').value='demo@rosee.test';$('#up').value='Rosee123';$('#ub').click()}});
