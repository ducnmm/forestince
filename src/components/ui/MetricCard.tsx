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
      size="small"
      styles={{
        body: { padding: '12px 12px 14px' },
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            display: 'grid',
            placeItems: 'center',
            background: toneToBg[metric.tone],
            color: toneToColor[metric.tone],
          }}
        >
          <Icon size={16} strokeWidth={2.1} />
        </span>
        {metric.chip && (
          <Tag
            bordered={false}
            color={metric.tone === 'warning' ? 'orange' : 'green'}
            style={{ fontWeight: 700, fontSize: 11 }}
          >
            {metric.chip}
          </Tag>
        )}
      </div>

      <p style={{ marginTop: 10, color: '#6a7891', fontSize: 14 }}>{metric.label}</p>
      <p
        style={{
          marginTop: 4,
          fontSize: 32,
          lineHeight: 1,
          fontWeight: 700,
          letterSpacing: '-0.03em',
          color: metric.tone === 'warning' ? '#c46e06' : undefined,
        }}
      >
        {metric.value}
      </p>
    </Card>
  )
}
