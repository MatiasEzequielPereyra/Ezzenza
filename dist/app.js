let products=[];
const $=s=>document.querySelector(s);const money=n=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',minimumFractionDigits:0,maximumFractionDigits:2}).format(n);const imageUrl=p=>p.image;
let filter='Todos',brand='',mood='',toastTimer;
document.addEventListener('error', event => {
  const img = event.target;
  const item = products.find(product => product.id === img.dataset?.photo);
  if (item?.fallback && img.src !== item.fallback) img.src = item.fallback;
}, true);

const selectedSizes = new Map();
let cart=[]
const option=(p,size)=>p.options.find(o=>o.s===String(size))
const priceFor=(p,s)=>option(p,s)?.price||0
const label=s=>!s?"Agotado":s==='full'?'Frasco':s+' ml'
function priceHTML(p,s){
  const o=option(p,s)
  return o?.ok? (o.old?'<del>'+money(o.old)+'</del> ':'')+money(o.price):p.soon?'Próximamente':'Sin disponibilidad'
}
function notify(message){
  const toast=$('#toast')
  toast.textContent=message
  toast.classList.add('visible')
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>toast.classList.remove('visible'),3000)
}
function openDialog(id){document.querySelectorAll('dialog[open]').forEach(d=>d.close());$(id).showModal();document.body.classList.add('modal-open')}
document.querySelectorAll('dialog').forEach(d=>{d.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.classList.remove('modal-open')});d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
function normalizeSearch(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
function selectedSizeFor(product) {
  return selectedSizes.get(product.id) ?? product.options.find(o=>o.ok)?.s
}

function sizeButtons(p,size) {
  return p.options.map(o=>'<button type="button" data-size="'+o.s+'" aria-pressed="'+(o.s===size)+'" '+(o.ok?'':'disabled')+'>'+label(o.s)+'</button>').join('')
}

function updateSize(product, size, container) {
  selectedSizes.set(product.id, size);
  container.querySelectorAll('[data-size]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.size === size);
  });
  container.querySelector('[data-price]').innerHTML = priceHTML(product,size);
  const addButton = container.querySelector('[data-add]');
  addButton.setAttribute('aria-label', `Agregar ${product.name}, ${label(size)}, al carrito`);
}

function addToCart(product, size) {
  if(!option(product,size)?.ok)return;
  const line = cart.find(item => item.id === product.id && item.size === size);
  if (line) {
    line.qty = Math.min(99, line.qty + 1);
  } else {
    cart.push({id: product.id, size, qty: 1});
  }
  saveCart();
  notify(`${product.name} · ${label(size)} agregado a tu selección`);
}

function productCard(product) {
  const size = selectedSizeFor(product);
  return `<article class="product-card" data-card="${product.id}">
    <div class="product-image">
      <button type="button" data-product="${product.id}" aria-label="Ver ${product.name}">
        ${productImage(product)}
      </button>
    </div>
    <div class="product-meta"><span>${product.brand.toUpperCase()}</span><span>${product.category} · ${product.demo?"Muestra":product.strength||"Perfume"}</span></div>
    <h3>${product.name}</h3>
    <p class="notes">${product.fresh?'Novedad · ':product.featured?'Destacado · ':''}${product.notes}</p>
    <div class="card-purchase">
      <div class="sizes card-sizes" role="group" aria-label="Tamaño de ${product.name}">${sizeButtons(product,size)}</div>
      <div class="price-row"><strong data-price aria-live="polite">${priceHTML(product,size)}</strong></div>
      <button type="button" class="button product-action" data-add ${size?"":"disabled"} aria-label="Agregar ${product.name}, ${label(size)}, al carrito">${size?"Agregar al carrito":product.soon?"Próximamente":"Agotado"}</button>
    </div>
  </article>`;
}

function renderProducts() {
  const query = normalizeSearch($('#search').value.trim());
  const sort = $('#sort').value;
  const list = products.filter(product => {
    const matchesCategory = filter === 'Todos' || (filter === "Árabes" ? product.arab : product.category === filter || product.kind===filter);
    const searchable = normalizeSearch(`${product.brand.replaceAll("&amp;","&")} ${product.name} ${product.notes}`);
    return matchesCategory && (!brand || product.brand === brand)
      && (!mood || product.family === mood) && searchable.includes(query);
  });

  if (sort === 'low') list.sort((a, b) => a.price - b.price);
  if (sort === 'high') list.sort((a, b) => b.price - a.price);
  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

  $('#products').innerHTML = list.map(productCard).join('');
  $('#empty-results').hidden = list.length > 0;
  const label = list.length === 1 ? 'fragancia' : 'fragancias';
  $('#result-count').textContent = [`${list.length} ${label}`, brand.replaceAll("&amp;","&"), mood && `Perfil ${mood}`].filter(Boolean).join(' · ');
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
  if (button.hasAttribute('data-size')) updateSize(product, button.dataset.size, card);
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
document.querySelectorAll('[data-mood]').forEach(b=>b.onclick=()=>{setCategory('Todos');mood=b.dataset.mood;renderProducts();$('#catalogo').scrollIntoView()});$('#decant-explore').onclick=()=>{setCategory('Todos');$('#catalogo').scrollIntoView();notify('Elegí tu decant en 2, 5 o 10 ml.')};
function showProduct(id) {
  const product = products.find(item => item.id === id);
  const size = selectedSizeFor(product);
  const detail = $('#product-detail');
  detail.innerHTML = `<div class="product-detail-grid">
    <div class="product-detail-image">${productImage(product)}</div>
    <div class="detail-copy">
      ${product.photos?.length?'<div class="gallery">'+[product.image,...product.photos].map((url,i)=>'<button type="button" data-view="'+i+'"><img width="58" height="68" style="object-fit:contain" alt="Vista '+(i+1)+'" src="'+url+'"></button>').join('')+'</div>':''}
      <div class="eyebrow">${product.brand.toUpperCase()} · ${product.category.toUpperCase()}</div>
      <h2>${product.name}</h2>
      <p>${product.description}</p><p>${[product.kind,product.strength,product.family,product.season,product.occasion].filter(Boolean).join(" · ")}</p><p>${product.notes}</p>${[["Salida",product.top],["Corazón",product.middle],["Fondo",product.base]].map(([k,v])=>v?"<p>"+k+" · "+v+"</p>":"").join("")}
      <div class="sizes" role="group" aria-label="Tamaño del decant">${sizeButtons(product,size)}</div>
      <strong class="detail-price" data-price aria-live="polite">${priceHTML(product,size)}</strong>
      <button type="button" class="button dark" data-add ${size?"":"disabled"} aria-label="Agregar ${product.name}, ${label(size)}, al carrito">${size?"Agregar al carrito":product.soon?"Próximamente":"Agotado"}</button>
      <p class="fine-print">${product.demo?"Producto y precio de muestra.":""} La imagen corresponde al perfume de referencia; el decant se presenta en un atomizador pequeño.</p>
    </div>
  </div>`;
  detail.querySelectorAll('[data-view]').forEach(btn=>btn.onclick=()=>{detail.querySelector('.product-detail-image img').src=btn.firstChild.src})
  detail.querySelectorAll('[data-size]').forEach(button => {
    button.onclick = () => {
      const newSize = button.dataset.size;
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
function renderCart(){let count=cart.reduce((n,x)=>n+x.qty,0);$('#drawer-count').textContent=`(${count})`;$('#cart-items').innerHTML=cart.length?cart.map((x,i)=>{let p=products.find(p=>p.id===x.id);return `<div class="cart-row">${productImage(p)}<div><h3>${p.name}</h3><p>${p.brand} · ${label(x.size)}</p><p>${money(priceFor(p,x.size))} c/u</p><div class="cart-row-bottom"><div class="quantity"><button data-qty="${i}" data-delta="-1" aria-label="Quitar una unidad de ${p.name}">−</button><span>${x.qty}</span><button data-qty="${i}" data-delta="1" aria-label="Agregar una unidad de ${p.name}">+</button></div><button class="remove-item" data-remove="${i}">Eliminar</button></div></div></div>`}).join(''):`<div class="empty-cart"><h3>Tu próxima esencia te espera.</h3><p>Explorá las fragancias y guardá acá las que te gusten.</p><button class="button dark" id="continue-shopping">Explorar perfumes</button></div>`;$('#cart-total').innerHTML=cart.length?`<div class="total-row"><span>Total estimado</span><strong>${money(cart.reduce((n,x)=>n+priceFor(products.find(p=>p.id===x.id),x.size)*x.qty,0))}</strong></div><button class="button dark" id="review-order">Revisar mi selección</button><p class="cart-note">No se procesan pagos. Los precios de muestras son ilustrativos.</p>`:'';document.querySelectorAll('[data-qty]').forEach(b=>b.onclick=()=>{let i=Number(b.dataset.qty);cart[i].qty=Math.min(99,cart[i].qty+Number(b.dataset.delta));if(cart[i].qty<=0)cart.splice(i,1);saveCart();renderCart()});document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{cart.splice(Number(b.dataset.remove),1);saveCart();renderCart()});if($('#continue-shopping'))$('#continue-shopping').onclick=()=>{$('#cart-dialog').close();$('#catalogo').scrollIntoView()};if($('#review-order'))$('#review-order').onclick=()=>{showInfo('Una selección muy tuya.',`Tu carrito reúne ${count} ${count===1?'decant':'decants'} por un total estimado de ${money(cart.reduce((n,x)=>n+priceFor(products.find(p=>p.id===x.id),x.size)*x.qty,0))}. Esta tienda está en preparación: todavía no se pueden enviar pedidos ni realizar pagos. Tu selección queda guardada en este navegador.`)}}
$('#cart-open').onclick=()=>{renderCart();openDialog('#cart-dialog')};function showInfo(title,text){$('#info-content').replaceChildren();const h=document.createElement('h2');h.textContent=title;const p=document.createElement('p');p.textContent=text;$('#info-content').append(h,p);openDialog('#info-dialog')}
$('#about-demo').onclick=()=>showInfo('El comienzo de Ezzenza Parfums.','Los artículos marcados como muestra tienen precios ilustrativos. Las compras en línea todavía no están habilitadas.');
function quizStart(){$('#quiz-content').innerHTML='<h2>¿Qué querés que se sienta?</h2><p>Seguí tu intuición. No hay respuestas incorrectas.</p><div class="quiz-options"><button data-quiz="fresco">Frescura y flores · Ligero, luminoso</button><button data-quiz="intenso">Calidez y presencia · Intenso, envolvente</button><button data-quiz="cualquiera">Quiero descubrir algo distinto</button></div>';document.querySelectorAll('[data-quiz]').forEach(b=>b.onclick=()=>quizSecond(b.dataset.quiz))}
function quizSecond(family){$('#quiz-content').innerHTML='<div class="eyebrow">UN DETALLE MÁS</div><h2>¿Qué universo te atrae?</h2><div class="quiz-options"><button data-qcategory="Mujer">Fragancias femeninas</button><button data-qcategory="Hombre">Fragancias masculinas</button><button data-qcategory="Todos">Sin etiquetas, sorprendeme</button></div><button class="quiz-back" id="quiz-back">Volver</button>';$('#quiz-back').onclick=quizStart;document.querySelectorAll('[data-qcategory]').forEach(b=>b.onclick=()=>{let c=b.dataset.qcategory;let matches=products.filter(p=>(c==='Todos'||p.category===c)&&(family==='cualquiera'||p.family===family));let exact=matches.length>0;if(!exact)matches=products.filter(p=>c==='Todos'||p.category===c);const p=matches[0];if(!p){showInfo("Sin coincidencias","Probá otra categoría.");return}$('#quiz-content').innerHTML=`<div class="eyebrow">UN PUNTO DE PARTIDA</div><h2>${p.name}</h2><p>${exact?'Por el perfil que elegiste, esta fragancia puede ser un buen lugar para empezar.':'Todavía estamos ampliando el catálogo de ese perfil. Mientras tanto, podés explorar esta alternativa de tu categoría.'}</p><p>${p.brand} · ${p.notes}</p><button class="button dark" id="quiz-result">Conocer la fragancia</button><p style="font-size:12px">Guía orientativa sobre el catálogo de muestra. La experiencia en tu piel puede variar.</p><button class="quiz-back" id="quiz-restart">Volver a empezar</button>`;$('#quiz-result').onclick=()=>products.some(x=>x.id===p.id)?showProduct(p.id):quizStart();$('#quiz-restart').onclick=quizStart})}
$('#quiz-open').onclick=()=>{quizStart();openDialog('#quiz-dialog')};

function productImage(product) {
  if(!product.image)return '<span aria-label="Sin foto">Ezzenza</span>'
  return `<img src="${imageUrl(product)}" alt="${product.name} de ${product.brand}" loading="lazy" referrerpolicy="no-referrer" data-photo="${product.id}">`;
}

function escapeHtml(s){
  return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
}
let lastCatalog
async function refresh(){
  try{
    const r=await fetch('/api/catalog',{cache:'no-store'})
    if(!r.ok)throw Error()
    const rows=await r.json()
    const version=JSON.stringify(rows)
    if(version===lastCatalog){if($('#result-count').textContent.startsWith('No pudimos'))renderProducts();return}
    products=rows.map(p=>{
      for(const k in p)if(typeof p[k]==='string'&&k!=='fallback')p[k]=escapeHtml(p[k])
      p.price=p.options.find(o=>o.ok)?.price??Infinity
      if(!option(p,selectedSizes.get(p.id))?.ok)selectedSizes.delete(p.id)
      return p
    })
    $('#marcas div').innerHTML=[...new Set(products.map(p=>p.brand))].sort().map(b=>'<button data-brand="'+b+'">'+b+'</button>').join('')
    document.querySelectorAll('[data-brand]').forEach(b=>b.onclick=()=>{setCategory('Todos');brand=escapeHtml(b.dataset.brand);renderProducts();$('#catalogo').scrollIntoView()})
    $('.filters').innerHTML=[...new Set(['Todos','Mujer','Hombre','Unisex','Árabes',...products.map(p=>p.kind).filter(k=>k&&k!=='Árabe')])].map(k=>'<button data-filter="'+k+'">'+k+'</button>').join('')
    document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>setCategory(b.dataset.filter))
    try{
      const saved=JSON.parse(localStorage.getItem('estela-cart')||'[]')
      if(Array.isArray(saved))cart=saved.filter(x=>x&&products.some(p=>p.id===x.id&&option(p,x.size)?.ok)&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99).map(x=>({id:x.id,size:String(x.size),qty:x.qty}))
    }catch{}
    saveCart();renderProducts();lastCatalog=version
    if($('#cart-dialog').open)renderCart()
    if($('#product-dialog').open)$('#product-dialog').close()
  }catch{
    $('#result-count').textContent='No pudimos actualizar el catálogo. Volvé a cargar la página.'
  }
}
refresh()
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})

if(!document.hidden)window.setInterval(()=>{if(!document.hidden)refresh()},90000)
