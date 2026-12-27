import { listTrips } from '../services/data'
import { useLoad } from '../hooks/useLoad'
import type { GroupTrip } from '../types'

export function Trips() {
  const { data, error, loading } = useLoad(listTrips, [] as GroupTrip[])
  return <>
    <h1>Group trips</h1>
    <p role="alert">{error}</p>
    {!loading && !error && !data.length && <p>No trips published yet.</p>}
    <div className="grid-cards">{data.map(t => <article key={t.id} className="border-t-4 border-forest pt-3">
      <h2>{t.title}</h2>
      <p>{t.destination}, {t.days} days from {t.start_date}</p>
      <p className="font-semibold">₹{t.price.toLocaleString('en-IN')} per person</p>
      <details><summary>Trip details</summary><p>{t.details}</p><p>Organised by {t.operator_name} (not verified by Safarive)</p></details>
    </article>)}</div>
  </>
}
