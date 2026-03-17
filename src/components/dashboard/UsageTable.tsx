import type { DashboardSnapshot } from '../../domain/models'
import { Badge } from '../ui/Badge'

interface UsageTableProps {
  rows: DashboardSnapshot['usageRows']
}

export const UsageTable = ({ rows }: UsageTableProps) => {
  return (
    <section className="panel usage-panel">
      <div className="panel-header">
        <h3>Facility Usage</h3>
        <p>Daily occupancy and utilization pulse</p>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Facility</th>
              <th>Zone</th>
              <th>Capacity</th>
              <th>Utilization</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <strong>{row.name}</strong>
                  <span>{row.activeBookings} active bookings</span>
                </td>
                <td>{row.zone}</td>
                <td>{row.capacity}</td>
                <td>
                  <div className="utilization">
                    <span>{row.utilizationPercent}%</span>
                    <div className="bar-track" role="presentation">
                      <div
                        className="bar-value"
                        style={{ width: `${row.utilizationPercent}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td>
                  {row.maintenanceFlag ? (
                    <Badge tone="warning">Maintenance</Badge>
                  ) : (
                    <Badge tone="ok">Normal Ops</Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
