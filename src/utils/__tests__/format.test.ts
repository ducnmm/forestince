import { describe, it, expect } from 'vitest'
import { formatDate, formatDateTime, formatDateAndTimeLines, toStatusLabel } from '@/utils/format'

describe('formatDate', () => {
  it('formats an ISO date string into "Mon DD, YYYY" format', () => {
    const result = formatDate('2026-10-24T09:00:00Z')
    expect(result).toContain('Oct')
    expect(result).toContain('24')
    expect(result).toContain('2026')
  })

  it('handles different months correctly', () => {
    const result = formatDate('2026-03-15T16:10:00Z')
    expect(result).toContain('Mar')
    expect(result).toContain('15')
  })
})

describe('formatDateTime', () => {
  it('returns a string containing month, day, and time', () => {
    const result = formatDateTime('2026-10-24T09:00:00Z')
    expect(result).toContain('Oct')
    expect(result).toContain('24')
  })
})

describe('formatDateAndTimeLines', () => {
  it('returns separate date and time strings', () => {
    const result = formatDateAndTimeLines('2026-10-24T09:00:00Z')
    expect(result).toHaveProperty('date')
    expect(result).toHaveProperty('time')
    expect(result.date).toContain('Oct')
  })
})

describe('toStatusLabel', () => {
  it('capitalizes the first letter of a status string', () => {
    expect(toStatusLabel('pending')).toBe('Pending')
    expect(toStatusLabel('approved')).toBe('Approved')
    expect(toStatusLabel('rejected')).toBe('Rejected')
  })

  it('handles single-character strings', () => {
    expect(toStatusLabel('p')).toBe('P')
  })

  it('preserves already-capitalized strings', () => {
    expect(toStatusLabel('Confirmed')).toBe('Confirmed')
  })
})
