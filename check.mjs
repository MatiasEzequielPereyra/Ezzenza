import {randomUUID} from 'node:crypto'
import {read,write,removeCheck} from './lib/storage.js'
import {authorize} from './lib/auth.js'
import {initial,mutate,catalog} from './lib/model.js'
const path='checks/'+randomUUID()+'.json'
const session='checks/'+randomUUID()+'.json'
const cleanup=new Set()
try{
  const first=await write(path,{data:initial()})
  cleanup.add(first.url)
  const snapshot=await read(path,()=>null)
  if(snapshot.data.items.length!==26||!snapshot.etag)throw Error()
  console.log('Read catalog',first.etag===snapshot.etag,first.etag.replaceAll('"','')===snapshot.etag.replaceAll('"',''))
  mutate(snapshot.data,{action:'toggle',id:snapshot.data.items[0].id,revision:0})
  await write(path,snapshot)
  let conflict=false
  try{await write(path,{...snapshot,data:initial()})}catch(e){if(e.http!==409)throw e;conflict=true}
  if(!conflict||catalog((await read(path,()=>null)).data).length!==25)throw Error()
  console.log('Catalog CAS OK')
  const store={read:(_,init)=>read(session,init),write:async(_,value)=>cleanup.add((await write(session,value)).url)}
  const key=randomUUID()
  let cookie
  const req={headers:{},method:'POST',body:{action:'login',key}}
  const run=()=>authorize(req,{setHeader:(_,v)=>{cookie=v}},store,key)
  await run()
  console.log('Test session created')
  req.headers.cookie=cookie.split(';')[0]
  req.body={action:'save'}
  if(await run()!=='active')throw Error()
  req.body.action='logout'
  await run()
  let revoked=false
  try{await run()}catch(e){revoked=e.http===401}
  if(!revoked)throw Error()
  console.log('Private storage CAS and session lifecycle OK')
}catch(e){
  console.error('Private storage failure',e.constructor.name,e.http)
  process.exitCode=1
}finally{
  for(const url of cleanup)await removeCheck(url)
}
