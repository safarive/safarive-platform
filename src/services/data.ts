import { supabase } from '../lib/supabase'
import type { GroupTrip, Place, Plan } from '../types'

const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`
export const places: Place[] = [
  { id: 'mara', name: 'Maasai Mara', country: 'Kenya', image: img('1516426122078-c23e76319801'), blurb: 'Open savannah and big cats.', guide: 'July to October is the usual migration season. Check entry rules and health advice before booking.' },
  { id: 'corbett', name: 'Jim Corbett', country: 'India', image: img('1547471080-7cc2caa01a7e'), blurb: 'Sal forest and river safaris.', guide: 'Book safari permits early. Some zones close during the monsoon.' },
  { id: 'ladakh', name: 'Ladakh', country: 'India', image: img('1469474968028-56623f02e42e'), blurb: 'High passes and clear lakes.', guide: 'Rest on arrival to acclimatise, and check road status before long drives.' },
]
const sampleTrips: GroupTrip[] = [
  { id: 'demo-1', title: 'Corbett weekend', destination: 'Jim Corbett', start_date: '2027-03-12', days: 3, price: 14500, details: 'Two safaris and a forest stay.', operator_name: 'Sample operator' },
]

// Demo mode persists to this browser only.
const read = <T,>(k: string, d: T): T => { try { return JSON.parse(localStorage.getItem('sf:' + k) || '') } catch { return d } }
const write = (k: string, v: unknown) => localStorage.setItem('sf:' + k, JSON.stringify(v))
const check = <T,>(r: { data: T; error: { message: string } | null }) => { if (r.error) throw new Error(r.error.message); return r.data }

export async function listPlans(): Promise<Plan[]> {
  if (!supabase) return read('plans', [])
  return check(await supabase.from('platform_plans').select('id,title,start_date,budget,days,expenses').order('created_at')) as Plan[]
}
export async function savePlan(p: Plan) {
  if (!supabase) return write('plans', [...read<Plan[]>('plans', []).filter(x => x.id !== p.id), p])
  check(await supabase.from('platform_plans').upsert(p))
}
export async function deletePlan(id: string) {
  if (!supabase) return write('plans', read<Plan[]>('plans', []).filter(x => x.id !== id))
  check(await supabase.from('platform_plans').delete().eq('id', id))
}
export async function listSaved(): Promise<string[]> {
  if (!supabase) return read('saved', [])
  return (check(await supabase.from('platform_saved').select('item')) ?? []).map(r => r.item)
}
export async function setSaved(item: string, on: boolean) {
  if (!supabase) return write('saved', on ? [...read<string[]>('saved', []), item] : read<string[]>('saved', []).filter(x => x !== item))
  check(on ? await supabase.from('platform_saved').upsert({ item }) : await supabase.from('platform_saved').delete().eq('item', item))
}
export async function listTrips(): Promise<GroupTrip[]> {
  if (!supabase) return [...sampleTrips, ...read<GroupTrip[]>('trips', [])]
  return check(await supabase.from('platform_group_trips').select('*').order('start_date')) as GroupTrip[]
}
export async function publishTrip(t: Omit<GroupTrip, 'id'>) {
  if (!supabase) return write('trips', [...read<GroupTrip[]>('trips', []), { ...t, id: crypto.randomUUID() }])
  check(await supabase.from('platform_group_trips').insert(t))
}
export async function getName(id: string): Promise<string> {
  if (!supabase) return read('name', '')
  return check(await supabase.from('platform_profiles').select('full_name').eq('id', id).maybeSingle())?.full_name ?? ''
}
export async function saveName(id: string, full_name: string) {
  if (!supabase) return write('name', full_name)
  check(await supabase.from('platform_profiles').upsert({ id, full_name }))
}
