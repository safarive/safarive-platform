import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../features/auth/AuthProvider'

// UI convenience only. The database enforces admin access.
export function useIsAdmin() {
  const id = useAuth().user?.id
  const [state, setState] = useState<{ id?: string; admin: boolean }>({ admin: false })
  useEffect(() => {
    if (!supabase || !id) return
    supabase.rpc('platform_is_admin').then(({ data }) => setState({ id, admin: data === true }))
  }, [id])
  if (!supabase) return { isAdmin: false, checking: false }
  return { isAdmin: state.id === id && state.admin, checking: state.id !== id }
}
