import seed from './seed.js'
import {randomUUID} from 'node:crypto'
import {sizes,ml,can,price,costs} from '../dist/math.js'
export function requireOk(ok,message='Revisá los datos ingresados',status=400){
  if(!ok)throw Object.assign(new Error(message),{http:status})
}
export const blank={name:'',brand:'',category:'Unisex',kind:'',strength:'',family:'',notes:'',top:'',middle:'',base:'',description:'',season:'',image:'',fallback:'',volume:null,stock:null,basis:null,threshold:10,available:true,published:false,demo:false,prices:{2:0,5:0,10:0,full:0},enabled:[],discount:0,purchase:null,currency:'ARS',rate:null,shipping:0,duty:0,other:0,pack:0,spray:0,loss:0,margin:0}
export function initial(){
  return {revision:0,history:[],items:seed.map(p=>({...blank,...p,demo:true,published:true,kind:p.arab?'Árabe':'',enabled:['2','5','10'],prices:{2:p.price,5:Math.round(p.price*2.2/10)*10,10:Math.round(p.price*3.9/10)*10,full:0}}))}
}
export function catalog(db){
  return db.items.filter(p=>p.published).map(p=>{
    const {id,name,brand,image,fallback,category,kind,strength,family,notes,top,middle,base,description,season,demo}=p
    return {id,name,brand,image,fallback,category,kind,strength,family,notes,top,middle,base,description,season,demo,arab:kind==='Árabe',
      options:sizes.filter(s=>p.enabled.includes(s)).map(s=>({s,price:price(p,s),old:p.discount?p.prices[s]:null,ok:can(p,s)}))}
  })
}
const number=(v,max=1e10)=>Number.isFinite(v)&&v>=0&&v<=max
const rounded=n=>Math.round(n*1000)/1000
function validate(p){
  for(const k of ['name','brand','strength','family','notes','top','middle','base','description','season']){
    requireOk(typeof p[k]==='string'&&p[k].length<=(k==='description'?2000:200)&&!/[<>]/.test(p[k]))
    p[k]=p[k].trim()
  }
  requireOk(p.name&&p.brand,'Ingresá marca y nombre')
  requireOk(['Hombre','Mujer','Unisex'].includes(p.category)&&['','Diseñador','Árabe','Nicho'].includes(p.kind)&&['EUR','USD','ARS'].includes(p.currency))
  for(const k of ['published','demo','available'])requireOk(typeof p[k]==='boolean')
  for(const k of ['volume','purchase','rate'])requireOk(p[k]===null||number(p[k],k==='volume'?10000:1e9))
  for(const k of ['shipping','duty','other','pack','spray','threshold'])requireOk(number(p[k]))
  for(const k of ['margin','loss','discount'])requireOk(number(p[k],99))
  requireOk(p.prices&&sizes.every(s=>number(p.prices[s]))&&Array.isArray(p.enabled)&&p.enabled.every(s=>sizes.includes(s)&&price(p,s)>0&&ml(p,s)>0),'Cada tamaño activo necesita precio y el frasco requiere volumen')
  p.prices=Object.fromEntries(sizes.map(s=>[s,p.prices[s]]))
  requireOk(!p.demo||p.stock===null,'No se puede convertir stock real en muestra')
}
export function mutate(db,b){
  requireOk(b.revision===db.revision,'Hay cambios más recientes. Recargá la página.',409)
  const old=db.items.find(x=>x.id===b.id)
  requireOk(old||(!b.id&&b.action==='save'),'Producto inexistente')
  const p=structuredClone(old||{...blank,id:randomUUID()})
  const event={id:p.id,at:new Date().toISOString(),action:b.action}
  switch(b.action){
    case 'save':
      requireOk(b.data&&typeof b.data==='object')
      for(const k of Object.keys(blank)){
        if(!['stock','basis','image','fallback'].includes(k)&&Object.hasOwn(b.data,k))p[k]=b.data[k]
      }
      if(b.image){p.image=b.image;p.fallback=''}
      break
    case 'toggle':p.published=!p.published;break
    case 'copy':
      p.id=event.id=randomUUID();p.name=p.name.slice(0,190)+' (copia)';p.stock=p.basis=null;p.published=false;break
    case 'delete':requireOk(!p.stock,'Registrá el egreso del stock antes de eliminar');break
    case 'in':case 'out':case 'sale':{
      requireOk(!p.demo,'Guardá como producto real antes de registrar stock')
      let amount=b.amount
      if(b.action==='sale'){
        requireOk(sizes.includes(b.size)&&can(p,b.size)&&Number.isInteger(amount)&&amount>0&&amount<=10000,'Venta inválida o sin disponibilidad')
        Object.assign(event,{size:b.size,qty:amount,revenue:amount*price(p,b.size)})
        amount*=ml(p,b.size)
      }
      requireOk(number(amount,100000)&&rounded(amount)===amount&&(amount>0||(p.stock===null&&b.action==='in')))
      if(b.action==='in'){
        const c=costs(p)
        requireOk(!amount||c,'Cargá volumen, compra y tipo de cambio antes de ingresar stock')
        const cost=amount?(b.cost??amount*c.unit):0
        requireOk(number(cost,1e14))
        event.cost=cost
        event.purchase={currency:p.currency,rate:p.rate,purchase:p.purchase,volume:p.volume,shipping:p.shipping,duty:p.duty,other:p.other,loss:p.loss}
        p.basis=(p.basis||0)+cost
        p.stock=rounded((p.stock||0)+amount)
      }else{
        requireOk(amount<=p.stock,'Stock insuficiente')
        event.cost=p.basis*amount/p.stock
        p.basis-=event.cost;p.stock=rounded(p.stock-amount)
        if(!p.stock)p.basis=0
      }
      event.ml=amount;event.balance=p.stock
      break
    }
    default:requireOk(false)
  }
  validate(p)
  const snapshot=x=>x&&({prices:x.prices,discount:x.discount,enabled:x.enabled})
  if(JSON.stringify(snapshot(old))!==JSON.stringify(snapshot(p))){
    event.before=snapshot(old);event.after=snapshot(p)
  }
  event.name=p.brand+' '+p.name
  db.history.unshift(event)
  if(b.action==='delete')db.items=db.items.filter(x=>x.id!==p.id)
  else if(old&&b.action!=='copy')Object.assign(old,p)
  else db.items.unshift(p)
  db.revision++
}
