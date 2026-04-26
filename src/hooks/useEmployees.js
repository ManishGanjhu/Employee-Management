import { useContext } from 'react'
import { EmployeeContext } from '../context/employee-context.js'

export function useEmployees() {
  const context = useContext(EmployeeContext)
  if (!context) {
    throw new Error('useEmployees must be used inside EmployeeProvider')
  }
  return context
}
