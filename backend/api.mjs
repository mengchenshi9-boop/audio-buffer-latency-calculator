const limits = new Map()
export async function api(request,env){
 const route=new URL(request.url).pathname
 const fail=status=>Response.json({ok:false},{status})
 const contact=route==='/api/_site/contact'
 const event=route==="/api/_site/events"
 if(!contact && !event && route!=='/api/calculation')return fail(404)
 if(request.method!=='POST')return fail(405)
 const origin=request.headers.get('origin')
 if(origin&&origin!==new URL(request.url).origin)return fail(403)
 const key=route+(request.headers.get('x-shipsite-qa-visit')||request.headers.get('cf-connecting-ip'))
 const now=Date.now()
 const bucket=limits.get(key)
 if(!bucket||bucket.until<now){
 if(limits.size>=10000)limits.delete(limits.keys().next().value)
 limits.set(key,{until:now+60000,count:1})
 }else if(++bucket.count>(contact?5:120))return fail(429)
 try{
 if(event){
 const data=await request.json().catch(()=>null)
 if(typeof data?.name!=='string'||!/^[a-z][a-z0-9_]{1,39}$/.test(data.name))return fail(400)
 const props={}
 for(const [key,value] of Object.entries(data.props||{})){
 if(/^(utm_source|utm_medium|utm_campaign|utm_content|placement|format|tool|duration|operation)$/.test(key)&&/^[a-z0-9_.-]{1,64}$/i.test(String(value)))props[key]=String(value)
 }
 if(data.props?.probe||request.headers.has('x-shipsite-qa-visit')||request.headers.get('x-shipsite-probe')==='1')props.probe=1
 const path=String(data.path||'/').split(/[?#]/)[0]
 const id='evt_'+crypto.randomUUID().replaceAll('-','').slice(0,16)
 await env.DB.prepare('INSERT INTO shipsite_events(id,name,path,props,occurred_at,sid) VALUES(?,?,?,?,?,?)').bind(id,data.name,/^\/(?:[a-z-]+\/)?$/.test(path)?path:'/',JSON.stringify(props),new Date().toISOString(),'').run()
 return Response.json({ok:true,id})
 }
 if(!contact){await env.DB.prepare('INSERT INTO calculations DEFAULT VALUES').run();return Response.json({ok:true})}
 const data=await request.json().catch(()=>null)
 if(!data||typeof data.email!=='string'||typeof data.message!=='string')return fail(400)
 const email=data.email.trim(),message=data.message.trim(),name=String(data.name||'').slice(0,120)
 if(!/^\S+@\S+\.\S+$/.test(email)||email.length>254||!message||message.length>5000)return fail(400)
 const id='msg_'+crypto.randomUUID().replaceAll('-','').slice(0,16)
 const path=typeof data.path==='string'&&data.path.startsWith('/')?data.path.slice(0,250):'/contact/'
 if(!env.DB)return Response.json({ok:false,stored:false},{status:503})
 const receipt=await env.DB.prepare('INSERT INTO shipsite_contact_messages (id,path,payload,created_at) VALUES (?,?,?,?)').bind(id,path,JSON.stringify({name,email,message}),new Date().toISOString()).run()
 if(!receipt.success||receipt.meta?.changes!==1)return Response.json({ok:false,stored:false},{status:503})
 return Response.json({ok:true,stored:true,id})
 }catch{return fail(503)}
}
