import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AuthProvider } from '../context/AuthProvider'
import { ProtectedRoute } from '../components/AuthRoutes'
import AppShell from '../components/AppShell'
import { AuthPage } from '../pages/PeerunoPages'
import { developmentAuthAdapter } from '../services/authService'

const notifications = vi.hoisted(() => ({
  notifyError: vi.fn(),
  notifySuccess: vi.fn(),
  notifyInfo: vi.fn(),
  notifyWarning: vi.fn(),
}))

vi.mock('../utils/notifications', () => notifications)

let accountNumber = 0
const credentials = (password = 'correct-horse-battery') => ({
  name: 'Test Learner',
  email: `test-learner-${accountNumber++}@example.com`,
  password,
})

function renderAuth(mode, initialEntries = [`/${mode}`]) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/signup" element={<AuthPage mode="signup" />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/onboarding/welcome" element={<p>Onboarding page</p>} />
          <Route path="/dashboard" element={<p>Dashboard page</p>} />
          <Route path="/requests" element={<p>Requested page</p>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  )
}

function fillSignup({ name = 'Test Learner', email = 'learner@example.com', password = 'correct-horse-battery', confirmation = password, acceptedTerms = true } = {}) {
  fireEvent.change(screen.getByLabelText('Full name'), { target: { value: name } })
  fireEvent.change(screen.getByLabelText('Email address'), { target: { value: email } })
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: password } })
  fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: confirmation } })
  if (acceptedTerms) fireEvent.click(screen.getByRole('checkbox'))
}

describe('signup and login workflows', () => {
  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  beforeEach(() => {
    sessionStorage.clear()
    vi.clearAllMocks()
  })

  it('shows inline errors for empty signup fields', () => {
    renderAuth('signup')
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }))

    expect(screen.getByText('Enter your full name.')).toBeInTheDocument()
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument()
    expect(screen.getByText('Enter your password.')).toBeInTheDocument()
    expect(screen.getByText('Confirm your password.')).toBeInTheDocument()
    expect(screen.getByText('You must agree to the Terms of Service and Privacy Policy.')).toBeInTheDocument()
  })

  it('validates email format, password length, matching confirmation, and terms', () => {
    renderAuth('signup')
    fillSignup({
      email: 'not-an-email',
      password: 'short',
      confirmation: 'different',
      acceptedTerms: false,
    })
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }))

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()
    expect(screen.getByText('Password must be at least 12 characters.')).toBeInTheDocument()
    expect(screen.getByText('Passwords do not match.')).toBeInTheDocument()
    expect(screen.getByText('You must agree to the Terms of Service and Privacy Policy.')).toBeInTheDocument()
  })

  it('creates an account without persisting its password', async () => {
    renderAuth('signup')
    fillSignup({ email: `signup-${accountNumber++}@example.com` })
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }))

    expect(await screen.findByText('Onboarding page')).toBeInTheDocument()
    expect(notifications.notifySuccess).toHaveBeenCalledWith('Account created successfully!')
    expect(sessionStorage.getItem('peeruno.dev.auth')).not.toContain('correct-horse-battery')
  })

  it('rejects duplicate email addresses case-insensitively', async () => {
    const account = credentials()
    await developmentAuthAdapter.register(account)
    await developmentAuthAdapter.logout()

    renderAuth('signup')
    fillSignup({ email: account.email.toUpperCase() })
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }))

    expect(await screen.findByText('An account with this email already exists.')).toBeInTheDocument()
    expect(notifications.notifyError).toHaveBeenCalledWith('An account with this email already exists.')
  })

  it('shows the generic registration failure without exposing adapter details', async () => {
    vi.spyOn(developmentAuthAdapter, 'register').mockRejectedValueOnce(new Error('private adapter detail'))
    renderAuth('signup')
    fillSignup({ email: `failed-signup-${accountNumber++}@example.com` })
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }))

    expect(await screen.findByText('Unable to create your account. Please try again.')).toBeInTheDocument()
    expect(notifications.notifyError).toHaveBeenCalledWith('Unable to create your account. Please try again.')
    expect(screen.queryByText('private adapter detail')).not.toBeInTheDocument()
  })

  it('rejects incorrect credentials with the standard error state and toast', async () => {
    const account = credentials()
    await developmentAuthAdapter.register(account)
    await developmentAuthAdapter.logout()

    renderAuth('login')
    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: account.email } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'incorrect-password' } })
    fireEvent.click(screen.getByRole('button', { name: 'Log In' }))

    expect(await screen.findByText('Invalid email or password.')).toBeInTheDocument()
    expect(notifications.notifyError).toHaveBeenCalledWith('Invalid email or password.')
  })

  it('validates empty login fields inline', () => {
    renderAuth('login')
    fireEvent.click(screen.getByRole('button', { name: 'Log In' }))

    expect(screen.getByText('Enter your email address.')).toBeInTheDocument()
    expect(screen.getByText('Enter your password.')).toBeInTheDocument()
  })

  it('returns to the requested page and restores the session after remount', async () => {
    const account = credentials()
    await developmentAuthAdapter.register(account)
    await developmentAuthAdapter.logout()

    const { unmount } = renderAuth('login', [{
      pathname: '/login',
      state: { from: '/requests?tab=mine' },
    }])
    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: account.email.toUpperCase() } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: account.password } })
    fireEvent.click(screen.getByRole('button', { name: 'Log In' }))

    expect(await screen.findByText('Requested page')).toBeInTheDocument()
    expect(notifications.notifySuccess).toHaveBeenCalledWith('Welcome back to Peeruno!')
    unmount()

    render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/dashboard']}>
          <Routes>
            <Route path="/dashboard" element={<ProtectedRoute><p>Restored dashboard</p></ProtectedRoute>} />
            <Route path="/login" element={<p>Login page</p>} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>,
    )
    expect(await screen.findByText('Restored dashboard')).toBeInTheDocument()
  })

  it('logs out and shows the centralized success message', async () => {
    const account = credentials()
    await developmentAuthAdapter.register(account)

    render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/dashboard']}>
          <Routes>
            <Route path="/dashboard" element={<AppShell title="Dashboard"><p>Dashboard content</p></AppShell>} />
            <Route path="/login" element={<p>Login page</p>} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Log out' }))

    expect(await screen.findByText('Login page')).toBeInTheDocument()
    await waitFor(() => expect(notifications.notifySuccess).toHaveBeenCalledWith('Logged out successfully.'))
  })
})
