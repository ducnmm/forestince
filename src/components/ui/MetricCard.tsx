import { Card, Tag } from 'antd'
import { CalendarDays, ClipboardList, Trees, UserCheck } from 'lucide-react'
import type { DashboardMetric } from '../../domain/models'

interface MetricCardProps {
  metric: DashboardMetric
}

const iconByType = {
  bookings: CalendarDays,
  facilities: Trees,
  users: UserCheck,
  requests: ClipboardList,
} as const

const toneToColor = {
  positive: '#22923d',
  warning: '#cb7f00',
  neutral: '#22923d',
} as const

const toneToBg = {
  positive: '#e6f3e8',
  warning: '#fef2d3',
  neutral: '#e6f3e8',
} as const

export const MetricCard = ({ metric }: MetricCardProps) => {
  const Icon = iconByType[metric.icon]

  return (
    <Card
      className="metric-card"
      size="small"
      styles={{
        body: { padding: '18px 20px 20px' },
      }}
    >
      <div className="metric-card-top">
        <span
          className="metric-card-icon"
          style={{
            background: toneToBg[metric.tone],
            color: toneToColor[metric.tone],
          }}
        >
          <Icon size={16} strokeWidth={2.1} />
        </span>
        {metric.chip && (
          <Tag
            className="metric-card-chip"
            bordered={false}
            color={metric.tone === 'warning' ? 'orange' : 'green'}
            style={{ fontWeight: 700, fontSize: 11 }}
          >
            {metric.chip}
          </Tag>
        )}
      </div>

      <p className="metric-card-label">{metric.label}</p>
      <p
        className="metric-card-value"
        style={{ color: metric.tone === 'warning' ? '#c46e06' : undefined }}
      >
        {metric.value}
      </p>
    </Card>
  )
}
