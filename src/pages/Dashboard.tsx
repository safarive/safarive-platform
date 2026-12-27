import { Link } from 'react-router-dom'
import { listPlans, listSaved } from '../services/data'
import { useLoad } from '../hooks/useLoad'
import type { Plan } from '../types'

export function Dashboard() {
  const plans = useLoad(listPlans, [] as Plan[]), saved = useLoad(listSaved, [] as string[])
  const budget = plans.data.reduce((s, p) => s + Number(p.budget), 0)
  const stats = [['Itineraries', plans.data.length, '/itineraries'], ['Total budget', '₹' + budget.toLocaleString('en-IN'), '/budgets'], ['Saved destinations', saved.data.length, '/destinations']] as const
  return <>
    <h1>Dashboard</h1>
    <p role="alert">{plans.error || saved.error}</p>
    <div className="grid-cards mb-8">{stats.map(([label, value, to]) =>
      <Link key={label} to={to} className="border-t-4 border-ember bg-white p-4">{label}<strong className="block text-3xl">{plans.loading || saved.loading ? '…' : value}</strong></Link>)}</div>
    <h2>Recent trips</h2>
    <ul className="divide-y divide-forest/20">{plans.data.slice(-5).reverse().map(p =>
      <li key={p.id} className="py-3"><Link className="link" to={`/plan/${p.id}`}>{p.title}</Link></li>)}</ul>
    {!plans.loading && !plans.data.length && <Link className="link" to="/itineraries">Create your first itinerary</Link>}
  </>
}
