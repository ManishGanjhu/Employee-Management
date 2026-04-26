export function getDepartments(employees) {
  return [...new Set(employees.map((employee) => employee.department))].sort()
}

export function getStatusBadgeClass(status) {
  if (status === 'Active') return 'bg-emerald-100 text-emerald-700'
  if (status === 'On Leave') return 'bg-amber-100 text-amber-700'
  return 'bg-rose-100 text-rose-700'
}
