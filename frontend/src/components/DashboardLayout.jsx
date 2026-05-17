import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import Button from './ui/Button'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const NAV = {
  admin: [
    { to: '/dashboard', label: 'Tableau de bord', icon: '📊' },
    { to: '/patients', label: 'Patients', icon: '👥' },
    { to: '/doctors', label: 'Médecins', icon: '🩺' },
    { to: '/appointments', label: 'Rendez-vous', icon: '📅' },
    { to: '/consultations', label: 'Consultations', icon: '📋' },
    { to: '/help', label: 'Aide / Guide', icon: '📖' },
  ],
  doctor: [
    { to: '/dashboard', label: 'Tableau de bord', icon: '📊' },
    { to: '/patients', label: 'Patients', icon: '👥' },
    { to: '/appointments', label: 'Rendez-vous', icon: '📅' },
    { to: '/consultations', label: 'Consultations', icon: '📋' },
    { to: '/prescriptions', label: 'Ordonnances', icon: '💊' },
    { to: '/analyses', label: 'Analyses labo', icon: '🔬' },
    { to: '/ai-assistant', label: 'Assistant IA', icon: '🤖' },
    { to: '/help', label: 'Aide / Guide', icon: '📖' },
  ],
  patient: [
    { to: '/dashboard', label: 'Tableau de bord', icon: '📊' },
    { to: '/medical-history', label: 'Dossier médical', icon: '📋' },
    { to: '/appointments', label: 'Rendez-vous', icon: '📅' },
    { to: '/prescriptions', label: 'Ordonnances', icon: '💊' },
    { to: '/analyses', label: 'Analyses labo', icon: '🔬' },
    { to: '/help', label: 'Aide / Guide', icon: '📖' },
  ],
}

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const { dark, toggle } = useTheme()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const links = NAV[user?.role] || []

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200/80 bg-white shadow-xl transition-transform duration-300 dark:border-slate-800 dark:bg-slate-900 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center gap-3 border-b border-slate-100 px-6 dark:border-slate-800">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 text-xl text-white shadow-lg shadow-sky-500/30">
            ⚕️
          </span>
          <div>
            <p className="font-bold tracking-tight text-slate-900 dark:text-white">I-EMR</p>
            <p className="text-xs text-slate-500">Dossier médical intelligent</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-slate-100 p-4 dark:border-slate-800">
          <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/80">
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
              {user?.first_name || user?.username}
            </p>
            <p className="text-xs capitalize text-slate-500">{user?.role}</p>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          className="fixed inset-0 z-30 cursor-pointer bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Ouvrir le menu"
              className="btn-ghost btn-icon lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              ☰
            </button>
            <h1 className="hidden text-sm font-semibold text-slate-600 dark:text-slate-300 sm:block">
              Intelligent EMR System
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button type="button" variant="ghost" size="sm" onClick={toggle}>
              {dark ? '☀️ Clair' : '🌙 Sombre'}
            </Button>
            <Button type="button" variant="secondary" size="sm" onClick={handleLogout}>
              Déconnexion
            </Button>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
