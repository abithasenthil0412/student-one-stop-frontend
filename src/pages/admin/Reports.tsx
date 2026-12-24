import { Download } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../../components/common/PageHeader'
export default function Reports(){
 const [period,setPeriod]=useState('This month')
 return <div className="space-y-6"><PageHeader title="View Reports" description="Review simple platform activity reports."/><label className="text-sm"><span className="mb-2 block">Reporting period</span><select value={period} onChange={(event)=>setPeriod(event.target.value)} className="h-11 rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3"><option>This month</option><option>Last month</option><option>This year</option></select></label><div className="grid gap-4 sm:grid-cols-3">{['Students','Colleges','Applications'].map((title,index)=><article key={title} className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5"><p className="text-sm text-[var(--app-muted)]">{title}</p><p className="mt-3 text-3xl font-semibold">{[12480,248,1840][index].toLocaleString()}</p></article>)}</div><button type="button" onClick={()=>window.alert(`Demo report prepared for ${period}.`)} className="inline-flex items-center gap-2 rounded-lg bg-[#246B54] px-4 py-2.5 text-sm font-semibold text-white"><Download size={16}/> Download report</button></div>
}
