export const sizes=['2','5','10','full']
export const ml=(p,s)=>s==='full'?p.volume:Number(s)
export const price=(p,s)=>p.promos?.[s]??Math.round(p.prices[s]*(100-p.discount))/100
export const can=(p,s)=>!p.soon && p.available && p.enabled.includes(s) && price(p,s)>0 && ml(p,s)>0 && (p.demo || p.stock>=ml(p,s))
export function costs(p){
  const rate=p.currency==='ARS'?1:p.rate
  if(!rate||p.purchase==null||!p.volume)return null
  const total=p.purchase*rate+p.shipping+p.duty+p.other
  const usable=p.volume*(1-p.loss/100)
  const unit=total/usable
  return {total,usable,unit,rows:sizes.map(s=>{
    const pack=p.pack+(p.labels||0)+(s==='full'?0:(p.sprays?.[s]??p.spray))
    const cost=(s==='full'?total:unit*ml(p,s))+pack
    const sale=price(p,s)
    return {s,cost,suggested:Math.ceil(cost/(1-p.margin/100)/(1-p.discount/100)),
      markup:cost?100*(sale-cost)/cost:null,profit:sale-cost,margin:sale?100*(sale-cost)/sale:null,
      even:sale>pack?Math.ceil(total/(sale-pack)):null}
  })}
}
export function scaled(p,pct){
  const scale=obj=>Object.fromEntries(Object.entries(obj||{}).map(([k,x])=>[k,x==null?null:Math.round(x*(100+pct))/100]))
  return {prices:scale(p.prices),promos:scale(p.promos)}
}
export function totals(items){
  const real=items.filter(p=>!p.demo)
  let capital=0,value=0,packing=0,unknown=0
  for(const p of real){
    if(p.stock==null || (p.stock && p.basis==null)){unknown++;continue}
    capital+=p.basis||0
    const s=['5','2','10','full'].find(s=>can(p,s))
    if(!s)continue
    const qty=Math.floor(p.stock/ml(p,s))
    value+=qty*price(p,s)
    packing+=qty*(p.pack+(p.labels||0)+(s==='full'?0:(p.sprays?.[s]??p.spray)))
  }
  return {capital,value,profit:value-packing-capital,unknown,real:real.length}
}
