import type { BookingRequest } from '../../domain/models'
import { formatDateTime } from '../../utils/format'
import { Badge } from '../ui/Badge'

interface PendingPreviewProps {
  requests: BookingRequest[]
  onOpenRequests: () => void
}

export const PendingPreview = ({ requests, onOpenRequests }: PendingPreviewProps) => {
  const topQueue = requests.slice(0, 3)

  return (
    <section className="panel queue-panel">
      <div className="panel-header">
        <h3>Pending Queue</h3>
        <p>Need response in the next 24h</p>
      </div>

      <ul className="queue-list">
        {topQueue.map((request) => (
          <li key={request.id}>
            <div>
              <p className="queue-id">{request.id}</p>
              <p className="queue-company">{request.company}</p>
              <p className="queue-time">Requested {formatDateTime(request.requestedAt)}</p>
            </div>
            <Badge tone={request.priority}>{request.priority.toUpperCase()}</Badge>
          </li>
        ))}
      </ul>

      <button type="button" className="solid-button" onClick={onOpenRequests}>
        Review Full Queue
      </button>
    </section>
  )
}
