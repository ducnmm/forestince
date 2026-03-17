import { Space } from 'antd'
import type { BookingFilter, BookingRequest } from '../../domain/models'
import { RequestBoard } from './RequestBoard'
import { RequestFilters } from './RequestFilters'

interface RequestsViewProps {
  filter: BookingFilter
  onChangeFilter: (nextFilter: BookingFilter) => void
  requests: BookingRequest[]
  busyMap: Record<string, boolean>
  onDecision: (requestId: string, decision: 'approved' | 'rejected') => void
}

export const RequestsView = ({
  filter,
  onChangeFilter,
  requests,
  busyMap,
  onDecision,
}: RequestsViewProps) => {
  return (
    <Space direction="vertical" size={18} style={{ width: '100%' }} className="requests-view">
      <RequestFilters filter={filter} onChange={onChangeFilter} />
      <RequestBoard requests={requests} busyMap={busyMap} onDecision={onDecision} />
    </Space>
  )
}
