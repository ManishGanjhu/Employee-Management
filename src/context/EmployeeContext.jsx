import { useEffect, useMemo, useState } from 'react'
import { EmployeeContext } from './employee-context.js'
import { employeeService } from '../services/employeeService.js'

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    employeeService.getAll().then((data) => {
      if (isMounted) {
        setEmployees(data)
        setIsLoading(false)
      }
    })
    return () => {
      isMounted = false
    }
  }, [])

  const addEmployee = async (employeeData) => {
    const employee = await employeeService.create(employeeData)
    setEmployees((prev) => [employee, ...prev])
  }

  const updateEmployee = async (id, updates) => {
    const updatedEmployee = await employeeService.update(id, updates)
    setEmployees((prev) =>
      prev.map((employee) =>
        employee.id === id ? { ...employee, ...updatedEmployee } : employee,
      ),
    )
  }

  const deleteEmployee = async (id) => {
    await employeeService.remove(id)
    setEmployees((prev) => prev.filter((employee) => employee.id !== id))
  }

  const metrics = useMemo(() => {
    const departmentCount = new Set(employees.map((item) => item.department)).size
    const activeCount = employees.filter((item) => item.status === 'Active').length
    return {
      totalEmployees: employees.length,
      totalDepartments: departmentCount,
      activeEmployees: activeCount,
      inactiveEmployees: employees.length - activeCount,
    }
  }, [employees])

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        metrics,
        isLoading,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  )
}
