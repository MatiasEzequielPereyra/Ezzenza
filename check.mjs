import { put, get, del } from '@vercel/blob';
import { randomUUID } from 'node:crypto';
const path = 'checks/'+randomUUID()+'.json';
const opts = {access:'private',addRandomSuffix:false};
try {
  console.log("Private put"); const first = await put(path,'{}',opts);
  try {
    console.log("Private get",!!first.etag); const read = await get(path,{access:'private',useCache:false});
    console.log("Read",read?.statusCode,!!read?.blob.etag); if(!read?.blob.etag || await new Response(read.stream).text()!=='{}') throw Error();
    await put(path,'{"ok":true}',{...opts,allowOverwrite:true,ifMatch:read.blob.etag});
    console.log('Private storage and conditional write OK');
  } finally { await del(first.url); }
} catch(e) {
  console.error('Private storage check failed',e.constructor.name, /public/i.test(e.message), /token/i.test(e.message), /private/i.test(e.message));
  process.exit(1);
}
