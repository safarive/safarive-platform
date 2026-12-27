import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../features/auth/AuthProvider'
import { demo, supabase, marketingUrl } from '../lib/supabase'

export function AppLayout() {
  const { user, setDemo } = useAuth()
  async function logout() {
    if (!supabase) return setDemo(null)
    await supabase.auth.signOut(); window.location.assign(marketingUrl)
  }
  return <>
    <header className="bg-forest text-paper">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-5 p-4">
        <Link to="/" className="mr-auto font-display text-2xl font-bold">Safarive</Link>
        {[['/', 'Discover'], ['/trips', 'Group trips'], ['/dashboard', 'My trips'], ['/operator', 'Operators']].map(([to, l]) =>
          <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'text-sand underline underline-offset-8' : ''}>{l}</NavLink>)}
        {user ? <button onClick={logout}>Log out</button> : <Link to="/login">Log in</Link>}
      </nav>
    </header>
    {demo && <p className="bg-sand px-4 py-2 text-center">Demo mode: sample data. Your changes stay in this browser only.</p>}
    <main className="mx-auto max-w-6xl p-4 py-8"><Outlet /></main>
  </>
}
