import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../features/auth/AuthProvider'
import { useIsAdmin } from '../hooks/useIsAdmin'
import { demo, supabase, marketingUrl } from '../lib/supabase'

const links = ['dashboard', 'destinations', 'trips', 'itineraries', 'budgets', 'plans', 'profile', 'settings']

export function AppLayout() {
  const { setDemo } = useAuth(), { isAdmin } = useIsAdmin()
  async function logout() {
    if (supabase) await supabase.auth.signOut()
    else setDemo(null)
    window.location.assign(marketingUrl)
  }
  return <div className="min-h-screen md:flex">
    <aside className="bg-forest text-paper md:w-56 md:shrink-0">
      <nav aria-label="Main" className="flex gap-1 overflow-x-auto p-3 md:sticky md:top-0 md:flex-col">
        <span className="px-3 py-2 font-display text-2xl font-bold">Safarive</span>
        {[...links, ...(isAdmin ? ['admin'] : [])].map(l =>
          <NavLink key={l} to={`/${l}`} className={({ isActive }) => `rounded-md px-3 py-2 capitalize ${isActive ? 'bg-sand text-forest' : 'hover:bg-white/10'}`}>{l}</NavLink>)}
        <button className="whitespace-nowrap px-3 py-2 text-left md:mt-6" onClick={logout}>Log out</button>
      </nav>
    </aside>
    <div className="min-w-0 flex-1">
      {demo && <p className="bg-sand px-4 py-2">Demo mode: sample data, stored in this browser only.</p>}
      <main className="max-w-6xl p-4 py-8 md:px-8"><Outlet /></main>
    </div>
  </div>
}
