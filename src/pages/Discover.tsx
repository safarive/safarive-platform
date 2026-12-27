import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { listSaved, places, setSaved } from '../services/data'
import { useAuth } from '../features/auth/AuthProvider'
import { useLoad } from '../hooks/useLoad'

const none = async () => [] as string[]
export function Discover() {
  const [q, setQ] = useState(''), { user } = useAuth(), go = useNavigate()
  const { data: saved, error, reload } = useLoad(user ? listSaved : none, [] as string[])
  const [failed, setFailed] = useState('')
  const shown = places.filter(p => `${p.name} ${p.country}`.toLowerCase().includes(q.toLowerCase()))
  async function toggle(id: string) {
    if (!user) return go('/login')
    try { await setSaved(id, !saved.includes(id)); await reload() } catch (e) { setFailed((e as Error).message) }
  }
  return <>
    <h1>Where will you wander next?</h1>
    <input className="input mb-6 max-w-md" aria-label="Search destinations" placeholder="Search place or country" value={q} onChange={e => setQ(e.target.value)} />
    <p role="alert">{error || failed}</p>
    {!shown.length && <p>No destinations match. Try a country name.</p>}
    <div className="grid-cards">{shown.map(p => <article key={p.id} className="card">
      <img src={p.image} alt={p.name} loading="lazy" className="aspect-[4/5] w-full rounded-xl bg-sun/20 object-cover" />
      <h2 className="mt-3">{p.name}, {p.country}</h2>
      <p>{p.blurb}</p>
      <details className="my-2"><summary>Travel guide</summary>{p.guide}</details>
      <button className="link" onClick={() => toggle(p.id)}>{saved.includes(p.id) ? 'Remove from saved' : 'Save destination'}</button>
    </article>)}</div>
  </>
}
