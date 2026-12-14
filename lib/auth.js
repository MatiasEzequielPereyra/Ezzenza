import {createHmac,randomBytes,timingSafeEqual} from 'node:crypto'
import {requireOk} from './model.js'
const file='atelier/access.json'
const cookie='__Host-ezzenza'
export async function authorize(req,res,store,key){
  const b=req.body||{}
  const now=Date.now()
  const login=req.method==='POST'&&b.action==='login'
  const sid=req.headers.cookie?.match(/(?:^|; *)__Host-ezzenza=([a-f0-9]{64})(?:;|$)/)?.[1]
  requireOk(login||sid,'Ingresá tu clave',401)
  requireOk(key,'Acceso deshabilitado',503)
  const digest=value=>createHmac('sha256',key).update(value).digest()
  const record=await store.read(file,()=>({sessions:[],attempts:[]}))
  const a=record.data
  a.sessions=a.sessions.filter(x=>x.until>now)
  a.attempts=a.attempts.filter(x=>x.at>now-900000)
  const set=value=>res.setHeader('Set-Cookie',cookie+'='+value+'; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age='+(value?28800:0))
  if(login){
    const ip=digest('ip:'+req.headers['x-vercel-forwarded-for']).toString('hex')
    requireOk(a.attempts.length<30&&a.attempts.filter(x=>x.ip===ip).length<6,'Demasiados intentos. Esperá 15 minutos.',429)
    const valid=typeof b.key==='string'&&b.key.length<=1024&&timingSafeEqual(digest('key:'+key),digest('key:'+b.key))
    if(!valid){
      a.attempts.push({ip,at:now})
      await store.write(file,record)
      requireOk(false,'Clave incorrecta',401)
    }
    const raw=randomBytes(32).toString('hex')
    a.sessions=a.sessions.slice(-7)
    a.sessions.push({id:digest(raw).toString('hex'),until:now+28800000})
    a.attempts=a.attempts.filter(x=>x.ip!==ip)
    await store.write(file,record)
    set(raw)
    return 'login'
  }
  const id=digest(sid).toString('hex')
  requireOk(a.sessions.some(s=>s.id===id),'Sesión vencida',401)
  if(req.method==='POST'&&b.action==='logout'){
    a.sessions=a.sessions.filter(s=>s.id!==id)
    await store.write(file,record)
    set('')
    return 'logout'
  }
  return 'active'
}
