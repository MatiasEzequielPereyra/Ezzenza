import {randomUUID} from 'node:crypto'
import {read,write,removeCheck} from './lib/storage.js'
const path='checks/'+randomUUID()+'.json'
try{
  const first=await write(path,{data:{v:1}})
  try{
    const snapshot=await read(path,()=>null)
    if(snapshot.data?.v!==1||!snapshot.etag)throw Error()
    await write(path,{...snapshot,data:{v:2}})
    let conflict=false
    try{await write(path,snapshot)}catch(e){if(e.http!==409)throw e;conflict=true}
    if(!conflict)throw Error()
    console.log('Private storage CAS OK')
  }finally{await removeCheck(first.url)}
}catch(e){
  console.error('Private storage failure',e.constructor.name,e.http)
  process.exit(1)
}

import {initial,catalog} from './lib/model.js'
import {upload} from './lib/storage.js'
import sharp from 'sharp'
import {del} from '@vercel/blob'
import assert from 'node:assert/strict'
if(process.env.VERCEL_ENV==='production'){
  assert.ok(process.env.EZZENZA_ADMIN_KEY?.length>=12,'Revisar clave administrativa')
  const current=await read('atelier/catalog-v1.json',initial)
  if(!current.etag){
    assert.equal(catalog(current.data).length,26)
    await write('atelier/catalog-v1.json',current)
  }
}
const image=await sharp({create:{width:80,height:80,channels:3,background:'#243c31'}}).png().toBuffer()
await assert.rejects(upload('data:image/jpeg;base64,'+Buffer.alloc(150).toString('base64')),{http:400})
const url=await upload('data:image/png;base64,'+image.toString('base64'))
try{
  const p=new URL(url)
  assert.ok(p.hostname==='f841kyhtfbw9h3bp.public.blob.vercel-storage.com')
  const response=await fetch(url)
  assert.equal(response.headers.get('content-type'),'image/webp')
}finally{await del(url,{token:process.env.BLOB_READ_WRITE_TOKEN})}
console.log('Photo pipeline OK')
