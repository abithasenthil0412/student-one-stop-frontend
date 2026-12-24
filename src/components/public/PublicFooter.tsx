import { Link } from 'react-router-dom'
import logoUrl from '../../assets/images/student-one-stop-logo.png'
import { BRAND_NAME, BRAND_TAGLINE } from '../../utils/brand'

export function PublicFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#123C32] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <img src={logoUrl} alt="" className="h-12 w-16 object-contain" />
            <div><span className="font-bold">{BRAND_NAME}</span><p className="mt-1 text-xs text-[#D9A441]">{BRAND_TAGLINE}</p></div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[#DCEAE2]">Simple tools to find careers and colleges that fit your goals.</p>
        </div>
        <div>
          <p className="text-sm font-semibold">Platform</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[#DCEAE2]">
            <Link className="hover:text-[var(--app-accent)]" to="/features">Features</Link>
            <Link className="hover:text-[var(--app-accent)]" to="/explore-colleges">Find colleges</Link>
            <Link className="hover:text-[var(--app-accent)]" to="/about">About us</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold">Access</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[#DCEAE2]">
            <Link className="hover:text-[var(--app-accent)]" to="/login">Sign in</Link>
            <Link className="hover:text-[var(--app-accent)]" to="/register">Create account</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold">Contact</p>
          <div className="mt-4 space-y-3 text-sm text-[#DCEAE2]">
            <p>support@eduplatform.example</p>
            <p>Demo support centre</p>
            <p>Response hours: 9 AM–6 PM</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-[#DCEAE2]">© 2026 {BRAND_NAME}. Demo experience for product preview.</div>
    </footer>
  )
}
