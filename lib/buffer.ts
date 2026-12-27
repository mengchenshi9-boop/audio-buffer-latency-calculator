import Decimal from 'decimal.js'
const D=Decimal.clone({precision:140})
export const initial={rate:'48000',incoming:'128',outgoing:'128',extra:'0',target:''}
export type Settings=typeof initial
export function calculate(s:Settings){
 const errors:Partial<Record<keyof Settings,'positive'|'whole'|'nonnegative'>>={}
 for(const key of Object.keys(s) as (keyof Settings)[]){
 const v=s[key], count=key==='incoming'||key==='outgoing', optional=key==='target'||key==='extra'
 if(optional&&!v)continue
 if(!/^(?:\d+\.?\d*|\.\d+)$/.test(v)||v.length>30||(!optional&&+v===0)||count&&!new D(v).isInteger())errors[key]=count?'whole':optional?'nonnegative':'positive'
 }
 if(Object.keys(errors).length)return {errors}
 const rate=new D(s.rate),a=new D(s.incoming).times(1000),b=new D(s.outgoing).times(1000),c=new D(s.extra||0).times(rate),total=a.add(b).add(c)
 const times=[a,b,c,total].map(n=>n.div(rate).toFixed(2))
 return {errors,result:{times,segments:[a,b,c].map(n=>n.div(total).times(100).toNumber()),samples:s.target?rate.times(s.target).div(1000).toFixed():null}}
}
