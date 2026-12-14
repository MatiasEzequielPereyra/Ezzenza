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
  requireOk(typeof image==='string'&&image.length<2000000&&image.startsWith('data:image/jpeg;base64,/9j/'),'Foto inválida o demasiado grande')
  const bytes=Buffer.from(image.split(',')[1],'base64')
  requireOk(bytes.length>100&&bytes.readUInt16BE(bytes.length-2)===0xffd9)
  const token=process.env.BLOB_READ_WRITE_TOKEN
  requireOk(token,'Fotos sin configurar',503)
  return (await put('perfumes/foto.jpg',bytes,{access:'public',token,addRandomSuffix:true,contentType:'image/jpeg'})).url
}
