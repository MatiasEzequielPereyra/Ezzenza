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
