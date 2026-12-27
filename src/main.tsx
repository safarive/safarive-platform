import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import './index.css'
import { AuthProvider, RequireAuth } from './features/auth/AuthProvider'
import { AuthForm } from './features/auth/AuthForm'
import { AppLayout } from './layouts/AppLayout'
import { Discover } from './pages/Discover'
import { Trips } from './pages/Trips'
import { Dashboard } from './pages/Dashboard'
import { PlanPage } from './pages/PlanPage'
import { Operator } from './pages/Operator'
import { Itineraries } from './pages/Itineraries'
import { Budgets } from './pages/Budgets'
import { Plans, Profile, Settings } from './pages/Account'
import { Admin } from './pages/Admin'
import { demo } from './lib/supabase'
import { Brand } from './components/Brand'

const auth = (mode: 'login' | 'signup') =>
  <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-sun/10 px-4 py-10">
    <Brand />
    <div className="card w-full max-w-md md:p-8"><AuthForm key={mode} mode={mode} /></div>
  </main>

const app = (
  <AuthProvider><HashRouter><Routes>
    <Route path="/login" element={auth('login')} />
    <Route path="/signup" element={auth('signup')} />
    <Route element={<RequireAuth><AppLayout /></RequireAuth>}>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/destinations" element={<Discover />} />
      <Route path="/trips" element={<Trips />} />
      <Route path="/itineraries" element={<Itineraries />} />
      <Route path="/budgets" element={<Budgets />} />
      <Route path="/plan/:id" element={<PlanPage />} />
      <Route path="/plans" element={<Plans />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/operator" element={<Operator />} />
      <Route path="/admin" element={<Admin />} />
    </Route>
    <Route path="*" element={<Navigate to="/dashboard" replace />} />
  </Routes></HashRouter></AuthProvider>
)

// Demo sign-in accepts anyone, so it is allowed only in local development.
createRoot(document.getElementById('root')!).render(
  <StrictMode>{demo && import.meta.env.PROD ? <p className="p-8">Sign-in is not configured. Please try again later.</p> : app}</StrictMode>)
