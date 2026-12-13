import { toast } from 'react-toastify'

const defaults = {
  position: 'top-right',
  autoClose: 3000,
  closeOnClick: true,
  pauseOnHover: true,
  theme: 'light',
}

const getToastId = (message) => `peeruno:${String(message).slice(0, 120)}`

export function notifySuccess(message, options = {}) {
  return toast.success(message, {
    ...defaults,
    toastId: getToastId(message),
    ...options,
  })
}

export function notifyError(message, options = {}) {
  return toast.error(message, {
    ...defaults,
    toastId: getToastId(message),
    ...options,
  })
}

export function notifyWarning(message, options = {}) {
  return toast.warning(message, {
    ...defaults,
    toastId: getToastId(message),
    ...options,
  })
}

export function notifyInfo(message, options = {}) {
  return toast.info(message, {
    ...defaults,
    toastId: getToastId(message),
    ...options,
  })
}

export function notifyPromise(promise, messages, options = {}) {
  return toast.promise(
    promise,
    {
      pending: messages.pending || 'Working...',
      success: messages.success || 'Completed successfully.',
      error: messages.error || 'The operation could not be completed.',
    },
    {
      ...defaults,
      ...options,
    },
  )
}

export function notifyHttpError(error, fallback = 'The request could not be completed.') {
  if (!error) {
    notifyError(fallback)
    return
  }

  if (typeof error.status === 'number') {
    if (error.status === 401) {
      notifyError('Authentication is required. Please log in again.')
      return
    }
    if (error.status === 403) {
      notifyError('You do not have permission to perform this action.')
      return
    }
    if (error.status === 400 || error.status === 422) {
      notifyError(error.message || 'Please check the entered information.')
      return
    }
    if (error.status >= 500) {
      notifyError('A server error occurred. Please try again.')
      return
    }
  }

  if (error instanceof TypeError || error.name === 'NetworkError') {
    notifyError('Network unavailable. Check your connection and try again.')
    return
  }

  notifyError(error.message || fallback)
}
