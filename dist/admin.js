import {scaled,sizes,price,can,costs,totals} from './math.js'
const $=s=>document.querySelector(s)
const fmt=n=>n==null?'Pendiente':n.toLocaleString('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:2})
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const title=s=>s==='full'?'Frasco':s+' ml'
const dlg=$('dialog'), form=$('#editor'), status=$('#status')
let removeImage=false,filtered=[],gallery=[]
let db,busy=false,timer,current,mode,photo,historyMode=false
function message(t){
  clearTimeout(timer)
  ;(dlg.open?dlg:document.body).append(status)
  status.textContent=t
  if(!busy)timer=setTimeout(()=>status.textContent='',5500)
}
function lock(){
  filtered=[];gallery=[];db=null;current=null;photo=null
  dlg.close();$('#fields').replaceChildren();$('#rows').replaceChildren();$('#stats').replaceChildren();$('#recent').replaceChildren()
  $('#method').textContent='';$('#query').value='';$('#panel').hidden=$('#logout').hidden=true
  $('#login').hidden=false
  $('#login').reset()
}
async function request(body){
  if(busy)return
  busy=true;message(body?'Procesando…':'Cargando…')
  document.body.inert=true
  try{
    const r=await fetch('/api/admin',body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{cache:'no-store'})
    const data=await r.json()
    if(r.status===401)lock()
    if(!r.ok)throw Error(!body&&r.status===401?'':data.error||'No se pudo guardar')
    if(body?.action==='logout'){lock();message('Sesión cerrada');return}
    db=data;dlg.close();$('#login').reset();$('#login').hidden=true
    $('#panel').hidden=$('#logout').hidden=false
    render()
    message(body&&body.action!=='login'?'Cambios guardados':'')
  }catch(e){if(!db)lock();message(e.message)}
  finally{document.body.inert=false;busy=false;message(status.textContent)}
}
$('#login').onsubmit=e=>{e.preventDefault();request({action:'login',key:e.target.elements.key.value})}
$('#logout').onclick=()=>request({action:'logout'})
const low=p=>p.stock>0&&p.stock<=p.threshold
const filters={'Todos':()=>true,'Publicados':p=>p.published,'Ocultos':p=>!p.published,'Stock bajo':low,'Próximamente':p=>p.soon,'Agotados':p=>!p.soon&&(!p.available||p.stock===0||(p.stock!=null&&!sizes.some(s=>can(p,s)))),'Sin cargar':p=>!p.demo&&p.stock==null,'Muestras':p=>p.demo,'Reales':p=>!p.demo}
$('#filter').innerHTML=Object.keys(filters).map(k=>'<option>'+k+'</option>').join('')
const actions={loss:'Merma',adjust:'Ajuste',save:'Edición',copy:'Copia',delete:'Eliminación',toggle:'Publicación',in:'Ingreso',out:'Egreso',sale:'Venta'}
const summary=x=>x? sizes.map(s=>title(s)+' '+fmt(x.prices[s])+(x.promos?.[s]!=null?" → "+fmt(x.promos[s]):"")+(x.enabled.includes(s)?'':' (inactivo)')).join(' · ')+' · Descuento '+x.discount+'%':''
function costLog(changes){
 const display=v=>v&&typeof v==='object'?sizes.slice(0,3).map(s=>title(s)+' '+fmt(v[s])).join(' / '):esc(v??'—')
 return Object.entries(changes||{}).map(([k,[a,b]])=>'<p>'+esc(numbers[k]||({currency:'Moneda',sprays:'Atomizadores'})[k])+' · '+display(a)+' → '+display(b)+'</p>').join('')
}
function log(e){
 return `<article><small>${new Date(e.at).toLocaleString('es-AR')} · ${actions[e.action]}</small><b>${esc(e.name)}</b>
 ${e.ml!=null?`<p>${e.qty?e.qty+' × '+title(e.size)+' · '+fmt(e.revenue)+' · ':''}${esc(e.note)} ${e.ml} ml · Costo ${fmt(e.cost)} · Quedan ${e.balance} ml</p>`:''}
 ${e.purchase?`<p>Compra ${e.purchase.currency} ${e.purchase.purchase??'—'} · Cambio ${e.purchase.rate??'—'}</p>`:''}
 ${costLog(e.costChanges)}
 ${e.before?'<p>Antes · '+summary(e.before)+'</p>':''}${e.after?'<p>Después · '+summary(e.after)+'</p>':''}</article>`
}
function card(p){
 const sale=sizes.filter(s=>can(p,s)).map(title).join(' / ')
 return `<article data-id="${p.id}"><div class="line">${p.image?'<img loading="lazy" alt="" src="'+esc(p.image)+'">':''}<div>
 <small>${esc(p.brand)} · ${p.published?'PUBLICADO':'OCULTO'}</small><h3>${esc(p.name)}</h3>
 <p class="${low(p)||p.stock===0?'warn':''}">${p.demo?'Muestra':p.stock==null?'Stock sin cargar':p.stock+' ml'+(low(p)?' · Stock bajo':'')} · ${sale||(p.soon?'Próximamente':'Sin disponibilidad')}</p></div></div>
 <div class="prices">${sizes.slice(0,3).map(s=>`<button data-a="${s}"><small>${title(s)} ${p.enabled.includes(s)?'':'· Inactivo'}</small>${fmt(price(p,s))}</button>`).join('')}</div>
 <div class="actions"><button data-a="edit">Editar</button><button data-a="toggle">${p.published?'Ocultar':'Publicar'}</button>
 ${p.demo?'':`<button data-a="stock">Stock</button><button class="primary" data-a="sale" ${sale?'':'disabled'}>Venta</button>`}</div>
 <details><summary>Más opciones</summary><button data-a="copy">Duplicar</button> <button class="danger" data-a="delete">Eliminar</button></details></article>`
}
function render(){
 const a=db.items,t=totals(a),known=t.real>t.unknown
 const invested=db.history.filter(e=>e.action==='in'&&e.cost!=null)
 const stats={'Capital invertido':invested.length?fmt(invested.reduce((v,e)=>v+e.cost,0)):'Pendiente','Perfumes':a.length,'Publicados':a.filter(filters.Publicados).length,'Ocultos':a.filter(filters.Ocultos).length,'Disponibles':known?+a.reduce((n,p)=>n+(p.stock||0),0).toFixed(3)+' ml':'Pendiente','Agotados':a.filter(filters.Agotados).length,'Stock bajo':a.filter(low).length,
 'Capital en stock':fmt(known?t.capital:null),'Venta potencial':fmt(known?t.value:null),'Ganancia potencial':fmt(known?t.profit:null)}
 $('#stats').innerHTML=Object.entries(stats).map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join('')
 $('#method').textContent='Capital invertido suma el costo de los ingresos históricos. Los demás importes excluyen muestras y '+t.unknown+' productos sin datos. Capital al costo promedio del stock restante. Se simulan unidades enteras de 5 ml o, si no se ofrecen, 2 ml, 10 ml o frasco, en ese orden. Incluye ocultos. La ganancia descuenta capital, atomizadores y packaging.'
 const q=$('#query').value.trim().toLowerCase()
 const matches=x=>x.toLowerCase().includes(q)
 const recent=(x,y)=>(y.updated||'').localeCompare(x.updated||'')
 const latest=a.filter(p=>p.updated).sort(recent).slice(0,3)
 $('#recent').innerHTML=latest.length?'<small>ÚLTIMOS CAMBIOS</small>'+latest.map(p=>'<button data-recent="'+p.id+'">'+esc(p.name)+'</button>').join(''):''
 $('#recent').querySelectorAll('button').forEach(b=>b.onclick=()=>openEditor(a.find(p=>p.id===b.dataset.recent),'edit'))
 const sort=[recent,(a,b)=>a.name.localeCompare(b.name),(a,b)=>a.brand.localeCompare(b.brand),(a,b)=>(a.stock??Infinity)-(b.stock??Infinity),(a,b)=>price(a,5)-price(b,5)][$('#sort').selectedIndex]
 filtered=a.filter(p=>filters[$('#filter').value](p)&&matches(p.brand+' '+p.name)).sort(sort)
 $('#bulk').disabled=historyMode||!filtered.length
 const html=historyMode?db.history.filter(e=>matches(e.name)).map(log):filtered.map(card)
 $('#rows').innerHTML=html.join('')||'<p>Sin resultados.</p>'
}
for(const k of ['query','filter','sort'])$('#'+k).oninput=render
for(const k of ['list','history'])$('#'+k).onclick=()=>{
 historyMode=k==='history'
 $('#filter').hidden=$('#sort').hidden=historyMode
 $('#list').setAttribute('aria-pressed',!historyMode);$('#history').setAttribute('aria-pressed',historyMode)
 render()
}
$('#rows').onclick=e=>{
 const a=e.target.closest('[data-a]')?.dataset.a
 if(!a)return
 const p=db.items.find(x=>x.id===e.target.closest('article').dataset.id)
 if(['delete','copy','toggle'].includes(a)){
   if(a!=='delete'||confirm('¿Eliminar '+p.name+'? Se conserva el historial.'))request({action:a,id:p.id,revision:db.revision})
 }else openEditor(p,a)
}
$('#new').onclick=()=>openEditor(db.blank,'edit')
$('#close').onclick=()=>dlg.close()
dlg.onclose=()=>{if(dlg.open)return;document.body.append(status);$('#fields').replaceChildren();photo=null}
const input=(k,label,v,type='text',extra='')=>`<label>${label}<input type="${type}" name="${k}" value="${esc(v)}" ${extra}></label>`
const num=(k,label,v,extra='')=>input(k,label,v,'number','inputmode="decimal" min="0" step="any" '+extra)
const check=(k,label,v)=>`<label><input type="checkbox" name="${k}" ${v?'checked':''}>${label}</label>`
const select=(k,label,v,opts)=>`<label>${label}<select name="${k}">${opts.map(x=>`<option value="${x}" ${v===x?'selected':''}>${x||'Sin definir'}</option>`).join('')}</select></label>`
const textFields={occasion:"Ocasión de uso",brand:'Marca',name:'Nombre',strength:'Concentración',family:'Familia olfativa',season:'Temporada',notes:'Notas generales',top:'Salida',middle:'Corazón',base:'Fondo'}
const numbers={volume:'Frasco original (ml)',threshold:'Alerta de stock (ml)',purchase:'Compra por frasco',rate:'ARS por EUR / USD',shipping:'Envío (ARS)',duty:'Importación (ARS)',other:'Otros gastos (ARS)',spray:'Atomizador base (ARS)',labels:'Etiquetas / unidad',pack:'Packaging / unidad',loss:'Merma (%)',margin:'Margen deseado (%)'}
function prices(p){
 return `<h3>Precios en pesos</h3><p>La oferta individual reemplaza el descuento general. Dejala vacía para aplicar el porcentaje.</p><div class="grid variants">${sizes.map(s=>num('p'+s,title(s),p.prices[s],'required')+check('e'+s,'Habilitar '+title(s),p.enabled.includes(s))+num('promo'+s,'Oferta '+title(s),p.promos?.[s])).join('')}${num('discount','Descuento (%)',p.discount,'required max="99"')}<p id="net"></p></div>`
}
function edit(p){
 return `<div class="grid">${check('published','Publicar',p.published)}${check('demo','Muestra',p.demo)}${select('state','Estado',p.soon?'Próximamente':p.available?'Disponible':'Agotado',['Disponible','Agotado','Próximamente'])}${check('featured','Destacado',p.featured)}${check('fresh','Novedad',p.fresh)}
 <div class="wide"><img id="preview" alt="Vista previa" ${p.image?'src="'+esc(p.image)+'"':'hidden'}><label>Foto de catálogo · pública<input type="file" accept="image/jpeg,image/webp,image/png" id="photo"></label><button type="button" id="clearPhoto">Quitar principal</button><p>Si quitás la principal, la primera vista adicional pasa a ser portada. Las fotos retiradas de la ficha conservan su URL pública.</p><label>Agregar vista pública · hasta 5 adicionales<input type="file" id="gallery" accept="image/jpeg,image/png,image/webp"></label><div id="strip"></div><p>Las fotos adicionales se suben al elegirlas. Guardá la ficha para publicarlas.</p><div id="sample"></div></div>
 ${select('category','Categoría',p.category,['Hombre','Mujer','Unisex'])}${select('kind','Tipo',p.kind,['','Diseñador','Árabe','Nicho'])}
 ${Object.entries(textFields).map(([k,l])=>input(k,l,p[k],'text',['brand','name'].includes(k)?'required':'')).join('')}
 <label class="wide">Descripción<textarea name="description" rows="3">${esc(p.description)}</textarea></label></div>
 ${prices(p)}<h3>Costos y rentabilidad</h3><p>Importes en ARS salvo la compra. Gastos por frasco y envases por unidad. Los cambios no revalúan compras anteriores.</p>
 <div class="grid">${select('currency','Moneda',p.currency,['ARS','EUR','USD'])}${Object.entries(numbers).map(([k,l])=>num(k,l,p[k],['loss','margin'].includes(k)?'max="99"':'')).join('')}</div>
 <div class="grid">${sizes.slice(0,3).map(s=>num("spray"+s,"Atomizador "+title(s)+" · opcional",p.sprays?.[s])).join("")}</div><p>Si dejás vacío un tamaño, se usa el costo base. Ingresá los gastos reales antes de usar la sugerencia.</p><div id="calc"></div><button type="button" id="suggest">Usar sugeridos de decants</button><p>Para ingresar existencias, guardá como producto real y abrí Stock en el listado.</p>`
}
function openEditor(p,a){
 current=p;mode=a;photo=null;removeImage=false
 $('#title').textContent=a==='edit'?(p.id?'Editar perfume':'Nuevo perfume'):p.name
 const balance='<p>Stock actual · '+(p.stock??'Sin cargar')+' ml</p>'
 $('#fields').innerHTML=a==='edit'?edit(p):a==='stock'?balance+select('direction','Movimiento','Ingreso',['Ingreso','Egreso','Merma','Ajuste +','Ajuste −'])+num('amount','Mililitros aprovechables',null,'required')+input('reason','Motivo de merma o ajuste','')+num('cost','Costo total de este ingreso (ARS)',null)+'<p>Dejá el costo vacío para usar el costo por ml de la ficha. Ingresá el volumen neto después de merma. Para reponer a otro costo podés indicar el total del lote.</p>':
 a==='sale'?balance+'<label>Presentación<select name="size">'+sizes.filter(s=>can(p,s)).map(s=>'<option value="'+s+'">'+title(s)+' · '+fmt(price(p,s))+'</option>').join('')+'</select></label>'+input('amount','Unidades',1,'number','required min="1" step="1"')+'<p id="saleTotal"></p>':prices(p)
 $('#save').textContent=a==='sale'?'Registrar venta':'Guardar cambios'
 $('#save').disabled=false
 form.oninput=calculate
 if(a==='edit'){
   gallery=[...(p.photos||[])]
   renderGallery()
   $('#gallery').onchange=preparePhoto
   $('#clearPhoto').onclick=()=>{
     removeImage=true;photo=null;$('#photo').value='';$('#preview').hidden=true;$('#preview').removeAttribute('src')
   }
   $('#photo').onchange=preparePhoto
   $('#suggest').onclick=()=>{
     const c=costs(values())
     if(c)for(const row of c.rows.slice(0,3))form.elements['p'+row.s].value=row.suggested
     calculate()
   }
 }
 calculate();dlg.showModal();dlg.scrollTop=0
 if(sizes.includes(a)){const el=form.elements['p'+a];el.focus();el.select()}
}
async function preparePhoto(e){
 const file=e.target.files[0]
 if(!file)return
 const extra=e.target.id==='gallery'
 if(extra&&gallery.length>=5)return message('Máximo cinco fotos adicionales')
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>12582912)return message('Usá JPG, PNG o WebP de hasta 12 MB')
 if(!extra)photo=null
 $('#save').disabled=true
 e.target.disabled=true
 try{
   const img=await createImageBitmap(file)
   if(!e.target.isConnected)return
   const canvas=document.createElement('canvas'),ratio=Math.min(1,1400/Math.max(img.width,img.height))
   canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio))
   const ctx=canvas.getContext('2d')
   ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close()
   const result=canvas.toDataURL('image/jpeg',.9)
   if(result.length>=4100000)throw Error()
   if(extra){
     const r=await fetch('/api/admin',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'gallery',photo:result})})
     if(r.status===401)return lock()
     if(!r.ok)throw Error()
     const data=await r.json()
     if(e.target.isConnected){gallery.push(data.url);renderGallery();e.target.value=''}
     return
   }
   photo=result
   $('#preview').src=photo;$('#preview').hidden=false
 }catch{if(!extra)photo=null;message('Elegí una foto más chica en JPG, PNG o WebP.')}
 finally{if(e.target.isConnected){e.target.disabled=false;$('#save').disabled=false}}
}
function values(){
 const f=form.elements
 const p={...current,promos:{},prices:{},enabled:[],discount:+f.discount.value}
 for(const s of sizes){
   p.promos[s]=f['promo'+s].value===''?null:+f['promo'+s].value
   p.prices[s]=+f['p'+s].value
   if(f['e'+s].checked)p.enabled.push(s)
 }
 if(mode==='edit'){
   for(const k of [...Object.keys(textFields),'description','currency','kind','category'])p[k]=f[k].value
   for(const k of Object.keys(numbers))p[k]=!f[k].value&&['purchase','rate','volume'].includes(k)?null:+f[k].value
   p.photos=gallery
   p.sprays=Object.fromEntries(sizes.slice(0,3).map(s=>[s,f['spray'+s].value===''?null:+f['spray'+s].value]))
   p.soon=f.state.value==='Próximamente'
   p.available=f.state.value==='Disponible'
   for(const k of ['demo','published','featured','fresh'])p[k]=f[k].checked
 }
 return p
}
function calculate(){
 const f=form.elements
 if(mode==='stock'){f.cost.disabled=f.direction.value!=='Ingreso';f.reason.required=['Merma','Ajuste +','Ajuste −'].includes(f.direction.value);return}
 if(mode==='sale'){$('#saleTotal').textContent='Total · '+fmt(price(current,f.size.value)*Number(f.amount.value));return}
 const p=values()
 $('#net').textContent=p.enabled.map(s=>title(s)+' · '+fmt(price(p,s))).join(' / ')
 if(mode!=='edit')return
 $('#sample').innerHTML='<small>VISTA PREVIA</small><b>'+esc(p.brand)+' · '+esc(p.name)+'</b><p>'+(!p.published?'Oculto':p.soon?'Próximamente':sizes.some(s=>can(p,s))?'Disponible':'Agotado')+'</p><p>'+esc(p.notes)+'</p>'+esc($('#net').textContent)
 const c=costs(p)
 $('#suggest').disabled=!c
 $('#calc').innerHTML=!c?'Ingresá volumen, compra y cambio si corresponde.':
 `<b>${fmt(c.total)} por frasco</b><br>${+c.usable.toFixed(3)} ml útiles · ${fmt(c.unit)} / ml
 ${c.rows.map(r=>`<p><b>${title(r.s)} · Costo ${fmt(r.cost)}</b><br>Lista sugerida ${fmt(r.suggested)}<br>Ganancia ${fmt(r.profit)} · Margen ${r.margin==null?'—':r.margin.toFixed(1)+'%'} · Rentabilidad sobre costo ${r.markup==null?'—':r.markup.toFixed(1)+'%'}<br>Equilibrio · ${r.even==null?'Inalcanzable':r.even+' unidades'}</p>`).join('')}
 <small>El equilibrio recupera el costo del frasco luego de descontar envases. Puede requerir más unidades que las disponibles.</small>`
}
form.onsubmit=e=>{
 e.preventDefault()
 const f=form.elements
 if($('#save').disabled)return
 if(mode==='bulk'){
   if(!confirm('¿Actualizar '+filtered.length+' perfumes?'))return
   return request({action:'bulk',ids:filtered.map(p=>p.id),pct:+f.pct.value,revision:db.revision})
 }
 const b={id:current.id,revision:db.revision}
 if(mode==='sale')Object.assign(b,{action:'sale',size:f.size.value,amount:+f.amount.value})
 else if(mode==='stock')Object.assign(b,{action:({'Ingreso':'in','Egreso':'out','Merma':'loss','Ajuste +':'adjust','Ajuste −':'adjust'})[f.direction.value],note:f.reason.value,amount:+f.amount.value*(f.direction.value==='Ajuste −'?-1:1),cost:f.cost.value===''?null:+f.cost.value})
 else Object.assign(b,{action:'save',data:values(),photo,removeImage:mode==='edit'&&removeImage})
 request(b)
}
function renderGallery(){
 $('#strip').innerHTML=gallery.map((url,i)=>'<button type="button" aria-label="Quitar vista '+(i+1)+'"><img alt="" src="'+esc(url)+'"> ×</button>').join('')
 document.querySelectorAll('#strip button').forEach((btn,i)=>btn.onclick=()=>{gallery.splice(i,1);renderGallery()})
}
$('#bulk').onclick=()=>{
 mode='bulk'
 $('#title').textContent='Ajustar precios'
 $('#fields').innerHTML=input('pct','Variación (%)',0,'number','required min="-99" max="1000" step="0.01"')+'<p>Se ajustan precios de lista y promociones de los perfumes filtrados. Usá un valor negativo para bajar precios.</p><div class="scroll"><table><thead><tr><th>Perfume</th><th>Tamaño</th><th>Actual</th><th>Nuevo</th></tr></thead><tbody id="simulation"></tbody></table></div>'
 $('#save').textContent='Aplicar a '+filtered.length+' perfumes'
 form.oninput=()=>{
   const pct=+form.elements.pct.value
   $('#save').disabled=!pct||pct< -99||pct>1000
   $('#simulation').innerHTML=filtered.map(p=>{
     const next={...p,...scaled(p,pct)}
     return sizes.filter(s=>p.prices[s]).map(s=>'<tr><td>'+esc(p.brand+' '+p.name)+'</td><td>'+title(s)+'</td><td>'+fmt(p.prices[s])+'<br>'+fmt(price(p,s))+'</td><td>'+fmt(next.prices[s])+'<br>'+fmt(price(next,s))+'</td></tr>').join('')
   }).join('')
 }
 form.oninput()
 dlg.showModal();dlg.scrollTop=0
}
$('#inventory').onclick=()=>{$('#filter').value='Reales';$('#list').click();$('#tools').scrollIntoView()}
$('#home').onclick=()=>{$('#query').value='';$('#filter').value='Todos';$('#list').click();window.scrollTo(0,0)}
window.addEventListener('pageshow',event=>{if(event.persisted){lock();request()}})
request()
