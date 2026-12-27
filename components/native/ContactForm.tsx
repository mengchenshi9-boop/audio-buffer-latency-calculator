'use client'
import {useState} from 'react'
export function ContactForm(){
 const [email,E]=useState(''),[message,M]=useState(''),[status,S]=useState('')
 const busy=status==='Sending…'
 return <form data-shipsite-contact="" onSubmit={async e=>{e.preventDefault();S('Sending…');try{const r=await fetch('/api/_site/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,message,path:'/contact/'})});const receipt=await r.json();if(!r.ok||receipt.ok!==true||receipt.stored!==true)throw Error();S('Message saved.');E('');M('')}catch{S('Could not save your message. Check your email and try again later.')}}}>
 <label className="ss-field">Reply email<input type="email" name="email" required disabled={busy} value={email} onChange={e=>{E(e.target.value);S('')}}/></label>
 <label className="ss-field">Message<textarea name="message" required disabled={busy} maxLength={5000} value={message} onChange={e=>{M(e.target.value);S('')}}/></label>
 <p>Your email and message are kept until your request is resolved. <a href="/privacy/">Privacy policy</a></p>
 <button type="submit" disabled={busy||!email.trim()||!message.trim()}>{busy?status:status==='Message saved.'?'Sent':'Send message'}</button><p data-shipsite-status="" role="status" aria-live="polite">{status}</p></form>
}
