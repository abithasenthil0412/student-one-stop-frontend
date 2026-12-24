import { useState } from 'react'
import { PageHeader } from '../../components/common/PageHeader'
export default function Settings(){
 const [maintenance,setMaintenance]=useState(false)
 const [saved,setSaved]=useState(false)
 return <div className="space-y-6"><PageHeader title="Platform Settings" description="Manage general platform preferences."/><section className="max-w-2xl rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5"><label className="flex items-center justify-between gap-4"><span><span className="block font-medium">Demo maintenance mode</span><span className="text-sm text-[var(--app-muted)]">Show a maintenance state in future deployment.</span></span><input type="checkbox" checked={maintenance} onChange={(event)=>setMaintenance(event.target.checked)} className="size-5 accent-[#246B54]"/></label>{saved&&<p role="status" className="mt-5 text-sm text-[var(--app-accent)]">Settings saved.</p>}<button type="button" onClick={()=>{setSaved(true);window.setTimeout(()=>setSaved(false),1800)}} className="mt-5 rounded-lg bg-[#246B54] px-4 py-2.5 text-sm font-semibold text-white">Save settings</button></section></div>
}
