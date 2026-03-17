import { useQuery } from '@tanstack/react-query'
import { Card, Col, Row, Spin, Statistic, Table, Tag, Typography } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import {
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  CalendarDays,
  Gauge,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react'
import { reportService } from '@/services/reportService'
import type { FacilityReport, MonthlyRevenue } from '@/domain/models'

const { Title, Text } = Typography

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)

const ChangeIndicator = ({ value }: { value: number }) => {
  const isPositive = value >= 0
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 2,
        fontSize: 13,
        fontWeight: 600,
        color: isPositive ? 'var(--color-success)' : 'var(--color-danger)',
      }}
    >
      {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
      {Math.abs(value)}%
    </span>
  )
}

const facilityColumns: ColumnsType<FacilityReport> = [
  {
    title: 'Facility',
    key: 'facility',
    render: (_: unknown, record: FacilityReport) => (
      <div>
        <strong>{record.facilityName}</strong>
        <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{record.zone}</div>
      </div>
    ),
  },
  {
    title: 'Bookings',
    dataIndex: 'totalBookings',
    key: 'bookings',
    align: 'center',
    sorter: (a: FacilityReport, b: FacilityReport) => a.totalBookings - b.totalBookings,
  },
  {
    title: 'Revenue',
    dataIndex: 'revenue',
    key: 'revenue',
    render: (val: number) => formatCurrency(val),
    sorter: (a: FacilityReport, b: FacilityReport) => a.revenue - b.revenue,
  },
  {
    title: 'Avg Utilization',
    dataIndex: 'avgUtilization',
    key: 'utilization',
    render: (val: number) => {
      const color = val >= 80 ? 'red' : val >= 60 ? 'orange' : 'green'
      return <Tag color={color} bordered={false}>{val}%</Tag>
    },
    sorter: (a: FacilityReport, b: FacilityReport) => a.avgUtilization - b.avgUtilization,
  },
  {
    title: 'Damage',
    dataIndex: 'damageIncidents',
    key: 'damage',
    align: 'center',
    render: (val: number) =>
      val > 0 ? (
        <Tag color="red" bordered={false} icon={<AlertTriangle size={12} style={{ marginRight: 4 }} />}>
          {val}
        </Tag>
      ) : (
        <Tag color="green" bordered={false}>None</Tag>
      ),
  },
]

const RevenueChart = ({ data }: { data: MonthlyRevenue[] }) => {
  const maxRevenue = Math.max(...data.map((d) => d.revenue))

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 160, padding: '0 4px' }}>
      {data.map((item, index) => {
        const height = (item.revenue / maxRevenue) * 140
        const isHighest = item.revenue === maxRevenue
        return (
          <div
            key={item.month}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Text style={{ fontSize: 10, color: 'var(--color-text-muted)', fontWeight: 600 }}>
              {formatCurrency(item.revenue).replace('$', '')}
            </Text>
            <div
              style={{
                width: '100%',
                height,
                borderRadius: '6px 6px 2px 2px',
                background: isHighest
                  ? 'linear-gradient(180deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)'
                  : 'var(--color-primary-bg)',
                transition: 'height 0.6s var(--ease-default)',
                animationDelay: `${index * 50}ms`,
              }}
              className="animate-slide-up"
            />
            <Text style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{item.month}</Text>
          </div>
        )
      })}
    </div>
  )
}

export const ReportsView = () => {
  const { data: summary, isLoading } = useQuery({
    queryKey: ['reports', 'summary'],
    queryFn: reportService.getSummary,
  })

  if (isLoading || !summary) {
    return (
      <div style={{ minHeight: 300, display: 'grid', placeItems: 'center' }}>
        <Spin size="large" tip="Loading reports..." />
      </div>
    )
  }

  const summaryCards = [
    {
      key: 'revenue',
      icon: <DollarSign size={18} />,
      label: 'Total Revenue',
      value: formatCurrency(summary.totalRevenue),
      change: summary.revenueChange,
      color: 'var(--color-success)',
      bg: 'var(--color-success-bg)',
    },
    {
      key: 'bookings',
      icon: <CalendarDays size={18} />,
      label: 'Total Bookings',
      value: String(summary.totalBookings),
      change: summary.bookingsChange,
      color: 'var(--color-info)',
      bg: '#e6f4ff',
    },
    {
      key: 'utilization',
      icon: <Gauge size={18} />,
      label: 'Avg Utilization',
      value: `${summary.avgUtilization}%`,
      change: summary.utilizationChange,
      color: '#722ed1',
      bg: '#f9f0ff',
    },
    {
      key: 'damage',
      icon: <AlertTriangle size={18} />,
      label: 'Damage Incidents',
      value: String(summary.damageIncidents),
      change: 0,
      color: summary.damageIncidents > 0 ? 'var(--color-danger)' : 'var(--color-success)',
      bg: summary.damageIncidents > 0 ? 'var(--color-danger-bg)' : 'var(--color-success-bg)',
    },
  ]

  return (
    <div style={{ display: 'grid', gap: 'var(--space-lg)' }}>
      {/* Summary Cards */}
      <Row gutter={[12, 12]}>
        {summaryCards.map((card, index) => (
          <Col xs={12} lg={6} key={card.key}>
            <Card
              size="small"
              className={`metric-card-hover animate-slide-up stagger-${index + 1}`}
              styles={{ body: { padding: '14px 16px 18px' } }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 'var(--radius-sm)',
                    display: 'grid',
                    placeItems: 'center',
                    background: card.bg,
                    color: card.color,
                  }}
                >
                  {card.icon}
                </span>
                {card.change !== 0 && <ChangeIndicator value={card.change} />}
              </div>
              <p style={{ marginTop: 12, color: 'var(--color-text-secondary)', fontSize: 14 }}>
                {card.label}
              </p>
              <p style={{ marginTop: 4, fontSize: 30, lineHeight: 1, fontWeight: 800, letterSpacing: '-0.03em' }}>
                {card.value}
              </p>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Revenue Chart */}
      <Card
        className="animate-slide-up"
        title={
          <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 18, fontWeight: 700 }}>
            <TrendingUp size={18} strokeWidth={2} style={{ color: 'var(--color-success)' }} />
            Monthly Revenue
          </span>
        }
        extra={<Text type="secondary">Last 12 months</Text>}
      >
        <RevenueChart data={summary.monthlyRevenue} />
        <div
          style={{
            marginTop: 16,
            paddingTop: 14,
            borderTop: '1px solid var(--color-border-light)',
            display: 'flex',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <Statistic
            title="Peak Month"
            value={
              summary.monthlyRevenue.reduce((best, m) =>
                m.revenue > best.revenue ? m : best,
              ).month
            }
            valueStyle={{ fontSize: 16, fontWeight: 700 }}
          />
          <Statistic
            title="Peak Revenue"
            value={formatCurrency(
              Math.max(...summary.monthlyRevenue.map((m) => m.revenue)),
            )}
            valueStyle={{ fontSize: 16, fontWeight: 700, color: 'var(--color-success)' }}
          />
          <Statistic
            title="Avg Monthly"
            value={formatCurrency(
              Math.round(
                summary.monthlyRevenue.reduce((sum, m) => sum + m.revenue, 0) /
                  summary.monthlyRevenue.length,
              ),
            )}
            valueStyle={{ fontSize: 16, fontWeight: 700 }}
          />
        </div>
      </Card>

      {/* Facility Report Table */}
      <Card
        className="animate-slide-up"
        title={
          <Title level={4} style={{ margin: 0 }}>Facility Performance</Title>
        }
        extra={
          <Text type="secondary">{summary.facilityReports.length} facilities</Text>
        }
        styles={{ body: { padding: 0 } }}
      >
        <Table
          dataSource={summary.facilityReports}
          columns={facilityColumns}
          rowKey="facilityId"
          pagination={false}
          size="middle"
          scroll={{ x: 600 }}
        />
      </Card>
    </div>
  )
}
