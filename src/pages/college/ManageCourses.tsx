import { Edit3, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../../components/common/PageHeader'
import { Modal } from '../../components/ui/Modal'

type Course = { id: number; name: string; department: string; duration: string; seats: number }

export default function ManageCourses() {
  const [courses,setCourses] = useState<Course[]>([
    {id:1,name:'B.Tech Computer Science',department:'Engineering',duration:'4 years',seats:120},
    {id:2,name:'B.Tech Artificial Intelligence',department:'Engineering',duration:'4 years',seats:60},
  ])
  const [open,setOpen] = useState(false)
  const [editing,setEditing] = useState<Course | null>(null)
  const [form,setForm] = useState({name:'',department:'',duration:'',seats:'60'})
  const startAdd=()=>{setEditing(null);setForm({name:'',department:'',duration:'',seats:'60'});setOpen(true)}
  const startEdit=(course:Course)=>{setEditing(course);setForm({name:course.name,department:course.department,duration:course.duration,seats:String(course.seats)});setOpen(true)}
  const save=()=>{if(!form.name.trim())return;if(editing)setCourses((current)=>current.map((item)=>item.id===editing.id?{...editing,name:form.name,department:form.department,duration:form.duration,seats:Number(form.seats)}:item));else setCourses((current)=>[...current,{id:Date.now(),name:form.name,department:form.department,duration:form.duration,seats:Number(form.seats)}]);setOpen(false)}
  return (
    <div className="space-y-6">
      <PageHeader title="Manage Courses" description="Add and update the courses offered by your college." action={<button type="button" onClick={startAdd} className="inline-flex items-center gap-2 rounded-lg bg-[#246B54] px-4 py-2.5 text-sm font-semibold text-white"><Plus size={16}/> Add course</button>} />
      <div className="overflow-x-auto rounded-xl border border-[var(--app-border)] bg-[var(--app-card)]"><table className="w-full min-w-[680px] text-left text-sm"><thead className="border-b border-[var(--app-border)] text-xs text-[var(--app-muted)]"><tr><th className="px-5 py-4">Course</th><th className="px-5 py-4">Department</th><th className="px-5 py-4">Duration</th><th className="px-5 py-4">Seats</th><th className="px-5 py-4">Actions</th></tr></thead><tbody>{courses.map((course)=><tr key={course.id} className="border-b border-[var(--app-border)] last:border-0"><td className="px-5 py-4 font-medium">{course.name}</td><td className="px-5 py-4 text-[var(--app-muted)]">{course.department}</td><td className="px-5 py-4">{course.duration}</td><td className="px-5 py-4">{course.seats}</td><td className="px-5 py-4"><div className="flex gap-1"><button type="button" aria-label={`Edit ${course.name}`} onClick={()=>startEdit(course)} className="rounded-lg p-2 text-[var(--app-muted)] hover:text-[var(--app-accent)]"><Edit3 size={16}/></button><button type="button" aria-label={`Delete ${course.name}`} onClick={()=>{if(window.confirm(`Delete ${course.name}?`))setCourses((current)=>current.filter((item)=>item.id!==course.id))}} className="rounded-lg p-2 text-[var(--app-muted)] hover:text-rose-500"><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>
      <Modal open={open} title={editing?'Edit course':'Add course'} onClose={()=>setOpen(false)}><div className="grid gap-4"><label className="text-sm"><span className="mb-2 block">Course name</span><input value={form.name} onChange={(event)=>setForm((current)=>({...current,name:event.target.value}))} className="h-11 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3"/></label><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm"><span className="mb-2 block">Department</span><input value={form.department} onChange={(event)=>setForm((current)=>({...current,department:event.target.value}))} className="h-11 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3"/></label><label className="text-sm"><span className="mb-2 block">Duration</span><input value={form.duration} onChange={(event)=>setForm((current)=>({...current,duration:event.target.value}))} className="h-11 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3"/></label></div><label className="text-sm"><span className="mb-2 block">Available seats</span><input type="number" min="1" value={form.seats} onChange={(event)=>setForm((current)=>({...current,seats:event.target.value}))} className="h-11 w-full rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3"/></label><div className="flex justify-end gap-2"><button type="button" onClick={()=>setOpen(false)} className="rounded-lg border border-[var(--app-border)] px-4 py-2 text-sm">Cancel</button><button type="button" onClick={save} className="rounded-lg bg-[#246B54] px-4 py-2 text-sm font-semibold text-white">Save course</button></div></div></Modal>
    </div>
  )
}
