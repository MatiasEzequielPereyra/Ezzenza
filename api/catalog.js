import {initial,catalog} from '../lib/model.js'
import {read} from '../lib/storage.js'
export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store')
  if(req.method!=='GET')return res.status(405).end()
  try{
    const data=process.env.VERCEL_ENV==='production'?(await read('atelier/catalog-v1.json',initial)).data:initial()
    res.setHeader('Vercel-CDN-Cache-Control','max-age=15')
    return res.json(catalog(data))
  }catch{return res.status(503).json({error:'Catálogo temporalmente no disponible'})}
}
