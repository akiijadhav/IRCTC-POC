export function validatePassengerAge(age: number): boolean {
  return Number.isInteger(age) && age >= 1 && age <= 120
}

export function validatePassengerCount(n: number): boolean {
  return Number.isInteger(n) && n >= 1 && n <= 6
}

export function validatePhone(phone: string): boolean {
  // Strip spaces, dashes, and optional +91 / 0 prefix
  const stripped = phone.replace(/[\s\-]/g, '').replace(/^(\+91|91|0)/, '')
  return /^[6-9]\d{9}$/.test(stripped)
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validateDate(dateStr: string): boolean {
  const date = new Date(dateStr)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date instanceof Date && !isNaN(date.getTime()) && date >= today
}

export function validatePassengerName(name: string): boolean {
  return /^[a-zA-Z\s]{2,50}$/.test(name.trim())
}
