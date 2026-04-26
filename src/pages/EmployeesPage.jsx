import { useMemo, useState } from 'react'
import EmployeeFilters from '../components/employees/EmployeeFilters.jsx'
import EmployeeFormModal from '../components/employees/EmployeeFormModal.jsx'
import EmployeeTable from '../components/employees/EmployeeTable.jsx'
import { useEmployees } from '../hooks/useEmployees.js'
import { getDepartments } from '../utils/employeeHelpers.js'

function EmployeesPage() {
  const { employees, addEmployee, updateEmployee, deleteEmployee, isLoading } =
    useEmployees()
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [employeeToEdit, setEmployeeToEdit] = useState(null)
  const [modalInstance, setModalInstance] = useState(0)

  const departmentOptions = useMemo(() => getDepartments(employees), [employees])

  const filteredEmployees = useMemo(() => {
    const term = searchTerm.toLowerCase()
    return employees.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(term) ||
        employee.email.toLowerCase().includes(term) ||
        employee.role.toLowerCase().includes(term)

      const matchesDepartment =
        departmentFilter === 'All' || employee.department === departmentFilter

      const matchesStatus = statusFilter === 'All' || employee.status === statusFilter

      return matchesSearch && matchesDepartment && matchesStatus
    })
  }, [employees, searchTerm, departmentFilter, statusFilter])

  const handleOpenAddModal = () => {
    setEmployeeToEdit(null)
    setModalInstance((prev) => prev + 1)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (employee) => {
    setEmployeeToEdit(employee)
    setModalInstance((prev) => prev + 1)
    setIsModalOpen(true)
  }

  const handleSubmit = (formData) => {
    if (employeeToEdit) {
      updateEmployee(employeeToEdit.id, formData)
      return
    }
    addEmployee(formData)
  }

  return (
    <section>
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-500">Manage employee records</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900 md:text-3xl">
            Employees Directory
          </h2>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white"
        >
          + Add Employee
        </button>
      </header>

      <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <EmployeeFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          departmentFilter={departmentFilter}
          onDepartmentChange={setDepartmentFilter}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          departmentOptions={departmentOptions}
        />
      </div>

      <EmployeeTable
        employees={isLoading ? [] : filteredEmployees}
        onEdit={handleOpenEditModal}
        onDelete={deleteEmployee}
      />
      {isLoading && (
        <p className="mt-3 text-sm text-slate-500">Loading employee records...</p>
      )}

      <EmployeeFormModal
        key={`${employeeToEdit?.id ?? 'new'}-${modalInstance}`}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        employee={employeeToEdit}
      />
    </section>
  )
}

export default EmployeesPage
