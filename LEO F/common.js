// PERFUME PHOTO LOADER
// Put bottle images in perfume-bottles/ using the product ID as the filename.
// Example: perfume-bottles/aventus.png
function tryPhotoFormats(image) {
    const original = image.dataset.originalPhoto || image.getAttribute("src");
    image.dataset.originalPhoto = original;
    const match = original && original.match(/^(.*)\.(png|jpe?g|webp)$/i);

    if (!match) {
        image.style.display = "none";
        if (image.nextElementSibling) image.nextElementSibling.style.display = "block";
        return;
    }

    const formats = ["png", "jpg", "jpeg", "webp"];
    const current = match[2].toLowerCase();
    const remaining = formats.filter(format => format !== current);
    const next = remaining.shift();

    if (!next) {
        image.style.display = "none";
        if (image.nextElementSibling) image.nextElementSibling.style.display = "block";
        return;
    }

    image.dataset.remainingFormats = remaining.join(",");
    image.src = `${match[1]}.${next}`;
    image.onerror = function () {
        const rest = (image.dataset.remainingFormats || "").split(",").filter(Boolean);
        const nextFormat = rest.shift();

        if (nextFormat) {
            image.dataset.remainingFormats = rest.join(",");
            image.src = `${match[1]}.${nextFormat}`;
        } else {
            image.style.display = "none";
            if (image.nextElementSibling) image.nextElementSibling.style.display = "block";
        }
    };
}


const CART_KEY="leo_cart_v1";

function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY))||[]}catch{return[]}}
function saveCart(cart){localStorage.setItem(CART_KEY,JSON.stringify(cart));updateCartCount()}
function addToCart(product, goToCart=false){
  const cart=getCart();
  const existing=cart.find(i=>i.id===product.id && (i.size||100)===(product.size||100));
  if(existing) existing.qty++;
  else cart.push({...product,qty:1});
  saveCart(cart);
  toast(`${product.name} added to your cart`);
  if(goToCart) location.href="cart.html";
}
function buyNow(product){
  localStorage.setItem(CART_KEY,JSON.stringify([{...product,qty:1}]));
  location.href="checkout.html";
}
function removeFromCart(id){
  saveCart(getCart().filter(i=>i.id!==id));
  location.reload();
}
function changeQty(id,delta){
  const cart=getCart();
  const item=cart.find(i=>i.id===id);
  if(!item)return;
  item.qty+=delta;
  if(item.qty<=0) return removeFromCart(id);
  saveCart(cart);
  location.reload();
}
function updateCartCount(){
  const count=getCart().reduce((n,i)=>n+i.qty,0);
  document.querySelectorAll(".cart-count").forEach(e=>e.textContent=count);
}
function toast(msg){
  let t=document.querySelector(".toast");
  if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}
  t.textContent=msg;t.classList.add("show");
  clearTimeout(window.__toast);
  window.__toast=setTimeout(()=>t.classList.remove("show"),2300);
}
function money(n){return "₹"+Number(n).toLocaleString("en-IN")}
document.addEventListener("DOMContentLoaded",()=>{
  updateCartCount();
  document.querySelectorAll(".reveal").forEach(el=>{
    new IntersectionObserver(entries=>entries.forEach(x=>x.isIntersecting&&x.target.classList.add("visible")),{threshold:.12}).observe(el)
  });
  document.querySelectorAll(".btn").forEach(b=>b.addEventListener("click",e=>{
    const r=b.getBoundingClientRect(), s=document.createElement("i");
    s.style.cssText=`position:absolute;left:${e.clientX-r.left}px;top:${e.clientY-r.top}px;width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.35);transform:translate(-50%,-50%);animation:ripple .7s ease-out;pointer-events:none`;
    b.appendChild(s);setTimeout(()=>s.remove(),700);
  }));
});



/* =========================================================
   LEO SIGNATURE ATMOSPHERE
========================================================= */
(function initLeoAtmosphere(){
  function createStarRain(){
    if(document.getElementById('leoRain')) return;
    const rain=document.createElement('div');
    rain.id='leoRain';
    rain.setAttribute('aria-hidden','true');
    const count=Math.min(180, Math.max(90, Math.floor(window.innerWidth/8)));
    for(let i=0;i<count;i++){
      const d=document.createElement('span');
      d.className='leo-star';
      d.style.left=(Math.random()*100)+'%';
      d.style.top=(-Math.random()*20-2)+'vh';
      d.style.setProperty('--size',(Math.random()*3.4+1.2)+'px');
      d.style.setProperty('--dur',(Math.random()*8+6)+'s');
      d.style.setProperty('--delay',(-Math.random()*12)+'s');
      d.style.setProperty('--drift',(Math.random()*100-50)+'px');
      d.style.setProperty('--op',(Math.random()*.48+.48).toFixed(2));
      d.style.setProperty('--twinkle',(Math.random()*1.5+1.0)+'s');
      rain.appendChild(d);
    }
    document.body.prepend(rain);
  }

  function createCursorEffect(){
    if(document.getElementById('leoCursorEffect') || matchMedia('(hover:none)').matches) return;
    const wrap=document.createElement('div');
    wrap.id='leoCursorEffect';
    wrap.setAttribute('aria-hidden','true');
    wrap.innerHTML='<div class="leo-cursor-core"></div>' + Array.from({length:9},(_,i)=>`<i class="leo-cursor-trail trail-${i}"></i>`).join('');
    document.body.appendChild(wrap);

    let tx=-200,ty=-200;
    let points=Array.from({length:10},()=>({x:tx,y:ty}));
    window.addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY},{passive:true});

    function animate(){
      points[0].x+=(tx-points[0].x)*.28;
      points[0].y+=(ty-points[0].y)*.28;
      for(let i=1;i<points.length;i++){
        points[i].x+=(points[i-1].x-points[i].x)*(.24-i*.012);
        points[i].y+=(points[i-1].y-points[i].y)*(.24-i*.012);
      }
      const core=wrap.querySelector('.leo-cursor-core');
      core.style.transform=`translate3d(${points[0].x}px,${points[0].y}px,0)`;
      wrap.querySelectorAll('.leo-cursor-trail').forEach((el,i)=>{
        const pt=points[i+1];
        const scale=1-(i*.075);
        el.style.transform=`translate3d(${pt.x}px,${pt.y}px,0) scale(${scale})`;
        el.style.opacity=String(.72-i*.07);
      });
      requestAnimationFrame(animate);
    }
    animate();

    document.addEventListener('pointerdown',()=>document.body.classList.add('leo-pointer-down'));
    document.addEventListener('pointerup',()=>document.body.classList.remove('leo-pointer-down'));
    document.addEventListener('mouseover',e=>{
      if(e.target.closest('a,button,input,select,textarea,.product,.card')) document.body.classList.add('leo-over-link');
    });
    document.addEventListener('mouseout',e=>{
      if(e.target.closest('a,button,input,select,textarea,.product,.card')) document.body.classList.remove('leo-over-link');
    });
  }

  const start=()=>{createStarRain();createCursorEffect()};
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true}); else start();
})();

/* =========================================================
   LEO GLOBAL SEARCH BACKDROP
   Works on Home, Product, Cart and Checkout.
========================================================= */
(function initLeoSearchBackdrop(){
  function init(){
    const btn=document.getElementById('searchBtn');
    const bar=document.getElementById('navSearch');
    const input=document.getElementById('searchInput');
    const close=document.getElementById('closeSearch');
    const backdrop=document.getElementById('leoSearchBackdrop');
    if(!btn||!bar||!backdrop||btn.dataset.leoBackdropReady)return;
    btn.dataset.leoBackdropReady='1';

    const open=()=>{
      bar.classList.add('show');
      document.body.classList.add('leo-search-open');
      if(input) requestAnimationFrame(()=>{try{input.focus({preventScroll:true})}catch(_){input.focus()}});
    };
    const shut=()=>{
      bar.classList.remove('show');
      document.body.classList.remove('leo-search-open');
      if(input) input.blur();
    };

    btn.addEventListener('click',e=>{
      e.preventDefault();
      e.stopImmediatePropagation();
      if(bar.classList.contains('show')) shut(); else open();
    },true);
    if(close) close.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();shut()},true);
    backdrop.addEventListener('click',shut);
    document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();


/* =========================================================
   LEO NAVIGATION — single reliable controller
========================================================= */
(function(){
  function initNav(){
    const nav=document.querySelector('.navbar');
    const menuBtn=document.getElementById('mobileMenuBtn');
    const menu=document.getElementById('mobileMenu');
    const backdrop=document.getElementById('menuBackdrop');
    const userBtn=document.getElementById('userLoginBtn');
    const searchBtn=document.getElementById('searchBtn');
    if(!nav || !menuBtn || !menu || !backdrop) return;

    menu.innerHTML = `
      <div class="drawer-head"><img src="leo-logo.png" alt="LEO"><div><strong>LEO</strong><small>EXPLORE</small></div><button class="drawer-close" type="button" aria-label="Close menu">×</button></div>
      <nav class="drawer-links" aria-label="Mobile navigation">
        <a href="index.html">Home <span>→</span></a>
        <a href="index.html#about">About Us <span>→</span></a>
        <a href="index.html#collection">Collection <span>→</span></a>
        <a href="index.html#reviews">Reviews <span>→</span></a>
        <a href="index.html#contact">Contact Us <span>→</span></a>
        <a href="cart.html">Cart <span class="drawer-cart-count">0</span></a>
        <a href="#" data-open-account="1">My Account <span>→</span></a>
      </nav>`;

    const openMenu=()=>{
      menu.classList.add('open'); backdrop.classList.add('open');
      menu.setAttribute('aria-hidden','false'); backdrop.setAttribute('aria-hidden','false');
      menuBtn.setAttribute('aria-expanded','true'); document.body.classList.add('menu-open');
    };
    const closeMenu=()=>{
      menu.classList.remove('open'); backdrop.classList.remove('open');
      menu.setAttribute('aria-hidden','true'); backdrop.setAttribute('aria-hidden','true');
      menuBtn.setAttribute('aria-expanded','false'); document.body.classList.remove('menu-open');
    };

    // One and only menu click handler, installed in capture phase.
    menuBtn.onclick=null; menuBtn.onclick=function(e){e.preventDefault();e.stopPropagation();openMenu();};
    menu.querySelector('.drawer-close').addEventListener('click',e=>{e.preventDefault();closeMenu();});
    backdrop.addEventListener('click',e=>{e.preventDefault();closeMenu();});
    menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>{
      if(a.dataset.openAccount){e.preventDefault();closeMenu();openAccountModal();return;}
      closeMenu();
    }));
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});

    if(searchBtn){
      searchBtn.innerHTML='<svg class="search-glyph" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.6"></circle><path d="M16 16l5 5"></path></svg>';
      searchBtn.type='button';
    }
    if(userBtn){
      userBtn.type='button';
      userBtn.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openAccountModal();setTimeout(()=>{if(typeof window.showCookieConsent==='function')window.showCookieConsent(true)},120);},{capture:true});
    }
    updateDrawerCount();
  }
  function updateDrawerCount(){
    document.querySelectorAll('.drawer-cart-count').forEach(el=>el.textContent=(typeof getCart==='function'?getCart().reduce((n,i)=>n+i.qty,0):0));
  }
  function openAccountModal(){
    let bd=document.getElementById('userModalBackdrop'), box=document.getElementById('userModal');
    if(!bd){
      bd=document.createElement('div');bd.id='userModalBackdrop';bd.className='user-modal-backdrop';
      box=document.createElement('section');box.id='userModal';box.className='user-modal';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
      box.innerHTML='<button class="user-close" id="userClose" type="button" aria-label="Close">×</button><div class="tag">MY ACCOUNT</div><h3>Welcome to LEO.</h3><p>Save your name and email on this device for a faster checkout experience.</p><label for="accountName">Name</label><input id="accountName" type="text" autocomplete="name" placeholder="Your name"><label for="accountEmail">Email</label><input id="accountEmail" type="email" autocomplete="email" placeholder="you@example.com"><div id="accountStatus" class="account-status" style="display:none"></div><div class="user-modal-actions"><button class="btn secondary" id="accountLogout" type="button">Clear</button><button class="btn primary" id="accountSave" type="button">Save Account</button></div>';
      document.body.appendChild(bd);document.body.appendChild(box);
      bd.addEventListener('click',()=>{bd.classList.remove('open');box.classList.remove('open')});
      box.addEventListener('click',e=>e.stopPropagation());
      box.querySelector('#userClose').addEventListener('click',()=>{bd.classList.remove('open');box.classList.remove('open')});
      box.querySelector('#accountSave').addEventListener('click',()=>{const name=box.querySelector('#accountName').value.trim(),email=box.querySelector('#accountEmail').value.trim();if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){toast('Please enter a valid name and email');return}const d={name,email};localStorage.setItem('leo_account_v1',JSON.stringify(d));showStatus(d);toast('Your LEO account info is saved');setTimeout(()=>{if(typeof window.showCookieConsent==='function')window.showCookieConsent(true)},0)});
      box.querySelector('#accountLogout').addEventListener('click',()=>{localStorage.removeItem('leo_account_v1');box.querySelector('#accountName').value='';box.querySelector('#accountEmail').value='';box.querySelector('#accountStatus').style.display='none';toast('Account info cleared')});
      const saved=JSON.parse(localStorage.getItem('leo_account_v1')||'null');if(saved){box.querySelector('#accountName').value=saved.name||'';box.querySelector('#accountEmail').value=saved.email||'';showStatus(saved)}
    }
    function showStatus(d){const st=box.querySelector('#accountStatus');if(st){st.textContent=`Signed in as ${d.name} · ${d.email}`;st.style.display='block'}}
    bd.classList.add('open');box.classList.add('open');
    setTimeout(()=>box.querySelector('#accountName')?.focus(),80);
  }
  window.openAccountModal=openAccountModal;
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initNav,{once:true}); else initNav();
  window.addEventListener('storage',updateDrawerCount);
})();


/* =========================================================
   LEO FINAL SEARCH MODAL + UNIVERSAL DESKTOP/MOBILE MENU
========================================================= */
(function(){
  const SEARCH_CATALOG = [
 {id:"guilty",name:"Guilty",price:820,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/guilty.png"},
 {id:"bamboo",name:"Bamboo",price:1500,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/bamboo.png"},
 {id:"gorgeous-jasmine",name:"Gorgeous Jasmine",price:1200,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/gorgeous-jasmine.png"},
 {id:"gorgeous-gardenia",name:"Gorgeous Gardenia",price:1000,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/gorgeous-gardenia.png"},
 {id:"gorgeous-magnolia",name:"Gorgeous Magnolia",price:1200,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/gorgeous-magnolia.png"},
 {id:"flora-orchid",name:"Flora Orchid",price:1200,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/flora-orchid.png"},
 {id:"intense-oud",name:"Intense Oud",price:1000,brand:"Gucci",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/intense-oud.png"},
 {id:"one-man-show",name:"One Man Show",price:1000,brand:"Jacques Bogart",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/one-man-show.png"},
 {id:"gentleman",name:"Gentleman",price:1000,brand:"Givenchy",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/gentleman.png"},
 {id:"mmw",name:"MMW",price:1500,brand:"Givenchy",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/mmw.png"},
 {id:"imperial-valley",name:"Imperial Valley",price:2000,brand:"Gissah",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/imperial-valley.png"},
 {id:"hugo",name:"Hugo",price:1000,brand:"Hugo Boss",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/hugo.png"},
 {id:"boss-bottled-scent",name:"Boss Bottled Scent",price:1000,brand:"Hugo Boss",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/boss-bottled-scent.png"},
 {id:"terre-de-hermes",name:"Terre de Hermes",price:1000,brand:"Hermes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/terre-de-hermes.png"},
 {id:"pour-homme-issey-miyake",name:"Poure Homme",price:1000,brand:"Issey Miyake",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/pour-homme-issey-miyake.png"},
 {id:"oud-for-greatness",name:"Oud for greatness",price:2000,brand:"Initio Parfums",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/oud-for-greatness.png"},
 {id:"side-effect",name:"Side effect",price:2000,brand:"Initio Parfums",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/side-effect.png"},
 {id:"classic-black",name:"Classic Black",price:600,brand:"Jaguar",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/classic-black.png"},
 {id:"classic-blue",name:"Classic Blue",price:1000,brand:"Jaguar",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/classic-blue.png"},
 {id:"neroli-and-basil",name:"Neroli And Basil",price:1200,brand:"Jo Malone London",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/neroli-and-basil.png"},
 {id:"wood-sage-and-sea-salt",name:"Wood Sage And Sea Salt",price:1000,brand:"Jo Malone London",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/wood-sage-and-sea-salt.png"},
 {id:"peony-and-blush-suede",name:"Peony And Blush Suede",price:1000,brand:"Jo Malone London",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/peony-and-blush-suede.png"},
 {id:"le-male-elixir",name:"Le Male Elixir",price:1500,brand:"Jean Paul Gaultier",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/le-male-elixir.png"},
 {id:"ultra-male",name:"Ultra Male",price:1000,brand:"Jean Paul Gaultier",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/ultra-male.png"},
 {id:"divine-for-her",name:"Divine For Her",price:1200,brand:"Jean Paul Gaultier",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/divine-for-her.png"},
 {id:"oud-bouquet",name:"Oud Bouquet",price:1500,brand:"Lancome",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/oud-bouquet.png"},
 {id:"la-vie-est-belle",name:"La Vie Est Belle",price:1000,brand:"Lancome",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/la-vie-est-belle.png"},
 {id:"cactus-garden",name:"Cactus Garden",price:1000,brand:"Louis Vuitton",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/cactus-garden.png"},
 {id:"imagination",name:"Imagination",price:3500,brand:"Louis Vuitton",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/imagination.png"},
 {id:"l-immensite",name:"L\u2019Immensite",price:1500,brand:"Louis Vuitton",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/l-immensite.png"},
 {id:"ombre-nomade",name:"Ombre Nomade",price:1500,brand:"Louis Vuitton",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/ombre-nomade.png"},
 {id:"pacific-chill",name:"Pacific Chill",price:2000,brand:"Louis Vuitton",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/pacific-chill.png"},
 {id:"white",name:"White",price:1000,brand:"Lacoste",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/white.png"},
 {id:"essential",name:"Essential",price:1000,brand:"Lacoste",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/essential.png"},
 {id:"eclair",name:"Eclair",price:1200,brand:"Lattafa Perfumes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/eclair.png"},
 {id:"khamrah",name:"Khamrah",price:1500,brand:"Lattafa Perfumes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/khamrah.png"},
 {id:"khamrah-qahwa",name:"Khamrah Qahwa",price:1500,brand:"Lattafa Perfumes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/khamrah-qahwa.png"},
 {id:"qaed-al-fursan",name:"Qaed Al Fursan",price:1000,brand:"Lattafa Perfumes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/qaed-al-fursan.png"},
 {id:"bade-al-oud",name:"Bade Al Oud",price:1000,brand:"Lattafa Perfumes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/bade-al-oud.png"},
 {id:"yara-candy-by-lattafa",name:"Yara Candy by Lattafa",price:1200,brand:"Lattafa Perfumes",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/yara-candy-by-lattafa.png"},
 {id:"santal-33",name:"Santal 33",price:1500,brand:"Le Labo",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/santal-33.png"},
 {id:"bin-shaikh",name:"Bin Shaikh",price:2000,brand:"Ahmed Al Maghribi",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/bin-shaikh.png"},
 {id:"marz",name:"Marz",price:1500,brand:"Ahmed Al Maghribi",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/marz.png"},
 {id:"oud-and-roses",name:"Oud and Roses",price:1500,brand:"Ahmed Al Maghribi",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/oud-and-roses.png"},
 {id:"club-de-nuit-intense-men",name:"Club de Nuit Intense Men",price:2000,brand:"Armaf",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/club-de-nuit-intense-men.png"},
 {id:"odessey-mandarine-elixir",name:"Odessey Mandarine Elixir",price:1200,brand:"Armaf",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/odessey-mandarine-elixir.png"},
 {id:"oud-save-the-queen",name:"Oud Save The Queen",price:1500,brand:"Atkinsons",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/oud-save-the-queen.png"},
 {id:"ajmal-blue",name:"Ajmal Blue",price:1000,brand:"Ajmal",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/ajmal-blue.png"},
 {id:"wisal-dahab",name:"Wisal Dahab",price:1200,brand:"Ajmal",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/wisal-dahab.png"},
 {id:"mush-rizali",name:"Mush Rizali",price:1600,brand:"Ajmal",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/mush-rizali.png"},
 {id:"gannymade",name:"Gannymade",price:1500,brand:"Antonio Borris",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/gannymade.png"},
 {id:"wanted-forever",name:"Wanted Forever",price:1500,brand:"Azzaro",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/wanted-forever.png"},
 {id:"chrome",name:"Chrome",price:1000,brand:"Azzaro",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/chrome.png"},
 {id:"poure-homme-azzaro",name:"Poure Homme",price:1500,brand:"Azzaro",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/poure-homme-azzaro.png"},
 {id:"most-wanted",name:"Most Wanted",price:1500,brand:"Azzaro",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/most-wanted.png"},
 {id:"code",name:"Code",price:1000,brand:"Armani",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/code.png"},
 {id:"aqua-di-gio",name:"Aqua Di Gio",price:1000,brand:"Armani",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/aqua-di-gio.png"},
 {id:"my-way",name:"My Way",price:1000,brand:"Armani",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/my-way.png"},
 {id:"armani-si",name:"Armani Si",price:1000,brand:"Armani",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/armani-si.png"},
 {id:"stronger-with-you",name:"Stronger with you",price:1000,brand:"Armani",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/stronger-with-you.png"},
 {id:"aqua-di-gio-profumo",name:"Aqua Di Gio Profumo",price:1000,brand:"Armani",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/aqua-di-gio-profumo.png"},
 {id:"my-burberry-black",name:"My Burberry Black",price:1000,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/my-burberry-black.png"},
 {id:"weekend",name:"Weekend",price:1000,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/weekend.png"},
 {id:"her",name:"Her",price:1500,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/her.png"},
 {id:"body",name:"Body",price:1000,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/body.png"},
 {id:"hero",name:"Hero",price:1500,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/hero.png"},
 {id:"burberry-london-men",name:"Burberry London Men",price:1000,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/burberry-london-men.png"},
 {id:"burberry-london-women",name:"Burberry London Women",price:1000,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/burberry-london-women.png"},
 {id:"mr-burberry",name:"Mr Burberry",price:1000,brand:"Burberry",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/mr-burberry.png"},
 {id:"thousand-wishes",name:"Thousand Wishes",price:1000,brand:"Bath & Body Work",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/thousand-wishes.png"},
 {id:"frosted-coconut-snowball",name:"Frosted Coconut Snowball",price:1000,brand:"Bath & Body Work",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/frosted-coconut-snowball.png"},
 {id:"japanese-cherry-blossom",name:"Japanese Cherry Blossom",price:1000,brand:"Bath & Body Work",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/japanese-cherry-blossom.png"},
 {id:"aqua-bvlgari",name:"Aqua",price:1000,brand:"Bulgari",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/aqua-bvlgari.png"},
 {id:"men-in-black",name:"Men in black",price:1000,brand:"Bulgari",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/men-in-black.png"},
 {id:"wood-essence",name:"Wood Essence",price:1000,brand:"Bulgari",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/wood-essence.png"},
 {id:"black-saffron",name:"Black Saffron",price:1500,brand:"Byredo",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/black-saffron.png"},
 {id:"gypsy-water",name:"Gypsy Water",price:1000,brand:"Byredo",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/gypsy-water.png"},
 {id:"aventus",name:"Aventus",price:2000,brand:"Creed",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/aventus.png"},
 {id:"silver-mountain",name:"Silver mountain",price:1000,brand:"Creed",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/silver-mountain.png"},
 {id:"green-irish-tweed",name:"Green irish tweed",price:1500,brand:"Creed",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/green-irish-tweed.png"},
 {id:"vikings",name:"Vikings",price:1500,brand:"Creed",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/vikings.png"},
 {id:"royal-oud",name:"Royal oud",price:1500,brand:"Creed",notes:"Inspired fragrance · 100 ML",shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)",photo:"perfume-bottles/royal-oud.png"},
 {id:"inspired-davidoff",name:"Inspired by Davidoff",price:570,brand:"Davidoff",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Cool Water",price:570}, {name:"Cool Water Intense",price:1000}, {name:"Cool Water Women",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-diesel",name:"Inspired by Diesel",price:600,brand:"Diesel",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Only For The Brave",price:600}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-diptyque-paris",name:"Inspired by Diptyque Paris",price:1500,brand:"Diptyque Paris",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Tam Dao",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-dolce-and-gabbana",name:"Inspired by Dolce & Gabbana",price:1000,brand:"Dolce & Gabbana",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Devotion For Her",price:1000}, {name:"King",price:1000}, {name:"Light Blue",price:1000}, {name:"The One",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-dior-christian-dior",name:"Inspired by Dior (Christian Dior)",price:2000,brand:"Dior (Christian Dior)",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Sauvage",price:2000}, {name:"Poison",price:1000}, {name:"Sauvage Elixir",price:1500}, {name:"Fahrenheit",price:1000}, {name:"Miss",price:1000}, {name:"J'adore",price:1000}, {name:"Oud Isphahan",price:1500}, {name:"Purple Oud",price:2000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-dunhill",name:"Inspired by Dunhill",price:1000,brand:"Dunhill",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Icon Absolute",price:1000}, {name:"Desire Blue",price:1000}, {name:"Desire Red",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-elie-saab",name:"Inspired by Elie Saab",price:1000,brand:"Elie Saab",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Elie Saab Le",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-ferrari",name:"Inspired by Ferrari",price:1000,brand:"Ferrari",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Black",price:1000}, {name:"Red",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-franck-boclet",name:"Inspired by Franck Boclet",price:1500,brand:"Franck Boclet",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Absolute",price:1500}, {name:"Oud",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-montblanc",name:"Inspired by Montblanc",price:1000,brand:"Montblanc",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Legend",price:1000}, {name:"Explore",price:1000}, {name:"Presence",price:1000}, {name:"Starwalker",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-maison-francis-kurkdjian-mfk",name:"Inspired by Maison Francis Kurkdjian (MFK)",price:1800,brand:"Maison Francis Kurkdjian (MFK)",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Baccarat Rouge 540",price:1800}, {name:"Oud Satin Mood",price:1500}, {name:"Gentle Fluidity Gold",price:2000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-mancera",name:"Inspired by Mancera",price:1200,brand:"Mancera",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Rose Vanilla",price:1200}, {name:"Red Tobacco",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-memo-paris",name:"Inspired by Memo Paris",price:2000,brand:"Memo Paris",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"African Leather",price:2000}, {name:"Gentle Fluidity Gold",price:2000}, {name:"Oud Satin Mood",price:1500}, {name:"Baccarat Rouge 540",price:1800}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-montale",name:"Inspired by Montale",price:1000,brand:"Montale",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Intense Cafe",price:1000}, {name:"Arabian Tonka",price:1200}, {name:"Aoud Purple Rose",price:1500}, {name:"Black Aoud",price:1500}, {name:"Roses Musk",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-nautica",name:"Inspired by Nautica",price:650,brand:"Nautica",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Blue",price:650}, {name:"Voyage",price:650}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-parfum-de-marly",name:"Inspired by Parfum De Marly",price:2000,brand:"Parfum De Marly",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Layton",price:2000}, {name:"Althair",price:1500}, {name:"Haltane",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-paco-rabanne",name:"Inspired by Paco Rabanne",price:1000,brand:"Paco Rabanne",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Phantom",price:1000}, {name:"Invictus Aqua",price:1400}, {name:"Invictus",price:1000}, {name:"Lady Million",price:1000}, {name:"Invictus Victory",price:1400}, {name:"One Million Lucky",price:1500}, {name:"One Million Elixir",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-prada",name:"Inspired by Prada",price:1000,brand:"Prada",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"L'Homme",price:1000}, {name:"Paradoxe",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-roja-parfume",name:"Inspired by Roja Parfume",price:1000,brand:"Roja Parfume",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Enigma",price:1000}, {name:"Elysium",price:2500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-rassasi",name:"Inspired by Rassasi",price:1000,brand:"Rassasi",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Hawas",price:1000}, {name:"Hawas Ice",price:1200}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-ralph-lauren",name:"Inspired by Ralph Lauren",price:1000,brand:"Ralph Lauren",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Polo Sports Red",price:1000}, {name:"Polo Sports Black",price:1000}, {name:"Polo Sports Blue",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-stephane-humbert-lucas",name:"Inspired by Stephane Humbert Lucas",price:1500,brand:"Stephane Humbert Lucas",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"God of Fire",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-skinn-by-titan",name:"Inspired by Skinn by Titan",price:1000,brand:"Skinn by Titan",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Raw",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-tom-ford",name:"Inspired by Tom Ford",price:1500,brand:"Tom Ford",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Ombre Leather",price:1500}, {name:"Black Orchid",price:1200}, {name:"Fucking Fabulous",price:1000}, {name:"Lost Cherry",price:1200}, {name:"Noir De Noir",price:1000}, {name:"Noir Extreme",price:1000}, {name:"Oud Vanilla",price:1000}, {name:"Tuscan Leather",price:1200}, {name:"Tobacco Vanilla",price:1500}, {name:"Oud Wood",price:1500}, {name:"Rose D'Amalfi",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-versace",name:"Inspired by Versace",price:1000,brand:"Versace",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Bright Crystal",price:1000}, {name:"Dylan Blue",price:1000}, {name:"Eau de Fraiche",price:1000}, {name:"Eros Flame",price:1000}, {name:"Eros",price:1000}, {name:"Pour Homme",price:1000}, {name:"Purple Dylan Pour Femme",price:1200}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-viktor-and-rolf",name:"Inspired by Viktor & Rolf",price:1000,brand:"Viktor & Rolf",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Flower Bomb",price:1000}, {name:"Spice Bomb Extreme",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-victorias-secret",name:"Inspired by Victoria's Secret",price:1000,brand:"Victoria's Secret",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Bombshell",price:1000}, {name:"Tease Candy",price:1500}, {name:"Pure Seduction",price:1000}, {name:"Very Sexy",price:1500}, {name:"Velvet Petal",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-valentino",name:"Inspired by Valentino",price:1000,brand:"Valentino",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"White Horse",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-wild-stone",name:"Inspired by Wild Stone",price:650,brand:"Wild Stone",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Wild Red",price:650}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-xerjoff",name:"Inspired by Xerjoff",price:1000,brand:"Xerjoff",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Black Opera",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-ysl",name:"Inspired by YSL",price:1000,brand:"YSL",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Y EDP",price:1000}, {name:"Y Le Parfum",price:1200}, {name:"La Nuit De L'Homme",price:1000}, {name:"Libre",price:1000}, {name:"Black Opium",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-chanel",name:"Inspired by Chanel",price:1800,brand:"Chanel",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Bleu de Chanel",price:1800}, {name:"Coco Mademoiselle",price:1600}, {name:"Allure Homme Sport",price:1500}, {name:"Chance",price:1400}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-carolina-herrera",name:"Inspired by Carolina Herrera",price:1200,brand:"Carolina Herrera",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"212 Men",price:1200}, {name:"Good Girl",price:1500}, {name:"Bad Boy",price:1500}, {name:"Very Good Girl",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-narciso-rodriguez",name:"Inspired by Narciso Rodriguez",price:1200,brand:"Narciso Rodriguez",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"For Her",price:1200}, {name:"Pure Musc",price:1200}, {name:"Narciso Poudree",price:1300}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-maison-margiela",name:"Inspired by Maison Margiela",price:1500,brand:"Maison Margiela",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"By the Fireplace",price:1500}, {name:"Jazz Club",price:1400}, {name:"Lazy Sunday Morning",price:1300}, {name:"Beach Walk",price:1300}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-by-kilian",name:"Inspired by By Kilian",price:1800,brand:"By Kilian",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Angels' Share",price:1800}, {name:"Black Phantom",price:1800}, {name:"Love, Don't Be Shy",price:1700}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-amouage",name:"Inspired by Amouage",price:1800,brand:"Amouage",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Interlude Man",price:1800}, {name:"Reflection Man",price:1800}, {name:"Guidance",price:2000}, {name:"Epic Man",price:1800}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-nishane",name:"Inspired by Nishane",price:1800,brand:"Nishane",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Hacivat",price:1800}, {name:"Ani",price:1800}, {name:"Wulong Cha",price:1600}, {name:"Hundred Silent Ways",price:1700}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-penhaligons",name:"Inspired by Penhaligon's",price:1600,brand:"Penhaligon's",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Halfeti",price:1600}, {name:"The Tragedy of Lord George",price:1700}, {name:"Empressa",price:1500}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
 {id:"inspired-calvin-klein",name:"Inspired by Calvin Klein",price:1000,brand:"Calvin Klein",notes:"Choose your preferred scent / variant",brandOnly:true,variants:[{name:"Eternity",price:1000}, {name:"CK One",price:900}, {name:"Euphoria",price:1100}, {name:"Obsession",price:1000}],shade:"linear-gradient(135deg,#24162e,#7b2cff,#09050e)"},
];
  function esc(v){return String(v??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));}
  function ensureSearch(){
    let bd=document.getElementById('leoCenterSearch');
    if(bd) return bd;
    bd=document.createElement('div'); bd.id='leoCenterSearch'; bd.className='leo-center-search';
    bd.innerHTML=`<div class="leo-search-card" role="dialog" aria-modal="true" aria-label="Search LEO fragrances">
      <button class="leo-search-x" type="button" aria-label="Close search">×</button>
      <div class="leo-search-eyebrow">LEO THE LUXURY PERFUMES</div>
      <h2>Find Your Fragrance</h2>
      <p>Search by perfume name or inspired brand.</p>
      <div class="leo-search-field"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.6"></circle><path d="M16 16l5 5"></path></svg><input id="leoCenterInput" type="search" autocomplete="off" placeholder="Search fragrances..." /></div>
      <div id="leoCenterResults" class="leo-center-results"><div class="leo-search-empty">Start typing to discover fragrances.</div></div>
    </div>`;
    document.body.appendChild(bd);
    const card=bd.querySelector('.leo-search-card'), input=bd.querySelector('#leoCenterInput'), results=bd.querySelector('#leoCenterResults');
    const close=()=>{bd.classList.remove('open'); document.body.classList.remove('leo-search-open'); input.value=''; results.innerHTML='<div class="leo-search-empty">Start typing to discover fragrances.</div>';};
    bd.addEventListener('click',e=>{if(e.target===bd)close()}); card.addEventListener('click',e=>e.stopPropagation()); bd.querySelector('.leo-search-x').addEventListener('click',close);
    input.addEventListener('input',()=>{
      const q=input.value.trim().toLowerCase();
      if(!q){results.innerHTML='<div class="leo-search-empty">Start typing to discover fragrances.</div>';return;}
      const list=SEARCH_CATALOG.filter(p=>`${p.name} ${p.brand} ${p.notes||''}`.toLowerCase().includes(q)).slice(0,10);
      results.innerHTML=list.length?list.map(p=>`<a class="leo-result" href="product.html?id=${encodeURIComponent(p.id)}"><span><strong>${esc(p.name)}</strong><small>Inspired by ${esc(p.brand)}</small></span><b>₹${p.price}</b></a>`).join(''):'<div class="leo-search-empty">No fragrance found. Try another name or brand.</div>';
    });
    input.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
    bd._open=()=>{bd.classList.add('open');document.body.classList.add('leo-search-open');setTimeout(()=>input.focus(),40)};
    return bd;
  }
  function openSearch(e){e.preventDefault();e.stopImmediatePropagation();ensureSearch()._open();}
  document.addEventListener('click',e=>{const b=e.target.closest('#searchBtn');if(b){openSearch(e)}},true);
})();

(function(){
  function initDesktopMenu(){
    const btn=document.getElementById('mobileMenuBtn'), menu=document.getElementById('mobileMenu'), bd=document.getElementById('menuBackdrop');
    if(!btn||!menu||!bd||btn.dataset.finalMenu==='1')return;
    btn.dataset.finalMenu='1';
    const open=()=>{menu.classList.add('open');bd.classList.add('open');menu.setAttribute('aria-hidden','false');btn.setAttribute('aria-expanded','true');document.body.classList.add('menu-open')};
    const close=()=>{menu.classList.remove('open');bd.classList.remove('open');menu.setAttribute('aria-hidden','true');btn.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')};
    btn.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();menu.classList.contains('open')?close():open()},true);
    bd.addEventListener('click',close,true);
    menu.addEventListener('click',e=>{const a=e.target.closest('a');if(a){if(a.dataset.openAccount){e.preventDefault();close();window.openAccountModal?.()}else close()}},true);
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initDesktopMenu,{once:true});else initDesktopMenu();
})();
