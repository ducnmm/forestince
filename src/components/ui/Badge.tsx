const toneClassMap: Record<string, string> = {
  confirmed: 'status-badge-confirmed',
  approved: 'status-badge-approved',
  ok: 'status-badge-ok',
  pending: 'status-badge-pending',
  warning: 'status-badge-warning',
  new: 'status-badge-new',
  high: 'status-badge-high',
  completed: 'status-badge-completed',
  normal: 'status-badge-normal',
  cancelled: 'status-badge-cancelled',
  rejected: 'status-badge-rejected',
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
  return <span className={`status-badge ${toneClassMap[tone] ?? ''}`}>{children}</span>
}
