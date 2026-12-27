import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { listPlans, savePlan } from '../services/data'
import { useLoad } from '../hooks/useLoad'
import type { Plan } from '../types'

export function Itineraries() {
  const go = useNavigate(), [msg, setMsg] = useState('')
  const { data, error, loading } = useLoad(listPlans, [] as Plan[])
  async function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const plan: Plan = { id: crypto.randomUUID(), title: String(new FormData(e.currentTarget).get('title')), start_date: null, budget: 0, days: [[]], expenses: [] }
    try { await savePlan(plan); go(`/plan/${plan.id}`) } catch (x) { setMsg((x as Error).message) }
  }
  return <>
    <h1>Itineraries</h1>
    <p role="alert">{msg || error}</p>
    <form onSubmit={create} className="mb-6 flex max-w-lg gap-2">
      <input className="input" name="title" required aria-label="New trip name" placeholder="New trip name" />
      <button className="btn">Create trip</button>
    </form>
    <ul className="divide-y divide-forest/20">{data.map(p =>
      <li key={p.id} className="py-3"><Link className="link font-semibold" to={`/plan/${p.id}`}>{p.title}</Link>, {p.days.length} {p.days.length === 1 ? 'day' : 'days'}</li>)}</ul>
    {!loading && !error && !data.length && <p>No trips yet. Name one above to start planning.</p>}
  </>
}
