import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {JSDOM} from 'jsdom'
import {initial,mutate,catalog,blank} from '../lib/model.js'
const tick=()=>new Promise(r=>setImmediate(r))
function setup(file){
 const {window}=new JSDOM(readFileSync('dist/'+file+'.html','utf8'),{url:'https://example.test/'})
 Object.assign(globalThis,{window,document:window.document,localStorage:window.localStorage})
 window.HTMLDialogElement.prototype.showModal=function(){this.open=true}
 window.HTMLDialogElement.prototype.close=function(){this.open=false}
 return s=>document.querySelector(s)
}
test('tienda, cambio de tamaño, carrito y búsqueda',async()=>{
 const $=setup('index')
 globalThis.fetch=async()=>Response.json(catalog(initial()))
 await import('../dist/app.js')
 await tick()
 assert.equal(document.querySelectorAll('[data-card]').length,26)
 const old=$('[data-price]').textContent
 $('[data-size="5"]').click()
 assert.notEqual($('[data-price]').textContent,old)
 $('[data-add]').click()
 $('#cart-open').click()
 assert.match($('#cart-items').textContent,/5 ml/)
 $('#search').value='missoni'
 $('#search').oninput()
 assert.equal(document.querySelectorAll('[data-card]').length,1)
})
test('panel, precio rápido, ficha nueva, stock y venta',async()=>{
 const $=setup('admin')
 const db=initial()
 globalThis.fetch=async(_,options)=>{
   if(options.body)mutate(db,JSON.parse(options.body))
   return Response.json({...db,blank})
 }
 await import('../dist/admin.js')
 await tick()
 assert.equal(document.querySelectorAll('#rows article').length,26)
 $('[data-a="5"]').click()
 const f=$('#editor')
 f.elements.p5.value='25000'
 $('#save').click()
 await tick()
 assert.equal(db.items[0].prices[5],25000)
 $('#query').value='Valentino'
 $('#query').oninput()
 $('#bulk').click()
 f.elements.pct.value=10
 f.oninput()
 assert.match($('#simulation').textContent,/27.500/)
 globalThis.confirm=()=>true
 $('#save').click()
 await tick()
 assert.equal(db.items[0].prices[5],27500)
 $('#query').value=''
 $('#query').oninput()
 $('#new').click()
 for(const [key,value] of Object.entries({name:'Prueba',brand:'Casa',volume:100,purchase:55000,p2:2000}))f.elements[key].value=value
 f.elements.e2.checked=true
 $('#save').click()
 await tick()
 assert.equal(db.items[0].name,'Prueba')
 $('[data-a="stock"]').click()
 f.elements.amount.value='100'
 $('#save').click()
 await tick()
 assert.equal(db.items[0].stock,100)
 $('[data-a="sale"]').click()
 $('#save').click()
 await tick()
 assert.equal(db.items[0].stock,98)
})
