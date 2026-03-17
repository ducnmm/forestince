import { Button, Card, Space, Table } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import type { BookingRequest } from '../../domain/models'
import { formatDate, toStatusLabel } from '../../utils/format'
import { Badge } from '../ui/Badge'

interface RequestBoardProps {
  requests: BookingRequest[]
  busyMap: Record<string, boolean>
  onDecision: (requestId: string, decision: 'approved' | 'rejected') => void
}

export const RequestBoard = ({ requests, busyMap, onDecision }: RequestBoardProps) => {
  const columns: ColumnsType<BookingRequest> = [
    {
      title: 'Request',
      dataIndex: 'id',
      key: 'request',
      render: (id: string, record: BookingRequest) => (
        <div>
          <strong>{id}</strong>
          <div style={{ color: '#6f7f98', fontSize: 12 }}>{record.company}</div>
        </div>
      ),
    },
    {
      title: 'Event date',
      key: 'eventDate',
      render: (_: unknown, record: BookingRequest) => (
        <div>
          <div>{formatDate(record.eventDate)}</div>
          <div style={{ color: '#6f7f98', fontSize: 12 }}>{record.durationHours}h slot</div>
        </div>
      ),
    },
    {
      title: 'Attendees',
      dataIndex: 'attendees',
      key: 'attendees',
    },
    {
      title: 'Purpose',
      dataIndex: 'purpose',
      key: 'purpose',
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: BookingRequest['priority']) => (
        <Badge tone={priority}>{priority.toUpperCase()}</Badge>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: BookingRequest['status']) => (
        <Badge tone={status}>{toStatusLabel(status)}</Badge>
      ),
    },
    {
      title: 'Decision',
      key: 'decision',
      render: (_: unknown, record: BookingRequest) => {
        const busy = Boolean(busyMap[record.id])
        const disabled = busy || record.status !== 'pending'
        return (
          <Space size={4}>
            <Button
              size="small"
              type="primary"
              style={{
                background: disabled ? undefined : '#def3e2',
                color: disabled ? undefined : '#198a3a',
                borderColor: 'transparent',
                fontWeight: 700,
              }}
              disabled={disabled}
              loading={busy}
              onClick={() => onDecision(record.id, 'approved')}
            >
              Approve
            </Button>
            <Button
              size="small"
              danger
              style={{
                background: disabled ? undefined : '#fde4e1',
                borderColor: 'transparent',
                fontWeight: 700,
              }}
              disabled={disabled}
              onClick={() => onDecision(record.id, 'rejected')}
            >
              Reject
            </Button>
          </Space>
        )
      },
    },
  ]

  return (
    <Card
      title="Booking Requests"
      extra={<span style={{ color: '#7b879b', fontSize: 13 }}>{requests.length} records shown</span>}
      styles={{ body: { padding: 0 } }}
    >
      <Table
        dataSource={requests}
        columns={columns}
        rowKey="id"
        pagination={false}
        size="middle"
        scroll={{ x: 720 }}
      />
    </Card>
  )
}
