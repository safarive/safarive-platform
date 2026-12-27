import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { deletePlan, listPlans, savePlan } from '../services/data'
import { useLoad } from '../hooks/useLoad'
import { PlanEditor } from '../features/planner/PlanEditor'
import type { Plan } from '../types'

export function PlanPage() {
  const { id } = useParams(), go = useNavigate()
  const { data, error, loading } = useLoad(listPlans, [] as Plan[])
  const [draft, setDraft] = useState<Plan>(), [msg, setMsg] = useState(''), [confirm, setConfirm] = useState(false)
  const plan = draft ?? data.find(p => p.id === id)
  if (loading) return <p>Loading…</p>
  if (!plan) return <p>{error || 'Trip not found.'}</p>
  const run = (job: Promise<unknown>, done: () => void) => job.then(done, e => setMsg(e.message))
  return <>
    <h1>{plan.title}</h1>
    <div className="mb-6 flex flex-wrap items-center gap-4">
      <button className="btn" onClick={() => run(savePlan(plan), () => setMsg('Trip saved'))}>Save trip</button>
      <button className="link" onClick={() => confirm ? run(deletePlan(plan.id), () => go('/dashboard')) : setConfirm(true)}>{confirm ? 'Confirm delete' : 'Delete trip'}</button>
      <span role="status">{msg}</span>
    </div>
    <PlanEditor plan={plan} onChange={p => { setDraft(p); setMsg('Unsaved changes') }} />
  </>
}
