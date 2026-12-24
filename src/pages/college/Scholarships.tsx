import { Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../../components/common/PageHeader'

export default function Scholarships() {
  const [items,setItems]=useState(['Merit Scholarship','Need-based Tuition Aid'])
  const [name,setName]=useState('')
  const add=()=>{ const clean=name.trim(); if(clean){ setItems((current)=>[...current,clean]); setName('') } }
  return <div className="space-y-6"><PageHeader title="Scholarships" description="Manage the scholarship options shown on your profile."/><section className="max-w-2xl rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5"><div className="flex gap-2"><input value={name} onChange={(event)=>setName(event.target.value)} placeholder="Scholarship name" className="h-11 min-w-0 flex-1 rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3 text-sm"/><button type="button" onClick={add} className="grid size-11 place-items-center rounded-lg bg-[#246B54] text-white"><Plus size={18}/></button></div><div className="mt-5 space-y-2">{items.map((item)=><div key={item} className="flex items-center justify-between rounded-lg border border-[var(--app-border)] px-3 py-3 text-sm"><span>{item}</span><button type="button" aria-label={`Delete ${item}`} onClick={()=>setItems((current)=>current.filter((value)=>value!==item))} className="text-[var(--app-muted)] hover:text-rose-500"><Trash2 size={16}/></button></div>)}</div></section></div>
}
