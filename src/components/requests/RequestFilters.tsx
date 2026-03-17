import { Card, Input, Select, Row, Col } from 'antd'
import type { BookingFilter } from '@/domain/models'

interface RequestFiltersProps {
  filter: BookingFilter
  onChange: (nextFilter: BookingFilter) => void
}

export const RequestFilters = ({ filter, onChange }: RequestFiltersProps) => {
  return (
    <Card
      className="animate-slide-up"
      title="Filter Queue"
      extra={<span style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>Search by company, request id, or purpose</span>}
    >
      <Row gutter={[12, 12]}>
        <Col xs={24} md={10}>
          <label style={{ display: 'grid', gap: 6, fontSize: 13, color: 'var(--color-text-secondary)' }}>
            Search
            <Input
              value={filter.search}
              onChange={(e) =>
                onChange({ ...filter, search: e.target.value })
              }
              placeholder="REQ-1042, Nova Logistics..."
              allowClear
            />
          </label>
        </Col>
        <Col xs={24} md={7}>
          <label style={{ display: 'grid', gap: 6, fontSize: 13, color: 'var(--color-text-secondary)' }}>
            Priority
            <Select
              value={filter.priority}
              onChange={(value) =>
                onChange({ ...filter, priority: value })
              }
              style={{ width: '100%' }}
              options={[
                { value: 'all', label: 'All priorities' },
                { value: 'high', label: 'High only' },
                { value: 'normal', label: 'Normal only' },
              ]}
            />
          </label>
        </Col>
        <Col xs={24} md={7}>
          <label style={{ display: 'grid', gap: 6, fontSize: 13, color: 'var(--color-text-secondary)' }}>
            Status
            <Select
              value={filter.status}
              onChange={(value) =>
                onChange({ ...filter, status: value })
              }
              style={{ width: '100%' }}
              options={[
                { value: 'all', label: 'All statuses' },
                { value: 'pending', label: 'Pending' },
                { value: 'approved', label: 'Approved' },
                { value: 'rejected', label: 'Rejected' },
              ]}
            />
          </label>
        </Col>
      </Row>
    </Card>
  )
}
