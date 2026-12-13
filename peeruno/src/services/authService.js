const DEV_SESSION_KEY = 'peeruno.dev.auth'
const accounts = new Map()
let nextUserId = 1

function authError(message, code) {
  const error = new Error(message)
  error.code = code
  return error
}

function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

function saveSession(user) {
  const session = { user }
  sessionStorage.setItem(DEV_SESSION_KEY, JSON.stringify(session))
  return session
}

export const developmentAuthAdapter = {
  getSession() {
    try {
      const raw = sessionStorage.getItem(DEV_SESSION_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  },
  async login(email, password) {
    if (!email || !password) throw authError('Email and password are required', 'INVALID_CREDENTIALS')
    const account = accounts.get(normalizeEmail(email))
    if (!account || account.status !== 'active' || account.password !== password) {
      throw authError('Invalid email or password', 'INVALID_CREDENTIALS')
    }
    return saveSession({ id: account.id, name: account.name, email: account.email })
  },
  async logout() {
    sessionStorage.removeItem(DEV_SESSION_KEY)
  },
  async register({ name, email, password }) {
    if (!name?.trim() || !email?.trim() || !password) {
      throw authError('Name, email, and password are required', 'INVALID_REGISTRATION')
    }
    const normalizedEmail = normalizeEmail(email)
    if (accounts.has(normalizedEmail)) {
      throw authError('An account with this email already exists', 'DUPLICATE_EMAIL')
    }
    const account = {
      id: `dev-user-${nextUserId++}`,
      name: name.trim(),
      email: email.trim(),
      password,
      status: 'active',
    }
    accounts.set(normalizedEmail, account)
    try {
      return saveSession({ id: account.id, name: account.name, email: account.email })
    } catch (error) {
      accounts.delete(normalizedEmail)
      throw error
    }
  },
}
