import { useMemo, useState } from 'react'
import { Layout, Button, Typography, Space, App as AntApp, Spin, message } from 'antd'
import { BarChart3, Bell, BookOpenCheck, LayoutGrid, Menu as MenuIcon, Users } from 'lucide-react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { DashboardView } from '@/components/dashboard/DashboardView'
import { Sidebar } from '@/components/layout/Sidebar'
import { TopBar } from '@/components/layout/TopBar'
import { RequestsView } from '@/components/requests/RequestsView'
import { ReportsView } from '@/components/reports/ReportsView'
import { useForestinceData } from '@/hooks/useForestinceData'
import './App.css'

const { Content } = Layout
const { Text, Title } = Typography

type View = 'dashboard' | 'requests' | 'reports'

const pathByView: Record<View, string> = {
  dashboard: '/',
  requests: '/requests',
  reports: '/reports',
}

function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const activeView = useMemo<View>(() => {
    if (location.pathname.startsWith('/requests')) return 'requests'
    if (location.pathname.startsWith('/reports')) return 'reports'
    return 'dashboard'
  }, [location.pathname])

  const [search, setSearch] = useState('')

  const {
    filter,
    setFilter,
    snapshot,
    requests,
    loading,
    error,
    busyMap,
    decideRequest,
  } = useForestinceData()

  const goToView = (view: View) => navigate(pathByView[view])

  const mobileNavItems = [
    { key: 'dashboard', icon: <LayoutGrid size={16} strokeWidth={2} />, label: 'Dashboard', target: 'dashboard' as View },
    { key: 'facilities', icon: <BookOpenCheck size={16} strokeWidth={2} />, label: 'Facilities', target: null },
    { key: 'users', icon: <Users size={16} strokeWidth={2} />, label: 'Users', target: null },
    { key: 'reports', icon: <BarChart3 size={16} strokeWidth={2} />, label: 'Reports', target: 'reports' as View },
  ]

  return (
    <AntApp>
      <Layout className="app-shell">
        <Sidebar activeView={activeView} onSelectView={goToView} />

        <Layout>
          <Content className="main-content">
            <Routes>
              {/* ── Dashboard ─────────────────────── */}
              <Route
                path="/"
                element={
                  <>
                    <header className="mobile-header mobile-only">
                      <Button type="text" size="small" icon={<MenuIcon size={20} strokeWidth={2.2} />} />
                      <Text strong style={{ color: 'var(--color-primary)', fontSize: 17, fontWeight: 800, letterSpacing: '-0.01em' }}>Forestince</Text>
                      <Space size={8}>
                        <Button type="text" size="small" icon={<Bell size={18} strokeWidth={2.1} />} onClick={() => message.info('No new notifications')} />
                        <span className="mini-avatar">EW</span>
                      </Space>
                    </header>


                    <div className="desktop-only">
                      <TopBar search={search} onSearchChange={setSearch} />
                    </div>

                    {error && (
                      <div className="error-banner" role="alert">{error}</div>
                    )}

                    {!snapshot || loading ? (
                      <div style={{ minHeight: 300, display: 'grid', placeItems: 'center' }}>
                        <Spin size="large" tip="Loading dashboard..." />
                      </div>
                    ) : (
                      <DashboardView snapshot={snapshot} onOpenRequests={() => goToView('requests')} />
                    )}
                  </>
                }
              />

              {/* ── Booking Requests ──────────────── */}
              <Route
                path="/requests"
                element={
                  <div className="page-header" style={{ display: 'grid', gap: 'var(--space-md)' }}>
                    <div>
                      <Button
                        type="link"
                        onClick={() => goToView('dashboard')}
                        style={{ padding: 0, fontWeight: 700 }}
                      >
                        ← Back to Dashboard
                      </Button>
                      <Title level={3} style={{ margin: '6px 0 0' }}>
                        Pending Booking Requests
                      </Title>
                    </div>

                    <RequestsView
                      filter={filter}
                      onChangeFilter={setFilter}
                      requests={requests}
                      busyMap={busyMap}
                      onDecision={(requestId, decision) => {
                        void decideRequest(requestId, decision)
                      }}
                    />
                  </div>
                }
              />

              {/* ── Reports ──────────────────────── */}
              <Route
                path="/reports"
                element={
                  <div className="page-header" style={{ display: 'grid', gap: 'var(--space-md)' }}>
                    <div>
                      <Button
                        type="link"
                        onClick={() => goToView('dashboard')}
                        style={{ padding: 0, fontWeight: 700 }}
                      >
                        ← Back to Dashboard
                      </Button>
                      <Title level={3} style={{ margin: '6px 0 0' }}>
                        Reports & Analytics
                      </Title>
                      <Text type="secondary" style={{ marginTop: 2 }}>
                        Financial overview, facility performance, and incident tracking
                      </Text>
                    </div>

                    <ReportsView />
                  </div>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Content>
        </Layout>

        {/* Mobile bottom nav */}
        <nav className="mobile-bottom-nav mobile-only" aria-label="Mobile navigation">
          {mobileNavItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={item.target === activeView ? 'active' : ''}
              onClick={() => {
                if (item.target) {
                  goToView(item.target)
                } else {
                  message.info(`${item.label} — Coming soon`)
                }
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </Layout>
    </AntApp>
  )
}

export default App
