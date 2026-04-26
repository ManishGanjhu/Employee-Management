import { seedEmployees } from '../data/seedEmployees.js'

const STORAGE_KEY = 'emsy-employees'

const wait = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms))

function readEmployees() {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : seedEmployees
}

function writeEmployees(employees) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
}

export const employeeService = {
  async getAll() {
    await wait()
    const employees = readEmployees()
    writeEmployees(employees)
    return employees
  },

  async create(employeeData) {
    await wait()
    const employees = readEmployees()
    const employee = {
      id: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
      ...employeeData,
    }
    const next = [employee, ...employees]
    writeEmployees(next)
    return employee
  },

  async update(id, updates) {
    await wait()
    const employees = readEmployees()
    const next = employees.map((employee) =>
      employee.id === id ? { ...employee, ...updates } : employee,
    )
    writeEmployees(next)
    return next.find((item) => item.id === id)
  },

  async remove(id) {
    await wait()
    const employees = readEmployees()
    const next = employees.filter((employee) => employee.id !== id)
    writeEmployees(next)
    return true
  },
}
