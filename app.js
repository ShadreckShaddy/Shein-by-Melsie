// ===== MELSIE - 
let page='home', cart=[], filterCat='All', searchQ='', adminProductsExpanded=false, trackSearch='', lightboxList=[], lightboxIndex=0;
const MENU=[
 {id:'home',icon:'fa-solid fa-house',label:'Home'},
 {id:'shop',icon:'fa-solid fa-bag-shopping',label:'Shop'},
 {id:'calculator',icon:'fa-solid fa-calculator',label:'Calculator'},
 {id:'payments',icon:'fa-solid fa-credit-card',label:'Payments'},
 {id:'how',icon:'fa-solid fa-box-open',label:'How It Works'},
 {id:'cart',icon:'fa-solid fa-cart-shopping',label:'Cart'},
 {id:'order',icon:'fa-solid fa-pen-to-square',label:'Pre-Order'},
 {id:'track',icon:'fa-solid fa-truck-fast',label:'Track Order'},
 {id:'deposits',icon:'fa-solid fa-wallet',label:'Deposit Tracker'},
 {id:'help',icon:'fa-solid fa-comments',label:'Help / FAQ'},
 {id:'profile',icon:'fa-solid fa-user',label:'My Profile'},
 {id:'admin',icon:'fa-solid fa-user-shield',label:'Admin'},
 {id:'contact',icon:'fa-brands fa-whatsapp',label:'Contact'},
];

// ===== NAV =====
function showPage(p){
  // If user taps Profile and NOT logged in -> go to Splash 4 Login (hide app behind splash)
  if(p==='profile' && !isLoggedIn()){
    document.body.classList.add('auth-mode');
    let sp=document.getElementById('splash'); if(sp) sp.classList.add('show');
    document.body.style.overflow='hidden';
    goSplash(4);
    return;
  }
  page=p; renderMenu(); renderPage(); renderBottomNav();
  let sb=document.getElementById('sidebar'); if(sb) sb.classList.remove('open');
  let ov=document.getElementById('overlay'); if(ov) ov.classList.remove('show');
  window.scrollTo({top:0,behavior:'smooth'});
}
function renderMenu(){
  let mm=document.getElementById('mainMenu'); if(!mm) return;
  mm.innerHTML=MENU.map(m=>`<button class="${m.id===page?'active':''}" onclick="showPage('${m.id}')"><i class="${m.icon}"></i> ${m.label} ${m.id==='cart'&&cart.length?`(${cart.reduce((s,i)=>s+i.qty,0)})`:''}</button>`).join('');
  let cc=document.getElementById('cartCount'); if(cc) cc.innerText=cart.reduce((s,i)=>s+i.qty,0);
}
function renderBottomNav(){
  let bn=document.getElementById('bottomNav'); if(!bn) return;
  let items=[{id:'home',icon:'fa-solid fa-house',label:'Home'},{id:'shop',icon:'fa-solid fa-bag-shopping',label:'Shop'},{id:'cart',icon:'fa-solid fa-cart-shopping',label:'Cart'},{id:'track',icon:'fa-solid fa-truck-fast',label:'Track'},{id:'profile',icon:'fa-solid fa-user',label:'Profile'}];
  bn.innerHTML=items.map(m=>`<button class="${m.id===page?'active':''}" onclick="showPage('${m.id}')"><i class="${m.icon}"></i>${m.label}${m.id==='cart'&&cart.length?` (${cart.reduce((s,i)=>s+i.qty,0)})`:''}</button>`).join('');
}
function showToast(m){ let t=document.getElementById('toast'); if(!t) return; t.innerText=m; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3500); }
function copyText(t){ if(navigator.clipboard) navigator.clipboard.writeText(t); showToast('Copied: '+t); }
function copyContact(){ copyText('0786895623'); }
function openWhatsAppGeneral(){ window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hi Melsie! I need help with shopping.')}`,'_blank'); }





// ===== SPLASH - BULLETPROOF - Uses inline style, not CSS class =====
let splashStep = 1;
function checkSplash(){
  let seen = localStorage.getItem('melsie_seen_splash');
  if(isLoggedIn()) return;
  if(!seen){
    let sp=document.getElementById('splash');
    if(!sp){ console.log('SPLASH DIV MISSING - check index.html'); return; }
    document.body.classList.add('auth-mode');
    sp.style.display='flex';
    sp.classList.add('show');
    document.body.style.overflow='hidden';
    goSplash(1);
  }
}
function goSplash(n){
  console.log('goSplash called:', n); // Check console - if you don't see this, button is not connected
  splashStep = n;
  for(let i=1;i<=4;i++){
    let el=document.getElementById('splash'+i);
    let dot=document.getElementById('dot'+i);
    if(!el){ console.log('MISSING splash'+i+' - index.html is old!'); continue; }
    // FORCE with inline style - ignores CSS
    el.style.display = (i===n) ? 'block' : 'none';
    if(i===n) el.classList.add('active'); else el.classList.remove('active');
    if(dot){
      dot.style.background = (i===n) ? '#ff2e88' : '#ddd';
      dot.style.width = (i===n) ? '28px' : '10px';
      dot.style.borderRadius = (i===n) ? '20px' : '50%';
    }
  }
  let num=document.getElementById('splashStepNum'); if(num) num.innerText=n;
  let nextBtn=document.getElementById('splashNextBtn');
  let skipTop=document.getElementById('splashSkipTop');
  let dots=document.getElementById('splashDots');
  let label=document.getElementById('splashStepLabel');
  if(n===4){
    if(nextBtn) nextBtn.style.display='none';
    if(skipTop) skipTop.style.display='none';
    if(dots) dots.style.display='none';
    if(label) label.style.display='none';
    toggleAuthMode('login');
  }else{
    if(nextBtn) nextBtn.style.display='block';
    if(skipTop) skipTop.style.display='block';
    if(dots) dots.style.display='flex';
    if(label) label.style.display='block';
    if(nextBtn) nextBtn.innerHTML = n===3 ? 'Next - Login →' : 'Next →';
  }
}
function nextSplash(){
  console.log('Next clicked, current:', splashStep);
  if(splashStep<4) goSplash(splashStep+1);
  else console.log('Already on 4');
}
function splashGoToLogin(){ goSplash(4); }
function skipSplash(){ goSplash(4); }
function finishSplash(){
  localStorage.setItem('melsie_seen_splash','1');
  let s=document.getElementById('splash'); if(s){ s.style.display='none'; s.classList.remove('show'); }
  document.body.classList.remove('auth-mode');
  document.body.style.overflow='';
}
function skipAuthToGuest(){ finishSplash(); showToast('Browsing as Guest'); showPage('home'); }




function splashLogin(){ goSplash(4); }
function splashSignUp(){ goSplash(4); toggleAuthMode('signup'); }
// Swipe
let splashTouchX = null;
document.addEventListener('touchstart', e=>{ if(document.getElementById('splash')?.classList.contains('show')) splashTouchX = e.touches[0].clientX; }, {passive:true});
document.addEventListener('touchend', e=>{ if(splashTouchX===null) return; let diff = e.changedTouches[0].clientX - splashTouchX; if(diff < -50 && splashStep<4) nextSplash(); if(diff > 50 && splashStep>1) goSplash(splashStep-1); splashTouchX=null; });

// ===== LOGIN / SIGNUP - ON SPLASH 4 ONLY =====
// SINGLE toggle - no duplicate
function toggleAuthMode(mode){
  let lb=document.getElementById('loginBox');
  let sb=document.getElementById('signupBox');
  if(lb) lb.style.display = mode==='login' ? 'block' : 'none';
  if(sb) sb.style.display = mode==='signup' ? 'block' : 'none';
  let lt=document.getElementById('authLoginTab');
  let st=document.getElementById('authSignupTab');
  if(lt) lt.className = mode==='login' ? 'btn' : 'btn secondary';
  if(st) st.className = mode==='signup' ? 'btn' : 'btn secondary';
}
function showForgotBox(){ let b=document.getElementById('forgotBox'); if(b) b.style.display = b.style.display==='none' ? 'block' : 'none'; let email=document.getElementById('loginEmail')?.value; if(email && document.getElementById('forgotEmail')) document.getElementById('forgotEmail').value=email; }
async function doForgotPassword(){
  let email=document.getElementById('forgotEmail')?.value.trim().toLowerCase() || document.getElementById('loginEmail')?.value.trim().toLowerCase();
  if(!email || !email.includes('@')) return showToast('Enter valid email');
  showToast('Sending reset link...');
  let res = await realSendResetEmail(email);
  let msgEl=document.getElementById('forgotMsg');
  if(res.error){ if(msgEl) msgEl.innerHTML=`<span style="color:#c00">${res.error}</span>`; return showToast(res.error); }
  if(msgEl) msgEl.innerHTML=`<span style="color:#16A34A">✅ Reset link sent to ${email}. Check inbox + spam.</span>`;
  showToast('Reset link sent! Check email');
}
async function doAuthLogin(){
  let email=document.getElementById('loginEmail').value.trim().toLowerCase();
  let pass=document.getElementById('loginPass').value;
  if(!email||!pass) return showToast('Enter Email & Password');
  showToast('Logging in...');
  let res = await realLogin(email, pass);
  if(res.error) return showToast(res.error);
  finishSplash();
  showToast(`Welcome back ${res.user.name}!`);
  showPage('home'); // After login -> Home
}
async function doAuthSignUp(){
  let name=document.getElementById('signupName').value.trim();
  let phone=document.getElementById('signupPhone').value.trim();
  let city=document.getElementById('signupCity').value.trim();
  let email=document.getElementById('signupEmail').value.trim().toLowerCase();
  let pass=document.getElementById('signupPass').value;
  let pass2=document.getElementById('signupPass2').value;
  if(!name||!phone||!email||!pass) return showToast('Fill Name, WhatsApp, Email & Password');
  if(!email.includes('@')) return showToast('Enter valid email');
  if(pass.length<6) return showToast('Password must be 6+ chars');
  if(pass!==pass2) return showToast('Passwords do not match');
  showToast('Creating account...');
  let res = await realSignUp(name, phone, city, email, pass);
  if(res.error) return showToast(res.error);
  finishSplash();
  showToast(`Welcome ${name}! Account created`);
  showPage('home');
}
// Old names - keep for compat
async function doRealLogin(){ return doAuthLogin(); }
async function doRealSignUp(){ return doAuthSignUp(); }
async function doRealLogout(){
  try{ localStorage.setItem('melsie_cart_guest', JSON.stringify(cart)); }catch(e){}
  try{ await realLogout(); }catch(e){ userLogout(); }
  showToast('Logged out - Browsing as Guest');
  showPage('home');
}
function doUserLogout(){ doRealLogout(); }
function saveProfile(){
  let u=getUser(); if(!u) return;
  u.name=document.getElementById('editName').value.trim()||u.name;
  u.phone=document.getElementById('editPhone').value.trim()||u.phone;
  u.city=document.getElementById('editCity').value.trim()||u.city;
  saveUser(u); showToast('Profile saved!'); renderPage(); renderMenu();
}
async function doForgotPasswordLoggedIn(){
  let u=getUser(); if(!u || !u.email) return showToast('No email on profile');
  showToast('Sending reset link to '+u.email);
  let res = await realSendResetEmail(u.email);
  if(res.error) return showToast(res.error);
  showToast('Reset link sent to '+u.email);
  let m=document.getElementById('changePassMsg'); if(m) m.innerHTML=`<span style="color:#16A34A">✅ Reset link sent to ${u.email}</span>`;
}
async function doUpdatePassword(){
  let p1=document.getElementById('newPass1')?.value;
  let p2=document.getElementById('newPass2')?.value;
  if(!p1||p1.length<6) return showToast('Password must be 6+ chars');
  if(p1!==p2) return showToast('Passwords do not match');
  let res = await realUpdatePassword(p1);
  if(res.error) return showToast(res.error);
  showToast('Password updated! You are logged in');
  history.replaceState({}, '', location.pathname);
  showPage('profile');
}
async function doChangePasswordLoggedIn(){
  let p1=document.getElementById('changePass1')?.value;
  let p2=document.getElementById('changePass2')?.value;
  if(!p1||p1.length<6) return showToast('Password must be 6+ chars');
  if(p1!==p2) return showToast('Passwords do not match');
  showToast('Updating password...');
  let res = await realUpdatePassword(p1);
  let m=document.getElementById('changePassMsg');
  if(res.error){ if(m) m.innerHTML=`<span style="color:#c00">${res.error}</span>`; return showToast(res.error); }
  if(m) m.innerHTML=`<span style="color:#16A34A">✅ Password updated successfully!</span>`;
  document.getElementById('changePass1').value=''; document.getElementById('changePass2').value='';
  showToast('Password updated!');
}

// ===== LIGHTBOX =====
function openLightbox(id, list){
  lightboxList = list && list.length ? list : PRODUCTS_LIVE;
  lightboxIndex = lightboxList.findIndex(p=>p.id===id);
  if(lightboxIndex<0) lightboxIndex=0;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow='hidden';
}
function updateLightbox(){
  let p = lightboxList[lightboxIndex]; if(!p) return;
  document.getElementById('lbImg').src=p.img;
  document.getElementById('lbName').innerText=p.name;
  document.getElementById('lbDesc').innerText=p.desc;
  document.getElementById('lbBadge').innerText=p.tag||p.cat;
  document.getElementById('lbPrice').innerText='$'+p.price;
  document.getElementById('lbOld').innerText='$'+p.old;
  document.getElementById('lbTotal').innerText=' +$1 fee = $'+(p.price+1);
  document.getElementById('lbCat').innerText=p.cat+' • Tap Add to Cart to order';
  document.getElementById('lbAddBtn').onclick=()=>{ addToCart(p.id); closeLightbox(); };
}
function lightboxNav(dir, e){ if(e) e.stopPropagation(); lightboxIndex=(lightboxIndex+dir+lightboxList.length)%lightboxList.length; updateLightbox(); }
function closeLightbox(e){ if(e) e.stopPropagation(); let lb=document.getElementById('lightbox'); if(lb) lb.classList.remove('open'); if(!document.getElementById('splash')?.classList.contains('show')) document.body.style.overflow=''; }
document.addEventListener('keydown', e=>{ if(document.getElementById('lightbox')?.classList.contains('open')){ if(e.key==='Escape') closeLightbox(); if(e.key==='ArrowRight') lightboxNav(1); if(e.key==='ArrowLeft') lightboxNav(-1); } });

// ===== CART =====
function saveCart(){ saveCartForUser(); let cc=document.getElementById('cartCount'); if(cc) cc.innerText=cart.reduce((s,i)=>s+i.qty,0); }
function loadCartOnStart(){ cart = loadCartForUser(); saveCart(); }
function addToCart(id){
  if(isAdmin()) return showToast('Admin mode: Add to Cart is hidden. Logout Admin to shop.');
  let it=cart.find(i=>i.id===id);
  if(it) it.qty++;
  else { let p=PRODUCTS_LIVE.find(x=>x.id===id); if(!p) return; cart.push({...p, qty:1}); }
  saveCart(); showToast('Added to cart!'); renderPage(); renderMenu(); renderBottomNav();
}
function changeQty(id, d){ let it=cart.find(i=>i.id===id); if(!it) return; it.qty+=d; if(it.qty<=0) cart=cart.filter(i=>i.id!==id); saveCart(); renderPage(); }
function removeFromCart(id){ cart=cart.filter(i=>i.id!==id); saveCart(); renderPage(); }
function clearCart(){ cart=[]; saveCart(); renderPage(); }
function calcTotal(){ let sub=cart.reduce((s,i)=>s+i.price*i.qty,0); let fee=sub>=50?0:(sub===0?0:2); return {sub, fee, total:sub+fee}; }
function checkoutWhatsApp(){
  if(!cart.length) return showToast('Cart is empty');
  let u = getUser();
  if(!u){
    let phone = prompt('Enter your WhatsApp number to place order\ne.g. 0786895623');
    if(!phone) return showToast('Order cancelled - WhatsApp number needed');
    let name = prompt('Your Name:') || 'Customer';
    saveUser({name, phone: phone.trim(), city:'', createdAt: Date.now()});
    u = getUser();
  }
  let t = calcTotal();
  let items = cart.map(i=>({id:i.id, name:i.name, price:i.price, qty:i.qty, img:i.img, icon:i.icon}));
  let order = createOrder({name:u.name, phone:u.phone, city:u.city||'', email:u.email||'', items, total:t.total});
  cart=[]; saveCart();
  let msg=`Hi Melsie! New Order ${order.id}%0AName: ${u.name}%0APhone: ${u.phone}%0A%0A`+items.map(i=>`• ${i.name} - $${i.price} x ${i.qty} = $${i.price*i.qty}`).join('%0A')+`%0A%0ASubtotal: $${t.sub}%0AFee: $${t.fee}%0A*Total: $${t.total}*%0ADeposit 50%: $${(t.total/2).toFixed(2)}%0AOrder ID: ${order.id}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${msg}`,'_blank');
  showToast(`Order ${order.id} created!`);
  showPage('track');
}
function submitOrder(){
  let name=document.getElementById('oName').value.trim(), phone=document.getElementById('oPhone').value.trim(), city=document.getElementById('oCity').value.trim(), itemsText=document.getElementById('oItems').value.trim();
  if(!name||!phone||!itemsText) return showToast('Fill Name, Phone & Items');
  let existing=getUser();
  saveUser({name, phone, city, email: existing?.email||'', createdAt: Date.now()});
  let order = createOrder({name, phone, city, email: existing?.email||'', items:[{name:itemsText, price:0, qty:1}], total:0});
  let msg=`Hi Melsie! New Pre-Order ${order.id}%0AName: ${name}%0APhone: ${phone}%0ACity: ${city}%0AItems:%0A${encodeURIComponent(itemsText)}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${msg}`,'_blank');
  showToast(`Pre-Order ${order.id} created!`);
  showPage('track');
}

// ===== ADMIN =====
function adminLogin(){
  let pin=document.getElementById('adminPin')?.value.trim();
  if(!pin) return showToast('Enter PIN');
  if(pin===ADMIN_PIN){ setAdmin(true); showToast('Admin logged in'); renderPage(); renderMenu(); }
  else showToast('Wrong PIN. Try 1234');
}
function adminLogout(){ setAdmin(false); showToast('Admin logged out'); renderPage(); renderMenu(); }
function adminSetStatus(id, status){ if(!status) return; updateOrder(id,{status}); showToast('Status updated'); renderPage(); }
function adminSetTotalPrompt(id){ let v=prompt('New Total for '+id+' (e.g. 25):'); if(v){ updateOrder(id,{total:parseFloat(v)}); showToast('Total updated'); renderPage(); } }
function addPaymentPrompt(id){ let v=prompt('Payment amount for '+id+' (e.g. 10):'); if(!v) return; let o=getOrders().find(x=>x.id===id); if(!o) return; let amt=parseFloat(v); let payments=[...(o.payments||[]), {amount:amt, date:new Date().toLocaleDateString(), method:'Manual'}]; updateOrder(id,{paid:(o.paid||0)+amt, payments}); showToast('Payment added $'+amt); renderPage(); }
function adminDeleteOrder(id){ if(!confirm('Delete order '+id+'?')) return; saveOrders(getOrders().filter(o=>o.id!==id)); showToast('Order deleted'); renderPage(); }
function adminDeleteProduct(id){ if(!confirm('Delete product?')) return; PRODUCTS_LIVE=PRODUCTS_LIVE.filter(p=>p.id!==id); showToast('Product deleted'); renderPage(); }
function adminAddProduct(){
  let name=document.getElementById('newName').value.trim(), price=parseFloat(document.getElementById('newPrice').value), cat=document.getElementById('newCat').value.trim()||'New';
  if(!name||!price) return showToast('Fill Name & Price');
  PRODUCTS_LIVE.unshift({id:Date.now(), name, price, old:price+8, cat, tag:'New', desc:'New product from Melsie.', img:'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80', icon:'fa-solid fa-shirt'});
  showToast('Product added!'); renderPage();
}
function toggleAdminProducts(){
  adminProductsExpanded=!adminProductsExpanded;
  let grid=document.getElementById('adminProductsGrid'); let btn=document.getElementById('toggleProductsBtn');
  if(!grid) return;
  if(adminProductsExpanded){ grid.style.display='grid'; grid.innerHTML=PRODUCTS_LIVE.map(p=>productCard(p, PRODUCTS_LIVE)).join(''); btn.innerHTML='<i class="fa-solid fa-eye-slash"></i> Hide All Products'; initReveal(); }
  else { grid.style.display='none'; btn.innerHTML=`<i class="fa-solid fa-eye"></i> Show All Products`; }
}
function productCard(p, list){
  let hideCart=isAdmin();
  return `<div class="product reveal"><div class="photo-wrap" onclick="openLightbox(${p.id}, getListByIds([${(list||PRODUCTS_LIVE).map(x=>x.id).join(',')}]))"><img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.classList.add('error');this.style.display='none'"><div class="photo-fallback"><i class="${p.icon}"></i></div><span class="zoom-hint"><i class="fa-solid fa-magnifying-glass-plus"></i> Tap to view</span></div><div class="info"><span class="badge"><i class="${p.icon}"></i> ${p.tag||p.cat}</span><h3>${p.name}</h3><p style="font-size:12px;color:#666"><i class="fa-solid fa-circle-info"></i> ${p.desc}</p><p><span class="price"><i class="fa-solid fa-tag"></i> $${p.price}</span> <span class="old">$${p.old}</span> <small>+$1 = $${p.price+1}</small></p>${hideCart?`<p style="font-size:12px;color:#999;text-align:center"><i class="fa-solid fa-user-shield"></i> Admin View - Add to Cart Hidden</p>`:`<button class="add-btn" onclick="addToCart(${p.id})"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>`}${isAdmin()?`<button class="btn secondary" style="padding:8px;margin-top:6px" onclick="adminDeleteProduct(${p.id})"><i class="fa-solid fa-trash"></i> Delete Product (Admin)</button>`:''}</div></div>`;
}
function getListByIds(ids){ return ids.map(id=>PRODUCTS_LIVE.find(p=>p.id===id)).filter(Boolean); }
function renderOrderCard(o, isAdminView){
  let stepIdx=ORDER_STEPS.findIndex(s=>s.id===o.status); if(stepIdx<0) stepIdx=0;
  let balance=(o.total||0)-(o.paid||0);
  let adminBtns='';
  if(isAdminView){
    adminBtns=`<div style="background:#e8f5e9;padding:10px;border-radius:10px;margin-top:8px"><b><i class="fa-brands fa-whatsapp"></i> Customer WhatsApp: ${o.phone||'NO NUMBER'}</b><br>${o.phone?`<a class="btn green" style="display:block;text-align:center;text-decoration:none;margin:6px 0" href="https://wa.me/263${o.phone.replace(/^0/,'').replace(/\s/g,'').replace(/^\\+263/,'')}?text=${encodeURIComponent('Hi '+o.name+'! Update on your order '+o.id)}" target="_blank"><i class="fa-brands fa-whatsapp"></i> Chat ${o.phone} on WhatsApp</a><button class="btn secondary" onclick="copyText('${o.phone}')"><i class="fa-solid fa-copy"></i> Copy Number ${o.phone}</button>`:''}</div><div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap"><select onchange="adminSetStatus('${o.id}', this.value)" style="flex:1;min-width:140px;margin:0"><option value="">Change Status...</option>${ORDER_STEPS.map(s=>`<option value="${s.id}" ${s.id===o.status?'selected':''}>${s.label}</option>`).join('')}</select><button class="btn secondary" style="flex:1;padding:9px;margin:0" onclick="adminSetTotalPrompt('${o.id}')"><i class="fa-solid fa-pen"></i> Set Total</button><button class="btn secondary" style="flex:1;padding:9px;margin:0" onclick="addPaymentPrompt('${o.id}')"><i class="fa-solid fa-wallet"></i> Add Payment</button><button class="btn secondary" style="flex:1;padding:9px;margin:0;background:#ffe0e0;color:#c00" onclick="adminDeleteOrder('${o.id}')"><i class="fa-solid fa-trash"></i> Delete</button></div>`;
  }
  return `<div class="card reveal"><div style="display:flex;justify-content:space-between;flex-wrap:wrap"><div><b><i class="fa-solid fa-receipt"></i> ${o.id}</b> <span class="badge"><i class="fa-solid fa-calendar"></i> ${o.date||''}</span></div><span class="badge"><i class="fa-solid fa-truck-fast"></i> ${ORDER_STEPS[stepIdx]?.label||o.status}</span></div><p style="margin:8px 0"><b><i class="fa-solid fa-user"></i> ${o.name||'Customer'}</b> • <i class="fa-brands fa-whatsapp" style="color:#25D366"></i> ${o.phone||'No number'} • <i class="fa-solid fa-location-dot"></i> ${o.city||''}</p><p style="font-size:13px;color:#666"><i class="fa-solid fa-bag-shopping"></i> ${(o.items||[]).map(i=>`${i.name} x ${i.qty||1}`).join(', ')||'Pre-Order'}</p><p><b><i class="fa-solid fa-wallet"></i> Total: $${(o.total||0).toFixed(2)}</b> • Paid: $${(o.paid||0).toFixed(2)} • <b>Balance: $${balance.toFixed(2)}</b></p><div class="status-timeline">${ORDER_STEPS.map((s,idx)=>`<div class="status-step ${idx<stepIdx?'done':idx===stepIdx?'current':''}"><div class="s-dot">${idx<stepIdx?'✓':idx+1}</div>${s.label}</div>`).join('')}</div>${(o.payments||[]).length?`<p style="font-size:13px"><i class="fa-solid fa-money-bill"></i> Payments: ${(o.payments||[]).map(p=>`$${p.amount} on ${p.date}`).join(', ')}</p>`:''}${adminBtns}</div>`;
}
function calcFee(){ let price=parseFloat(document.getElementById('calcPrice').value||0); let result=document.getElementById('calcResult'); if(!price) return result.innerHTML='Enter price'; let total=price+1; result.innerHTML=`Price: $${price} + $1 fee = <b style="font-size:20px;color:#ff6eb0">$${total}</b><br>Deposit 50%: $${(total/2).toFixed(2)}<br><small>You pay $${price} for item + $1 service fee to Melsie.</small>`; }

// ===== CHAT =====
function openChat(){ let cb=document.getElementById('chatBox'); if(cb) cb.classList.add('open'); let b=document.getElementById('chatBadge'); if(b) b.style.display='none'; if(!document.getElementById('chatMessages').innerHTML) botReply("Hi! I'm Melsie Assistant 💖 Ask me about delivery, fees, payment, or sizes!"); }
function closeChat(){ let cb=document.getElementById('chatBox'); if(cb) cb.classList.remove('open'); }
function botReply(t){ let m=document.getElementById('chatMessages'); if(!m) return; m.innerHTML+=`<div class="msg bot">${t}<small>Now</small></div>`; m.scrollTop=m.scrollHeight; }
function userMsg(t){ let m=document.getElementById('chatMessages'); if(!m) return; m.innerHTML+=`<div class="msg user">${t}<small>Now</small></div>`; m.scrollTop=m.scrollHeight; }
function askFAQByIndex(i){ let qs=["How long is delivery?","What is the service fee?","How do I pay?","What is my balance?","Size guide?"]; userMsg(qs[i]); setTimeout(()=>botReply(FAQ_ANSWERS[i]),400); }
const FAQ_ANSWERS=["Delivery takes 7-14 days after deposit is confirmed. We update you at every step! 🚚","Just $1 per item! Example: $12 item + $1 = $13 total. Simple & affordable. 💖","Pay with EcoCash / InnBucks to 0786895623. Send proof on WhatsApp with your Order ID.","Go to Track Order or Deposit Tracker and search your Order ID / Phone. Or ask Melsie on WhatsApp.","SHEIN sizes run small. If you wear M normally, order L. Check SHEIN size chart or ask Melsie before ordering! 📏"];
function sendChat(){ let inp=document.getElementById('chatInput'); let q=inp.value.trim(); if(!q) return; userMsg(q); inp.value=''; let low=q.toLowerCase(); let ans="Thanks! For that, please chat to Melsie directly on WhatsApp - she replies fast! 💖"; if(low.includes('deliver')||low.includes('long')) ans=FAQ_ANSWERS[0]; else if(low.includes('fee')||low.includes('$1')||low.includes('cost')) ans=FAQ_ANSWERS[1]; else if(low.includes('pay')||low.includes('ecocash')||low.includes('innbucks')) ans=FAQ_ANSWERS[2]; else if(low.includes('balance')||low.includes('paid')) ans=FAQ_ANSWERS[3]; else if(low.includes('size')) ans=FAQ_ANSWERS[4]; setTimeout(()=>botReply(ans),500); }

function installApp(){ showToast('Tap Share > Add to Home Screen to install!'); }
function dismissInstall(){ let b=document.getElementById('installBanner'); if(b) b.style.display='none'; }



// ===== ADMIN - FULL =====
function adminLogin(){
  let pin=document.getElementById('adminPin')?.value.trim();
  if(!pin) return showToast('Enter PIN');
  if(pin===getAdminPIN()){ setAdmin(true); showToast('Admin logged in'); renderPage(); renderMenu(); }
  else showToast('Wrong PIN');
}
function adminLogout(){ setAdmin(false); showToast('Admin logged out'); renderPage(); renderMenu(); }

function doChangeAdminPIN(){
  if(!isAdmin()){ showToast('You must login as Admin first'); showPage('admin'); return; }
  let oldPin=document.getElementById('oldAdminPin')?.value.trim();
  let newPin=document.getElementById('newAdminPin')?.value.trim();
  let newPin2=document.getElementById('newAdminPin2')?.value.trim();
  let msg=document.getElementById('changeAdminPinMsg');
  if(!oldPin || !newPin || !newPin2){
    if(msg) msg.innerHTML=`<span style="color:#c00"><i class="fa-solid fa-triangle-exclamation"></i> Fill Old PIN, New PIN & Confirm</span>`;
    return showToast('Fill all 3 fields');
  }
  if(oldPin !== getAdminPIN()){
    if(msg) msg.innerHTML=`<span style="color:#c00"><i class="fa-solid fa-triangle-exclamation"></i> Old PIN is wrong</span>`;
    return showToast('Old PIN is wrong');
  }
  if(newPin.length < 4){
    if(msg) msg.innerHTML=`<span style="color:#c00">New PIN must be 4+ digits</span>`;
    return showToast('New PIN must be 4+ digits');
  }
  if(!/^\d+$/.test(newPin)){
    if(msg) msg.innerHTML=`<span style="color:#c00">PIN must be numbers only</span>`;
    return showToast('PIN must be numbers only');
  }
  if(newPin !== newPin2){
    if(msg) msg.innerHTML=`<span style="color:#c00">New PINs do not match</span>`;
    return showToast('New PINs do not match');
  }
  if(newPin === oldPin){
    if(msg) msg.innerHTML=`<span style="color:#c00">New PIN must be different from Old PIN</span>`;
    return showToast('Use a different PIN');
  }
  setAdminPIN(newPin);
  document.getElementById('oldAdminPin').value='';
  document.getElementById('newAdminPin').value='';
  document.getElementById('newAdminPin2').value='';
  if(msg) msg.innerHTML=`<span style="color:#16A34A"><i class="fa-solid fa-circle-check"></i> PIN changed! Old PIN no longer works. Use new PIN next login.</span>`;
  showToast('Admin PIN changed successfully!');
}

function adminSetStatus(id, status){ if(!status) return; updateOrder(id,{status}); showToast('Status updated'); renderPage(); }
function adminSetTotalPrompt(id){ let v=prompt('New Total for '+id+' (e.g. 25):'); if(v){ updateOrder(id,{total:parseFloat(v)}); showToast('Total updated'); renderPage(); } }
function addPaymentPrompt(id){ let v=prompt('Payment amount for '+id+' (e.g. 10):'); if(!v) return; let o=getOrders().find(x=>x.id===id); if(!o) return; let amt=parseFloat(v); let payments=[...(o.payments||[]), {amount:amt, date:new Date().toLocaleDateString(), method:'Manual'}]; updateOrder(id,{paid:(o.paid||0)+amt, payments}); showToast('Payment added $'+amt); renderPage(); }
function adminDeleteOrder(id){ if(!confirm('Delete order '+id+'?')) return; saveOrders(getOrders().filter(o=>o.id!==id)); showToast('Order deleted'); renderPage(); }
function adminDeleteProduct(id){ if(!confirm('Delete product?')) return; PRODUCTS_LIVE=PRODUCTS_LIVE.filter(p=>p.id!==id); showToast('Product deleted'); renderPage(); }
function adminAddProduct(){
  let name=document.getElementById('newName').value.trim(), price=parseFloat(document.getElementById('newPrice').value), cat=document.getElementById('newCat').value.trim()||'New';
  if(!name||!price) return showToast('Fill Name & Price');
  PRODUCTS_LIVE.unshift({id:Date.now(), name, price, old:price+8, cat, tag:'New', desc:'New product from Melsie.', img:'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80', icon:'fa-solid fa-shirt'});
  showToast('Product added!'); renderPage();
}
function toggleAdminProducts(){
  adminProductsExpanded=!adminProductsExpanded;
  let grid=document.getElementById('adminProductsGrid'); let btn=document.getElementById('toggleProductsBtn');
  if(!grid) return;
  if(adminProductsExpanded){ grid.style.display='grid'; grid.innerHTML=PRODUCTS_LIVE.map(p=>productCard(p, PRODUCTS_LIVE)).join(''); btn.innerHTML='<i class="fa-solid fa-eye-slash"></i> Hide All Products'; initReveal(); }
  else { grid.style.display='none'; btn.innerHTML=`<i class="fa-solid fa-eye"></i> Show All Products`; }
}


// ===== RESET =====
function hardResetApp(){
  if(!confirm('Clear ALL data? This will delete orders, cart, login. App will reload clean.')) return;
  localStorage.clear(); sessionStorage.clear();
  if('caches' in window){ caches.keys().then(keys=>keys.forEach(k=>caches.delete(k))); }
  if('serviceWorker' in navigator){ navigator.serviceWorker.getRegistrations().then(regs=>regs.forEach(r=>r.unregister())); }
  showToast('Cleared! Reloading...');
  setTimeout(()=>location.href = location.pathname + '?reset=1', 800);
}
function clearOrdersOnly(){
  if(!confirm('Delete ALL orders only? Products stay.')) return;
  localStorage.removeItem('melsie_orders');
  showToast('Orders cleared!'); renderPage();
}

// ===== RENDER PAGE =====
function renderPage(){
  let el=document.getElementById('pageContent'); if(!el) return;
  if(page==='home') el.innerHTML=`
  <div class="card reveal" style="background:#111;color:#fff;text-align:center"><span class="badge" style="background:rgba(255,255,255,.2);color:#fff"><i class="fa-solid fa-sparkles"></i> NEW DROP • SHEIN STYLE • HARARE</span><h2 style="color:#fff;font-size:28px;line-height:1.2"><i class="fa-solid fa-crown" style="color:#ff6eb0"></i> Shop Trendy<br><span style="color:#ff6eb0">Like SHEIN.</span></h2><p style="color:#ddd"><i class="fa-solid fa-truck-fast"></i> Pre-order anything from SHEIN. Pay 50% deposit. We handle the rest.</p><button class="btn" onclick="showPage('shop')"><i class="fa-solid fa-bag-shopping"></i> Shop Now</button><button class="btn secondary" onclick="showPage('order')"><i class="fa-solid fa-pen-to-square"></i> Pre-Order SHEIN Item</button></div>
  <div class="card reveal"><h2><i class="fa-solid fa-layer-group" style="color:#ff2e88"></i> Shop By Category</h2><div class="chips">${['All','Ladies','Men','Kids','Shoes & Bags','Gadgets'].map(c=>`<button class="chip ${filterCat===c?'active':''}" onclick="filterCat='${c}';showPage('shop')">${c==='All'?'<i class="fa-solid fa-layer-group"></i> All':c==='Ladies'?'<i class="fa-solid fa-person-dress"></i> Ladies':c==='Men'?'<i class="fa-solid fa-person"></i> Men':c==='Kids'?'<i class="fa-solid fa-children"></i> Kids':c==='Shoes & Bags'?'<i class="fa-solid fa-bag-shopping"></i> Shoes & Bags':'<i class="fa-solid fa-headphones"></i> Gadgets'}</button>`).join('')}</div></div>
  <div class="card reveal"><h2><i class="fa-solid fa-heart" style="color:#ff2e88"></i> Why Melsie?</h2><div class="why-grid"><div class="why-item"><i class="fa-solid fa-truck-fast"></i><b>Fast</b><p>7-14 Days Delivery</p></div><div class="why-item"><i class="fa-solid fa-wallet"></i><b>50% Deposit</b><p>Pay Half Now</p></div><div class="why-item"><i class="fa-solid fa-shield-halved"></i><b>Safe</b><p>Track Every Step</p></div><div class="why-item"><i class="fa-brands fa-whatsapp"></i><b>WhatsApp</b><p>Order On WhatsApp</p></div></div></div>
  <div class="card reveal"><h2><i class="fa-solid fa-person-dress" style="color:#ff2e88"></i> Ladies - Best Sellers</h2><div class="grid">${PRODUCTS_LIVE.filter(p=>p.cat==='Ladies').slice(0,4).map(p=>productCard(p, PRODUCTS_LIVE.filter(x=>x.cat==='Ladies'))).join('')}</div><button class="btn secondary" onclick="filterCat='Ladies';showPage('shop')"><i class="fa-solid fa-arrow-right"></i> See All Ladies</button></div>
  <div class="card reveal"><h2><i class="fa-solid fa-person" style="color:#ff2e88"></i> Men - New</h2><div class="grid">${PRODUCTS_LIVE.filter(p=>p.cat==='Men').slice(0,4).map(p=>productCard(p, PRODUCTS_LIVE.filter(x=>x.cat==='Men'))).join('')}</div><button class="btn secondary" onclick="filterCat='Men';showPage('shop')"><i class="fa-solid fa-arrow-right"></i> See All Men</button></div>
  <div class="card reveal"><h2><i class="fa-solid fa-children" style="color:#ff2e88"></i> Kids - Cute & Affordable</h2><div class="grid">${PRODUCTS_LIVE.filter(p=>p.cat==='Kids').slice(0,4).map(p=>productCard(p, PRODUCTS_LIVE.filter(x=>x.cat==='Kids'))).join('')}</div><button class="btn secondary" onclick="filterCat='Kids';showPage('shop')"><i class="fa-solid fa-arrow-right"></i> See All Kids</button></div>
  <div class="card reveal"><h2><i class="fa-solid fa-headphones" style="color:#ff2e88"></i> Gadgets - Hot</h2><div class="grid">${PRODUCTS_LIVE.filter(p=>p.cat==='Gadgets').slice(0,4).map(p=>productCard(p, PRODUCTS_LIVE.filter(x=>x.cat==='Gadgets'))).join('')}</div><button class="btn secondary" onclick="filterCat='Gadgets';showPage('shop')"><i class="fa-solid fa-arrow-right"></i> See All Gadgets</button></div>
  <div class="card reveal"><h2><i class="fa-solid fa-box-open" style="color:#ff2e88"></i> How It Works</h2><p><b>1.</b> Find item on SHEIN / Shop here<br><b>2.</b> Pre-Order + Pay 50% deposit<br><b>3.</b> We order & ship to Harare<br><b>4.</b> Pay balance + Collect / Delivery</p><button class="btn" onclick="showPage('how')"><i class="fa-solid fa-circle-info"></i> Learn More</button></div>`;
  if(page==='shop'){
    let cats=['All','Ladies','Men','Kids','Shoes & Bags','Gadgets'];
    let list=PRODUCTS_LIVE.filter(p=>(filterCat==='All'||p.cat===filterCat) && (searchQ===''||p.name.toLowerCase().includes(searchQ.toLowerCase())));
    el.innerHTML=`<div class="card reveal"><h2><i class="fa-solid fa-bag-shopping" style="color:#ff2e88"></i> Shop - ${list.length} Items ${isAdmin()?'(Admin View - Add to Cart Hidden)':''}</h2><p style="font-size:13px;color:#666"><i class="fa-solid fa-search"></i> Tap any photo to view large</p> <input placeholder="🔍 Search dress, jeans, shoes, earbuds..." value="${searchQ}" oninput="searchQ=this.value;renderPage()"><div class="chips">${cats.map(c=>`
    <button class="chip ${filterCat===c?'active':''}" onclick="filterCat='${c}';renderPage()">${c==='All'?'<i class="fa-solid fa-layer-group"></i> All':c==='Ladies'?'<i class="fa-solid fa-person-dress"></i> Ladies':c==='Men'?'<i class="fa-solid fa-person"></i> Men':c==='Kids'?'<i class="fa-solid fa-children"></i> Kids':c==='Shoes & Bags'?'<i class="fa-solid fa-bag-shopping"></i> Shoes & Bags':'<i class="fa-solid fa-headphones"></i> Gadgets'}</button>`).join('')}</div></div><div class="grid">${list.map(p=>productCard(p, list)).join('')||'<p>No products found.</p>'}</div>`;
  }
  if(page==='calculator') el.innerHTML=`<div class="card reveal"><h2><i class="fa-solid fa-calculator" style="color:#ff2e88"></i> Price Calculator</h2><p><i class="fa-solid fa-circle-info"></i> Item price on SHEIN + $1 Melsie fee = Your Total. Pay 50% deposit.</p><label><i class="fa-solid fa-tag"></i> SHEIN Price ($)</label><input id="calcPrice" type="number" placeholder="e.g. 18" oninput="calcFee()"><div id="calcResult" class="calc-box" style="margin-top:10px">Enter price to calculate</div><button class="btn" onclick="showPage('order')"><i class="fa-solid fa-pen-to-square"></i> Pre-Order This Item</button></div>`;
  if(page==='payments') el.innerHTML=`<div class="card reveal"><h2><i class="fa-solid fa-credit-card" style="color:#ff2e88"></i> Payment Methods</h2><div class="pay-card"><div class="logo-ecocash"><span class="eco">Eco</span><span class="cash">Cash</span></div><div><b><i class="fa-solid fa-mobile-screen"></i> EcoCash</b><p>Tap Copy in sidebar to get number</p></div></div><div class="pay-card"><div class="logo-innbucks"><span class="dots"><i></i><i></i><i></i><i></i></span><span>InnBucks</span></div><div><b><i class="fa-solid fa-mobile-screen"></i> InnBucks</b><p>Same number as EcoCash</p></div></div><p><i class="fa-solid fa-circle-info"></i> Always send proof on WhatsApp with your Order ID. Example: "Paid $10 for ML1234"</p><button class="btn green" onclick="openWhatsAppGeneral()"><i class="fa-brands fa-whatsapp"></i> Send Proof on WhatsApp</button></div><div class="card reveal"><h2><i class="fa-solid fa-wallet" style="color:#ff2e88"></i> Deposit Rule</h2><p>Pay 50% deposit to start your order. Pay balance when item arrives in Harare. No deposit = No order.</p></div>`;
  if(page==='how') el.innerHTML=`<div class="card reveal"><h2><i class="fa-solid fa-box-open" style="color:#ff2e88"></i> How It Works</h2><div class="steps"><div><div class="step-ic"><i class="fa-solid fa-magnifying-glass"></i></div><span class="num">1</span><br><b>Find</b><p>Find on SHEIN / Shop here</p></div><div><div class="step-ic"><i class="fa-solid fa-pen-to-square"></i></div><span class="num">2</span><br><b>Pre-Order</b><p>Fill form + Send screenshot</p></div><div><div class="step-ic"><i class="fa-solid fa-wallet"></i></div><span class="num">3</span><br><b>Deposit</b><p>Pay 50% via EcoCash</p></div><div><div class="step-ic"><i class="fa-solid fa-truck-fast"></i></div><span class="num">4</span><br><b>We Order</b><p>We track & update you</p></div><div><div class="step-ic"><i class="fa-solid fa-bag-shopping"></i></div><span class="num">5</span><br><b>Collect</b><p>Pay balance + Collect</p></div></div><button class="btn" onclick="showPage('order')"><i class="fa-solid fa-pen-to-square"></i> Start Pre-Order</button></div>`;
  if(page==='cart'){
    let t=calcTotal();
    el.innerHTML=`<div class="card reveal"><h2><i class="fa-solid fa-cart-shopping" style="color:#ff2e88"></i> My Cart (${cart.reduce((s,i)=>s+i.qty,0)})</h2>${cart.length?cart.map(i=>`<div style="display:flex;gap:10px;align-items:center;border:1px solid #FFE4EC;border-radius:14px;padding:10px;margin:8px 0"><img src="${i.img}" onclick="openLightbox(${i.id}, PRODUCTS_LIVE)" style="width:60px;height:60px;object-fit:cover;border-radius:10px;cursor:zoom-in"><div style="flex:1"><b>${i.name}</b><br>$${i.price} x ${i.qty} = $${i.price*i.qty}</div><button class="btn secondary" style="width:auto" onclick="changeQty(${i.id},-1)">-</button><b>${i.qty}</b><button class="btn secondary" style="width:auto" onclick="changeQty(${i.id},1)">+</button><button class="btn secondary" style="width:auto;background:#ffe0e0;color:#c00" onclick="removeFromCart(${i.id})"><i class="fa-solid fa-trash"></i></button></div>`).join(''):`<p>Cart empty. <button class="btn" onclick="showPage('shop')"><i class="fa-solid fa-bag-shopping"></i> Shop Now</button></p>`}${cart.length?`<p><i class="fa-solid fa-receipt"></i> Subtotal: $${t.sub}<br><i class="fa-solid fa-truck-fast"></i> Fee: $${t.fee} ${t.sub>=50?'(Free Delivery)':''}<br><b><i class="fa-solid fa-wallet"></i> Total: $${t.total}</b><br>Deposit 50%: $${(t.total/2).toFixed(2)}</p><button class="btn green" onclick="checkoutWhatsApp()"><i class="fa-brands fa-whatsapp"></i> Order on WhatsApp - Pay Deposit Later</button><button class="btn secondary" onclick="clearCart()"><i class="fa-solid fa-trash"></i> Clear Cart</button>`:''}</div>`;
  }
  if(page==='order') el.innerHTML=`<div class="card reveal"><h2><i class="fa-solid fa-pen-to-square" style="color:#ff2e88"></i> Pre-Order From SHEIN</h2><p><i class="fa-solid fa-circle-info"></i> Paste SHEIN link or describe item. We will confirm price + deposit.</p><label><i class="fa-solid fa-user"></i> Your Name</label><input id="oName" placeholder="e.g. Chido Moyo" value="${getUser()?.name||''}"><label><i class="fa-brands fa-whatsapp"></i> WhatsApp Number</label><input id="oPhone" placeholder="e.g. 0786895623" value="${getUser()?.phone||''}"><label><i class="fa-solid fa-location-dot"></i> City</label><input id="oCity" placeholder="e.g. Harare" value="${getUser()?.city||''}"><label><i class="fa-solid fa-bag-shopping"></i> Items - Name, Size, Colour, Price</label><textarea id="oItems" rows="4" placeholder="e.g. Floral Dress - Size M - Pink - $18\nCargo Jeans - Size 32 - $22"></textarea><button class="btn" onclick="submitOrder()"><i class="fa-brands fa-whatsapp"></i> Create Pre-Order + Send on WhatsApp</button></div>`;
  if(page==='track'){
    let trackList = isLoggedIn() ? getMyOrders() : getOrders();
    let filtered = trackSearch ? trackList.filter(o=>o.id.toLowerCase().includes(trackSearch.toLowerCase())||(o.phone||'').includes(trackSearch)) : trackList;
    el.innerHTML=`<div class="card reveal"><h2><i class="fa-solid fa-truck-fast" style="color:#ff2e88"></i> Track Order ${isLoggedIn()?'- My Orders Only':''}</h2><p><i class="fa-solid fa-magnifying-glass"></i> Enter Order ID (e.g. ML1234) or Phone to search.</p><input placeholder="Search ML1234 or 0786..." value="${trackSearch}" oninput="trackSearch=this.value;renderPage()"></div>${filtered.map(o=>renderOrderCard(o,false)).join('')||'<div class="card">No orders found. Check ID or Pre-Order first.</div>'}`;
  }
  if(page==='deposits'){
    let depList = isLoggedIn() ? getMyOrders() : getOrders();
    el.innerHTML=`<div class="card reveal"><h2><i class="fa-solid fa-wallet" style="color:#ff2e88"></i> Deposit Tracker ${isLoggedIn()?'- My Orders':''}</h2><p><i class="fa-solid fa-circle-info"></i> See how much you paid, how much is left.</p></div>${depList.map(o=>{ let bal=(o.total||0)-(o.paid||0); let pct=o.total?Math.round(((o.paid||0)/o.total)*100):0; return `<div class="card reveal"><b><i class="fa-solid fa-receipt"></i> ${o.id} - ${o.name}</b><p><i class="fa-solid fa-bag-shopping"></i> ${(o.items||[]).map(i=>i.name).join(', ')}</p><p>Total: $${(o.total||0).toFixed(2)} • Paid: $${(o.paid||0).toFixed(2)} • <b>Balance: $${bal.toFixed(2)}</b> • ${pct}% Paid</p><div class="deposit-bar"><div style="width:${pct}%"></div></div><p style="font-size:13px"><i class="fa-solid fa-truck-fast"></i> Status: ${ORDER_STEPS.find(s=>s.id===o.status)?.label||o.status}</p></div>`}).join('')||'<div class="card">No orders yet.</div>'}`;
  }
  if(page==='help') el.innerHTML=`<div class="card reveal"><h2><i class="fa-solid fa-comments" style="color:#ff2e88"></i> Help / FAQ</h2><div class="faq"><b><i class="fa-solid fa-truck-fast"></i> How long does delivery take?</b><p>7-14 days after deposit.</p></div><div class="faq"><b><i class="fa-solid fa-wallet"></i> How much is deposit?</b><p>50% of total. Example: $20 item + $1 fee = $21 total, deposit $10.50</p></div><div class="faq"><b><i class="fa-solid fa-xmark"></i> Can I cancel?</b><p>Yes before we order from supplier. Deposit is refundable if we haven't ordered yet.</p></div><div class="faq"><b><i class="fa-solid fa-location-dot"></i> Do you deliver?</b><p>Yes in Harare. Free over $50. $2 fee under $50.</p></div><button class="btn green" onclick="openWhatsAppGeneral()"><i class="fa-brands fa-whatsapp"></i> Ask on WhatsApp</button>
  </div>`;
  
  if(page==='profile'){
    try{
      let u = getUser();
      if(!u){
        el.innerHTML=`<div class="card reveal" style="text-align:center"><h2><i class="fa-solid fa-user"></i> Please Login</h2><button class="btn" onclick="showPage('profile')"><i class="fa-solid fa-right-to-bracket"></i> Login / Create Account</button></div>`;
        return;
      }
      let myOrders=[]; try{ myOrders=getMyOrders()||[]; }catch(e){ myOrders=[]; }
      let totalSpent=myOrders.reduce((s,o)=>s+((o&&o.paid)||0),0);
      let totalDue=myOrders.reduce((s,o)=>s+(((o&&o.total)||0)-((o&&o.paid)||0)),0);
      let safeName=u.name||(u.email?u.email.split('@')[0]:'Customer');
      let safePhone=u.phone||'No WhatsApp saved';
      let safeCity=u.city||'';
      let safeEmail=u.email||'';
      let safeDate='Unknown'; try{ if(u.createdAt) safeDate=new Date(u.createdAt).toLocaleDateString(); }catch(e){}
      el.innerHTML=`
      <div class="card reveal" style="text-align:center"><div class="profile-avatar"><i class="fa-solid fa-user"></i></div><h2 style="margin-top:10px">${safeName}</h2><p><i class="fa-solid fa-envelope"></i> ${safeEmail}</p><p><i class="fa-brands fa-whatsapp"></i> ${safePhone} • <i class="fa-solid fa-location-dot"></i> ${safeCity}</p><p><i class="fa-solid fa-calendar"></i> Member since ${safeDate}</p><button class="btn secondary" onclick="doRealLogout()"><i class="fa-solid fa-right-from-bracket"></i> Logout</button></div>
      <div class="card reveal"><h2><i class="fa-solid fa-key" style="color:#ff2e88"></i> Change / Reset Password</h2><label><i class="fa-solid fa-lock"></i> New Password</label><input id="changePass1" type="password" placeholder="New password 6+ chars"><label><i class="fa-solid fa-lock"></i> Confirm New Password</label><input id="changePass2" type="password" placeholder="Repeat new password"><button class="btn" onclick="doChangePasswordLoggedIn()"><i class="fa-solid fa-floppy-disk"></i> Update My Password</button><button class="btn secondary" onclick="doForgotPasswordLoggedIn()"><i class="fa-solid fa-paper-plane"></i> Send Reset Link to My Email (${safeEmail})</button><p id="changePassMsg" style="font-size:13px"></p></div>
      <div class="card reveal"><h2><i class="fa-solid fa-chart-line" style="color:#ff2e88"></i> My Summary</h2><div class="why-grid"><div class="why-item"><i class="fa-solid fa-box-open"></i><b>${myOrders.length}</b><p>My Orders</p></div><div class="why-item"><i class="fa-solid fa-cart-shopping"></i><b>${cart?cart.length:0}</b><p>Items in Cart</p></div><div class="why-item"><i class="fa-solid fa-wallet"></i><b>$${totalSpent.toFixed(2)}</b><p>Total Paid</p></div><div class="why-item"><i class="fa-solid fa-hand-holding-dollar"></i><b>$${totalDue.toFixed(2)}</b><p>Still Owed</p></div></div></div>
      <div class="card reveal"><h2><i class="fa-solid fa-pen-to-square" style="color:#ff2e88"></i> Edit My Profile</h2><label><i class="fa-solid fa-user"></i> Name</label><input id="editName" value="${safeName}"><label><i class="fa-brands fa-whatsapp"></i> WhatsApp</label><input id="editPhone" value="${u.phone||''}"><label><i class="fa-solid fa-location-dot"></i> City</label><input id="editCity" value="${safeCity}"><button class="btn" onclick="saveProfile()"><i class="fa-solid fa-floppy-disk"></i> Save Profile</button></div>
      <div class="card reveal"><h2><i class="fa-solid fa-truck-fast" style="color:#ff2e88"></i> My Orders (${myOrders.length})</h2>${myOrders.map(o=>{ try{ return renderOrderCard(o,false); }catch(e){ return `<p>Order ${o.id||''} - $${(o.total||0)}</p>`; } }).join('')||'<p>No orders yet.</p><button class="btn" onclick="showPage(\'shop\')"><i class="fa-solid fa-bag-shopping"></i> Shop Now</button>'}</div>
      <div class="card reveal"><h2><i class="fa-solid fa-cart-shopping" style="color:#ff2e88"></i> My Saved Cart (${cart?cart.length:0})</h2>${(cart&&cart.length)?cart.map(i=>`<p><i class="fa-solid fa-bag-shopping"></i> ${i.name||'Item'} x ${i.qty||1} - $${((i.price||0)*(i.qty||1))}</p>`).join('')+'<button class="btn" onclick="showPage(\'cart\')"><i class="fa-solid fa-cart-shopping"></i> View Cart</button>':'<p>Cart empty.</p>'}</div>
      <div class="card reveal"><h2><i class="fa-solid fa-rotate-left" style="color:#c00"></i> Trouble?</h2><button class="btn secondary" style="background:#ffe0e0;color:#c00" onclick="hardResetApp()"><i class="fa-solid fa-rotate-left"></i> Reset App - Clear My Data</button></div>`;
    }catch(err){
      el.innerHTML=`<div class="card reveal"><h2>Profile Error</h2><p>${err.message}</p><button class="btn" onclick="location.reload()">Reload</button></div>`;
    }
  }
  
  if (page === 'admin') {
  if (!isAdmin()) {
    el.innerHTML = `
    <div class="card reveal" style="text-align:center">
      <div class="splash-icon" style="width:70px;height:70px;font-size:28px;margin:10px auto"><i class="fa-solid fa-user-shield"></i></div>
      <h2><i class="fa-solid fa-user-shield" style="color:#ff2e88"></i> Admin Login</h2>
      <p><i class="fa-solid fa-key"></i> Enter Admin PIN to manage orders & products.</p>
      <label style="text-align:left;display:block;font-size:13px;font-weight:700"><i class="fa-solid fa-lock" style="color:#ff2e88"></i> Admin PIN</label>
      <input id="adminPin" type="password" placeholder="Enter Admin PIN" inputmode="numeric" onkeypress="if(event.key==='Enter') adminLogin()">
      <button class="btn" onclick="adminLogin()"><i class="fa-solid fa-right-to-bracket"></i> Login as Admin</button>
      <p style="font-size:12px;color:#666"><i class="fa-solid fa-shield-halved"></i> Customer login use Profile page.</p>
      <button class="btn secondary" onclick="showPage('home')"><i class="fa-solid fa-house"></i> Back To Home</button>
    </div>`;
  } else {
    // ===== LOGGED IN - FULL DASHBOARD =====
    let orders = getOrders();
    let totalRev = orders.reduce((s, o) => s + (o.paid || 0), 0);
    let totalDue = orders.reduce((s, o) => s + ((o.total || 0) - (o.paid || 0)), 0);
    let pendingOrders = orders.filter(o => o.status !== 'delivered').length;
    let todayOrders = orders.filter(o => o.date === new Date().toLocaleDateString()).length;
    
    el.innerHTML = `
    <!-- DASHBOARD HEADER -->
    <div class="card reveal">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <h2><i class="fa-solid fa-gauge-high" style="color:#ff2e88"></i> Admin Dashboard</h2>
        <button class="btn secondary" style="width:auto" onclick="adminLogout()"><i class="fa-solid fa-right-from-bracket"></i> Logout Admin</button>
      </div>
      <p style="font-size:13px;color:#666"><i class="fa-solid fa-circle-check" style="color:#16A34A"></i> Logged in as Admin • Manage orders, payments & products</p>
      <div class="why-grid" style="margin-top:12px">
        <div class="why-item"><i class="fa-solid fa-box-open"></i><b>${orders.length}</b><p>Total Orders</p></div>
        <div class="why-item"><i class="fa-solid fa-wallet"></i><b>$${totalRev.toFixed(2)}</b><p>Total Paid</p></div>
        <div class="why-item"><i class="fa-solid fa-hand-holding-dollar"></i><b>$${totalDue.toFixed(2)}</b><p>Total Owed</p></div>
        <div class="why-item"><i class="fa-solid fa-bag-shopping"></i><b>${PRODUCTS_LIVE.length}</b><p>Products</p></div>
        <div class="why-item"><i class="fa-solid fa-clock"></i><b>${pendingOrders}</b><p>Pending Orders</p></div>
        <div class="why-item"><i class="fa-solid fa-calendar-day"></i><b>${todayOrders}</b><p>Today's Orders</p></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        <button class="btn secondary" style="flex:1" onclick="showPage('shop')"><i class="fa-solid fa-eye"></i> View Shop As Customer</button>
      </div>
    </div>

    <!-- CHANGE ADMIN PIN - SECURE, LOGGED IN ONLY -->
    <div class="card reveal">
      <h2><i class="fa-solid fa-key" style="color:#ff2e88"></i> Change Admin PIN</h2>
      <p style="font-size:13px;color:#666"><i class="fa-solid fa-shield-halved"></i> Only you can change this. You must know the Old PIN. Old PIN stops working immediately after change.</p>
      <label><i class="fa-solid fa-lock"></i> Old PIN</label>
      <input id="oldAdminPin" type="password" placeholder="Enter current PIN" inputmode="numeric">
      <label><i class="fa-solid fa-key"></i> New PIN (4+ digits, numbers only)</label>
      <input id="newAdminPin" type="password" placeholder="New PIN" inputmode="numeric">
      <label><i class="fa-solid fa-key"></i> Confirm New PIN</label>
      <input id="newAdminPin2" type="password" placeholder="Repeat new PIN" inputmode="numeric">
      <button class="btn" onclick="doChangeAdminPIN()"><i class="fa-solid fa-floppy-disk"></i> Change Admin PIN</button>
      <p id="changeAdminPinMsg" style="font-size:13px"></p>
    </div>

    <!-- ADD PRODUCT -->
    <div class="card reveal">
      <h2><i class="fa-solid fa-plus" style="color:#ff2e88"></i> Add New Product</h2>
      <label><i class="fa-solid fa-tag"></i> Product Name</label>
      <input id="newName" placeholder="e.g. SHEIN Floral Dress">
      <label><i class="fa-solid fa-dollar-sign"></i> Price ($)</label>
      <input id="newPrice" type="number" placeholder="e.g. 18">
      <label><i class="fa-solid fa-layer-group"></i> Category</label>
      <select id="newCat"><option>Ladies</option><option>Men</option><option>Kids</option><option>Shoes & Bags</option><option>Gadgets</option></select>
      <button class="btn" onclick="adminAddProduct()"><i class="fa-solid fa-plus"></i> Add Product</button>
    </div>

    <!-- ALL PRODUCTS - COLLAPSED -->
    <div class="card reveal">
      <h2><i class="fa-solid fa-bag-shopping" style="color:#ff2e88"></i> All Products (${PRODUCTS_LIVE.length})</h2>
      <p><i class="fa-solid fa-circle-info"></i> Products are collapsed by default so dashboard loads fast. Tap Show to expand & delete.</p>
      <button id="toggleProductsBtn" class="btn secondary" onclick="toggleAdminProducts()"><i class="fa-solid fa-eye"></i> Show All Products</button>
      <div id="adminProductsGrid" class="grid" style="display:none"></div>
    </div>

    <!-- DANGER ZONE -->
    <div class="card reveal" style="border:2px solid #FDE68A;background:#FFF7ED">
      <h2><i class="fa-solid fa-triangle-exclamation" style="color:#F59E0B"></i> Danger Zone - Reset App</h2>
      <p style="font-size:13px">Use if app is stuck or showing old data. Hard Reset wipes ALL data and reloads clean - including your PIN (resets to 1234) and splash.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn secondary" style="flex:1;background:#ffe0e0;color:#c00" onclick="clearOrdersOnly()"><i class="fa-solid fa-trash"></i> Clear Orders Only</button>
        <button class="btn secondary" style="flex:1;background:#111;color:#fff" onclick="hardResetApp()"><i class="fa-solid fa-rotate-left"></i> HARD RESET - Clear All & Reload</button>
      </div>
    </div>

    <!-- ALL ORDERS -->
    <div class="card reveal">
      <h2><i class="fa-solid fa-box-open" style="color:#ff2e88"></i> All Orders (${orders.length})</h2>
      <p><i class="fa-brands fa-whatsapp"></i> Admin sees WhatsApp for every order. Tap Chat to message customer directly.</p>
      <p><i class="fa-solid fa-pen"></i> Change Status / Set Total / Add Payment / Delete - inside each order card below.</p>
    </div>
    ${orders.map(o=>renderOrderCard(o,true)).join('')||'<div class="card"><p><i class="fa-solid fa-box-open"></i> No orders yet.</p><button class="btn" onclick="showPage(\'shop\')"><i class="fa-solid fa-bag-shopping"></i> View Shop</button></div>'}`;
  }
}

  if(page==='contact') el.innerHTML=`<div class="card reveal" style="text-align:center"><h2><i class="fa-solid fa-address-book" style="color:#ff2e88"></i> Contact Melsie</h2><p><i class="fa-brands fa-whatsapp"></i> WhatsApp: 0786895623<br><i class="fa-solid fa-location-dot"></i> Harare, Zimbabwe<br><i class="fa-solid fa-clock"></i> Mon - Sat: 8am - 8pm</p><button class="btn green" onclick="openWhatsAppGeneral()"><i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp</button></div>`;
  initReveal();
}
function initReveal(){ let els=document.querySelectorAll('.reveal'); let o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.1}); els.forEach(el=>o.observe(el)); setTimeout(()=>els.forEach(e=>e.classList.add('visible')),200); }

// ===== INIT =====
let menuBtn=document.getElementById('menuBtn');
if(menuBtn) menuBtn.onclick=()=>{document.getElementById('sidebar').classList.toggle('open');document.getElementById('overlay').classList.toggle('show')};
let ov=document.getElementById('overlay');
if(ov) ov.onclick=()=>{document.getElementById('sidebar').classList.remove('open');document.getElementById('overlay').classList.remove('show')};

window.addEventListener('scroll',()=>{ let h=document.documentElement; let p=h.scrollTop/(h.scrollHeight-h.clientHeight)*100; let sp=document.getElementById('scrollProgress'); if(sp) sp.style.width=p+'%'; let bt=document.getElementById('backTop'); if(bt) bt.style.display=window.scrollY>400?'block':'none'; });
let bt2=document.getElementById('backTop'); if(bt2) bt2.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
loadCartOnStart(); renderMenu(); renderBottomNav(); renderPage();
checkSplash();
(async ()=>{ try{ let isReset=await handleResetLink(); if(isReset){ document.body.classList.add('auth-mode'); document.getElementById('splash')?.classList.add('show'); goSplash(4); showToast('Reset link detected - set new password'); } }catch(e){} })();
