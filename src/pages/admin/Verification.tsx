import { Check, X } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../../components/common/PageHeader'
export default function Verification(){
 const [items,setItems]=useState([{id:1,name:'Agni College of Technology',status:'Waiting'},{id:2,name:'Rajalakshmi Institute of Technology',status:'Waiting'}])
 return <div className="space-y-6"><PageHeader title="College Verification" description="Check submitted college information."/><div className="grid gap-4 md:grid-cols-2">{items.map((item)=><article key={item.id} className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5"><p className="font-semibold">{item.name}</p><p className="mt-2 text-sm text-[var(--app-muted)]">Status: {item.status}</p><div className="mt-5 flex gap-2"><button type="button" onClick={()=>setItems((current)=>current.map((value)=>value.id===item.id?{...value,status:'Verified'}:value))} className="inline-flex items-center gap-2 rounded-lg bg-[#246B54] px-3 py-2 text-sm text-white"><Check size={15}/> Approve</button><button type="button" onClick={()=>setItems((current)=>current.map((value)=>value.id===item.id?{...value,status:'Returned'}:value))} className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-3 py-2 text-sm"><X size={15}/> Return</button></div></article>)}</div></div>
}
