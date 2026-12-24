import { useState } from 'react'
import { PageHeader } from '../../components/common/PageHeader'
export default function AIManagement(){
 const [enabled,setEnabled]=useState(true)
 const [language,setLanguage]=useState('English')
 return <div className="space-y-6"><PageHeader title="Career Help Tools" description="Manage demo career help settings. No external service is connected."/><section className="max-w-2xl rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5"><label className="flex items-center justify-between gap-4"><span><span className="block font-medium">Demo counsellor</span><span className="text-sm text-[var(--app-muted)]">Allow local sample replies in the student chat.</span></span><input type="checkbox" checked={enabled} onChange={(event)=>setEnabled(event.target.checked)} className="size-5 accent-[#246B54]"/></label><label className="mt-5 block border-t border-[var(--app-border)] pt-5 text-sm"><span className="mb-2 block">Default language</span><select value={language} onChange={(event)=>setLanguage(event.target.value)} className="h-11 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3"><option>English</option><option>Tamil</option></select></label><p className="mt-5 text-sm text-[var(--app-muted)]">Status: {enabled?'Demo help is on':'Demo help is off'}</p></section></div>
}
