import { useMemo, useState } from 'react'
import { Layout, Button, Typography, App as AntApp, message } from 'antd'
import { BarChart3, BookOpenCheck, LayoutGrid, Users } from 'lucide-react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { DashboardView } from './components/dashboard/DashboardView'
import { Sidebar } from './components/layout/Sidebar'
import { TopBar } from './components/layout/TopBar'
import { RequestsView } from './components/requests/RequestsView'
import { useForestinceData } from './hooks/useForestinceData'
import './App.css'

const { Content } = Layout

const pathByView = {
  dashboard: '/',
  requests: '/requests',
} as const

function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const activeView = useMemo<'dashboard' | 'requests'>(
    () => (location.pathname.startsWith('/requests') ? 'requests' : 'dashboard'),
    [location.pathname],
  )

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

  const goToView = (view: 'dashboard' | 'requests') => {
    navigate(pathByView[view])
  }

  const mobileNavItems = [
    { key: 'dashboard', icon: <LayoutGrid size={16} strokeWidth={2} />, label: 'Dashboard', target: 'dashboard' as const },
    { key: 'facilities', icon: <BookOpenCheck size={16} strokeWidth={2} />, label: 'Facilities', target: null },
    { key: 'users', icon: <Users size={16} strokeWidth={2} />, label: 'Users', target: null },
    { key: 'reports', icon: <BarChart3 size={16} strokeWidth={2} />, label: 'Reports', target: 'requests' as const },
  ]

  return (
    <AntApp>
      <Layout className="app-shell">
        <Sidebar activeView={activeView} onSelectView={goToView} />

        <Layout>
          <Content className="main-content">
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    {/* Mobile header */}
                    <div>
                      <TopBar search={search} onSearchChange={setSearch} />
                    </div>

                    {error && (
                      <div className="error-banner" role="alert">
                        {error}
                      </div>
                    )}

                    {!snapshot || loading ? (
                      <div style={{ minHeight: 200, display: 'grid', placeItems: 'center', color: '#7b879b' }}>
                        Loading dashboard...
                      </div>
                    ) : (
                      <DashboardView snapshot={snapshot} onOpenRequests={() => goToView('requests')} />
                    )}
                  </>
                }
              />

              <Route
                path="/requests"
                element={
                  <div className="requests-page">
                    <div className="requests-page-header">
                      <Button
                        className="requests-back-link"
                        type="link"
                        onClick={() => goToView('dashboard')}
                        style={{ padding: 0, fontWeight: 700 }}
                      >
                        ← Back to Dashboard
                      </Button>
                      <Typography.Title level={3} className="requests-page-title" style={{ margin: '6px 0 0' }}>
                        Pending Booking Requests
                      </Typography.Title>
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
              className={
                (item.target === 'dashboard' && activeView === 'dashboard') ||
                (item.target === 'requests' && activeView === 'requests')
                  ? 'active'
                  : ''
              }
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
