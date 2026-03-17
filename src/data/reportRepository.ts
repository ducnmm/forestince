import type { FacilityReport, MonthlyRevenue, ReportSummary } from '@/domain/models'
import { bookingRepository } from './bookingRepository'

const monthlyRevenueSeed: MonthlyRevenue[] = [
  { month: 'Jan', revenue: 42_500, bookings: 84 },
  { month: 'Feb', revenue: 38_200, bookings: 76 },
  { month: 'Mar', revenue: 51_800, bookings: 102 },
  { month: 'Apr', revenue: 47_600, bookings: 94 },
  { month: 'May', revenue: 55_300, bookings: 110 },
  { month: 'Jun', revenue: 61_200, bookings: 121 },
  { month: 'Jul', revenue: 58_700, bookings: 116 },
  { month: 'Aug', revenue: 63_400, bookings: 126 },
  { month: 'Sep', revenue: 59_100, bookings: 118 },
  { month: 'Oct', revenue: 67_800, bookings: 134 },
  { month: 'Nov', revenue: 54_200, bookings: 108 },
  { month: 'Dec', revenue: 48_900, bookings: 97 },
]

const facilityReportsSeed: FacilityReport[] = [
  {
    facilityId: 'FAC-001',
    facilityName: 'Old Oak Forest Trail',
    zone: 'Northern Belt',
    totalBookings: 342,
    revenue: 89_400,
    avgUtilization: 84,
    damageIncidents: 2,
  },
  {
    facilityId: 'FAC-002',
    facilityName: 'Zen Garden Deck',
    zone: 'East Grove',
    totalBookings: 278,
    revenue: 72_600,
    avgUtilization: 72,
    damageIncidents: 0,
  },
  {
    facilityId: 'FAC-003',
    facilityName: 'Silent Pods',
    zone: 'South Corner',
    totalBookings: 196,
    revenue: 51_200,
    avgUtilization: 61,
    damageIncidents: 1,
  },
  {
    facilityId: 'FAC-004',
    facilityName: 'Crystal Spring',
    zone: 'West Ridge',
    totalBookings: 158,
    revenue: 41_300,
    avgUtilization: 48,
    damageIncidents: 0,
  },
  {
    facilityId: 'FAC-005',
    facilityName: 'Birch Meditation Hut',
    zone: 'Central Lane',
    totalBookings: 124,
    revenue: 32_400,
    avgUtilization: 35,
    damageIncidents: 3,
  },
]

const NETWORK_DELAY_MS = 160

const wait = async () => new Promise((resolve) => setTimeout(resolve, NETWORK_DELAY_MS))

export const reportRepository = {
  async getMonthlyRevenue(): Promise<MonthlyRevenue[]> {
    await wait()
    return [...monthlyRevenueSeed]
  },

  async getFacilityReports(): Promise<FacilityReport[]> {
    await wait()
    return [...facilityReportsSeed]
  },

  async getReportSummary(): Promise<ReportSummary> {
    const [monthly, facilities, requests] = await Promise.all([
      this.getMonthlyRevenue(),
      this.getFacilityReports(),
      bookingRepository.listRequests(),
    ])

    const totalRevenue = facilities.reduce((sum, f) => sum + f.revenue, 0)
    const totalBookings = requests.length
    const avgUtilization = Math.round(
      facilities.reduce((sum, f) => sum + f.avgUtilization, 0) / facilities.length,
    )
    const damageIncidents = facilities.reduce((sum, f) => sum + f.damageIncidents, 0)

    return {
      totalRevenue,
      revenueChange: 12.4,
      totalBookings,
      bookingsChange: 8.2,
      avgUtilization,
      utilizationChange: -2.1,
      damageIncidents,
      monthlyRevenue: monthly,
      facilityReports: facilities,
    }
  },
}
