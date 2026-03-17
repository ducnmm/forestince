import { Button, Card, Table, List, Space } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { ChevronRight, TentTree, Trees, WavesLadder, Wind } from 'lucide-react'
import type { RecentBooking } from '../../domain/models'
import { formatDateAndTimeLines } from '../../utils/format'
import { Badge } from '../ui/Badge'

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

const columns: ColumnsType<RecentBooking> = [
  {
    title: 'FACILITY NAME',
    dataIndex: 'facilityName',
    key: 'facility',
    render: (name: string, record: RecentBooking) => {
      const Icon = iconByFacility[record.facilityId as keyof typeof iconByFacility] ?? TentTree
      return (
        <Space>
          <span
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              display: 'grid',
              placeItems: 'center',
              color: '#2b9440',
              background: '#eaf5ea',
            }}
          >
            <Icon size={15} strokeWidth={2} />
          </span>
          <span>{name}</span>
        </Space>
      )
    },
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
        <span style={{ color: '#66758f' }}>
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
      title={<span style={{ fontSize: 20, fontWeight: 700 }}>Recent Bookings</span>}
      extra={
        <Space>
          <Button type="primary" onClick={onOpenRequests}>
            + Booking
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
            const Icon = iconByFacility[booking.facilityId as keyof typeof iconByFacility] ?? TentTree
            const dateParts = formatDateAndTimeLines(booking.dateTime)
            return (
              <List.Item style={{ padding: '10px 0', border: 'none' }}>
                <Card size="small" style={{ width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Space>
                      <span
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 6,
                          display: 'grid',
                          placeItems: 'center',
                          color: '#2b9440',
                          background: '#eaf5ea',
                        }}
                      >
                        <Icon size={14} strokeWidth={2} />
                      </span>
                      <span style={{ fontWeight: 600 }}>{booking.facilityName}</span>
                    </Space>
                    <Badge tone={toneByStatus[booking.status]}>{booking.status.toUpperCase()}</Badge>
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: 13, color: '#6d7a91' }}>{booking.employeeName}</p>
                  <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#708097', fontSize: 13 }}>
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
