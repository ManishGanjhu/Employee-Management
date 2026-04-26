const AUTH_STORAGE_KEY = 'emsy-auth-user'

const demoUsers = [
  {
    id: 'USR-001',
    name: 'System Admin',
    email: 'admin@emsycorp.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    id: 'USR-002',
    name: 'HR Manager',
    email: 'hr@emsycorp.com',
    password: 'hr123',
    role: 'hr',
  },
]

const wait = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms))

export const authService = {
  getSession() {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  },

  async login(email, password) {
    await wait()
    const user = demoUsers.find(
      (item) => item.email === email.trim().toLowerCase() && item.password === password,
    )

    if (!user) {
      throw new Error('Invalid email or password')
    }

    const sessionUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: `fake-jwt-${Date.now()}`,
    }
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessionUser))
    return sessionUser
  },

  logout() {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
  },
}
