import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import { AuthProvider, RequireAuth } from './features/auth/AuthProvider'
import { AuthForm } from './features/auth/AuthForm'
import { AppLayout } from './layouts/AppLayout'
import { Discover } from './pages/Discover'
import { Trips } from './pages/Trips'
import { Dashboard } from './pages/Dashboard'
import { PlanPage } from './pages/PlanPage'
import { Operator } from './pages/Operator'

createRoot(document.getElementById('root')!).render(
  <StrictMode><AuthProvider><HashRouter><Routes><Route element={<AppLayout />}>
    <Route path="/login" element={<AuthForm key="in" mode="login" />} />
    <Route path="/signup" element={<AuthForm key="up" mode="signup" />} />
    <Route path="/trips" element={<Trips />} />
    <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
    <Route path="/plan/:id" element={<RequireAuth><PlanPage /></RequireAuth>} />
    <Route path="/operator" element={<RequireAuth><Operator /></RequireAuth>} />
    <Route path="*" element={<Discover />} />
  </Route></Routes></HashRouter></AuthProvider></StrictMode>)
