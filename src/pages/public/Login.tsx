import { Eye, EyeOff, LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FormInput } from '../../components/public/FormInput'
import logoUrl from '../../assets/images/student-one-stop-logo.png'
import { BRAND_NAME, BRAND_TAGLINE } from '../../utils/brand'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address.'
    if (password.length < 6) next.password = 'Password must be at least 6 characters.'
    setErrors(next)
    setMessage('')
    if (Object.keys(next).length) return
    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      setMessage('Demo login successful. Redirecting to your student dashboard...')
      window.setTimeout(() => navigate('/student'), 700)
    }, 650)
  }

  return (
    <section className="mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl items-center px-5 py-12 sm:px-8">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-xl border border-[var(--app-border)] bg-[var(--app-sidebar)] lg:grid-cols-[.9fr_1.1fr]">
        <aside className="relative hidden overflow-hidden border-r border-[var(--app-border)] p-10 lg:block">
          <div className="relative"><img src={logoUrl} alt={`${BRAND_NAME} logo`} className="h-24 w-36 object-contain" /><p className="mt-2 text-xs font-semibold tracking-wide text-[#D9A441]">{BRAND_TAGLINE}</p><h1 className="mt-7 text-3xl font-bold">Welcome Back</h1><p className="mt-4 leading-7 text-[var(--app-muted)]">Continue learning and planning your next step.</p><div className="mt-10 rounded-xl border border-[var(--app-border)] bg-[var(--app-card)] p-5"><p className="text-xs text-[var(--app-muted)]">Demo account</p><p className="mt-2 text-sm font-semibold">student@demo.edu / demo123</p></div></div>
        </aside>
        <div className="p-6 sm:p-10"><div className="mb-8"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--app-accent)]">Student / College / Admin</p><h2 className="mt-3 text-3xl font-bold">Sign in to {BRAND_NAME}</h2></div>
          <form onSubmit={submit} noValidate className="space-y-5">
            <FormInput label="Email address" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" error={errors.email} />
            <FormInput label="Password" name="password" type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" error={errors.password} trailing={<button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? 'Hide password' : 'Show password'} className="grid size-9 place-items-center text-[var(--app-muted)]">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>} />
            <div className="flex justify-end"><Link className="text-sm text-[var(--app-accent)] hover:underline" to="/forgot-password">Forgot password?</Link></div>
            {message && <div className="rounded-xl border border-[var(--app-accent)]/20 bg-[#246B54]/10 px-4 py-3 text-sm text-[var(--app-accent)]">{message}</div>}
            <button disabled={loading} type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#246B54] px-4 py-3.5 text-sm font-bold text-white disabled:opacity-60">{loading && <LoaderCircle className="animate-spin" size={17} />}{loading ? 'Signing in...' : 'Sign in securely'}</button>
          </form>
          <p className="mt-6 text-center text-sm text-[var(--app-muted)]">New to the platform? <Link className="font-semibold text-[var(--app-accent)]" to="/register">Create account</Link></p>
        </div>
      </div>
    </section>
  )
}
