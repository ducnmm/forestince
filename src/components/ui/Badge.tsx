import { Tag } from 'antd'

const colorMap: Record<string, string> = {
  confirmed: 'green',
  approved: 'green',
  ok: 'green',
  pending: 'orange',
  warning: 'orange',
  new: 'orange',
  high: 'volcano',
  completed: 'blue',
  normal: 'blue',
  cancelled: 'red',
  rejected: 'red',
}

interface BadgeProps {
  tone:
    | 'high'
    | 'normal'
    | 'pending'
    | 'approved'
    | 'rejected'
    | 'warning'
    | 'ok'
    | 'confirmed'
    | 'completed'
    | 'cancelled'
    | 'new'
  children: string
}

export const Badge = ({ tone, children }: BadgeProps) => {
  return (
    <Tag color={colorMap[tone] ?? 'default'} bordered={false}>
      {children}
    </Tag>
  )
}
