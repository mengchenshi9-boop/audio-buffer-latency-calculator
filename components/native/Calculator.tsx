'use client'
import {useEffect,useState} from 'react'
import {ToolFrame} from '../Layout'
import {initial,calculate,Settings} from '../../lib/buffer'
const labels={rate:'Sample rate (Hz)',incoming:'Input buffer (samples)',outgoing:'Output buffer (samples)',extra:'Overhead (ms)',target:'Time to convert (ms)'}
export function Calculator(){
 const [s,set]=useState(initial),[active,show]=useState(false)
 const {errors,result}=calculate(s)
 const valid=active&&!!result
 useEffect(()=>{if(valid){const t=setTimeout(()=>{void fetch('/api/calculation',{method:'POST',keepalive:true}).catch(()=>{})},400);return ()=>clearTimeout(t)}},[valid,s])
 return <div data-state={!active?"idle":valid?"success":"error"} data-tool="buffer-time" data-capability="buffer-time" data-operation="buffer-time"><ToolFrame id="tool" label="Audio Buffer Latency Calculator" input={<form onSubmit={e=>{e.preventDefault();show(true)}}>
 {(Object.keys(labels) as (keyof Settings)[]).map(k=><label key={k} className="ss-field">{labels[k]}{(k==='target'||k==='extra')?' · optional':''}<input name={k} data-input={k} data-tool-input={k} type="text" inputMode="decimal" value={s[k]} onChange={e=>{set({...s,[k]:e.target.value});show(true)}} aria-invalid={!!errors[k]}/>{errors[k]&&<strong role="alert">Enter {k==='rate'?'a positive rate':k==='incoming'||k==='outgoing'?'a positive whole sample count':'zero or a positive time'} (up to 30 characters).</strong>}</label>)}
 <button className="ss-primary" data-jtbd-action="buffer-time" data-tool-run="buffer-time" type="submit" disabled={!result}>{valid?'Calculated':'Calculate latency'}</button></form>} result={<div data-tool-output="buffer-time" data-tool-result="buffer-time" data-result="buffer-time" aria-live="polite"><h2>Estimated round trip</h2>{active&&result?<><strong>≈ {result.times[3]} ms</strong>{['Input','Output','Overhead'].map((name,i)=><p key={name}>{name}: {result.times[i]} ms</p>)}<p>Exact: ({s.incoming} × 1000 + {s.outgoing} × 1000) ÷ {s.rate} + {s.extra||'0'} ms</p><p>Rounded to hundredths after adding.</p>{result.samples!==null&&<p>{s.target} × {s.rate} ÷ 1000 = {result.samples} samples</p>}</>:<p data-state="empty">{active?'Correct the marked fields to see latency.':'Edit a value or calculate with these settings.'}</p>}</div>}/></div>
}
