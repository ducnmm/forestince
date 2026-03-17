import { useCallback, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboardService'
import type { BookingFilter } from '../domain/models'

const defaultFilter: BookingFilter = {
  search: '',
  priority: 'all',
  status: 'all',
}

const toErrorMessage = (error: unknown) => {
  if (error instanceof Error) {
    return error.message
  }

  return null
}

export const useForestinceData = () => {
  const [filter, setFilter] = useState<BookingFilter>(defaultFilter)
  const [busyMap, setBusyMap] = useState<Record<string, boolean>>({})
  const [actionError, setActionError] = useState<string | null>(null)

  const queryClient = useQueryClient()

  const snapshotQuery = useQuery({
    queryKey: ['dashboard', 'snapshot'],
    queryFn: dashboardService.getSnapshot,
  })

  const requestsQuery = useQuery({
    queryKey: [
      'dashboard',
      'requests',
      filter.search,
      filter.priority,
      filter.status,
    ],
    queryFn: () => dashboardService.getFilteredRequests(filter),
  })

  const decisionMutation = useMutation({
    mutationFn: (payload: {
      requestId: string
      decision: 'approved' | 'rejected'
    }) => dashboardService.decideRequest(payload.requestId, payload.decision),
    onMutate: ({ requestId }) => {
      setActionError(null)
      setBusyMap((current) => ({
        ...current,
        [requestId]: true,
      }))
    },
    onError: (error, variables) => {
      setBusyMap((current) => ({
        ...current,
        [variables.requestId]: false,
      }))
      setActionError(toErrorMessage(error) ?? 'Cannot update request status.')
    },
    onSuccess: async (_, variables) => {
      setBusyMap((current) => ({
        ...current,
        [variables.requestId]: false,
      }))

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['dashboard', 'snapshot'] }),
        queryClient.invalidateQueries({ queryKey: ['dashboard', 'requests'] }),
      ])
    },
  })

  const decideRequest = useCallback(
    async (requestId: string, decision: 'approved' | 'rejected') => {
      await decisionMutation.mutateAsync({ requestId, decision })
    },
    [decisionMutation],
  )

  const reload = useCallback(async () => {
    setActionError(null)

    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'snapshot'] }),
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'requests'] }),
    ])
  }, [queryClient])

  return {
    filter,
    setFilter,
    snapshot: snapshotQuery.data ?? null,
    requests: requestsQuery.data ?? [],
    loading: snapshotQuery.isLoading || requestsQuery.isLoading,
    error:
      actionError ??
      toErrorMessage(snapshotQuery.error) ??
      toErrorMessage(requestsQuery.error),
    busyMap,
    decideRequest,
    reload,
  }
}
