import { ArrowLeft, CheckCircle2, LoaderCircle, Mail } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { FormInput } from '../../components/public/FormInput'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) { setError('Enter a valid email address.'); return }
    setError(''); setLoading(true)
    window.setTimeout(() => { setLoading(false); setSent(true) }, 650)
  }

  return (
    <section className="mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl items-center px-5 py-12 sm:px-8">
      <div className="mx-auto w-full max-w-md rounded-xl border border-[var(--app-border)] bg-[var(--app-sidebar)] p-6 sm:p-8">
        {sent ? <div className="text-center"><span className="mx-auto grid size-14 place-items-center rounded-xl bg-[#246B54]/10 text-[var(--app-accent)]"><CheckCircle2 size={28} /></span><h1 className="mt-5 text-3xl font-bold">Check your inbox</h1><p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">This is a demo confirmation. No real email was sent to <strong className="text-[var(--app-text)]">{email}</strong>.</p><Link className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#246B54] px-5 py-3 text-sm font-bold text-white" to="/login"><ArrowLeft size={16} /> Back to login</Link></div> : <>
          <span className="grid size-12 place-items-center rounded-lg bg-[#DCEAE2] text-[#246B54]"><Mail size={22} /></span><h1 className="mt-5 text-3xl font-bold">Reset your password</h1><p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">Enter your registered email address and we’ll show a demo confirmation state.</p>
          <form onSubmit={submit} noValidate className="mt-7 space-y-5"><FormInput label="Email address" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" error={error} /><button disabled={loading} type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#246B54] px-4 py-3.5 text-sm font-bold text-white disabled:opacity-60">{loading && <LoaderCircle className="animate-spin" size={17} />}{loading ? 'Processing...' : 'Send reset link'}</button></form>
          <Link className="mt-6 flex items-center justify-center gap-2 text-sm text-[var(--app-muted)] hover:text-[var(--app-text)]" to="/login"><ArrowLeft size={15} /> Back to login</Link>
        </>}
      </div>
    </section>
  )
}
