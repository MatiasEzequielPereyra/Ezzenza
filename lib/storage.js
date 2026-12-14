import {get,put,del} from '@vercel/blob'
import {requireOk} from './model.js'
function options(){
  if(process.env.PRIVATE_READ_WRITE_TOKEN)return {access:'private',token:process.env.PRIVATE_READ_WRITE_TOKEN}
  const {PRIVATE_STORE_ID:storeId}=process.env
  requireOk(storeId&&process.env.VERCEL_OIDC_TOKEN,'Almacenamiento no configurado',503)
  return {storeId,access:'private'}
}
export async function read(path,init){
  const result=await get(path,{...options(),useCache:false})
  if(!result)return {data:init()}
  if(!result.blob.etag)throw Error()
  return {data:await new Response(result.stream).json(),etag:result.blob.etag.replace(/^W\//,'')}
}
export async function write(path,{data,etag}){
  const body=JSON.stringify(data)
  requireOk(Buffer.byteLength(body)<3500000,'Archivo lleno. Archivá el historial antes de seguir.',507)
  try{
    return await put(path,body,{...options(),contentType:'application/octet-stream',addRandomSuffix:false,
      allowOverwrite:!!etag,...(etag?{ifMatch:etag}:{})})
  }catch(e){
    if(/precondition|already exists/i.test(e.constructor.name+e.message))requireOk(false,'Actualización simultánea. Recargá la página.',409)
    throw e
  }
}
export async function removeCheck(url){await del(url,options())}
export async function upload(image){
  requireOk(typeof image==='string'&&image.length<=4200000&&/^data:image\/(jpeg|png|webp);base64,/.test(image),'Usá JPG, PNG o WebP de hasta 3 MB')
  const bytes=Buffer.from(image.split(',')[1],'base64')
  requireOk(bytes.length>100&&bytes.length<=3145728,'Foto inválida')
  const {default:sharp}=await import('sharp')
  let output
  try{
    const img=sharp(bytes,{limitInputPixels:36000000,failOn:'warning'})
    const m=await img.metadata()
    requireOk(['jpeg','png','webp'].includes(m.format)&&!(m.pages>1))
    output=await img.rotate().resize(1500,1500,{fit:'inside',withoutEnlargement:true}).webp({quality:87}).toBuffer()
  }catch{requireOk(false,'Imagen dañada o incompatible. Máximo 36 MP.')}
  const token=process.env.BLOB_READ_WRITE_TOKEN
  requireOk(token,'Fotos sin configurar',503)
  const {randomUUID}=await import('node:crypto')
  return (await put('perfumes/'+randomUUID()+'.webp',output,{access:'public',token,addRandomSuffix:false,contentType:'image/webp'})).url
}
