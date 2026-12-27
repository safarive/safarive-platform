import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import type { User } from '../../types'

const Ctx = createContext<{ user: User | null; ready: boolean; setDemo: (u: User | null) => void }>(null!)
export const useAuth = () => useContext(Ctx)
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null), [ready, setReady] = useState(!supabase)
  useEffect(() => {
    const sub = supabase?.auth.onAuthStateChange((_, s) => {
      setUser(s ? { id: s.user.id, email: s.user.email ?? '' } : null); setReady(true)
    })
    return () => sub?.data.subscription.unsubscribe()
  }, [])
  return <Ctx.Provider value={{ user, ready, setDemo: setUser }}>{children}</Ctx.Provider>
}
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth(), { pathname } = useLocation()
  if (!ready) return <p>Loading…</p>
  return user ? <>{children}</> : <Navigate to={`/login?next=${encodeURIComponent(pathname)}`} replace />
}
