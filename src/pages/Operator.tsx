import { useState, type FormEvent } from 'react'
import { publishTrip } from '../services/data'

const fields = [['operator_name', 'Operator name', 'text'], ['title', 'Trip title', 'text'], ['destination', 'Destination', 'text'], ['start_date', 'Start date', 'date'], ['days', 'Number of days', 'number'], ['price', 'Price per person (₹)', 'number'], ['details', 'Details', 'text']]
export function Operator() {
  const [msg, setMsg] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget, v = Object.fromEntries(new FormData(form)) as Record<string, string>
    try {
      await publishTrip({ operator_name: v.operator_name, title: v.title, destination: v.destination, start_date: v.start_date, details: v.details, days: +v.days, price: +v.price })
      form.reset(); setMsg('Trip published')
    } catch (x) { setMsg((x as Error).message) }
  }
  return <form onSubmit={submit} className="grid max-w-md gap-3">
    <h1>Publish a group trip</h1>
    {fields.map(([n, l, t]) => <label key={n}>{l}<input className="input" name={n} type={t} min={t === 'number' ? 1 : undefined} required /></label>)}
    <button className="btn">Publish trip</button>
    <p role="status">{msg}</p>
  </form>
}
