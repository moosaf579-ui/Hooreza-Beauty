/* Hooreza Beauty — main script (header/footer, cart, product rendering) */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => `${SITE.currency} ${Number(n).toLocaleString("en-PK")}`;
const find = id => PRODUCTS.find(p => p.id === id);

/* ---------- Cart (saved in browser localStorage) ---------- */
const cart = {
  get() { try { return JSON.parse(localStorage.getItem("hb_cart")) || []; } catch { return []; } },
  save(c) { try { localStorage.setItem("hb_cart", JSON.stringify(c)); } catch {} updateCount(); },
  add(id, q = 1) { const c = this.get(), i = c.find(x => x.id === id); i ? i.qty += q : c.push({ id, qty: q }); this.save(c); toast("Added to cart"); },
  set(id, q) { this.save(this.get().map(x => x.id === id ? { ...x, qty: q } : x).filter(x => x.qty > 0)); },
  clear() { this.save([]); },
  count() { return this.get().reduce((a, x) => a + x.qty, 0); },
  subtotal() { return this.get().reduce((a, x) => a + (find(x.id)?.price || 0) * x.qty, 0); }
};
const updateCount = () => $$(".cart-count").forEach(e => e.textContent = cart.count());
function toast(msg) {
  let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
  t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- Bottle drawing (used when a product has no image) ---------- */
const bottle = () => `<svg viewBox="0 0 120 220" aria-hidden="true"><rect x="45" y="4" width="30" height="30" rx="6" fill="#9a6f1c"/><rect x="52" y="30" width="16" height="22" fill="#f4efe0"/><path d="M30 70q0-18 30-18t30 18v120q0 22-30 22t-30-22z" fill="#d4a53a"/><path d="M38 80q0-10 10-12v132q-10-3-10-14z" fill="#fff" opacity=".28"/><rect x="38" y="102" width="44" height="70" rx="6" fill="#fbf8f0"/><text x="60" y="130" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="700" fill="#0e3b26">Hooreza</text><text x="60" y="146" text-anchor="middle" font-family="Georgia,serif" font-size="8" fill="#9a6f1c">HAIR OIL</text><text x="60" y="162" text-anchor="middle" font-size="6" fill="#5d6b60">100 ml</text></svg>`;
const media = p => p.image ? `<img src="${p.image}" alt="${p.name} 100ml bottle and box" loading="lazy">` : bottle();

/* ---------- Shared header & footer ---------- */
function layout() {
  const page = location.pathname.split("/").pop() || "index.html";
  const links = [["index.html", "Home"], ["shop.html", "Shop"], ["about.html", "About"], ["faq.html", "FAQ"], ["contact.html", "Contact"]];
  $("#site-header").innerHTML = `<div class="topbar">Free delivery on orders over ${money(SITE.freeShippingOver)} · Cash on delivery available</div>
  <header class="header"><div class="wrap"><a class="logo" href="index.html" aria-label="${SITE.name} home">Hooreza <span>Beauty</span></a>
  <nav class="nav" id="nav" aria-label="Main">${links.map(([h, t]) => `<a href="${h}" class="${h === page ? "active" : ""}">${t}</a>`).join("")}</nav>
  <div class="actions"><button class="theme-toggle" id="theme-toggle" type="button" aria-label="Toggle color theme">🌙</button><a class="cart-link" href="cart.html">Cart <b class="cart-count">0</b></a><button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">☰</button></div></div></header>`;
  $("#site-footer").innerHTML = `<footer class="footer"><div class="wrap"><div class="cols4">
  <div><a class="logo" href="index.html">Hooreza Beauty</a><p>Gentle, effective beauty care made with love. Honest products for everyday confidence.</p></div>
  <div><h4>Shop</h4><a href="shop.html">All products</a><a href="product.html?id=${PRODUCTS[0].id}">Hooreza Oil</a><a href="cart.html">Your cart</a></div>
  <div><h4>Help</h4><a href="faq.html">FAQ</a><a href="shipping-returns.html">Shipping &amp; returns</a><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms of service</a></div>
  <div><h4>Contact</h4><a href="mailto:${SITE.email}">${SITE.email}</a><a href="tel:${SITE.phone.replace(/\s/g, "")}">${SITE.phone}</a><a href="about.html">About us</a></div></div>
  <p class="copy">© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</p></div></footer>
  <a class="wa" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">✆</a>`;
  const b = $("#burger"), n = $("#nav");
  b.onclick = () => { const o = n.classList.toggle("open"); b.setAttribute("aria-expanded", o); };
  updateCount();
  const themeBtn = $('#theme-toggle');
  const savedTheme = localStorage.getItem('hb_theme');
  if (savedTheme === 'dark') document.body.classList.add('dark');
  const syncTheme = () => { themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙'; themeBtn.setAttribute('aria-label', document.body.classList.contains('dark') ? 'Switch to light theme' : 'Switch to dark theme'); };
  syncTheme();
  themeBtn.addEventListener('click', () => { document.body.classList.toggle('dark'); localStorage.setItem('hb_theme', document.body.classList.contains('dark') ? 'dark' : 'light'); syncTheme(); });
}

/* ---------- Product card ---------- */
const card = p => `<article class="card"><a class="img" href="product.html?id=${p.id}" aria-label="${p.name}">${p.tag ? `<span class="tag">${p.tag}</span>` : ""}${media(p)}</a>
<div class="body"><span class="cat">${p.category} · ${p.size}</span><h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
<span class="stars" aria-label="Rated ${p.rating} out of 5">★★★★★ <small style="color:#5d6b60;letter-spacing:0">${p.rating} (${p.reviews})</small></span>
<div class="row"><span class="price">${money(p.price)}${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ""}</span><button class="btn sm" data-add="${p.id}">Add to cart</button></div></div></article>`;

/* ---------- Pages ---------- */
function home() { $("#featured").innerHTML = PRODUCTS.slice(0, 4).map(card).join(""); }

function shop() {
  const g = $("#shop-grid"), q = $("#search"), c = $("#category"), s = $("#sort");
  [...new Set(PRODUCTS.map(p => p.category))].forEach(x => c.add(new Option(x, x)));
  const draw = () => {
    const list = PRODUCTS.filter(p => (!c.value || p.category === c.value) && (p.name + p.short + p.category).toLowerCase().includes(q.value.toLowerCase()));
    if (s.value === "low") list.sort((a, b) => a.price - b.price);
    if (s.value === "high") list.sort((a, b) => b.price - a.price);
    g.innerHTML = list.length ? list.map(card).join("") : `<p class="empty">No products match your search. Try a different word.</p>`;
  };
  [q, c, s].forEach(e => e.addEventListener("input", draw)); draw();
}

function product() {
  const p = find(new URLSearchParams(location.search).get("id")) || PRODUCTS[0], root = $("#product");
  document.title = `${p.name} – Buy Online | ${SITE.name}`;
  $('meta[name="description"]').content = p.short;
  $('link[rel="canonical"]').href = `${SITE.url}/product.html?id=${p.id}`;
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.short, category: p.category, brand: { "@type": "Brand", name: SITE.name },
    aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviews },
    offers: { "@type": "Offer", priceCurrency: SITE.currency, price: p.price, availability: "https://schema.org/InStock", url: `${SITE.url}/product.html?id=${p.id}` } };
  if (p.image) ld.image = `${SITE.url}/${p.image}`;
  const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld); document.head.append(s);
  $("#crumb-name").textContent = p.name;
  let qty = 1;
  root.innerHTML = `<div class="gallery">${media(p)}</div><div class="info"><span class="cat">${p.category} · ${p.size}</span><h1 style="font-size:clamp(2.2rem,5vw,3.4rem)">${p.name}</h1>
  <span class="stars">★★★★★ <small style="color:#5d6b60;letter-spacing:0">${p.rating} · ${p.reviews} reviews</small></span>
  <div class="price">${money(p.price)}${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ""}</div><p>${p.description}</p>
  <div class="buy"><div class="qty"><button aria-label="Decrease" id="m">−</button><span id="q">1</span><button aria-label="Increase" id="pl">+</button></div>
  <button class="btn" id="add">Add to cart</button><button class="btn gold" id="now">Buy now</button></div>
  <div><details open><summary>Benefits</summary><ul>${p.benefits.map(b => `<li>${b}</li>`).join("")}</ul></details>
  <details><summary>How to use</summary><p>${p.howToUse}</p></details><details><summary>Ingredients</summary><p>${p.ingredients}</p></details></div></div>`;
  $("#m").onclick = () => $("#q").textContent = qty = Math.max(1, qty - 1);
  $("#pl").onclick = () => $("#q").textContent = ++qty;
  $("#add").onclick = () => cart.add(p.id, qty);
  $("#now").onclick = () => { cart.add(p.id, qty); location.href = "cart.html"; };
  const rel = PRODUCTS.filter(x => x.id !== p.id).slice(0, 4);
  if (rel.length) { $("#related").hidden = false; $("#related .grid").innerHTML = rel.map(card).join(""); }
}

function cartPage() {
  const list = $("#cart-items"), form = $("#checkout"), sum = $("#summary");
  const draw = () => {
    const items = cart.get().filter(i => find(i.id)), sub = cart.subtotal(), ship = !items.length || sub >= SITE.freeShippingOver ? 0 : SITE.shippingFee;
    list.innerHTML = items.length ? items.map(i => { const p = find(i.id); return `<div class="line"><div class="thumb">${media(p)}</div><div><strong>${p.name}</strong><br><span class="cat">${p.size}</span><br><button class="rm" data-rm="${p.id}">Remove</button></div>
      <div><div class="qty"><button data-dec="${p.id}" aria-label="Decrease">−</button><span>${i.qty}</span><button data-inc="${p.id}" aria-label="Increase">+</button></div><div class="price">${money(p.price * i.qty)}</div></div></div>`; }).join("")
      : `<div class="empty"><p>Your cart is empty.</p><a class="btn" href="shop.html">Start shopping</a></div>`;
    sum.innerHTML = `<div class="sum"><span>Subtotal</span><span>${money(sub)}</span></div><div class="sum"><span>Delivery</span><span>${ship ? money(ship) : "Free"}</span></div><div class="sum total"><span>Total</span><span>${money(sub + ship)}</span></div>`;
    form.hidden = !items.length; form._total = sub + ship;
  };
  list.addEventListener("click", e => {
    const t = e.target, get = id => cart.get().find(x => x.id === id);
    if (t.dataset.inc) cart.set(t.dataset.inc, get(t.dataset.inc).qty + 1);
    if (t.dataset.dec) cart.set(t.dataset.dec, get(t.dataset.dec).qty - 1);
    if (t.dataset.rm) cart.set(t.dataset.rm, 0);
    draw();
  });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const btn = form.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = "Placing order…";
    const d = Object.fromEntries(new FormData(form)), id = "HB-" + Date.now().toString().slice(-6), total = form._total;
    const lines = cart.get().map(i => `• ${find(i.id).name} x${i.qty} = ${money(find(i.id).price * i.qty)}`).join("\n");
    const msg = `New order ${id} – ${SITE.name}\n\n${lines}\n\nTotal: ${money(total)} (Cash on delivery)\n\nName: ${d.name}\nPhone: ${d.phone}\nCity: ${d.city}\nAddress: ${d.address}`;
    const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
    /* 1) Automatic copy of the order to your email (works without the customer pressing anything) */
    if (SITE.web3formsKey) {
      try { await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: SITE.web3formsKey, subject: `New order ${id} – ${SITE.name}`, from_name: SITE.name, order_id: id, name: d.name, phone: d.phone, city: d.city, address: d.address, order: lines, total: money(total) }) }); } catch {}
    }
    /* 2) Open WhatsApp with the order message ready to send */
    cart.clear(); form.hidden = true; sum.innerHTML = "";
    list.innerHTML = `<div class="box" style="text-align:center;justify-items:center"><h2>Thank you, ${d.name}!</h2><p>Your order <strong>${id}</strong> is ready. Tap the button to send it on WhatsApp so we can confirm and deliver it.</p><a class="btn gold" href="${wa}">Send order on WhatsApp</a><p style="color:#5d6b60;font-size:.9rem">WhatsApp should open automatically. If it does not, tap the button above.</p></div>`;
    setTimeout(() => { location.href = wa; }, 800);
  });
  draw();
}

function contact() {
  $("#contact-form").addEventListener("submit", e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
    location.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hello ${SITE.name}, I'm ${d.name} (${d.email}).\n${d.message}`)}`;
  });
}

document.addEventListener("click", e => { const id = e.target.dataset?.add; if (id) cart.add(id); });
document.addEventListener("DOMContentLoaded", () => {
  layout();
  ({ home, shop, product, cart: cartPage, contact }[document.body.dataset.page] || (() => {}))();
  feedbackInit();
});

/* Local feedback/rating prototype: device-local storage; not a shared public database */
function feedbackInit(){
 const form=$('#feedback-form'), list=$('#feedback-list'), rating=$('#site-rating'); if(!form||!list||!rating)return;
 const load=()=>{try{return JSON.parse(localStorage.getItem('hb_feedback')||'[]')}catch{return[]}};
 const render=()=>{const items=load();rating.textContent=items.length?`${(items.reduce((n,x)=>n+x.rating,0)/items.length).toFixed(1)} / 5 · ${items.length} local rating(s)`:'No ratings yet';list.innerHTML=items.slice().reverse().map(x=>`<div class="feedback-item"><span class="stars">${'★'.repeat(x.rating)}${'☆'.repeat(5-x.rating)}</span><p>${escapeFeedback(x.comment)}</p><small>${new Date(x.date).toLocaleDateString()}</small></div>`).join('')||'<p class="feedback-note">No feedback submitted on this device yet.</p>';};
 form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form),items=load();items.push({rating:Number(d.get('rating')),comment:String(d.get('comment')).trim(),date:new Date().toISOString()});try{localStorage.setItem('hb_feedback',JSON.stringify(items.slice(-50)));form.reset();render();toast('Thank you for your feedback!')}catch{toast('Could not save feedback on this device')}});render();
}
function escapeFeedback(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
