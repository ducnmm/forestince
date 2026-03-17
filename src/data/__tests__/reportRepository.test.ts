import { describe, it, expect } from 'vitest'
import { reportRepository } from '@/data/reportRepository'

describe('reportRepository', () => {
  describe('getMonthlyRevenue', () => {
    it('returns 12 months of revenue data', async () => {
      const data = await reportRepository.getMonthlyRevenue()
      expect(data).toHaveLength(12)
    })

    it('each month has positive revenue and bookings', async () => {
      const data = await reportRepository.getMonthlyRevenue()
      for (const month of data) {
        expect(month.month).toBeTruthy()
        expect(month.revenue).toBeGreaterThan(0)
        expect(month.bookings).toBeGreaterThan(0)
      }
    })
  })

  describe('getFacilityReports', () => {
    it('returns facility reports', async () => {
      const reports = await reportRepository.getFacilityReports()
      expect(reports.length).toBeGreaterThan(0)
    })

    it('each report has valid fields', async () => {
      const reports = await reportRepository.getFacilityReports()
      for (const report of reports) {
        expect(report.facilityId).toBeTruthy()
        expect(report.facilityName).toBeTruthy()
        expect(report.revenue).toBeGreaterThan(0)
        expect(report.avgUtilization).toBeGreaterThanOrEqual(0)
        expect(report.avgUtilization).toBeLessThanOrEqual(100)
        expect(report.damageIncidents).toBeGreaterThanOrEqual(0)
      }
    })
  })

  describe('getReportSummary', () => {
    it('returns a complete report summary', async () => {
      const summary = await reportRepository.getReportSummary()
      expect(summary.totalRevenue).toBeGreaterThan(0)
      expect(summary.totalBookings).toBeGreaterThan(0)
      expect(summary.avgUtilization).toBeGreaterThan(0)
      expect(summary.monthlyRevenue).toHaveLength(12)
      expect(summary.facilityReports.length).toBeGreaterThan(0)
    })

    it('totalRevenue equals sum of facility revenues', async () => {
      const summary = await reportRepository.getReportSummary()
      const expectedTotal = summary.facilityReports.reduce(
        (sum, f) => sum + f.revenue,
        0,
      )
      expect(summary.totalRevenue).toBe(expectedTotal)
    })

    it('avgUtilization is the average of facility utilizations', async () => {
      const summary = await reportRepository.getReportSummary()
      const facilities = summary.facilityReports
      const expectedAvg = Math.round(
        facilities.reduce((sum, f) => sum + f.avgUtilization, 0) / facilities.length,
      )
      expect(summary.avgUtilization).toBe(expectedAvg)
    })
  })
})
