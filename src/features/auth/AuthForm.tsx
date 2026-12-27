import { useState, type FormEvent } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { supabase, marketingUrl } from '../../lib/supabase'
import { useAuth } from './AuthProvider'

export function AuthForm({ mode }: { mode: 'login' | 'signup' }) {
  const { user, setDemo } = useAuth(), [q] = useSearchParams()
  const [msg, setMsg] = useState(''), [busy, setBusy] = useState(false)
  const next = q.get('next') ?? '/dashboard'
  // Only in-app paths or the marketing origin, to prevent open redirects.
  let external = ''
  try { if (new URL(next).origin === new URL(marketingUrl).origin) external = next } catch { /* in-app path */ }
  if (user && external) { window.location.replace(external); return null }
  if (user) return <Navigate to={next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard'} replace />

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget), email = String(f.get('email')), password = String(f.get('password'))
    if (!supabase) return setDemo({ id: 'demo', email })
    setBusy(true); setMsg('')
    const r = mode === 'login'
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + import.meta.env.BASE_URL } })
    setBusy(false)
    if (r.error) setMsg(r.error.message)
    else if (!r.data.session) setMsg('Check your email to confirm your account.')
  }
  return (
    <form onSubmit={submit} className="mx-auto grid max-w-sm gap-4">
      <h1>{mode === 'login' ? 'Log in' : 'Create account'}</h1>
      {!supabase && <p>Demo sign-in: nothing is checked. Don’t enter a real password.</p>}
      <label>Email<input className="input" name="email" type="email" required /></label>
      <label>Password<input className="input" name="password" type="password" minLength={8} required /></label>
      <button className="btn" disabled={busy}>{mode === 'login' ? 'Log in' : 'Create account'}</button>
      <p role="status">{msg}</p>
      <Link className="link" to={mode === 'login' ? '/signup' : '/login'}>{mode === 'login' ? 'New here? Create an account' : 'Have an account? Log in'}</Link>
      <a className="link" href={marketingUrl}>Back to safarive.com</a>
    </form>
  )
}
