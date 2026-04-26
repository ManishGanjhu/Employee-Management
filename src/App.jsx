import { Navigate, Route, Routes } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import ProtectedRoute from './components/auth/ProtectedRoute.jsx'
import Sidebar from './components/layout/Sidebar.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import EmployeesPage from './pages/EmployeesPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import { useAuth } from './hooks/useAuth.js'

function App() {
  const { isAuthenticated, logout } = useAuth()

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px]">
        <Sidebar />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mb-6 rounded-xl border border-slate-200 bg-white p-2 lg:hidden">
            <nav className="flex gap-2">
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-slate-900 text-white' : 'text-slate-600'
                  }`
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/employees"
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-slate-900 text-white' : 'text-slate-600'
                  }`
                }
              >
                Employees
              </NavLink>
              <button
                onClick={logout}
                className="ml-auto rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600"
              >
                Logout
              </button>
            </nav>
          </div>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/employees"
              element={
                <ProtectedRoute>
                  <EmployeesPage />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
