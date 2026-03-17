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
    <div className="dashboard-view">
      <Row gutter={[18, 18]}>
        {snapshot.metrics.map((metric) => (
          <Col xs={12} sm={12} lg={6} key={metric.id}>
            <MetricCard metric={metric} />
          </Col>
        ))}
      </Row>

      <Row gutter={[18, 18]} style={{ marginTop: 18 }} align="stretch">
        <Col xs={24} lg={16} style={{ display: 'flex' }}>
          <RecentBookingsPanel
            bookings={snapshot.recentBookings}
            onOpenRequests={onOpenRequests}
          />
        </Col>
        <Col xs={24} lg={8} style={{ display: 'flex' }}>
          <FacilityUsagePanel rows={snapshot.usageRows} />
        </Col>
      </Row>
    </div>
  )
}
