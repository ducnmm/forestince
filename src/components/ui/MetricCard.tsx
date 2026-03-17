import { Card, Tag } from 'antd'
import { CalendarDays, ClipboardList, Trees, UserCheck } from 'lucide-react'
import type { DashboardMetric } from '@/domain/models'

interface MetricCardProps {
  metric: DashboardMetric
  index?: number
}

const iconByType = {
  bookings: CalendarDays,
  facilities: Trees,
  users: UserCheck,
  requests: ClipboardList,
} as const

const toneToColor = {
  positive: 'var(--color-success)',
  warning: 'var(--color-warning)',
  neutral: 'var(--color-success)',
} as const

const toneToBg = {
  positive: 'var(--color-primary-bg)',
  warning: 'var(--color-warning-bg)',
  neutral: 'var(--color-primary-bg)',
} as const

export const MetricCard = ({ metric, index = 0 }: MetricCardProps) => {
  const Icon = iconByType[metric.icon]

  return (
    <Card
      size="small"
      className={`metric-card-hover animate-slide-up stagger-${index + 1}`}
      styles={{
        body: { padding: '14px 16px 18px' },
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            width: 36,
            height: 36,
            borderRadius: 'var(--radius-sm)',
            display: 'grid',
            placeItems: 'center',
            background: toneToBg[metric.tone],
            color: toneToColor[metric.tone],
          }}
        >
          <Icon size={17} strokeWidth={2.1} />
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

      <p style={{ marginTop: 12, color: 'var(--color-text-secondary)', fontSize: 14 }}>
        {metric.label}
      </p>
      <p
        style={{
          marginTop: 4,
          fontSize: 34,
          lineHeight: 1,
          fontWeight: 800,
          letterSpacing: '-0.03em',
          color: metric.tone === 'warning' ? '#c46e06' : undefined,
        }}
      >
        {metric.value}
      </p>
    </Card>
  )
}
