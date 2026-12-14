import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,mutate,catalog} from '../lib/model.js'
import {costs,scaled} from '../dist/math.js'
test('7 ml, promoción, costo diferencial, ajuste y lote de precios',()=>{
 const db=initial()
 const p=db.items[0]
 const run=b=>mutate(db,{id:p.id,revision:db.revision,...b})
 run({action:'save',data:{purchase:10000,volume:100,demo:false,sprays:{5:100},promos:{5:5000},occasion:'Día',fresh:true}})
 run({action:'in',amount:10})
 run({action:'loss',amount:3,note:'Derrame'})
 assert.deepEqual(catalog(db)[0].options.map(x=>x.ok),[true,true,false])
 assert.equal(costs(p).rows[1].cost,600)
 assert.equal(costs(p).rows[1].markup,440000/600)
 run({action:'adjust',amount:1,note:'Recuento'})
 assert.equal(p.basis,800)
 const preview=scaled(p,10)
 run({action:'bulk',ids:[p.id],pct:10})
 assert.deepEqual(p.prices,preview.prices)
 assert.equal(catalog(db)[0].options[1].price,5500)
 assert.throws(()=>run({action:'save',data:{photos:['https://example.org/test.jpg']}}))
 assert.throws(()=>run({action:'save',data:{promos:{2:-1}}}))
})
test('próximamente, retiro de foto y cambios de costos privados',()=>{
 const db=initial(),p=db.items[0]
 const save=data=>mutate(db,{id:p.id,action:'save',revision:db.revision,data,removeImage:true})
 save({soon:true,labels:40,purchase:3000,volume:100})
 assert.equal(p.image,'')
 assert.equal(catalog(db)[0].soon,true)
 assert.ok(catalog(db)[0].options.every(o=>!o.ok))
 assert.equal(costs(p).rows[0].cost,100)
 save({soon:false,labels:60})
 assert.deepEqual(db.history[0].costChanges.labels,[40,60])
 assert.doesNotMatch(JSON.stringify(catalog(db)),/costChanges|labels|purchase|basis|sprays|margin/)
 assert.ok(catalog(db)[0].options.every(o=>o.ok))
})
