import { Link } from 'react-router-dom'
import { listPlans } from '../services/data'
import { useLoad } from '../hooks/useLoad'
import type { Plan } from '../types'

const inr = (n: number) => '₹' + n.toLocaleString('en-IN')
export function Budgets() {
  const { data, error, loading } = useLoad(listPlans, [] as Plan[])
  return <>
    <h1>Budgets</h1>
    <p role="alert">{error}</p>
    <ul className="divide-y divide-forest/20">{data.map(p => <li key={p.id} className="py-3">
      <Link className="link font-semibold" to={`/plan/${p.id}`}>{p.title}</Link>
      <span className="block">{inr(p.expenses.reduce((s, e) => s + e.amount, 0))} planned of {inr(Number(p.budget))}</span>
    </li>)}</ul>
    {!loading && !error && !data.length && <Link className="link" to="/itineraries">Create a trip to add a budget</Link>}
  </>
}
