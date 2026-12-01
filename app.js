const products = window.PRODUCTS;
const main = document.querySelector('#main');
const cartCount = document.querySelector('#cart-count');
const mobileNav = document.querySelector('#mobile-nav');
const menuToggle = document.querySelector('#menu-toggle');
let cart = readCart();
let detailQuantity = 1;
let toastTimer;

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('lella-cart') || localStorage.getItem('lella-demo-cart') || '{}');
    return Object.fromEntries(Object.entries(saved).filter(([id, qty]) => products.some(p => p.id === id) && Number.isInteger(qty) && qty > 0));
  } catch { return {}; }
}
function saveCart() {
  localStorage.setItem('lella-cart', JSON.stringify(cart));
  localStorage.removeItem('lella-demo-cart');
  cartCount.textContent = Object.values(cart).reduce((a, b) => a + b, 0);
}
function money(value) { return `${value.toFixed(3).replace('.', ',')} TND`; }
function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}
function addToCart(id, qty = 1) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  cart[id] = (cart[id] || 0) + qty;
  saveCart();
  showToast(`${product.name} ajouté au panier`);
}
function productCard(p) {
  return `<article class="product-card" style="--card-bg:${p.color}">
    <div class="product-visual"><a href="#/product/${p.id}" aria-label="Voir ${p.fullName}"><span class="product-tag">${p.tag}</span><img src="${p.image}" alt="${p.fullName}" loading="lazy" decoding="async" onerror="this.style.display='none'" /></a><button class="quick-add" type="button" data-add="${p.id}" aria-label="Ajouter ${p.name} au panier">+</button></div>
    <div class="product-info"><div><p>${p.label}</p><h3><a href="#/product/${p.id}">${p.name}</a></h3></div><span class="price">${money(p.price)}</span></div>
  </article>`;
}
function productGrid(items) { return `<div class="product-grid">${items.map(productCard).join('')}</div>`; }
function home() {
  main.innerHTML = `<section class="hero"><div class="hero-copy"><p class="eyebrow">LELLA MAKE-UP · TUNISIE</p><h1>La beauté<br />à votre <em>façon.</em></h1><p>Des essentiels à découvrir, des couleurs à s’approprier. Composez votre rituel, chaque jour à votre manière.</p><a class="pill-button" href="#/shop">Découvrir la collection <span aria-hidden="true">↗</span></a></div><div class="hero-art"><img src="assets/optimized/editorial-portrait.webp" alt="Portrait beauté éditorial" width="1122" height="1402" fetchpriority="high" decoding="async" /><span class="hero-caption">Expression libre · beauté singulière</span></div></section>
  <div class="intro-strip"><span>Votre beauté, vos règles</span><span>Le plaisir de se réinventer.</span><span>LELLA MAKE-UP</span></div>
  <section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">La sélection</p><h2>À la une, <em>pour vous.</em></h2></div><p>Quelques essentiels LELLA pour commencer, mélanger et exprimer votre style.</p></div>${productGrid(products.slice(0,4))}<div class="section-cta"><a class="outline-button" href="#/shop">Voir tous les produits <span aria-hidden="true">↗</span></a></div></div></section>
  <section class="editorial"><div class="editorial-visual"><img src="assets/optimized/lip-oil-04.webp" alt="Lella Lip Oil Plumping N°04" loading="lazy" /></div><div class="editorial-copy"><p class="eyebrow">Focus produit · Lèvres</p><h2>Une touche<br /><em>qui change tout.</em></h2><p>Découvrez le Lip Oil Plumping N°04, l’un des produits de notre sélection lèvres.</p><a class="pill-button" href="#/product/lip-oil-04">Découvrir le Lip Oil <span aria-hidden="true">↗</span></a></div></section>
  <section class="collections"><div class="container"><div class="section-head"><div><p class="eyebrow">À chaque envie</p><h2>Explorez l’univers LELLA.</h2></div></div><div class="collection-grid"><a class="collection-card" href="#/shop?category=Levres"><img src="assets/optimized/lip-oil-03.webp" alt="Lella Lip Oil" loading="lazy" /><div><span>La collection</span><h3>Lèvres</h3><span>Découvrir ↗</span></div></a><a class="collection-card" href="#/shop?category=Teint"><img src="assets/optimized/fix-go-glow.webp" alt="Lella Fix & Go" loading="lazy" /><div><span>La collection</span><h3>Teint</h3><span>Découvrir ↗</span></div></a><a class="collection-card" href="#/shop?category=Yeux"><img src="assets/optimized/mascara-blue.webp" alt="Lella Mascara Bleu" loading="lazy" /><div><span>La collection</span><h3>Yeux</h3><span>Découvrir ↗</span></div></a><a class="collection-card" href="#/shop?category=Ongles"><img src="assets/nail-210.jpg" alt="Lella Vernis à ongles N°210" loading="lazy" /><div><span>La collection</span><h3>Ongles</h3><span>Découvrir ↗</span></div></a><a class="collection-card" href="#/shop?category=Soin"><img src="assets/optimized/milk-cleanser.webp" alt="Lella Lait démaquillant" loading="lazy" /><div><span>La collection</span><h3>Soin visage</h3><span>Découvrir ↗</span></div></a><a class="collection-card" href="#/shop?category=Accessoires"><img src="assets/optimized/brush-kit.webp" alt="LELLA Pro Brushes Kit" loading="lazy" /><div><span>La collection</span><h3>Accessoires</h3><span>Découvrir ↗</span></div></a></div></div></section>
  <section class="quiet-banner"><p class="eyebrow">LELLA MAKE-UP</p><h2>Chaque détail raconte <em>votre histoire.</em></h2><p>Une sélection pour jouer avec les couleurs, les textures et les envies du moment.</p></section>`;
}
function shop(category = 'Tout', sort = 'featured') {
  const categories = [['Tout','Tout voir'],['Levres','Lèvres'],['Teint','Teint'],['Yeux','Yeux'],['Ongles','Ongles'],['Soin','Soin visage'],['Accessoires','Accessoires'],['Parfum','Parfum & corps']];
  const filtered = products.filter(p => category === 'Tout' || p.category === category);
  if (sort === 'price-asc') filtered.sort((a,b) => a.price - b.price);
  if (sort === 'price-desc') filtered.sort((a,b) => b.price - a.price);
  if (sort === 'name') filtered.sort((a,b) => a.name.localeCompare(b.name, 'fr'));
  main.innerHTML = `<div class="container shop-page"><div class="page-head"><p class="eyebrow">La boutique</p><h1>À vous de <em>choisir.</em></h1><p>Parcourez notre sélection LELLA : maquillage, ongles, soin visage et accessoires.</p></div><div class="shop-tools"><div class="filter-list" role="group" aria-label="Filtrer par catégorie">${categories.map(([key,label]) => `<button type="button" data-category="${key}" class="${category === key ? 'active' : ''}" aria-pressed="${category === key}">${label}</button>`).join('')}</div><label><span class="sr-only">Trier les produits</span><select class="sort-select" id="sort"><option value="featured" ${sort==='featured'?'selected':''}>Sélection</option><option value="price-asc" ${sort==='price-asc'?'selected':''}>Prix croissant</option><option value="price-desc" ${sort==='price-desc'?'selected':''}>Prix décroissant</option><option value="name" ${sort==='name'?'selected':''}>Nom A–Z</option></select></label></div>${productGrid(filtered)}</div>`;
}
function detail(id) {
  const p = products.find(item => item.id === id);
  if (!p) { main.innerHTML = `<div class="container empty-state"><h1>Produit introuvable</h1><a class="pill-button" href="#/shop">Retour à la boutique</a></div>`; return; }
  detailQuantity = 1;
  const related = products.filter(item => item.id !== id && item.category === p.category).concat(products.filter(item => item.id !== id && item.category !== p.category)).slice(0,4);
  main.innerHTML = `<div class="container product-page"><div class="breadcrumb"><a href="#/">Accueil</a> / <a href="#/shop?category=${p.category}">${p.label}</a> / ${p.name}</div><div class="detail-layout"><div class="detail-image" style="--card-bg:${p.color}"><img src="${p.image}" alt="${p.fullName}" onerror="this.style.display='none'" /></div><div class="detail-copy"><p class="eyebrow">LELLA MAKE-UP · ${p.label}</p><h1>${p.name}</h1><p class="lead">${p.detail}</p><div class="detail-price">${money(p.price)}</div><div class="buy-row"><div class="quantity-control" aria-label="Quantité"><button type="button" data-detail-qty="minus" aria-label="Diminuer la quantité">−</button><span id="detail-qty">1</span><button type="button" data-detail-qty="plus" aria-label="Augmenter la quantité">+</button></div><button class="solid-button" type="button" data-add-detail="${p.id}">Ajouter au panier <span aria-hidden="true">↗</span></button></div><div class="detail-note"><strong>À propos du produit</strong>Nom, format et prix issus de la fiche produit de notre référence. Pour les informations complètes, consultez la <a class="text-link" href="${p.source}" target="_blank" rel="noopener noreferrer">fiche source</a>.</div><a class="text-link" href="#/shop?category=${p.category}">Voir la collection ${p.label}</a></div></div><div class="related"><div class="section-head"><div><p class="eyebrow">À découvrir aussi</p><h2>La sélection continue.</h2></div></div>${productGrid(related)}</div></div>`;
}
function cartPage() {
  const entries = Object.entries(cart).map(([id,qty]) => ({p:products.find(p=>p.id===id),qty})).filter(({p})=>p);
  const total = entries.reduce((sum,{p,qty})=>sum+p.price*qty,0);
  main.innerHTML = `<div class="container cart-page"><p class="eyebrow">Votre sélection</p><h1>Mon <em>panier.</em></h1>${entries.length ? `<div class="cart-layout"><div>${entries.map(({p,qty})=>`<article class="cart-item"><a href="#/product/${p.id}"><img src="${p.image}" alt="${p.fullName}" /></a><div><h3><a href="#/product/${p.id}">${p.name}</a></h3><p>${p.detail}</p><div class="quantity-control" aria-label="Quantité de ${p.name}"><button type="button" data-cart-qty="minus" data-id="${p.id}" aria-label="Diminuer ${p.name}">−</button><span>${qty}</span><button type="button" data-cart-qty="plus" data-id="${p.id}" aria-label="Augmenter ${p.name}">+</button></div><button type="button" class="remove-button" data-remove="${p.id}">Retirer</button></div><strong>${money(p.price*qty)}</strong></article>`).join('')}</div><aside class="cart-summary"><h2>Récapitulatif</h2><div class="summary-row"><span>Sous-total</span><strong>${money(total)}</strong></div><div class="summary-row"><span>Total</span><strong>${money(total)}</strong></div><button class="solid-button" type="button" id="checkout-button">Continuer <span aria-hidden="true">↗</span></button></aside></div>` : `<div class="empty-state"><p class="eyebrow">Pour le moment</p><h2>Votre panier attend<br /><em>ses favoris.</em></h2><p>Explorez la collection et ajoutez les produits qui vous plaisent.</p><a class="pill-button" href="#/shop">Découvrir la boutique <span aria-hidden="true">↗</span></a></div>`}</div>`;
}
function authPage(type) {
  const signUp = type === 'signup';
  main.innerHTML = `<div class="container auth-page"><div class="auth-wrap"><div class="auth-art" role="img" aria-label="Portrait beauté éditorial"></div><div class="auth-panel"><p class="eyebrow">Votre espace</p><h1>${signUp ? 'Bienvenue chez <em>LELLA.</em>' : 'Heureuse de vous <em>revoir.</em>'}</h1><p>${signUp ? 'Découvrez un espace pensé pour vous.' : 'Retrouvez vos envies et vos essentiels.'}</p><form id="auth-form">${signUp ? `<div class="field"><label for="name">Nom complet</label><input id="name" name="name" autocomplete="name" required /></div>` : ''}<div class="field"><label for="email">Adresse e-mail</label><input id="email" name="email" type="email" autocomplete="email" required /></div><div class="field"><label for="password">Mot de passe</label><input id="password" name="password" type="password" autocomplete="${signUp?'new-password':'current-password'}" minlength="6" required /></div><button class="solid-button" type="submit">${signUp?'Créer un compte':'Se connecter'} <span aria-hidden="true">↗</span></button><div class="form-message" id="form-message" role="status" hidden></div></form><div class="auth-switch">${signUp?'Déjà un compte ? <a href="#/login">Se connecter</a>':'Pas encore de compte ? <a href="#/signup">Créer un compte</a>'}</div></div></div></div>`;
}
function route() {
  const hash = location.hash.slice(1) || '/';
  const [path, query = ''] = hash.split('?');
  const params = new URLSearchParams(query);
  if (path === '/') home();
  else if (path === '/shop') shop(params.get('category') || 'Tout', params.get('sort') || 'featured');
  else if (path.startsWith('/product/')) detail(path.split('/')[2]);
  else if (path === '/cart') cartPage();
  else if (path === '/login' || path === '/signup') authPage(path.slice(1));
  else main.innerHTML = `<div class="container empty-state"><h1>Page introuvable</h1><a class="pill-button" href="#/">Retour à l’accueil</a></div>`;
  mobileNav.hidden = true; menuToggle.setAttribute('aria-expanded','false');
  window.scrollTo({top:0,behavior:'instant'});
  document.title = `${path === '/' ? 'Accueil' : path === '/shop' ? 'Boutique' : path === '/cart' ? 'Panier' : path === '/login' ? 'Connexion' : path === '/signup' ? 'Inscription' : 'Produit'} · LELLA MAKE-UP`;
}
document.addEventListener('click', event => {
  const add = event.target.closest('[data-add]'); if (add) { addToCart(add.dataset.add); return; }
  const addDetail = event.target.closest('[data-add-detail]'); if (addDetail) { addToCart(addDetail.dataset.addDetail, detailQuantity); return; }
  const detailQty = event.target.closest('[data-detail-qty]'); if (detailQty) { detailQuantity = Math.max(1, Math.min(99, detailQuantity + (detailQty.dataset.detailQty === 'plus' ? 1 : -1))); document.querySelector('#detail-qty').textContent = detailQuantity; return; }
  const cartQty = event.target.closest('[data-cart-qty]'); if (cartQty) { const id=cartQty.dataset.id; cart[id] += cartQty.dataset.cartQty === 'plus' ? 1 : -1; if (cart[id] <= 0) delete cart[id]; saveCart(); cartPage(); return; }
  const remove = event.target.closest('[data-remove]'); if (remove) { delete cart[remove.dataset.remove]; saveCart(); cartPage(); showToast('Produit retiré du panier'); return; }
  const category = event.target.closest('[data-category]'); if (category) { location.hash = `#/shop?category=${category.dataset.category}`; if (location.hash === `#/shop?category=${category.dataset.category}`) route(); return; }
  if (event.target.closest('#checkout-button')) { showToast('La commande en ligne n’est pas disponible actuellement.'); }
});
document.addEventListener('change', event => {
  if (event.target.id === 'sort') { const params = new URLSearchParams((location.hash.split('?')[1] || '')); params.set('sort',event.target.value); location.hash = `#/shop?${params}`; route(); }
});
document.addEventListener('submit', event => {
  if (event.target.id !== 'auth-form') return;
  event.preventDefault();
  const message = document.querySelector('#form-message');
  message.hidden = false;
  message.textContent = location.hash === '#/signup' ? 'La création de compte n’est pas disponible actuellement.' : 'La connexion n’est pas disponible actuellement.';
});
menuToggle.addEventListener('click', () => { mobileNav.hidden = !mobileNav.hidden; menuToggle.setAttribute('aria-expanded', String(!mobileNav.hidden)); });
window.addEventListener('hashchange', route);
saveCart(); route();
