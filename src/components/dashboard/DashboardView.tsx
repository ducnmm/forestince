import { Row, Col } from 'antd'
import type { DashboardSnapshot } from '@/domain/models'
import { RecentBookingsPanel } from './RecentBookingsPanel'
import { FacilityUsagePanel } from './FacilityUsagePanel'
import { MetricCard } from '@/components/ui/MetricCard'

interface DashboardViewProps {
  snapshot: DashboardSnapshot
  onOpenRequests: () => void
}

export const DashboardView = ({ snapshot, onOpenRequests }: DashboardViewProps) => {
  return (
    <>
      <Row gutter={[12, 12]}>
        {snapshot.metrics.map((metric, index) => (
          <Col xs={24} sm={12} lg={6} key={metric.id}>
            <MetricCard metric={metric} index={index} />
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
