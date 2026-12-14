import {randomUUID} from 'node:crypto'
import {read,write,removeCheck} from './lib/storage.js'
import {authorize} from './lib/auth.js'
import {initial,mutate,catalog} from './lib/model.js'
const path='checks/'+randomUUID()+'.json'
const session='checks/'+randomUUID()+'.json'
const cleanup=new Set()
let step=0
try{
  const first=await write(path,{data:initial()})
  cleanup.add(first.url)
  step=1
  const snapshot=await read(path,()=>null)
  if(snapshot.data.items.length!==26||!snapshot.etag)throw Error()
  mutate(snapshot.data,{action:'toggle',id:snapshot.data.items[0].id,revision:0})
  await write(path,snapshot)
  let conflict=false
  try{await write(path,{...snapshot,data:initial()})}catch(e){if(e.http!==409)throw e;conflict=true}
  if(!conflict||catalog((await read(path,()=>null)).data).length!==25)throw Error()
  step=2
  const store={read:(_,init)=>read(session,init),write:async(_,value)=>cleanup.add((await write(session,value)).url)}
  const key=randomUUID()
  let cookie
  const req={headers:{},method:'POST',body:{action:'login',key}}
  const run=()=>authorize(req,{setHeader:(_,v)=>{cookie=v}},store,key)
  await run()
  step=3
  req.headers.cookie=cookie.split(';')[0]
  req.body={action:'save'}
  if(await run()!=='active')throw Error()
  step=4
  req.body.action='logout'
  await run()
  let revoked=false
  try{await run()}catch(e){revoked=e.http===401}
  if(!revoked)throw Error()
  console.log('Private storage CAS and session lifecycle OK')
}catch(e){
  console.error('Private storage failure',step,e.constructor.name,e.http)
  process.exitCode=1
}finally{
  for(const url of cleanup)await removeCheck(url)
}

import sharp from 'sharp'
import {upload} from './lib/storage.js'

import {del} from '@vercel/blob'
import assert from 'node:assert/strict'
if(!process.exitCode&&process.env.VERCEL_ENV==='production'){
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
