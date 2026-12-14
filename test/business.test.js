import test from 'node:test'
import assert from 'node:assert/strict'
import {authorize} from '../lib/auth.js'
import {initial,mutate,catalog,blank} from '../lib/model.js'
import {costs,totals} from '../dist/math.js'
test('26 muestras completas, sin inventario ficticio ni datos privados',()=>{
 const db=initial()
 assert.equal(catalog(db).length,26)
 assert.equal(new Set(db.items.map(p=>p.id)).size,26)
 for(const p of db.items){
   assert.ok(p.demo&&p.stock===null&&p.image)
   mutate(db,{id:p.id,revision:db.revision,action:'save',data:p})
 }
 assert.doesNotMatch(JSON.stringify(catalog(db)),/purchase|basis|stock|margin|history|shipping|rate"|spray/)
})
test('alta, costo, descuento, venta, reposición, concurrencia, baja',()=>{
 const db=initial()
 const apply=b=>mutate(db,{id:db.items[0].id,revision:db.revision,...b})
 apply({id:null,action:'save',data:{name:'Prueba',brand:'Test',published:true,volume:100,purchase:90,rate:1000,currency:'EUR',shipping:5000,duty:5000,loss:20,spray:200,pack:50,margin:50,discount:10,prices:{...blank.prices,5:10000},enabled:['5']}})
 const p=db.items[0]
 assert.equal(costs(p).unit,1250)
 assert.equal(costs(p).rows[1].profit,2500)
 assert.equal(costs(p).rows[1].even,12)
 apply({action:'in',amount:80})
 assert.equal(totals(db.items).profit,40000)
 apply({action:'sale',size:'5',amount:2})
 assert.equal(p.stock,70)
 assert.equal(db.history[0].revenue,18000)
 apply({action:'in',amount:10,cost:10000})
 assert.equal(p.basis,97500)
 assert.throws(()=>apply({action:'out',amount:81}))
 assert.throws(()=>apply({action:'sale',size:'2',amount:1}))
 assert.throws(()=>apply({action:'delete'}))
 assert.throws(()=>apply({action:'toggle',revision:0}))
 apply({action:'toggle'})
 assert.equal(catalog(db).length,26)
 apply({action:'copy'})
 assert.equal(db.items[0].stock,null)
 apply({action:'delete'})
 assert.equal(db.items[0].stock,80)
})
test('sesión, revocación y límite persistente',async()=>{
 let record,cookie
 const store={read:(_,init)=>record||{data:init()},write:(_,x)=>{record=x}}
 const req={headers:{},method:'POST',body:{action:'login',key:'test'}}
 const run=()=>authorize(req,{setHeader:(_,v)=>{cookie=v}},store,'test')
 await run()
 assert.match(cookie,/HttpOnly; Secure; SameSite=Strict/)
 req.headers.cookie=cookie.split(';')[0];req.body.action='list'
 assert.equal(await run(),'active')
 req.body.action='logout';await run()
 await assert.rejects(run,{http:401})
 req.body={action:'login',key:'wrong'}
 for(let i=0;i<6;i++)await assert.rejects(run,{http:401})
 await assert.rejects(run,{http:429})
})

test('API bloquea lectura anónima, origen externo y formatos no autorizados',async()=>{
 const {default:handler}=await import('../api/admin.js')
 const res={setHeader(){},status(n){this.code=n;return this},json(x){assert.deepEqual(Object.keys(x),['error'])}}
 for(const [method,headers,expected] of [['GET',{},401],['DELETE',{},405],['POST',{host:'shop.test',origin:'https://other.test','content-type':'application/json'},403],['POST',{host:'shop.test',origin:'https://shop.test','content-type':'text/plain'},403]]){
   await handler({method,headers,body:{action:'delete'}},res)
   assert.equal(res.code,expected)
 }
})
