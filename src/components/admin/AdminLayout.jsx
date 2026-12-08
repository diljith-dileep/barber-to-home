import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { ExternalLink, LayoutDashboard, LogOut } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import { clearLocalAdminAccess } from '../../services/localAdminAccess.js'

export default function AdminLayout() {
  const navigate = useNavigate()

  const handleLogout = () => {
    clearLocalAdminAccess()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="bg-ink text-white">
        <div className="container-x flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo to="/admin/dashboard" />
            <span className="hidden border border-gold/40 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold sm:inline-flex">
              Admin
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-semibold text-white">diljith dileep</p>
              <p className="text-[10px] text-white/45">Administrator</p>
            </div>

            <Link
              to="/home"
              className="inline-flex h-9 items-center gap-2 border border-white/15 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60 transition-colors hover:border-gold hover:text-gold"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Customer site</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-9 items-center gap-2 border border-white/15 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60 transition-colors hover:border-gold hover:text-gold"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="border-b border-ink/10 bg-white">
        <div className="container-x flex items-center">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `flex h-14 items-center gap-2 border-b-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                isActive
                  ? 'border-gold text-ink'
                  : 'border-transparent text-ink/45 hover:text-ink'
              }`
            }
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            Overview
          </NavLink>
        </div>
      </div>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-ink/10 py-5">
        <div className="container-x flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-ink/35">
          <span>Barber At Home · Admin console</span>
          <span>Read-only overview</span>
        </div>
      </footer>
    </div>
  )
}
