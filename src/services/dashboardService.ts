import { bookingRepository } from '../data/bookingRepository'
import type {
  BookingFilter,
  BookingRequest,
  DashboardMetric,
  DashboardSnapshot,
} from '../domain/models'

const buildMetrics = (): DashboardMetric[] => {
  return [
    {
      id: 'total-bookings',
      label: 'Total Bookings',
      value: '1,284',
      chip: '+12%',
      icon: 'bookings',
      tone: 'positive',
    },
    {
      id: 'active-facilities',
      label: 'Active Facilities',
      value: '24',
      icon: 'facilities',
      tone: 'neutral',
    },
    {
      id: 'registered-users',
      label: 'Registered Users',
      value: '856',
      chip: '+5.2%',
      icon: 'users',
      tone: 'positive',
    },
    {
      id: 'pending-requests',
      label: 'Pending Requests',
      value: '12',
      chip: 'New',
      icon: 'requests',
      tone: 'warning',
    },
  ]
}

const filterByPriority = (
  requests: BookingRequest[],
  priority: BookingFilter['priority'],
) => {
  if (priority === 'all') {
    return requests
  }

  return requests.filter((request) => request.priority === priority)
}

const filterByStatus = (requests: BookingRequest[], status: BookingFilter['status']) => {
  if (status === 'all') {
    return requests
  }

  return requests.filter((request) => request.status === status)
}

const normalize = (value: string) => value.trim().toLowerCase()

const filterBySearch = (requests: BookingRequest[], search: string) => {
  const query = normalize(search)
  if (!query) {
    return requests
  }

  return requests.filter((request) => {
    const fields = [
      request.id,
      request.company,
      request.contactName,
      request.purpose,
      request.facilityId,
    ]

    return fields.some((field) => normalize(field).includes(query))
  })
}

export const dashboardService = {
  async getSnapshot(): Promise<DashboardSnapshot> {
    const [requests, facilities, usage, recentBookings] = await Promise.all([
      bookingRepository.listRequests(),
      bookingRepository.listFacilities(),
      bookingRepository.listFacilityUsage(),
      bookingRepository.listRecentBookings(),
    ])

    const facilityById = new Map(facilities.map((facility) => [facility.id, facility]))

    const usageRows = usage
      .map((row) => {
        const facility = facilityById.get(row.facilityId)
        if (!facility) {
          return null
        }

        return {
          ...row,
          ...facility,
        }
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item))

    return {
      metrics: buildMetrics(),
      pendingRequests: requests.filter((request) => request.status === 'pending'),
      usageRows,
      recentBookings,
    }
  },

  async getFilteredRequests(filter: BookingFilter): Promise<BookingRequest[]> {
    const requests = await bookingRepository.listRequests()

    return filterBySearch(
      filterByStatus(filterByPriority(requests, filter.priority), filter.status),
      filter.search,
    )
  },

  async decideRequest(requestId: string, decision: 'approved' | 'rejected') {
    return bookingRepository.updateRequestStatus(requestId, decision)
  },
}
