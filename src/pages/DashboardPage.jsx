import { useMemo } from 'react'
import StatCard from '../components/common/StatCard.jsx'
import { useEmployees } from '../hooks/useEmployees.js'

function DashboardPage() {
  const { metrics, employees, isLoading } = useEmployees()

  const departmentData = useMemo(() => {
    const counts = employees.reduce((acc, employee) => {
      acc[employee.department] = (acc[employee.department] || 0) + 1
      return acc
    }, {})
    const total = employees.length || 1
    return Object.entries(counts)
      .map(([department, count]) => ({
        department,
        count,
        percent: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count)
  }, [employees])

  const statusData = useMemo(() => {
    const map = { Active: 0, 'On Leave': 0, Inactive: 0 }
    employees.forEach((employee) => {
      map[employee.status] = (map[employee.status] || 0) + 1
    })
    const total = employees.length || 1
    return Object.entries(map).map(([status, count]) => ({
      status,
      count,
      percent: Math.round((count / total) * 100),
    }))
  }, [employees])

  const monthlyJoinTrend = useMemo(() => {
    const monthMap = {}
    employees.forEach((employee) => {
      const date = new Date(employee.joinedDate)
      if (Number.isNaN(date.getTime())) return
      const key = `${date.getFullYear()}-${date.getMonth()}`
      monthMap[key] = (monthMap[key] || 0) + 1
    })

    const points = Object.entries(monthMap)
      .map(([key, count]) => {
        const [year, month] = key.split('-').map(Number)
        return {
          key,
          label: new Date(year, month, 1).toLocaleString('en-US', {
            month: 'short',
            year: '2-digit',
          }),
          count,
          time: new Date(year, month, 1).getTime(),
        }
      })
      .sort((a, b) => a.time - b.time)
      .slice(-6)

    const max = Math.max(...points.map((point) => point.count), 1)
    return points.map((point) => ({
      ...point,
      height: Math.max(Math.round((point.count / max) * 100), 18),
    }))
  }, [employees])

  const recentEmployees = useMemo(
    () =>
      [...employees]
        .sort((a, b) => new Date(b.joinedDate) - new Date(a.joinedDate))
        .slice(0, 5),
    [employees],
  )

  return (
    <section>
      <header className="mb-6">
        <p className="text-sm text-slate-500">Welcome back, Admin</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900 md:text-3xl">
          Employee Management Dashboard
        </h2>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Employees"
          value={metrics.totalEmployees}
          subtitle="Current active database size"
        />
        <StatCard
          title="Departments"
          value={metrics.totalDepartments}
          subtitle="Cross-functional team groups"
        />
        <StatCard
          title="Active Employees"
          value={metrics.activeEmployees}
          subtitle="Marked as actively working"
        />
        <StatCard
          title="Non-Active"
          value={metrics.inactiveEmployees}
          subtitle="On leave or inactive status"
        />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Department Distribution
          </h3>
          <div className="mt-4 space-y-4">
            {departmentData.map((item) => (
              <div key={item.department}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <p className="font-medium text-slate-700">{item.department}</p>
                  <p className="text-slate-500">
                    {item.count} ({item.percent}%)
                  </p>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100">
                  <div
                    className="h-2.5 rounded-full bg-slate-800"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
            {!departmentData.length && (
              <p className="text-sm text-slate-500">No department data yet.</p>
            )}
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Employee Status
          </h3>
          <div className="mt-4 space-y-3">
            {statusData.map((item) => (
              <div key={item.status} className="rounded-lg bg-slate-50 p-3">
                <div className="mb-1 flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-700">{item.status}</p>
                  <p className="text-sm text-slate-500">{item.count}</p>
                </div>
                <div className="h-2 rounded-full bg-slate-200">
                  <div
                    className="h-2 rounded-full bg-slate-700"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Monthly Joining Trend
          </h3>
          <div className="mt-5 flex h-52 items-end gap-3 rounded-lg bg-slate-50 p-4">
            {monthlyJoinTrend.map((point) => (
              <div key={point.key} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-md bg-slate-800"
                  style={{ height: `${point.height}%` }}
                  title={`${point.label}: ${point.count}`}
                />
                <p className="text-xs text-slate-500">{point.label}</p>
              </div>
            ))}
            {!monthlyJoinTrend.length && (
              <p className="text-sm text-slate-500">Not enough data to draw trend.</p>
            )}
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Recent Joins
          </h3>
          <div className="mt-4 space-y-3">
            {recentEmployees.map((employee) => (
              <div key={employee.id} className="rounded-lg border border-slate-200 p-3">
                <p className="text-sm font-medium text-slate-900">{employee.name}</p>
                <p className="text-xs text-slate-500">
                  {employee.department} - {employee.role}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Joined: {employee.joinedDate}
                </p>
              </div>
            ))}
            {!recentEmployees.length && (
              <p className="text-sm text-slate-500">No recent joiners available.</p>
            )}
          </div>
        </article>
      </div>

      {isLoading && <p className="mt-4 text-sm text-slate-500">Refreshing dashboard data...</p>}
    </section>
  )
}

export default DashboardPage
