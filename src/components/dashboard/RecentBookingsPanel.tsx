import { Button, Card, Table, List, Space } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { ChevronRight, TentTree, Trees, WavesLadder, Wind } from 'lucide-react'
import type { RecentBooking } from '@/domain/models'
import { formatDateAndTimeLines } from '@/utils/format'
import { Badge } from '@/components/ui/Badge'

interface RecentBookingsPanelProps {
  bookings: RecentBooking[]
  onOpenRequests: () => void
}

const iconByFacility = {
  'FAC-001': TentTree,
  'FAC-002': Trees,
  'FAC-003': Wind,
  'FAC-004': WavesLadder,
  'FAC-005': TentTree,
} as const

const toneByStatus = {
  confirmed: 'confirmed',
  pending: 'pending',
  completed: 'completed',
  cancelled: 'cancelled',
} as const

const FacilityIcon = ({ facilityId, size = 15 }: { facilityId: string; size?: number }) => {
  const Icon = iconByFacility[facilityId as keyof typeof iconByFacility] ?? TentTree
  return (
    <span
      style={{
        width: size + 17,
        height: size + 17,
        borderRadius: 'var(--radius-sm)',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--color-success)',
        background: 'var(--color-primary-muted)',
        flexShrink: 0,
      }}
    >
      <Icon size={size} strokeWidth={2} />
    </span>
  )
}

const columns: ColumnsType<RecentBooking> = [
  {
    title: 'FACILITY NAME',
    dataIndex: 'facilityName',
    key: 'facility',
    render: (name: string, record: RecentBooking) => (
      <Space>
        <FacilityIcon facilityId={record.facilityId} />
        <span>{name}</span>
      </Space>
    ),
  },
  {
    title: 'EMPLOYEE NAME',
    dataIndex: 'employeeName',
    key: 'employee',
  },
  {
    title: 'DATE/TIME',
    dataIndex: 'dateTime',
    key: 'dateTime',
    render: (dt: string) => {
      const parts = formatDateAndTimeLines(dt)
      return (
        <span style={{ color: 'var(--color-text-secondary)' }}>
          {parts.date}, {parts.time}
        </span>
      )
    },
  },
  {
    title: 'STATUS',
    dataIndex: 'status',
    key: 'status',
    render: (status: RecentBooking['status']) => (
      <Badge tone={toneByStatus[status]}>{status.toUpperCase()}</Badge>
    ),
  },
]

export const RecentBookingsPanel = ({
  bookings,
  onOpenRequests,
}: RecentBookingsPanelProps) => {
  return (
    <Card
      className="animate-slide-up stagger-2"
      title={<span style={{ fontSize: 20, fontWeight: 700 }}>Recent Bookings</span>}
      extra={
        <Space>
          <Button type="primary" onClick={onOpenRequests} icon={<span style={{ fontSize: 14 }}>⊕</span>}>
            Add Booking
          </Button>
          <Button type="link" onClick={onOpenRequests}>
            View All
          </Button>
        </Space>
      }
      styles={{ body: { padding: 0 } }}
    >
      {/* Desktop table */}
      <div className="desktop-only">
        <Table
          dataSource={bookings}
          columns={columns}
          rowKey="id"
          pagination={false}
          size="middle"
        />
      </div>

      {/* Mobile list */}
      <div className="mobile-only" style={{ padding: '0 12px 12px' }}>
        <List
          dataSource={bookings.slice(0, 3)}
          renderItem={(booking) => {
            const dateParts = formatDateAndTimeLines(booking.dateTime)
            return (
              <List.Item style={{ padding: '10px 0', border: 'none' }}>
                <Card size="small" style={{ width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Space>
                      <FacilityIcon facilityId={booking.facilityId} size={14} />
                      <span style={{ fontWeight: 600 }}>{booking.facilityName}</span>
                    </Space>
                    <Badge tone={toneByStatus[booking.status]}>{booking.status.toUpperCase()}</Badge>
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: 13, color: 'var(--color-text-secondary)' }}>{booking.employeeName}</p>
                  <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--color-text-muted)', fontSize: 13 }}>
                    <span>{dateParts.date}, {dateParts.time}</span>
                    <ChevronRight size={14} strokeWidth={2} />
                  </div>
                </Card>
              </List.Item>
            )
          }}
        />
      </div>
    </Card>
  )
}
