import { Check, X } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../../components/common/PageHeader'
export default function StudentVerification(){
 const [students,setStudents]=useState([{id:1,name:'Aarav Mehta',documents:'Marksheets, ID',status:'Waiting'},{id:2,name:'Nisha Rao',documents:'Marksheets',status:'Waiting'}])
 const update=(id:number,status:string)=>setStudents((current)=>current.map((item)=>item.id===id?{...item,status}:item))
 return <div className="space-y-6"><PageHeader title="Check Student Details" description="Approve or return student documents."/><div className="grid gap-4 md:grid-cols-2">{students.map((student)=><article key={student.id} className="rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5"><p className="font-semibold">{student.name}</p><p className="mt-2 text-sm text-[var(--app-muted)]">Documents: {student.documents}</p><p className="mt-3 text-xs text-[var(--app-accent)]">{student.status}</p><div className="mt-5 flex gap-2"><button type="button" onClick={()=>update(student.id,'Checked')} className="inline-flex items-center gap-2 rounded-lg bg-[#246B54] px-3 py-2 text-sm text-white"><Check size={15}/> Approve</button><button type="button" onClick={()=>update(student.id,'Needs correction')} className="inline-flex items-center gap-2 rounded-lg border border-[var(--app-border)] px-3 py-2 text-sm"><X size={15}/> Return</button></div></article>)}</div></div>
}
