import { Button, Card, Progress, Typography, message } from 'antd'
import { ArrowUpRight, TrendingUp } from 'lucide-react'
import type { DashboardSnapshot } from '../../domain/models'
import heroImage from '../../assets/hero.png'

const { Text, Title } = Typography

interface FacilityUsagePanelProps {
  rows: DashboardSnapshot['usageRows']
}

export const FacilityUsagePanel = ({ rows }: FacilityUsagePanelProps) => {
  return (
    <div className="facility-usage-stack">
      <Card
        title={<span style={{ fontSize: 20, fontWeight: 700 }}>Facility Usage</span>}
        className="facility-usage-card"
      >
        <div className="facility-usage-list">
          {rows.map((row) => (
            <div key={row.id} className="facility-usage-row">
              <div className="facility-usage-row-head">
                <Text className="facility-usage-name">{row.name}</Text>
                <Text strong className="facility-usage-value">{row.utilizationPercent}%</Text>
              </div>
              <Progress
                className="facility-usage-progress"
                percent={row.utilizationPercent}
                showInfo={false}
                strokeColor="#24943e"
                trailColor="#e8edf3"
                size="small"
              />
            </div>
          ))}
        </div>

        <div className="usage-popular-card">
          <Text type="secondary" style={{ fontSize: 13 }}>Most Popular This Week</Text>
          <Title level={5} style={{ margin: '2px 0 0', display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={16} strokeWidth={2} style={{ color: '#2f8f43' }} />
            Old Oak Forest Trail
          </Title>
        </div>
      </Card>

      <Card
        size="small"
        className="campus-map-card"
        styles={{ body: { padding: 0 } }}
      >
        <div
          className="campus-map-visual"
          style={{ backgroundImage: `linear-gradient(180deg, rgba(14, 30, 20, 0.06), rgba(14, 30, 20, 0.28)), url(${heroImage})` }}
        >
          <p className="campus-map-title">CAMPUS MAP VIEW</p>
        </div>
        <div className="campus-map-footer">
          <span>Last updated: 2h ago</span>
          <Button
            type="link"
            size="small"
            onClick={() => message.info('Full Map — Coming soon')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 3, padding: 0 }}
          >
            Full Map
            <ArrowUpRight size={14} strokeWidth={2.3} />
          </Button>
        </div>
      </Card>
    </div>
  )
}
