import { useState } from 'react'
import type { Plan } from '../../types'

const categories = ['Travel', 'Stay', 'Food', 'Activities', 'Other']
const inr = (n: number) => '₹' + n.toLocaleString('en-IN')
const id = () => crypto.randomUUID()

export function PlanEditor({ plan: p, onChange }: { plan: Plan; onChange: (p: Plan) => void }) {
  const [cat, setCat] = useState(categories[0])
  const day = (d: number, list: Plan['days'][number]) => onChange({ ...p, days: p.days.map((x, i) => i === d ? list : x) })
  const spent = p.expenses.reduce((s, e) => s + e.amount, 0)
  const setExp = (eid: string, patch: object) => onChange({ ...p, expenses: p.expenses.map(e => e.id === eid ? { ...e, ...patch } : e) })
  return <div className="grid gap-10 lg:grid-cols-2">
    <section>
      <h2>Itinerary</h2>
      <label>Start date<input type="date" className="input" value={p.start_date ?? ''} onChange={e => onChange({ ...p, start_date: e.target.value || null })} /></label>
      {p.days.map((list, d) => <div key={d} className="mt-4 border-l-4 border-ember pl-3">
        <h3 className="font-bold">Day {d + 1}</h3>
        {list.map(a => <div key={a.id} className="my-2 flex gap-2">
          <input type="time" aria-label="Time" className="input !w-32" value={a.time} onChange={e => day(d, list.map(x => x.id === a.id ? { ...x, time: e.target.value } : x))} />
          <input aria-label="Activity" placeholder="Activity" className="input" value={a.title} onChange={e => day(d, list.map(x => x.id === a.id ? { ...x, title: e.target.value } : x))} />
          <button aria-label="Remove activity" onClick={() => day(d, list.filter(x => x.id !== a.id))}>✕</button>
        </div>)}
        <button className="link" onClick={() => day(d, [...list, { id: id(), time: '', title: '' }])}>Add activity</button>
      </div>)}
      <button className="link mt-4" onClick={() => onChange({ ...p, days: [...p.days, []] })}>Add day</button>
    </section>
    <section>
      <h2>Budget</h2>
      <label>Total budget (₹)<input type="number" min="0" className="input" value={p.budget || ''} onChange={e => onChange({ ...p, budget: Math.max(0, +e.target.value) })} /></label>
      <p className={`my-3 font-semibold ${spent > p.budget ? 'text-ember' : ''}`}>{inr(spent)} planned, {inr(Math.abs(p.budget - spent))} {spent > p.budget ? 'over budget' : 'remaining'}</p>
      {categories.map(c => { const total = p.expenses.filter(e => e.category === c).reduce((s, e) => s + e.amount, 0)
        return total > 0 && <p key={c} className="flex justify-between"><span>{c}</span><span>{inr(total)}</span></p> })}
      {p.expenses.map(e => <div key={e.id} className="my-2 flex gap-2">
        <input className="input" aria-label={`${e.category} expense`} placeholder={e.category} value={e.label} onChange={x => setExp(e.id, { label: x.target.value })} />
        <input className="input !w-32" type="number" min="0" aria-label="Amount in rupees" value={e.amount || ''} onChange={x => setExp(e.id, { amount: Math.max(0, +x.target.value) })} />
        <button aria-label="Remove expense" onClick={() => onChange({ ...p, expenses: p.expenses.filter(x => x.id !== e.id) })}>✕</button>
      </div>)}
      <div className="mt-3 flex gap-2">
        <select className="input" aria-label="Category" value={cat} onChange={e => setCat(e.target.value)}>{categories.map(c => <option key={c}>{c}</option>)}</select>
        <button className="btn whitespace-nowrap" onClick={() => onChange({ ...p, expenses: [...p.expenses, { id: id(), category: cat, label: '', amount: 0 }] })}>Add expense</button>
      </div>
    </section>
  </div>
}
