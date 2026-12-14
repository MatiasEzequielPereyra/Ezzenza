import {authorize} from '../lib/auth.js'
import {blank,initial,mutate,requireOk} from '../lib/model.js'
import * as store from '../lib/storage.js'
export default async function handler(req,res){
  res.setHeader('Cache-Control','private, no-store')
  res.setHeader('X-Content-Type-Options','nosniff')
  try{
    requireOk(['GET','POST'].includes(req.method),'Método no permitido',405)
    if(req.method==='POST'){
      requireOk(req.headers.origin==='https://'+req.headers.host&&req.headers['content-type']?.split(';')[0]==='application/json','Origen inválido',403)
      requireOk(req.body&&typeof req.body.action==='string')
    }
    requireOk(req.method==='GET'||req.body.action!=='login'||typeof req.body.key==='string','Clave inválida')
    const session=await authorize(req,res,store,process.env.VERCEL_ENV==='production'&&process.env.EZZENZA_ADMIN_KEY)
    if(session==='logout')return res.json({ok:true})
    if(session==='active'&&req.method==='POST'&&req.body.action==='gallery'){
      return res.json({url:await store.upload(req.body.photo)})
    }
    const path='atelier/catalog-v1.json'
    const record=await store.read(path,initial)
    if(req.method==='POST'&&session==='active'){
      const b={...req.body,image:null,hasPhoto:!!req.body.photo}
      mutate(record.data,b)
      if(b.action==='save'&&req.body.photo){
        const p=b.id?record.data.items.find(x=>x.id===b.id):record.data.items[0]
        p.image=await store.upload(req.body.photo)
        p.fallback=''
      }
      await store.write(path,record)
    }
    return res.json({...record.data,blank})
  }catch(e){
    return res.status(e.http||503).json({error:e.http?e.message:'No se pudo completar la operación. Recargá y verificá los datos.'})
  }
}
