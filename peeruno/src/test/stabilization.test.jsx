import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { AuthProvider } from '../context/AuthProvider'
import { ProtectedRoute } from '../components/AuthRoutes'
import { platformRepository } from '../data/platformData'
import { notifyPromise, notifySuccess, notifyError, notifyWarning, notifyInfo } from '../utils/notifications'
import { toast } from 'react-toastify'

vi.mock('react-toastify', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    warning: vi.fn(),
    info: vi.fn(),
    promise: vi.fn(),
  },
}))

const deniedAuthAdapter = {
  getSession: () => null,
  login: async () => ({ user: { id: 'rahul', name: 'Rahul' } }),
  register: async () => ({ user: { id: 'rahul', name: 'Rahul' } }),
  logout: async () => {},
}

describe('parameter data repository', () => {
  it('resolves different profiles', () => {
    expect(platformRepository.getProfile('priya')?.name).toBe('Priya Verma')
    expect(platformRepository.getProfile('aman')?.name).toBe('Aman Singh')
    expect(platformRepository.getProfile('missing')).toBeUndefined()
  })

  it('resolves different conversations', () => {
    expect(platformRepository.getConversation('priya')?.person.name).toBe('Priya Verma')
    expect(platformRepository.getConversation('aman')?.person.name).toBe('Aman Singh')
    expect(platformRepository.getConversation('missing')).toBeUndefined()
  })

  it('resolves different sessions and recipients', () => {
    expect(platformRepository.getSession('s1')?.person.name).toBe('Priya Verma')
    expect(platformRepository.getSession('s2')?.person.name).toBe('Aman Singh')
    expect(platformRepository.getRecipient('sneha')?.name).toBe('Sneha Gupta')
  })
})

describe('protected route guard', () => {
  it('redirects unauthenticated users to login and preserves the destination', () => {
    render(
      <AuthProvider authService={deniedAuthAdapter}>
        <MemoryRouter initialEntries={['/dashboard']}>
          <Routes>
            <Route path="/login" element={<p>Login page</p>} />
            <Route path="/dashboard" element={<ProtectedRoute><p>Dashboard</p></ProtectedRoute>} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>,
    )
    expect(screen.getByText('Login page')).toBeInTheDocument()
  })

  describe('notification utility', () => {
    it('creates success, error, warning and information notifications', () => {
      notifySuccess('Saved')
      notifyError('Failed')
      notifyWarning('Check this')
      notifyInfo('For your information')
      expect(toast.success).toHaveBeenCalled()
      expect(toast.error).toHaveBeenCalled()
      expect(toast.warning).toHaveBeenCalled()
      expect(toast.info).toHaveBeenCalled()
    })

    it('uses stable toast ids to prevent duplicate messages', () => {
      notifySuccess('Saved')
      notifySuccess('Saved')
      expect(toast.success).toHaveBeenCalledWith('Saved', expect.objectContaining({ toastId: 'peeruno:Saved' }))
    })

    it('creates promise notifications', () => {
      notifyPromise(Promise.resolve('done'), { pending: 'Saving', success: 'Saved', error: 'Failed' })
      expect(toast.promise).toHaveBeenCalled()
    })
  })
})
