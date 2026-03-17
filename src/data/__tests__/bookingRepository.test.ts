import { describe, it, expect, beforeEach } from 'vitest'
import { bookingRepository } from '@/data/bookingRepository'

describe('bookingRepository', () => {
  describe('listRequests', () => {
    it('returns an array of booking requests', async () => {
      const requests = await bookingRepository.listRequests()
      expect(requests).toBeInstanceOf(Array)
      expect(requests.length).toBeGreaterThan(0)
    })

    it('returns requests sorted by requestedAt (newest first)', async () => {
      const requests = await bookingRepository.listRequests()
      for (let i = 1; i < requests.length; i++) {
        const prev = new Date(requests[i - 1].requestedAt).getTime()
        const curr = new Date(requests[i].requestedAt).getTime()
        expect(prev).toBeGreaterThanOrEqual(curr)
      }
    })

    it('each request has required fields', async () => {
      const requests = await bookingRepository.listRequests()
      const first = requests[0]
      expect(first).toHaveProperty('id')
      expect(first).toHaveProperty('company')
      expect(first).toHaveProperty('contactName')
      expect(first).toHaveProperty('facilityId')
      expect(first).toHaveProperty('status')
      expect(first).toHaveProperty('priority')
    })
  })

  describe('listFacilities', () => {
    it('returns an array of facilities', async () => {
      const facilities = await bookingRepository.listFacilities()
      expect(facilities).toBeInstanceOf(Array)
      expect(facilities.length).toBeGreaterThan(0)
    })

    it('each facility has id, name, zone, and capacity', async () => {
      const facilities = await bookingRepository.listFacilities()
      for (const facility of facilities) {
        expect(facility.id).toBeTruthy()
        expect(facility.name).toBeTruthy()
        expect(facility.zone).toBeTruthy()
        expect(facility.capacity).toBeGreaterThan(0)
      }
    })
  })

  describe('listFacilityUsage', () => {
    it('returns usage data with valid utilization percentages', async () => {
      const usage = await bookingRepository.listFacilityUsage()
      expect(usage.length).toBeGreaterThan(0)
      for (const row of usage) {
        expect(row.utilizationPercent).toBeGreaterThanOrEqual(0)
        expect(row.utilizationPercent).toBeLessThanOrEqual(100)
      }
    })
  })

  describe('listRecentBookings', () => {
    it('returns recent bookings with valid statuses', async () => {
      const bookings = await bookingRepository.listRecentBookings()
      const validStatuses = ['confirmed', 'pending', 'completed', 'cancelled']
      expect(bookings.length).toBeGreaterThan(0)
      for (const booking of bookings) {
        expect(validStatuses).toContain(booking.status)
      }
    })
  })

  describe('updateRequestStatus', () => {
    beforeEach(async () => {
      // Reset by loading fresh data — note: in real tests you'd use fixtures
    })

    it('updates a pending request to approved', async () => {
      const requests = await bookingRepository.listRequests()
      const pendingRequest = requests.find((r) => r.status === 'pending')
      if (!pendingRequest) return

      const updated = await bookingRepository.updateRequestStatus(
        pendingRequest.id,
        'approved',
      )
      expect(updated.status).toBe('approved')
      expect(updated.id).toBe(pendingRequest.id)
    })

    it('throws error for non-existent request', async () => {
      await expect(
        bookingRepository.updateRequestStatus('NONEXISTENT', 'approved'),
      ).rejects.toThrow('not found')
    })
  })
})
