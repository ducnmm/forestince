import { Card, Input, Select, Row, Col } from 'antd'
import type { BookingFilter } from '../../domain/models'

interface RequestFiltersProps {
  filter: BookingFilter
  onChange: (nextFilter: BookingFilter) => void
}

export const RequestFilters = ({ filter, onChange }: RequestFiltersProps) => {
  return (
    <Card
      className="request-filters-card"
      title="Filter Queue"
      extra={<span style={{ color: '#7b879b', fontSize: 13 }}>Search by company, request id, or purpose</span>}
    >
      <Row gutter={[12, 12]}>
        <Col xs={24} md={10}>
          <label className="request-filter-label" style={{ display: 'grid', gap: 6, fontSize: 13, color: '#5d6d86' }}>
            Search
            <Input
              className="request-filter-input"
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
          <label className="request-filter-label" style={{ display: 'grid', gap: 6, fontSize: 13, color: '#5d6d86' }}>
            Priority
            <Select
              className="request-filter-select"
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
          <label className="request-filter-label" style={{ display: 'grid', gap: 6, fontSize: 13, color: '#5d6d86' }}>
            Status
            <Select
              className="request-filter-select"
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
