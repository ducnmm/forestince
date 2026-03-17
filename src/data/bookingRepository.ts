import type {
  BookingRequest,
  BookingStatus,
  Facility,
  FacilityUsage,
  RecentBooking,
} from '../domain/models'
import {
  bookingSeed,
  facilitiesSeed,
  recentBookingsSeed,
  usageSeed,
} from './mockData'

const NETWORK_DELAY_MS = 160

const requests: BookingRequest[] = bookingSeed.map((item) => ({ ...item }))
const facilities: Facility[] = facilitiesSeed.map((item) => ({ ...item }))
const usageRows: FacilityUsage[] = usageSeed.map((item) => ({ ...item }))
const recentBookings: RecentBooking[] = recentBookingsSeed.map((item) => ({ ...item }))

const wait = async () => new Promise((resolve) => setTimeout(resolve, NETWORK_DELAY_MS))

const sortByRequestedAt = (items: BookingRequest[]) =>
  [...items].sort(
    (a, b) =>
      new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime(),
  )

export const bookingRepository = {
  async listRequests(): Promise<BookingRequest[]> {
    await wait()
    return sortByRequestedAt(requests)
  },

  async listFacilities(): Promise<Facility[]> {
    await wait()
    return [...facilities]
  },

  async listFacilityUsage(): Promise<FacilityUsage[]> {
    await wait()
    return [...usageRows]
  },

  async listRecentBookings(): Promise<RecentBooking[]> {
    await wait()
    return [...recentBookings]
  },

  async updateRequestStatus(
    requestId: string,
    status: Exclude<BookingStatus, 'pending'>,
  ): Promise<BookingRequest> {
    await wait()

    const target = requests.find((item) => item.id === requestId)
    if (!target) {
      throw new Error(`Request ${requestId} not found`)
    }

    target.status = status
    return { ...target }
  },
}
