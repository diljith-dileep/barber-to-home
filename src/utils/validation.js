export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i

export function validateEmail(value = '') {
  if (!String(value).trim()) return 'Enter your email address.'
  if (!EMAIL_PATTERN.test(String(value).trim())) return 'Enter a valid email address.'
  return ''
}

export function validateName(value = '') {
  const name = String(value).trim().replace(/\s+/g, ' ')
  if (name.length < 2) return 'Enter your full name.'
  if (name.length > 80) return 'Name must be 80 characters or fewer.'
  return ''
}

export function validatePhone(value = '') {
  const digits = String(value).replace(/\D/g, '')
  if (!digits) return 'Enter your phone number.'
  if (digits.length < 7 || digits.length > 15) return 'Enter a valid phone number (7-15 digits).'
  return ''
}

export function validateLocation(value = '') {
  const location = String(value).trim().replace(/\s+/g, ' ')
  if (!location) return 'Enter your address or location.'
  if (location.length < 5) return 'Enter a more complete address or location.'
  if (location.length > 300) return 'Location must be 300 characters or fewer.'
  return ''
}

export function passwordChecks(value = '') {
  const password = String(value)
  return {
    length: password.length >= 8 && password.length <= 128,
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    number: /\d/.test(password),
  }
}

export function validatePassword(value = '') {
  const password = String(value)
  const checks = passwordChecks(password)

  if (!password) return 'Enter a password.'
  if (!checks.length) return 'Password must be 8-128 characters.'
  if (!checks.lower || !checks.upper || !checks.number) {
    return 'Use at least one uppercase letter, one lowercase letter and one number.'
  }

  return ''
}

export function validateConfirmation(password = '', confirmation = '') {
  if (!confirmation) return 'Confirm your password.'
  if (String(password) !== String(confirmation)) return 'Passwords do not match.'
  return ''
}
