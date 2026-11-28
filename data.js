const WHATSAPP='263786895623';

// ===== ADMIN - SECURE PIN =====
function getAdminPIN(){
  return localStorage.getItem('melsie_admin_pin') || '1234';
}
function setAdminPIN(newPin){
  localStorage.setItem('melsie_admin_pin', newPin);
}
function isAdmin(){ return localStorage.getItem('melsie_admin')==='1'; }
function setAdmin(v){ localStorage.setItem('melsie_admin', v?'1':'0'); }

const PRODUCTS=[
 // LADIES 1-16
 {id:1,name:"SHEIN Floral Summer Dress",price:18,old:28,cat:"Ladies",tag:"Best Seller",desc:"Floral, flowy, perfect for summer. Sizes S - XL.",img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",icon:"fa-solid fa-person-dress"},
 {id:2,name:"SHEIN Cargo Jeans - Baggy Ladies",price:22,old:32,cat:"Ladies",tag:"Trending",desc:"Baggy cargo jeans, high waist. Sizes 28 - 38.",img:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:3,name:"Crop Top + Skirt Set",price:15,old:22,cat:"Ladies",tag:"New",desc:"2-piece set, soft fabric. Black / Pink / White.",img:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:4,name:"SHEIN Oversized Blazer - Ladies",price:25,old:38,cat:"Ladies",tag:"Hot",desc:"Oversized blazer for work & church. Black / Beige.",img:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:5,name:"SHEIN Bodycon Dress",price:16,old:24,cat:"Ladies",tag:"Trending",desc:"Bodycon, stretchy, party ready. Sizes S - L.",img:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80",icon:"fa-solid fa-person-dress"},
 {id:6,name:"SHEIN Pleated Skirt",price:13,old:19,cat:"Ladies",tag:"New",desc:"Pleated midi skirt. Plaid / Black / Pink.",img:"https://images.unsplash.com/photo-1592301933927-35b597393c0a?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:7,name:"SHEIN Knit Sweater - Ladies",price:17,old:25,cat:"Ladies",tag:"Winter",desc:"Soft knit sweater, warm. Cream / Brown / Black.",img:"https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:8,name:"SHEIN Satin Slip Dress",price:19,old:29,cat:"Ladies",tag:"Party",desc:"Satin slip dress, elegant. Champagne / Black.",img:"https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80",icon:"fa-solid fa-person-dress"},
 {id:9,name:"Ladies High-Waist Wide Leg Trousers",price:20,old:30,cat:"Ladies",tag:"Work",desc:"Wide leg trousers for work. Black / Khaki.",img:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:10,name:"Ladies Denim Jacket",price:24,old:34,cat:"Ladies",tag:"Classic",desc:"Classic denim jacket. Light / Dark wash.",img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:11,name:"Ladies Ribbed Knit Top",price:10,old:15,cat:"Ladies",tag:"Everyday",desc:"Ribbed top, stretchy. White / Black / Pink.",img:"https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:12,name:"Ladies Summer Maxi Dress",price:21,old:31,cat:"Ladies",tag:"Summer",desc:"Maxi dress, flowy. Floral / Plain.",img:"https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=800&q=80",icon:"fa-solid fa-person-dress"},
 {id:13,name:"Ladies Tracksuit Set",price:23,old:34,cat:"Ladies",tag:"Sporty",desc:"Tracksuit - hoodie + joggers. Pink / Grey.",img:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:14,name:"Ladies Office Shirt",price:14,old:20,cat:"Ladies",tag:"Work",desc:"Office shirt, crisp. White / Blue.",img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:15,name:"Ladies Mini Skirt - Denim",price:12,old:18,cat:"Ladies",tag:"Trending",desc:"Denim mini skirt. Light / Dark.",img:"https://images.unsplash.com/photo-1583496661160-fb5886a13d44?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:16,name:"Ladies Co-ord Set - Summer",price:17,old:25,cat:"Ladies",tag:"New",desc:"Co-ord top + shorts. Cute summer set.",img:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80",icon:"fa-solid fa-shirt"},
 // MEN 17-28
 {id:17,name:"Men Oversized T-Shirt",price:12,old:18,cat:"Men",tag:"Best Seller",desc:"Oversized tee, cotton. White / Black / Grey. S - XXL.",img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:18,name:"Men Baggy Cargo Jeans",price:24,old:35,cat:"Men",tag:"Trending",desc:"Baggy cargo jeans for men. Sizes 30 - 40.",img:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:19,name:"Men Casual Shirt - Linen",price:18,old:27,cat:"Men",tag:"New",desc:"Linen shirt, breathable. White / Beige / Blue.",img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:20,name:"Men Hoodie - Plain",price:22,old:32,cat:"Men",tag:"Winter",desc:"Warm hoodie, thick. Black / Grey / Brown.",img:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:21,name:"Men Smart Blazer",price:32,old:48,cat:"Men",tag:"Formal",desc:"Smart blazer for church / work. Navy / Black.",img:"https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",icon:"fa-solid fa-user-tie"},
 {id:22,name:"Men Shorts - Summer",price:11,old:16,cat:"Men",tag:"Summer",desc:"Casual shorts. Khaki / Black / Navy.",img:"https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:23,name:"Men Sneakers - Running",price:30,old:42,cat:"Men",tag:"Best Seller",desc:"Running sneakers, light. Sizes 40 - 45.",img:"https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80",icon:"fa-solid fa-shoe-prints"},
 {id:24,name:"Men Watch - Minimal",price:15,old:22,cat:"Men",tag:"Accessories",desc:"Minimal watch, leather strap. Black / Brown.",img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",icon:"fa-solid fa-clock"},
 {id:25,name:"Men Polo Shirt",price:13,old:19,cat:"Men",tag:"Classic",desc:"Polo shirt, cotton. Navy / White / Black.",img:"https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:26,name:"Men Formal Trousers",price:19,old:28,cat:"Men",tag:"Work",desc:"Formal trousers. Black / Grey / Navy.",img:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:27,name:"Men Denim Jacket",price:26,old:36,cat:"Men",tag:"Classic",desc:"Denim jacket for men. Light / Dark.",img:"https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&q=80",icon:"fa-solid fa-shirt"},
 {id:28,name:"Men Gym Set - Shorts + Tee",price:16,old:24,cat:"Men",tag:"Sporty",desc:"Gym set, breathable. Black / Grey.",img:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",icon:"fa-solid fa-dumbbell"},
 // KIDS 29-38
 {id:29,name:"Kids Girls Floral Dress",price:12,old:18,cat:"Kids",tag:"Cute",desc:"Girls floral dress. Ages 3 - 10 years.",img:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80",icon:"fa-solid fa-children"},
 {id:30,name:"Kids Boys T-Shirt + Shorts Set",price:13,old:19,cat:"Kids",tag:"Set",desc:"Boys 2-piece set. Ages 4 - 12 years.",img:"https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&q=80",icon:"fa-solid fa-children"},
 {id:31,name:"Kids Sneakers - Light Up",price:16,old:24,cat:"Kids",tag:"Fun",desc:"Light-up sneakers for kids. Sizes 25 - 35.",img:"https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800&q=80",icon:"fa-solid fa-shoe-prints"},
 {id:32,name:"Kids Hoodie - Cartoon",price:14,old:20,cat:"Kids",tag:"Winter",desc:"Warm cartoon hoodie. Pink / Blue / Yellow.",img:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80",icon:"fa-solid fa-children"},
 {id:33,name:"Kids School Backpack",price:15,old:22,cat:"Kids",tag:"School",desc:"School backpack with lunch pocket. Strong.",img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",icon:"fa-solid fa-bag-shopping"},
 {id:34,name:"Kids Girls Skirt Set",price:11,old:16,cat:"Kids",tag:"New",desc:"Girls skirt + top set. Ages 3 - 9.",img:"https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&q=80",icon:"fa-solid fa-children"},
 {id:35,name:"Kids Boys Jeans",price:13,old:19,cat:"Kids",tag:"Everyday",desc:"Boys stretch jeans. Ages 5 - 12.",img:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80",icon:"fa-solid fa-children"},
 {id:36,name:"Kids Girls Party Dress",price:15,old:22,cat:"Kids",tag:"Party",desc:"Party dress for girls. Pink / White. Ages 4 - 10.",img:"https://images.unsplash.com/photo-1472162072942-cd5147eb3902?w=800&q=80",icon:"fa-solid fa-children"},
 {id:37,name:"Kids Boys Hoodie + Joggers",price:15,old:22,cat:"Kids",tag:"Winter",desc:"Boys tracksuit. Blue / Grey. Ages 5 - 12.",img:"https://images.unsplash.com/photo-1519245659620-e859806a8d3b?w=800&q=80",icon:"fa-solid fa-children"},
 {id:38,name:"Kids Sandals - Summer",price:9,old:14,cat:"Kids",tag:"Summer",desc:"Kids summer sandals. Pink / Blue.",img:"https://images.unsplash.com/photo-1562273138-0b6f0b1b1b1a?w=800&q=80",icon:"fa-solid fa-shoe-prints"},
 // SHOES & BAGS 39-46
 {id:39,name:"Sneakers - White Chunky",price:28,old:40,cat:"Shoes & Bags",tag:"Best Seller",desc:"Chunky white sneakers. Sizes 36 - 44.",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",icon:"fa-solid fa-shoe-prints"},
 {id:40,name:"Heels - Clear Strap",price:20,old:30,cat:"Shoes & Bags",tag:"Party",desc:"Clear strap heels. Sizes 37 - 42.",img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",icon:"fa-solid fa-shoe-prints"},
 {id:41,name:"Handbag - Mini Shoulder",price:14,old:20,cat:"Shoes & Bags",tag:"New",desc:"Mini shoulder bag, gold chain. Pink / Black / White.",img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",icon:"fa-solid fa-bag-shopping"},
 {id:42,name:"Tote Bag - Large",price:12,old:18,cat:"Shoes & Bags",tag:"Everyday",desc:"Large tote for school / work. Canvas.",img:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80",icon:"fa-solid fa-bag-shopping"},
 {id:43,name:"Crossbody Bag - Ladies",price:16,old:23,cat:"Shoes & Bags",tag:"Trending",desc:"Crossbody bag, daily use. Black / Brown.",img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",icon:"fa-solid fa-bag-shopping"},
 {id:44,name:"Ladies Sandals - Flat",price:11,old:16,cat:"Shoes & Bags",tag:"Summer",desc:"Flat sandals. Black / Brown / White.",img:"https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800&q=80",icon:"fa-solid fa-shoe-prints"},
 {id:45,name:"Men Loafers - Casual",price:22,old:32,cat:"Shoes & Bags",tag:"Smart",desc:"Men loafers. Black / Brown. Sizes 40 - 44.",img:"https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=80",icon:"fa-solid fa-shoe-prints"},
 {id:46,name:"Backpack - Laptop",price:18,old:26,cat:"Shoes & Bags",tag:"School / Work",desc:"Laptop backpack, waterproof. Black / Grey.",img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",icon:"fa-solid fa-bag-shopping"},
 // GADGETS 47-54
 {id:47,name:"Wireless Earbuds - Bluetooth",price:12,old:20,cat:"Gadgets",tag:"Hot",desc:"Bluetooth earbuds, charging case. Black / White.",img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",icon:"fa-solid fa-headphones"},
 {id:48,name:"Smart Watch - Fitness",price:25,old:38,cat:"Gadgets",tag:"Trending",desc:"Fitness watch - steps, heart rate, calls. Black / Pink.",img:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80",icon:"fa-solid fa-clock"},
 {id:49,name:"Phone Stand + Ring Light",price:14,old:22,cat:"Gadgets",tag:"Creator",desc:"Ring light + tripod for TikTok / photos.",img:"https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800&q=80",icon:"fa-solid fa-video"},
 {id:50,name:"Portable Power Bank 20000mAh",price:22,old:32,cat:"Gadgets",tag:"Essential",desc:"20000mAh fast charging power bank.",img:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80",icon:"fa-solid fa-battery-full"},
 {id:51,name:"Bluetooth Speaker - Mini",price:15,old:24,cat:"Gadgets",tag:"Music",desc:"Mini speaker, loud bass, Bluetooth.",img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80",icon:"fa-solid fa-music"},
 {id:52,name:"Hair Straightener / Curler 2-in-1",price:18,old:28,cat:"Gadgets",tag:"Beauty",desc:"2-in-1 straightener + curler. Fast heat.",img:"https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800&q=80",icon:"fa-solid fa-wand-magic-sparkles"},
 {id:53,name:"Wireless Charger - Fast",price:10,old:16,cat:"Gadgets",tag:"New",desc:"Fast wireless charger for phones.",img:"https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&q=80",icon:"fa-solid fa-bolt"},
 {id:54,name:"Selfie Stick + Tripod",price:9,old:14,cat:"Gadgets",tag:"Creator",desc:"Selfie stick + tripod + Bluetooth remote.",img:"https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80",icon:"fa-solid fa-camera"},
];
let PRODUCTS_LIVE=[...PRODUCTS];
const ORDER_STEPS=[
 {id:"received",label:"Order Received"},
 {id:"deposit",label:"Deposit Confirmed"},
 {id:"ordered",label:"Ordered from Supplier"},
 {id:"shipped",label:"Shipped / On The Way"},
 {id:"harare",label:"Arrived Harare"},
 {id:"ready",label:"Ready for Collection / Delivery"},
 {id:"delivered",label:"Delivered / Collected"},
];

function getOrders(){ try{ return JSON.parse(localStorage.getItem('melsie_orders')||'[]'); }catch(e){ return []; } }
function saveOrders(o){ localStorage.setItem('melsie_orders', JSON.stringify(o)); }
function createOrder(data){ let orders=getOrders(); let order={id:'ML'+Math.floor(1000+Math.random()*9000), createdAt:Date.now(), date:new Date().toLocaleDateString(), status:'received', paid:0, payments:[], ...data, total:data.total||0}; orders.unshift(order); saveOrders(orders); return order; }
function updateOrder(id, patch){ let orders=getOrders(); let i=orders.findIndex(o=>o.id===id); if(i>=0){ orders[i]={...orders[i],...patch}; saveOrders(orders); } return orders[i]; }
function isAdmin(){ return localStorage.getItem('melsie_admin')==='1'; }
function setAdmin(v){ localStorage.setItem('melsie_admin', v?'1':'0'); }



// ===== REAL LOGIN - SUPABASE AUTH =====
const SUPABASE_URL = 'https://zwcctcnkayhdbsuholat.supabase.co'; // e.g. https://xyz.supabase.co
const SUPABASE_KEY = 'sb_publishable_JUSNd0v_plO44AN6r1nUxg_gI4BzDCR'; // eyJ...

let supabaseClient = null;
if(window.supabase && SUPABASE_URL.includes('supabase.co')){
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
}

async function realSignUp(name, phone, city, email, password){
  if(!supabaseClient) return {error: 'Supabase not configured yet. Paste URL + Key in data.js'};
  // 1. Create auth user in Supabase (real, hashed password)
  const { data, error } = await supabaseClient.auth.signUp({ email, password });
  if(error) return {error: error.message};
  // 2. Save profile in localStorage for fast display + orders
  const user = { name, phone, city, email, id: data.user?.id || email, createdAt: Date.now() };
  saveUser(user);
  return {user};
}
async function realLogin(email, password){
  if(!supabaseClient) return {error: 'Supabase not configured yet'};
  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if(error) return {error: error.message};
  // Get profile from localStorage (saved at signup) or build from email
  let saved = getUser();
  let user = saved && saved.email === email ? saved : { name: email.split('@')[0], phone: '', city: '', email, id: data.user.id, createdAt: Date.now() };
  saveUser(user);
  // Load their cart
  cart = loadCartForUser();
  return {user};
}
async function realLogout(){
  if(supabaseClient) await supabaseClient.auth.signOut();
  userLogout();
}
async function checkRealSession(){
  if(!supabaseClient) return null;
  const { data } = await supabaseClient.auth.getSession();
  return data.session;
}
// Keep old helpers for cart/orders - they still use localStorage for orders
function getUser(){ try{ return JSON.parse(localStorage.getItem('melsie_user')||'null'); }catch(e){ return null; } }
function saveUser(u){ localStorage.setItem('melsie_user', JSON.stringify(u)); }
function userLogout(){ localStorage.removeItem('melsie_user'); localStorage.removeItem('melsie_cart'); cart=[]; saveCart(); }
function isLoggedIn(){ return !!getUser(); }
function getCartKey(){ let u=getUser(); return u ? 'melsie_cart_'+(u.phone||u.email) : 'melsie_cart_guest'; }
function saveCartForUser(){ localStorage.setItem(getCartKey(), JSON.stringify(cart)); localStorage.setItem('melsie_cart', JSON.stringify(cart)); }
function loadCartForUser(){ let saved=JSON.parse(localStorage.getItem(getCartKey())||'[]'); let guest=JSON.parse(localStorage.getItem('melsie_cart_guest')||'[]'); if(saved.length===0&&guest.length>0){ saved=guest; } return saved; }
function getMyOrders(){ let u=getUser(); let all=getOrders(); if(!u) return all; return all.filter(o=>(o.phone&&u.phone&&o.phone.replace(/\s/g,'')===u.phone.replace(/\s/g,''))||(o.email&&u.email&&o.email===u.email)||(o.name&&u.name&&o.name.toLowerCase()===u.name.toLowerCase())); }





// ===== RESET PASSWORD - REAL SUPABASE =====
async function realSendResetEmail(email) {
  if (!supabaseClient) return { error: 'Supabase not configured' };
  // Supabase sends real reset email with link back to app
  const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin + window.location.pathname + '#reset'
  });
  if (error) return { error: error.message };
  return { ok: true };
}
async function realUpdatePassword(newPass) {
  if (!supabaseClient) return { error: 'Supabase not configured' };
  const { error } = await supabaseClient.auth.updateUser({ password: newPass });
  if (error) return { error: error.message };
  return { ok: true };
}
// Check if user came back from reset email link
async function handleResetLink() {
  if (!supabaseClient) return false;
  // Supabase puts access_token in URL hash after clicking email link
  if (window.location.hash.includes('access_token') || window.location.hash.includes('type=recovery')) {
    // Session is auto-set by Supabase, show change password box
    return true;
  }
  return false;
}





function getCartKey(){ let u=getUser(); return u?'melsie_cart_'+u.phone:'melsie_cart_guest'; }
function saveCartForUser(){ localStorage.setItem(getCartKey(), JSON.stringify(cart)); localStorage.setItem('melsie_cart', JSON.stringify(cart)); }
function loadCartForUser(){ let saved=JSON.parse(localStorage.getItem(getCartKey())||'[]'); let guest=JSON.parse(localStorage.getItem('melsie_cart_guest')||'[]'); if(saved.length===0&&guest.length>0){ saved=guest; } return saved; }
function getMyOrders(){ let u=getUser(); let all=getOrders(); if(!u) return all; return all.filter(o=>(o.phone&&o.phone.replace(/\s/g,'')===u.phone.replace(/\s/g,''))||(o.name&&u.name&&o.name.toLowerCase()===u.name.toLowerCase())); }
