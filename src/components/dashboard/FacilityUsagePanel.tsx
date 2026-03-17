import { Button, Card, Progress, Typography, message } from 'antd'
import { ArrowUpRight, TrendingUp } from 'lucide-react'
import type { DashboardSnapshot } from '@/domain/models'

const { Text, Title } = Typography

interface FacilityUsagePanelProps {
  rows: DashboardSnapshot['usageRows']
}

export const FacilityUsagePanel = ({ rows }: FacilityUsagePanelProps) => {
  // Compute most popular facility dynamically
  const mostPopular = rows.length > 0
    ? [...rows].sort((a, b) => b.utilizationPercent - a.utilizationPercent)[0]
    : null

  return (
    <Card
      className="animate-slide-up stagger-3"
      title={<span style={{ fontSize: 20, fontWeight: 700 }}>Facility Usage</span>}
    >
      <div style={{ display: 'grid', gap: 18 }}>
        {rows.map((row) => (
          <div key={row.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <Text>{row.name}</Text>
              <Text strong style={{ color: '#24943e' }}>{row.utilizationPercent}%</Text>
            </div>
            <Progress
              percent={row.utilizationPercent}
              showInfo={false}
              strokeColor="#24943e"
              trailColor="#e8edf3"
              size="small"
            />
          </div>
        ))}
      </div>

      {mostPopular && (
        <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: 14, marginTop: 18 }}>
          <Text type="secondary" style={{ fontSize: 14 }}>Most Popular This Week</Text>
          <Title level={5} style={{ margin: '8px 0 0', display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={16} strokeWidth={2} style={{ color: 'var(--color-success)' }} />
            {mostPopular.name}
          </Title>
        </div>
      )}

      <Card
        size="small"
        style={{ marginTop: 16, overflow: 'hidden' }}
        styles={{ body: { padding: 0 } }}
      >
        <div
          style={{
            height: 154,
            position: 'relative',
            background:
              'linear-gradient(155deg, #19371f, #31503b 50%, #3d603a)',
          }}
        >
          <p
            style={{
              position: 'absolute',
              left: 14,
              bottom: 14,
              color: '#f2f6ea',
              fontWeight: 800,
              letterSpacing: '0.06em',
              fontSize: 20,
              margin: 0,
              textTransform: 'uppercase',
            }}
          >
            Campus Map View
          </p>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 12px',
            color: 'var(--color-text-dim)',
            fontSize: 14,
          }}
        >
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
    </Card>
  )
}
