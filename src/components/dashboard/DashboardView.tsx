import { Row, Col } from 'antd'
import type { DashboardSnapshot } from '../../domain/models'
import { RecentBookingsPanel } from './RecentBookingsPanel'
import { FacilityUsagePanel } from './FacilityUsagePanel'
import { MetricCard } from '../ui/MetricCard'

interface DashboardViewProps {
  snapshot: DashboardSnapshot
  onOpenRequests: () => void
}

export const DashboardView = ({ snapshot, onOpenRequests }: DashboardViewProps) => {
  return (
    <>
      <Row gutter={[12, 12]}>
        {snapshot.metrics.map((metric) => (
          <Col xs={12} sm={12} lg={6} key={metric.id}>
            <MetricCard metric={metric} />
          </Col>
        ))}
      </Row>

      <Row gutter={[12, 12]} style={{ marginTop: 12 }}>
        <Col xs={24} lg={15}>
          <RecentBookingsPanel
            bookings={snapshot.recentBookings}
            onOpenRequests={onOpenRequests}
          />
        </Col>
        <Col xs={24} lg={9}>
          <FacilityUsagePanel rows={snapshot.usageRows} />
        </Col>
      </Row>
    </>
  )
}
