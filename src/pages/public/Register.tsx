import { Building2, Eye, EyeOff, GraduationCap, LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FormInput } from '../../components/public/FormInput'
import logoUrl from '../../assets/images/student-one-stop-logo.png'
import { BRAND_NAME } from '../../utils/brand'

export default function Register() {
  const { role: routeRole } = useParams()
  const [role, setRole] = useState<'student' | 'college'>(routeRole === 'college' ? 'college' : 'student')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({ name: '', email: '', phone: '', location: '', website: '', password: '', confirmPassword: '' })
  const navigate = useNavigate()
  const update = (name: string, value: string) => setForm((v) => ({ ...v, [name]: value }))

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (form.name.trim().length < 2) next.name = role === 'student' ? 'Enter your full name.' : 'Enter the college name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!/^\+?[0-9]{10,15}$/.test(form.phone)) next.phone = 'Enter a valid 10–15 digit phone number.'
    if (role === 'college' && form.location.trim().length < 2) next.location = 'Enter the college location.'
    if (form.password.length < 8) next.password = 'Password must be at least 8 characters.'
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.'
    setErrors(next)
    setSuccess('')
    if (Object.keys(next).length) return
    setLoading(true)
    window.setTimeout(() => { setLoading(false); setSuccess('Demo registration completed successfully.'); window.setTimeout(() => navigate('/login'), 900) }, 700)
  }

  return (
    <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
      <div className="overflow-hidden rounded-xl border border-[var(--app-border)] bg-[var(--app-sidebar)]">
        <div className="border-b border-[var(--app-border)] p-5 sm:p-7"><div className="flex items-center gap-3"><img src={logoUrl} alt={`${BRAND_NAME} logo`} className="h-14 w-20 object-contain" /><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--app-accent)]">Create Your Account</p><h1 className="mt-1 text-3xl font-bold">{role === 'student' ? 'Student Registration' : 'College Registration'}</h1></div></div><div className="mt-6 grid max-w-md grid-cols-2 gap-2 rounded-xl bg-[var(--app-bg)] p-1.5"><button type="button" onClick={() => setRole('student')} className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold ${role === 'student' ? 'bg-[var(--app-card)] text-[var(--app-accent)]' : 'text-[var(--app-muted)]'}`}><GraduationCap size={16} /> Student</button><button type="button" onClick={() => setRole('college')} className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold ${role === 'college' ? 'bg-[var(--app-card)] text-[var(--app-accent)]' : 'text-[var(--app-muted)]'}`}><Building2 size={16} /> College</button></div></div>
        <form onSubmit={submit} noValidate className="grid gap-5 p-5 sm:grid-cols-2 sm:p-8">
          <FormInput label={role === 'student' ? 'Full name' : 'College name'} name="name" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder={role === 'student' ? 'Enter full name' : 'Enter college name'} error={errors.name} />
          <FormInput label="Email address" name="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" error={errors.email} />
          <FormInput label="Phone" name="phone" type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+91 98765 43210" error={errors.phone} />
          {role === 'college' ? <><FormInput label="Location" name="location" value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="City, State" error={errors.location} /><FormInput label="Website" name="website" type="url" value={form.website} onChange={(e) => update('website', e.target.value)} placeholder="https://college.example" hint="Optional" /></> : null}
          <FormInput label="Password" name="password" type={show ? 'text' : 'password'} value={form.password} onChange={(e) => update('password', e.target.value)} placeholder="Minimum 8 characters" error={errors.password} trailing={<button type="button" onClick={() => setShow((v) => !v)} aria-label="Toggle password" className="grid size-9 place-items-center text-[var(--app-muted)]">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>} />
          <FormInput label="Confirm password" name="confirmPassword" type={show ? 'text' : 'password'} value={form.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)} placeholder="Re-enter password" error={errors.confirmPassword} />
          {success && <div className="sm:col-span-2 rounded-xl border border-[var(--app-accent)]/20 bg-[#246B54]/10 px-4 py-3 text-sm text-[var(--app-accent)]">{success}</div>}
          <div className="sm:col-span-2"><button disabled={loading} type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#246B54] px-4 py-3.5 text-sm font-bold text-white disabled:opacity-60">{loading && <LoaderCircle className="animate-spin" size={17} />}{loading ? 'Creating account...' : 'Create demo account'}</button><p className="mt-5 text-center text-sm text-[var(--app-muted)]">Already registered? <Link className="font-semibold text-[var(--app-accent)]" to="/login">Sign in</Link></p></div>
        </form>
      </div>
    </section>
  )
}
