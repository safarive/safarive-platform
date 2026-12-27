import { useCallback, useState, type FormEvent } from 'react'
import { useAuth } from '../features/auth/AuthProvider'
import { getName, saveName } from '../services/data'
import { useLoad } from '../hooks/useLoad'
import { supabase } from '../lib/supabase'

export function Profile() {
  const user = useAuth().user!, [msg, setMsg] = useState('')
  const name = useLoad(useCallback(() => getName(user.id), [user.id]), '')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    try { await saveName(user.id, String(new FormData(e.currentTarget).get('name'))); setMsg('Profile saved') }
    catch (x) { setMsg((x as Error).message) }
  }
  return <>
    <h1>Profile</h1>
    <p className="mb-4">{user.email}</p>
    {!name.loading && !name.error && <form onSubmit={submit} className="flex max-w-lg gap-2">
      <input className="input" name="name" aria-label="Full name" placeholder="Full name" defaultValue={name.data} />
      <button className="btn">Save profile</button>
    </form>}
    <p role="status">{msg || name.error}</p>
  </>
}

export function Settings() {
  const [msg, setMsg] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!supabase) return setMsg('Passwords can’t be changed in demo mode.')
    const { error } = await supabase.auth.updateUser({ password: String(new FormData(form).get('password')) })
    if (!error) form.reset()
    setMsg(error ? error.message : 'Password changed')
  }
  return <form onSubmit={submit} className="grid max-w-sm gap-3">
    <h1>Settings</h1>
    <label>New password<input className="input" type="password" name="password" minLength={8} required autoComplete="new-password" /></label>
    <button className="btn">Change password</button>
    <p role="status">{msg}</p>
  </form>
}

export function Plans() {
  return <>
    <h1>Plans</h1>
    <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
      <section className="border-t-4 border-forest bg-white p-4"><h2>Free</h2><p>Destinations, itineraries, budgets and group trip discovery.</p></section>
      <section className="border-t-4 border-sand bg-white p-4"><h2>Premium</h2><p>Coming later. There is nothing to buy yet.</p></section>
    </div>
  </>
}
