const CDN='https://www.mixperfume.com.ar/cdn/shop/files/';
const summer = [
  {
    "id": "intense",
    "brand": "Valentino",
    "name": "Uomo Born in Roma Intense EDP",
    "category": "Hombre",
    "family": "intenso",
    "notes": "Vainilla · Lavanda · Vetiver",
    "price": 12990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/intense.jpg",
    "fallback": "https://beautyhouse.com/cdn/shop/files/02caml6ug7.png?v=1762297310&width=1080"
  },
  {
    "id": "ysly",
    "brand": "Yves Saint Laurent",
    "name": "Y Eau de Parfum",
    "category": "Hombre",
    "family": "fresco",
    "notes": "Manzana · Salvia · Cedro",
    "price": 11990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/ysly.jpg",
    "fallback": "https://media.ulta.com/i/ulta/2534072?w=600"
  },
  {
    "id": "libre",
    "brand": "Yves Saint Laurent",
    "name": "Libre Eau de Parfum",
    "category": "Mujer",
    "family": "intenso",
    "notes": "Lavanda · Azahar · Vainilla",
    "price": 12990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/libre.jpg",
    "fallback": "https://www.sephora.com/productimages/sku/s2249746-main-zoom.jpg"
  },
  {
    "id": "coral",
    "brand": "Valentino",
    "name": "Uomo Born in Roma Coral Fantasy EDT",
    "category": "Hombre",
    "family": "intenso",
    "notes": "Manzana roja · Salvia · Tabaco",
    "price": 11990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/coral.jpg",
    "fallback": "https://saviapr.com/cdn/shop/files/3614273672412_VALENTINO_CORAL_FANTASY_M_3.4O_7fef8e02-ebad-4e6f-ab71-42490582d117.png?v=1765400716&width=1445"
  },
  {
    "id": "gio",
    "brand": "Giorgio Armani",
    "name": "Acqua di Giò EDT",
    "category": "Hombre",
    "family": "fresco",
    "notes": "Bergamota · Notas marinas · Cedro",
    "price": 9990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/gio.jpg",
    "fallback": "https://media.ulta.com/i/ulta/2023546?fmt=auto&h=1600&w=1600"
  },
  {
    "id": "elixir",
    "brand": "Jean Paul Gaultier",
    "name": "Le Male Elixir Parfum",
    "category": "Hombre",
    "family": "intenso",
    "notes": "Lavanda · Haba tonka · Benjuí",
    "price": 12990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/elixir.jpg",
    "fallback": "https://media.ulta.com/i/ulta/2616350?fmt=auto&h=1080&w=1080"
  },
  {
    "id": "swy",
    "brand": "Emporio Armani",
    "name": "Stronger With You Intensely EDP",
    "category": "Hombre",
    "family": "intenso",
    "notes": "Pimienta rosa · Canela · Vainilla",
    "price": 11990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/swy.jpg",
    "fallback": "https://media.marionnaud.fr/medias/sys_master/prd-images/h5e/h23/12407228039198/prd-back-101602668_2000x2000/prd-back-101602668-2000x2000.png"
  },
  {
    "id": "blush",
    "brand": "Carolina Herrera",
    "name": "Good Girl Blush EDP",
    "category": "Mujer",
    "family": "fresco",
    "notes": "Bergamota · Peonía · Vainilla",
    "price": 11990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/blush.jpg",
    "fallback": "https://www.sephora.com/productimages/sku/s2671832-main-zoom.jpg"
  },
  {
    "id": "boss",
    "brand": "Hugo Boss",
    "name": "Boss Bottled EDT",
    "category": "Hombre",
    "family": "intenso",
    "notes": "Manzana · Canela · Sándalo",
    "price": 8990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/boss.jpg",
    "fallback": "https://media.ulta.com/i/ulta/2056402_alt01?fmt=auto&h=800&w=800"
  },
  {
    "id": "wave",
    "brand": "Missoni",
    "name": "Wave",
    "category": "Hombre",
    "family": "fresco",
    "notes": "Mandarina · Notas marinas · Lavanda",
    "price": 7990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/wave.jpg",
    "fallback": "https://prod.parcoscom.hyperx.cloud/media/catalog/product/8/0/8011003858156_1_1.webp"
  },
  {
    "id": "explorer",
    "brand": "Montblanc",
    "name": "Explorer",
    "category": "Hombre",
    "family": "intenso",
    "notes": "Bergamota · Vetiver · Cuero",
    "price": 8990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/explorer.jpg",
    "fallback": "https://media.ulta.com/i/ulta/2548501?%24ProductCardNeutralBGLight%24=&fmt=auto&h=800&w=800"
  },
  {
    "id": "scandal",
    "brand": "Jean Paul Gaultier",
    "name": "Scandal Eau de Parfum",
    "category": "Mujer",
    "family": "intenso",
    "notes": "Miel · Gardenia · Pachulí",
    "price": 10990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/scandal.jpg",
    "fallback": "https://static.thcdn.com/productimg/original/11707264-2474925749982856.jpg"
  },
  {
    "id": "dylan",
    "brand": "Versace",
    "name": "Dylan Blue",
    "category": "Hombre",
    "family": "fresco",
    "notes": "Pomelo · Bergamota · Incienso",
    "price": 8990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/dylan.jpg",
    "fallback": "https://media.ulta.com/i/ulta/2500264?fmt=auto&h=1080&w=1080"
  },
  {
    "id": "energy",
    "brand": "Versace",
    "name": "Eros Energy",
    "category": "Hombre",
    "family": "fresco",
    "notes": "Limón · Naranja sanguina · Almizcle",
    "price": 9990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/energy.jpg",
    "fallback": "https://media.ulta.com/i/ulta/2630388?fmt=auto&h=1080&w=1080"
  },
  {
    "id": "fraiche",
    "brand": "Versace",
    "name": "Man Eau Fraîche",
    "category": "Hombre",
    "family": "fresco",
    "notes": "Limón · Carambola · Cedro",
    "price": 7990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/fraiche.jpg",
    "fallback": "https://media.ulta.com/i/ulta/2137630?fmt=png&w=720"
  },
  {
    "id": "paradise",
    "brand": "Jean Paul Gaultier",
    "name": "Le Beau Paradise Garden",
    "category": "Hombre",
    "family": "fresco",
    "notes": "Coco · Higo · Sándalo",
    "price": 11990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/paradise.jpg",
    "fallback": "https://media.ulta.com/i/ulta/2638920?fmt=auto&h=600&w=600"
  },
  {
    "id": "profondo",
    "brand": "Giorgio Armani",
    "name": "Acqua di Giò Profondo EDP",
    "category": "Hombre",
    "family": "fresco",
    "notes": "Notas marinas · Mandarina verde · Romero",
    "price": 11990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/profondo.jpg",
    "fallback": "https://media.ulta.com/i/ulta/2626773?fmt=auto&h=1080&w=1080"
  },
  {
    "id": "lightblue",
    "brand": "Dolce & Gabbana",
    "name": "Light Blue Eau de Toilette",
    "category": "Mujer",
    "family": "fresco",
    "notes": "Limón siciliano · Manzana · Cedro",
    "price": 8990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/lightblue.jpg",
    "fallback": "https://www.sephora.com/productimages/sku/s2863264-main-zoom.jpg"
  },
  {
    "id": "crystal",
    "brand": "Versace",
    "name": "Bright Crystal",
    "category": "Mujer",
    "family": "fresco",
    "notes": "Yuzu · Granada · Peonía",
    "price": 8990,
    "description": "Selección de verano en evaluación. Disponibilidad y precio final por confirmar.",
    "image": "photos/crystal.jpg",
    "fallback": "https://unaluka.com/cdn/shop/files/resizedImg_1000x1000_0_a08511e2-4e1e-4f80-ae1b-2cf9a46a74ee_2048x.jpg?v=1745418054"
  }
];
const products=[...summer,
 {id:'yara',brand:'Lattafa',name:'Yara',category:'Mujer',family:'intenso',tag:'PERFUMERÍA ÁRABE',notes:'Vainilla · Flores · Almizcle',description:'Una opción dulce y cremosa para descubrir la perfumería árabe.',price:6490,arab:true,image:'https://cdn.shopify.com/s/files/1/0908/4157/9834/files/descripcion-del-producto-celebra.jpg?v=1744724990'},
 {id:'tonka',brand:'Montale',name:'Arabians Tonka',category:'Unisex',family:'intenso',tag:'CON CARÁCTER',notes:'Ámbar · Tonka · Maderas',description:'Una propuesta para explorar el lado cálido e intenso de las fragancias.',price:16990,image:'5_c2c393d1-788b-4fdb-81b5-30c1c9ee9ae9.png?v=1783713343',arab:false},
 {id:'divine',brand:'Jean Paul Gaultier',name:'Divine Elixir',category:'Mujer',family:'intenso',tag:'DEJÁ TU HUELLA',notes:'Flores · Dulzura · Calidez',description:'Una invitación a descubrir fragancias florales con una personalidad envolvente.',price:12990,image:'5_089e7add-a163-46bc-9490-ce7dd3a161f4.png?v=1793718567'},
 {id:'badboy',brand:'Carolina Herrera',name:'Bad Boy Elixir',category:'Hombre',family:'intenso',tag:'PARA LA NOCHE',notes:'Maderas · Cuero · Especias',description:'Explorá una selección con carácter, pensada para quienes disfrutan aromas intensos.',price:12990,image:'5_2fa6b56c-d301-4319-90d8-c69a057e48c0.png?v=1793718246'},
 {id:'paradoxe',brand:'Prada',name:'Paradoxe Radical Essence',category:'Mujer',family:'intenso',tag:'UN NUEVO FAVORITO',notes:'Flores · Dulzura · Ámbar',description:'Para descubrir una interpretación cálida del universo floral.',price:16990,image:'5_d6de43c6-a5a7-407a-a1f9-f5853f53ad53.png?v=1793718788'},
 {id:'floral',brand:'Givenchy',name:'Irresistible Very Floral',category:'Mujer',family:'fresco',tag:'EN MODO FLORAL',notes:'Flores · Frescura · Almizcle',description:'Un punto de partida para quienes disfrutan las fragancias luminosas y florales.',price:12990,image:'2_2.jpg?v=1763386522'},
 {id:'phantom',brand:'Rabanne',name:'Phantom Elixir',category:'Hombre',family:'intenso',tag:'DESPUÉS DEL ATARDECER',notes:'Maderas · Vainilla · Calidez',description:'Descubrí un perfil cálido y amaderado para acompañar tus noches.',price:12990,image:'5_d3e98569-4d30-4e35-9eb7-3803e7b4977f.png?v=1793719623'}
];
// These products and prices illustrate the proposed store; there is no checkout or inventory service.
const $=s=>document.querySelector(s);const money=n=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:0}).format(n);const imageUrl = p => p.fallback ? p.image : (p.image.startsWith('https:') ? p.image : CDN + p.image) + '&width=700';
let filter='Todos',brand='',mood='',toastTimer;
document.addEventListener('error', event => {
  const img = event.target;
  const item = products.find(product => product.id === img.dataset?.photo);
  if (item?.fallback && img.src !== item.fallback) img.src = item.fallback;
}, true);
const decantSizes = [2, 5, 10];
const selectedSizes = new Map();
let cart=[];try{const saved=JSON.parse(localStorage.getItem('estela-cart')||'[]');if(Array.isArray(saved))cart=saved.filter(x=>products.some(p=>p.id===x.id)&&[2,5,10].includes(x.size)&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99);}catch{}
const priceFor=(p,size)=>Math.round(p.price*({2:1,5:2.2,10:3.9}[size])/10)*10;
function notify(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3000)}
function openDialog(id){document.querySelectorAll('dialog[open]').forEach(d=>d.close());$(id).showModal();document.body.classList.add('modal-open')}
document.querySelectorAll('dialog').forEach(d=>{d.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.classList.remove('modal-open')});d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
function normalizeSearch(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
function selectedSizeFor(product) {
  return selectedSizes.get(product.id) ?? decantSizes[0];
}

function sizeButtons(size) {
  return decantSizes.map(option => `
    <button type="button" data-size="${option}" aria-pressed="${size === option}">${option} ml</button>
  `).join('');
}

function updateSize(product, size, container) {
  selectedSizes.set(product.id, size);
  container.querySelectorAll('[data-size]').forEach(button => {
    button.setAttribute('aria-pressed', Number(button.dataset.size) === size);
  });
  container.querySelector('[data-price]').textContent = money(priceFor(product, size));
  const addButton = container.querySelector('[data-add]');
  addButton.setAttribute('aria-label', `Agregar ${product.name}, ${size} ml, al carrito`);
}

function addToCart(product, size) {
  const line = cart.find(item => item.id === product.id && item.size === size);
  if (line) {
    line.qty = Math.min(99, line.qty + 1);
  } else {
    cart.push({id: product.id, size, qty: 1});
  }
  saveCart();
  notify(`${product.name} · ${size} ml agregado a tu selección`);
}

function productCard(product) {
  const size = selectedSizeFor(product);
  return `<article class="product-card" data-card="${product.id}">
    <div class="product-image">
      <button type="button" data-product="${product.id}" aria-label="Ver ${product.name}">
        ${productImage(product)}
      </button>
    </div>
    <div class="product-meta"><span>${product.brand.toUpperCase()}</span><span>${product.category} · Decant</span></div>
    <h3>${product.name}</h3>
    <p class="notes">${product.notes}</p>
    <div class="card-purchase">
      <div class="sizes card-sizes" role="group" aria-label="Tamaño de ${product.name}">${sizeButtons(size)}</div>
      <div class="price-row"><strong data-price aria-live="polite">${money(priceFor(product, size))}</strong></div>
      <button type="button" class="button product-action" data-add aria-label="Agregar ${product.name}, ${size} ml, al carrito">Agregar al carrito</button>
    </div>
  </article>`;
}

function renderProducts() {
  const query = normalizeSearch($('#search').value.trim());
  const sort = $('#sort').value;
  const list = products.filter(product => {
    const matchesCategory = filter === 'Todos' || (filter === 'Árabes' ? product.arab : product.category === filter);
    const searchable = normalizeSearch(`${product.brand} ${product.name} ${product.notes}`);
    return matchesCategory && (!brand || product.brand === brand)
      && (!mood || product.family === mood) && searchable.includes(query);
  });

  if (sort === 'low') list.sort((a, b) => a.price - b.price);
  if (sort === 'high') list.sort((a, b) => b.price - a.price);
  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

  $('#products').innerHTML = list.map(productCard).join('');
  $('#empty-results').hidden = list.length > 0;
  const label = list.length === 1 ? 'fragancia' : 'fragancias';
  $('#result-count').textContent = [`${list.length} ${label}`, brand, mood && `Perfil ${mood}`].filter(Boolean).join(' · ');
  $('#search-close').hidden = !$('#search').value;
  $('#reset-filters').hidden = filter === 'Todos' && !brand && !mood && !query && sort === 'selected';
  document.querySelectorAll('[data-filter]').forEach(button => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active);
  });
}

$('#products').onclick = event => {
  const button = event.target.closest('button');
  const card = button?.closest('[data-card]');
  if (!card) return;
  const product = products.find(item => item.id === card.dataset.card);
  if (button.hasAttribute('data-size')) updateSize(product, Number(button.dataset.size), card);
  if (button.hasAttribute('data-add')) addToCart(product, selectedSizeFor(product));
  if (button.hasAttribute('data-product')) showProduct(product.id);
};
function setCategory(c){filter=c;brand='';mood='';$('#search').value='';renderProducts()}
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>setCategory(b.dataset.filter));document.querySelectorAll('[data-category]').forEach(a=>a.onclick=()=>{setCategory(a.dataset.category);$('#mobile-nav').hidden=true;$('#menu-toggle').setAttribute('aria-expanded','false')});$('#sort').onchange=renderProducts;
const searchInput = $('#search');
$('#search-toggle').onclick = () => {
  $('#mobile-nav').hidden = true;
  $('#menu-toggle').setAttribute('aria-expanded', 'false');
  $('#catalogo').scrollIntoView();
  searchInput.focus({preventScroll: true});
};
$('#search-close').onclick = () => {
  searchInput.value = '';
  renderProducts();
  searchInput.focus();
};
$('#reset-filters').onclick = () => {
  $('#sort').value = 'selected';
  setCategory('Todos');
  searchInput.focus();
};
searchInput.oninput = renderProducts;
searchInput.onkeydown = event => {
  if (event.key === 'Escape' && searchInput.value) $('#search-close').click();
};
$('#menu-toggle').onclick=()=>{let expanded=$('#mobile-nav').hidden;$('#mobile-nav').hidden=!expanded;$('#menu-toggle').setAttribute('aria-expanded',expanded)};document.querySelectorAll('.mobile-nav a').forEach(a=>a.addEventListener('click',()=>{$('#mobile-nav').hidden=true;$('#menu-toggle').setAttribute('aria-expanded','false')}));
document.querySelectorAll('[data-brand]').forEach(b=>b.onclick=()=>{setCategory('Todos');brand=b.dataset.brand;renderProducts();$('#catalogo').scrollIntoView()});document.querySelectorAll('[data-mood]').forEach(b=>b.onclick=()=>{setCategory('Todos');mood=b.dataset.mood;renderProducts();$('#catalogo').scrollIntoView()});$('#decant-explore').onclick=()=>{setCategory('Todos');$('#catalogo').scrollIntoView();notify('Elegí tu decant en 2, 5 o 10 ml.')};
function showProduct(id) {
  const product = products.find(item => item.id === id);
  const size = selectedSizeFor(product);
  const detail = $('#product-detail');
  detail.innerHTML = `<div class="product-detail-grid">
    <div class="product-detail-image">${productImage(product)}</div>
    <div class="detail-copy">
      <div class="eyebrow">${product.brand.toUpperCase()} · ${product.category.toUpperCase()}</div>
      <h2>${product.name}</h2>
      <p>${product.description}</p><p>${product.notes}</p>
      <div class="sizes" role="group" aria-label="Tamaño del decant">${sizeButtons(size)}</div>
      <strong class="detail-price" data-price aria-live="polite">${money(priceFor(product, size))}</strong>
      <button type="button" class="button dark" data-add aria-label="Agregar ${product.name}, ${size} ml, al carrito">Agregar al carrito</button>
      <p class="fine-print">Producto y precio de muestra. La imagen corresponde al perfume de referencia; el decant se presenta en un atomizador pequeño.</p>
    </div>
  </div>`;
  detail.querySelectorAll('[data-size]').forEach(button => {
    button.onclick = () => {
      const newSize = Number(button.dataset.size);
      updateSize(product, newSize, detail);
      const card = document.querySelector(`[data-card="${product.id}"]`);
      if (card) updateSize(product, newSize, card);
    };
  });
  detail.querySelector('[data-add]').onclick = () => {
    $('#product-dialog').close();
    addToCart(product, selectedSizeFor(product));
  };
  openDialog('#product-dialog');
}
function saveCart(){try{localStorage.setItem('estela-cart',JSON.stringify(cart))}catch{}$('#cart-count').textContent=cart.reduce((n,x)=>n+x.qty,0);$('#cart-open').setAttribute('aria-label',`Abrir carrito, ${cart.reduce((n,x)=>n+x.qty,0)} productos`)}
function renderCart(){let count=cart.reduce((n,x)=>n+x.qty,0);$('#drawer-count').textContent=`(${count})`;$('#cart-items').innerHTML=cart.length?cart.map((x,i)=>{let p=products.find(p=>p.id===x.id);return `<div class="cart-row">${productImage(p)}<div><h3>${p.name}</h3><p>${p.brand} · ${x.size} ml</p><p>${money(priceFor(p,x.size))} c/u</p><div class="cart-row-bottom"><div class="quantity"><button data-qty="${i}" data-delta="-1" aria-label="Quitar una unidad de ${p.name}">−</button><span>${x.qty}</span><button data-qty="${i}" data-delta="1" aria-label="Agregar una unidad de ${p.name}">+</button></div><button class="remove-item" data-remove="${i}">Eliminar</button></div></div></div>`}).join(''):`<div class="empty-cart"><h3>Tu próxima esencia te espera.</h3><p>Explorá las fragancias y guardá acá las que te gusten.</p><button class="button dark" id="continue-shopping">Explorar perfumes</button></div>`;$('#cart-total').innerHTML=cart.length?`<div class="total-row"><span>Total de muestra</span><strong>${money(cart.reduce((n,x)=>n+priceFor(products.find(p=>p.id===x.id),x.size)*x.qty,0))}</strong></div><button class="button dark" id="review-order">Revisar mi selección</button><p class="cart-note">Carrito de demostración. No se procesan pedidos ni pagos. Los valores son ilustrativos.</p>`:'';document.querySelectorAll('[data-qty]').forEach(b=>b.onclick=()=>{let i=Number(b.dataset.qty);cart[i].qty=Math.min(99,cart[i].qty+Number(b.dataset.delta));if(cart[i].qty<=0)cart.splice(i,1);saveCart();renderCart()});document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{cart.splice(Number(b.dataset.remove),1);saveCart();renderCart()});if($('#continue-shopping'))$('#continue-shopping').onclick=()=>{$('#cart-dialog').close();$('#catalogo').scrollIntoView()};if($('#review-order'))$('#review-order').onclick=()=>{showInfo('Una selección muy tuya.',`Tu carrito reúne ${count} ${count===1?'decant':'decants'} por un total ilustrativo de ${money(cart.reduce((n,x)=>n+priceFor(products.find(p=>p.id===x.id),x.size)*x.qty,0))}. Esta tienda está en preparación: todavía no se pueden enviar pedidos ni realizar pagos. Tu selección queda guardada en este navegador.`)}}
$('#cart-open').onclick=()=>{renderCart();openDialog('#cart-dialog')};function showInfo(title,text){$('#info-content').replaceChildren();const h=document.createElement('h2');h.textContent=title;const p=document.createElement('p');p.textContent=text;$('#info-content').append(h,p);openDialog('#info-dialog')}
$('#about-demo').onclick=()=>showInfo('El comienzo de Ezzenza Parfums.','Esta es una propuesta visual de tienda de perfumes inspirada en la estructura de Mixperfume, con identidad propia y sin sección Hogar. El catálogo, los precios y las imágenes son de referencia; falta definir el stock, los precios reales y los datos comerciales para habilitar ventas.');
function quizStart(){$('#quiz-content').innerHTML='<h2>¿Qué querés que se sienta?</h2><p>Seguí tu intuición. No hay respuestas incorrectas.</p><div class="quiz-options"><button data-quiz="fresco">Frescura y flores · Ligero, luminoso</button><button data-quiz="intenso">Calidez y presencia · Intenso, envolvente</button><button data-quiz="cualquiera">Quiero descubrir algo distinto</button></div>';document.querySelectorAll('[data-quiz]').forEach(b=>b.onclick=()=>quizSecond(b.dataset.quiz))}
function quizSecond(family){$('#quiz-content').innerHTML='<div class="eyebrow">UN DETALLE MÁS</div><h2>¿Qué universo te atrae?</h2><div class="quiz-options"><button data-qcategory="Mujer">Fragancias femeninas</button><button data-qcategory="Hombre">Fragancias masculinas</button><button data-qcategory="Todos">Sin etiquetas, sorprendeme</button></div><button class="quiz-back" id="quiz-back">Volver</button>';$('#quiz-back').onclick=quizStart;document.querySelectorAll('[data-qcategory]').forEach(b=>b.onclick=()=>{let c=b.dataset.qcategory;let matches=products.filter(p=>(c==='Todos'||p.category===c)&&(family==='cualquiera'||p.family===family));let exact=matches.length>0;if(!exact)matches=products.filter(p=>c==='Todos'||p.category===c);const p=matches[0];$('#quiz-content').innerHTML=`<div class="eyebrow">UN PUNTO DE PARTIDA</div><h2>${p.name}</h2><p>${exact?'Por el perfil que elegiste, esta fragancia puede ser un buen lugar para empezar.':'Todavía estamos ampliando el catálogo de ese perfil. Mientras tanto, podés explorar esta alternativa de tu categoría.'}</p><p>${p.brand} · ${p.notes}</p><button class="button dark" id="quiz-result">Conocer la fragancia</button><p style="font-size:12px">Guía orientativa sobre el catálogo de muestra. La experiencia en tu piel puede variar.</p><button class="quiz-back" id="quiz-restart">Volver a empezar</button>`;$('#quiz-result').onclick=()=>showProduct(p.id);$('#quiz-restart').onclick=quizStart})}
$('#quiz-open').onclick=()=>{quizStart();openDialog('#quiz-dialog')};saveCart();renderProducts();

function productImage(product) {
  return `<img src="${imageUrl(product)}" alt="${product.name} de ${product.brand}" loading="lazy" referrerpolicy="no-referrer" data-photo="${product.id}">`;
}
