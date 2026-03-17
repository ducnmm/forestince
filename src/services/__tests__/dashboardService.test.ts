import { describe, it, expect } from 'vitest'
import { dashboardService } from '@/services/dashboardService'

describe('dashboardService', () => {
  describe('getSnapshot', () => {
    it('returns a complete dashboard snapshot', async () => {
      const snapshot = await dashboardService.getSnapshot()
      expect(snapshot).toHaveProperty('metrics')
      expect(snapshot).toHaveProperty('pendingRequests')
      expect(snapshot).toHaveProperty('usageRows')
      expect(snapshot).toHaveProperty('recentBookings')
    })

    it('returns 4 metric cards', async () => {
      const snapshot = await dashboardService.getSnapshot()
      expect(snapshot.metrics).toHaveLength(4)
    })

    it('returns metrics with required fields', async () => {
      const snapshot = await dashboardService.getSnapshot()
      for (const metric of snapshot.metrics) {
        expect(metric).toHaveProperty('id')
        expect(metric).toHaveProperty('label')
        expect(metric).toHaveProperty('value')
        expect(metric).toHaveProperty('icon')
        expect(metric).toHaveProperty('tone')
      }
    })

    it('pending requests metric shows expected value', async () => {
      const snapshot = await dashboardService.getSnapshot()
      const pendingMetric = snapshot.metrics.find((m) => m.id === 'pending-requests')
      expect(pendingMetric).toBeDefined()
      expect(pendingMetric!.value).toBe('12')
    })

    it('all pending requests have status "pending"', async () => {
      const snapshot = await dashboardService.getSnapshot()
      for (const request of snapshot.pendingRequests) {
        expect(request.status).toBe('pending')
      }
    })

    it('usage rows merge facility info with usage data', async () => {
      const snapshot = await dashboardService.getSnapshot()
      expect(snapshot.usageRows.length).toBeGreaterThan(0)
      for (const row of snapshot.usageRows) {
        // Should have facility fields
        expect(row.name).toBeTruthy()
        expect(row.zone).toBeTruthy()
        // Should have usage fields
        expect(row.utilizationPercent).toBeGreaterThanOrEqual(0)
        expect(row.activeBookings).toBeGreaterThanOrEqual(0)
      }
    })
  })

  describe('getFilteredRequests', () => {
    it('returns all requests with default filter', async () => {
      const results = await dashboardService.getFilteredRequests({
        search: '',
        priority: 'all',
        status: 'all',
      })
      expect(results.length).toBeGreaterThan(0)
    })

    it('filters by priority', async () => {
      const highOnly = await dashboardService.getFilteredRequests({
        search: '',
        priority: 'high',
        status: 'all',
      })
      for (const request of highOnly) {
        expect(request.priority).toBe('high')
      }
    })

    it('filters by status', async () => {
      const pendingOnly = await dashboardService.getFilteredRequests({
        search: '',
        priority: 'all',
        status: 'pending',
      })
      for (const request of pendingOnly) {
        expect(request.status).toBe('pending')
      }
    })

    it('filters by search query (company name)', async () => {
      const results = await dashboardService.getFilteredRequests({
        search: 'Nimbus',
        priority: 'all',
        status: 'all',
      })
      expect(results.length).toBeGreaterThan(0)
      expect(results[0].company).toContain('Nimbus')
    })

    it('filters by search query (request ID)', async () => {
      const results = await dashboardService.getFilteredRequests({
        search: 'REQ-1201',
        priority: 'all',
        status: 'all',
      })
      expect(results.length).toBe(1)
      expect(results[0].id).toBe('REQ-1201')
    })

    it('returns empty array for non-matching search', async () => {
      const results = await dashboardService.getFilteredRequests({
        search: 'zzzmissingcompany',
        priority: 'all',
        status: 'all',
      })
      expect(results).toHaveLength(0)
    })

    it('combines multiple filters', async () => {
      const results = await dashboardService.getFilteredRequests({
        search: '',
        priority: 'high',
        status: 'pending',
      })
      for (const request of results) {
        expect(request.priority).toBe('high')
        expect(request.status).toBe('pending')
      }
    })
  })
})
