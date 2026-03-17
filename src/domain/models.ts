export type BookingStatus = 'pending' | 'approved' | 'rejected'

export type RequestPriority = 'normal' | 'high'

export type RecentBookingStatus =
  | 'confirmed'
  | 'pending'
  | 'completed'
  | 'cancelled'

export type MetricIcon = 'bookings' | 'facilities' | 'users' | 'requests'

export type MetricTone = 'positive' | 'warning' | 'neutral'

export interface Facility {
  id: string
  name: string
  zone: string
  capacity: number
}

export interface BookingRequest {
  id: string
  company: string
  contactName: string
  facilityId: string
  eventDate: string
  durationHours: number
  attendees: number
  purpose: string
  requestedAt: string
  priority: RequestPriority
  status: BookingStatus
}

export interface FacilityUsage {
  facilityId: string
  activeBookings: number
  utilizationPercent: number
  maintenanceFlag: boolean
}

export interface RecentBooking {
  id: string
  facilityId: string
  facilityName: string
  employeeName: string
  dateTime: string
  status: RecentBookingStatus
}

export interface DashboardMetric {
  id: string
  label: string
  value: string
  chip?: string
  icon: MetricIcon
  tone: MetricTone
}

export interface DashboardSnapshot {
  metrics: DashboardMetric[]
  pendingRequests: BookingRequest[]
  usageRows: Array<FacilityUsage & Facility>
  recentBookings: RecentBooking[]
}

export interface BookingFilter {
  search: string
  priority: 'all' | RequestPriority
  status: 'all' | BookingStatus
}

/* ── Reports ──────────────────────────────────── */

export interface MonthlyRevenue {
  month: string
  revenue: number
  bookings: number
}

export interface FacilityReport {
  facilityId: string
  facilityName: string
  zone: string
  totalBookings: number
  revenue: number
  avgUtilization: number
  damageIncidents: number
}

export interface ReportSummary {
  totalRevenue: number
  revenueChange: number
  totalBookings: number
  bookingsChange: number
  avgUtilization: number
  utilizationChange: number
  damageIncidents: number
  monthlyRevenue: MonthlyRevenue[]
  facilityReports: FacilityReport[]
}

