import { useState } from 'react'

const initialState = {
  name: '',
  email: '',
  phone: '',
  department: 'Engineering',
  role: '',
  status: 'Active',
  joinedDate: '',
  location: '',
}

function EmployeeFormModal({ open, onClose, onSubmit, employee }) {
  const [formData, setFormData] = useState(employee ?? initialState)

  if (!open) return null

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-5 md:p-6">
        <h3 className="text-lg font-semibold text-slate-900">
          {employee ? 'Edit Employee' : 'Add Employee'}
        </h3>

        <form onSubmit={handleSubmit} className="mt-5 grid gap-3 md:grid-cols-2">
          <input
            required
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
          <input
            required
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
          <input
            required
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
          <input
            required
            name="role"
            value={formData.role}
            onChange={handleChange}
            placeholder="Role"
            className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
          <input
            required
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Location"
            className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
          <input
            required
            name="joinedDate"
            type="date"
            value={formData.joinedDate}
            onChange={handleChange}
            className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          >
            <option>Engineering</option>
            <option>Human Resources</option>
            <option>Finance</option>
            <option>Operations</option>
            <option>Marketing</option>
            <option>Design</option>
          </select>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          >
            <option>Active</option>
            <option>On Leave</option>
            <option>Inactive</option>
          </select>

          <div className="mt-2 flex justify-end gap-2 md:col-span-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
            >
              {employee ? 'Save Changes' : 'Add Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EmployeeFormModal
