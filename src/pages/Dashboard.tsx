import { useCallback, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getName, listPlans, listSaved, places, saveName, savePlan } from '../services/data'
import { useAuth } from '../features/auth/AuthProvider'
import { useLoad } from '../hooks/useLoad'
import type { Plan } from '../types'

export function Dashboard() {
  const user = useAuth().user!, go = useNavigate(), [msg, setMsg] = useState('')
  const plans = useLoad(listPlans, [] as Plan[]), saved = useLoad(listSaved, [] as string[])
  const name = useLoad(useCallback(() => getName(user.id), [user.id]), '')
  async function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const plan: Plan = { id: crypto.randomUUID(), title: String(new FormData(e.currentTarget).get('title')), start_date: null, budget: 0, days: [[]], expenses: [] }
    try { await savePlan(plan); go(`/plan/${plan.id}`) } catch (x) { setMsg((x as Error).message) }
  }
  async function profile(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    try { await saveName(user.id, String(new FormData(e.currentTarget).get('name'))); setMsg('Profile saved') }
    catch (x) { setMsg((x as Error).message) }
  }
  return <>
    <h1>My trips</h1>
    <p role="status">{msg || plans.error || saved.error || name.error}</p>
    <form onSubmit={create} className="mb-6 flex max-w-lg gap-2">
      <input className="input" name="title" required aria-label="New trip name" placeholder="New trip name" />
      <button className="btn">Create trip</button>
    </form>
    <ul className="mb-8 divide-y divide-forest/20">{plans.data.map(p => <li key={p.id} className="py-3"><Link className="link font-semibold" to={`/plan/${p.id}`}>{p.title}</Link></li>)}</ul>
    {!plans.loading && !plans.data.length && <p className="mb-8">No trips yet. Name one above to start planning.</p>}
    <h2>Saved destinations</h2>
    <p className="mb-8">{places.filter(p => saved.data.includes(p.id)).map(p => p.name).join(', ') || 'Nothing saved yet.'}</p>
    <h2>Profile</h2>
    <p>{user.email}</p>
    {!name.loading && <form onSubmit={profile} className="flex max-w-lg gap-2">
      <input className="input" name="name" aria-label="Full name" placeholder="Full name" defaultValue={name.data} />
      <button className="btn">Save profile</button>
    </form>}
  </>
}
