function EmployeeFilters({
  searchTerm,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  statusFilter,
  onStatusChange,
  departmentOptions,
}) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <input
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        type="search"
        placeholder="Search by name, role, email..."
        className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none ring-slate-200 focus:ring"
      />

      <select
        value={departmentFilter}
        onChange={(event) => onDepartmentChange(event.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none ring-slate-200 focus:ring"
      >
        <option value="All">All Departments</option>
        {departmentOptions.map((department) => (
          <option key={department} value={department}>
            {department}
          </option>
        ))}
      </select>

      <select
        value={statusFilter}
        onChange={(event) => onStatusChange(event.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none ring-slate-200 focus:ring"
      >
        <option value="All">All Statuses</option>
        <option value="Active">Active</option>
        <option value="On Leave">On Leave</option>
        <option value="Inactive">Inactive</option>
      </select>
    </div>
  )
}

export default EmployeeFilters
