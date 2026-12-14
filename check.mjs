import {randomUUID} from 'node:crypto'
import {read,write,removeCheck} from './lib/storage.js'
import {readFileSync} from 'node:fs'
console.log('SDK',JSON.parse(readFileSync('node_modules/@vercel/blob/package.json')).version)
const path='checks/'+randomUUID()+'.json'
try{
  const first=await write(path,{data:{v:1}})
  try{
    console.log('Created',first.url.includes('.private.'));const snapshot=await read(path,()=>null)
    if(snapshot.data?.v!==1||!snapshot.etag)throw Error()
    await write(path,{...snapshot,data:{v:2}})
    let conflict=false
    try{await write(path,snapshot)}catch(e){if(e.http!==409)throw e;conflict=true}
    if(!conflict)throw Error()
    console.log('Private storage CAS OK')
  }finally{await removeCheck(first.url)}
}catch(e){
  console.error('Private storage failure',e.constructor.name,e.http,!!process.env.VERCEL_OIDC_TOKEN,!!process.env.PRIVATE_STORE_ID,/token/i.test(e.message),/public/i.test(e.message))
  process.exit(1)
}
