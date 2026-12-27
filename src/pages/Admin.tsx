import { useCallback, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useIsAdmin } from '../hooks/useIsAdmin'
import { useLoad } from '../hooks/useLoad'
import { listTrips } from '../services/data'
import { supabase } from '../lib/supabase'
import type { GroupTrip } from '../types'

type Row = { id: string; email: string; created_at: string }

export function Admin() {
  const { isAdmin, checking } = useIsAdmin()
  if (checking) return <p>Checking access…</p>
  return isAdmin ? <AdminPanel /> : <Navigate to="/dashboard" replace />
}

function AdminPanel() {
  const users = useLoad(useCallback(async () => {
    const { data, error } = await supabase!.rpc('platform_admin_users')
    if (error) throw new Error(error.message)
    return data as Row[]
  }, []), [] as Row[])
  const trips = useLoad(listTrips, [] as GroupTrip[])
  const [msg, setMsg] = useState(''), [pending, setPending] = useState('')
  async function remove(id: string) {
    if (pending !== id) return setPending(id)
    const { data, error } = await supabase!.from('platform_group_trips').delete().eq('id', id).select()
    setMsg(error ? error.message : data.length ? 'Trip removed' : 'Nothing was removed')
    await trips.reload()
  }
  return <>
    <h1>Admin</h1>
    <p role="status">{msg || users.error || trips.error}</p>
    <h2>Users ({users.data.length})</h2>
    <ul className="card rows empty:hidden mb-8">{users.data.map(u => <li key={u.id}>{u.email}, joined {new Date(u.created_at).toLocaleDateString('en-IN')}</li>)}</ul>
    <h2>Published trips</h2>
    <ul className="card rows empty:hidden">{trips.data.map(t => <li key={t.id} className="flex justify-between gap-3 py-2">
      <span>{t.title}, {t.operator_name}</span>
      <button className="link" onClick={() => remove(t.id)}>{pending === t.id ? 'Confirm removal' : 'Remove'}</button>
    </li>)}</ul>
  </>
}
