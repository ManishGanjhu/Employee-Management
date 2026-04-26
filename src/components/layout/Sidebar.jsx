import { NavLink } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'

const navItems = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/employees', label: 'Employees' },
]

function Sidebar() {
  const { user, logout } = useAuth()

  return (
    <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white p-6 lg:block">
      <div className="mb-8 rounded-xl bg-slate-900 p-4 text-white">
        <p className="text-xs uppercase tracking-widest text-slate-300">Admin Panel</p>
        <h1 className="mt-1 text-xl font-semibold">EMSY</h1>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 rounded-xl border border-slate-200 p-4">
        <p className="text-sm font-medium text-slate-900">{user?.name}</p>
        <p className="text-xs uppercase tracking-wide text-slate-500">{user?.role}</p>
        <button
          onClick={logout}
          className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700"
        >
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
