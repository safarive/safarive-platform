import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../features/auth/AuthProvider'
import { Brand } from '../components/Brand'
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
    <aside className="border-b border-ink/10 md:w-60 md:border-b-0 md:border-r md:shrink-0">
      <div className="md:sticky md:top-0">
      <div className="px-5 pt-4"><Brand /></div>
      <nav aria-label="Main" className="flex gap-1 overflow-x-auto p-3 font-medium md:flex-col">
        {[...links, ...(isAdmin ? ['admin'] : [])].map(l =>
          <NavLink key={l} to={`/${l}`} className={({ isActive }) => `rounded-full px-4 py-2 capitalize ${isActive ? 'bg-sun font-semibold' : 'hover:bg-sun/15'}`}>{l}</NavLink>)}
        <button className="whitespace-nowrap px-4 py-2 text-left md:mt-6" onClick={logout}>Log out</button>
      </nav>
      </div>
    </aside>
    <div className="min-w-0 flex-1">
      {demo && <p className="bg-sun/20 px-4 py-2">Demo mode: sample data, stored in this browser only.</p>}
      <main className="max-w-6xl p-4 py-8 md:px-8"><Outlet /></main>
    </div>
  </div>
}
