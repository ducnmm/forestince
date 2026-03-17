import { Layout, Menu, Typography, message } from 'antd'
import type { MenuProps } from 'antd'
import {
  BarChart3,
  BookOpenCheck,
  Files,
  LayoutGrid,
  Layers,
  Settings,
  TreePine,
  Users,
} from 'lucide-react'

const { Sider } = Layout
const { Text, Title } = Typography

type View = 'dashboard' | 'requests' | 'reports'

interface SidebarProps {
  activeView: View
  onSelectView: (view: View) => void
}

const iconWrap = (Icon: React.FC<{ size?: number; strokeWidth?: number }>) => (
  <Icon size={18} strokeWidth={2} />
)

const menuItems: MenuProps['items'] = [
  { key: 'dashboard', icon: iconWrap(LayoutGrid), label: 'Dashboard' },
  { key: 'facilities', icon: iconWrap(BookOpenCheck), label: 'Facilities' },
  { key: 'rules', icon: iconWrap(Files), label: 'Booking Rules' },
  { key: 'layers', icon: iconWrap(Layers), label: 'GeoSON Layers' },
  { key: 'users', icon: iconWrap(Users), label: 'Users' },
  { key: 'reports', icon: iconWrap(BarChart3), label: 'Reports' },
]

const targetMap: Record<string, View | null> = {
  dashboard: 'dashboard',
  facilities: null,
  rules: null,
  layers: null,
  users: null,
  reports: 'reports',
}

const viewToMenuKey: Record<View, string> = {
  dashboard: 'dashboard',
  requests: 'dashboard',
  reports: 'reports',
}

export const Sidebar = ({ activeView, onSelectView }: SidebarProps) => {
  const selectedKey = viewToMenuKey[activeView]

  const handleClick: MenuProps['onClick'] = ({ key }) => {
    const target = targetMap[key]
    if (target) {
      onSelectView(target)
    } else {
      message.info(`${key.charAt(0).toUpperCase() + key.slice(1)} — Coming soon`)
    }
  }

  return (
    <Sider
      width={260}
      breakpoint="lg"
      collapsedWidth={0}
      style={{
        background: 'linear-gradient(180deg, var(--color-sidebar-start) 0%, var(--color-sidebar-end) 100%)',
        minHeight: '100%',
      }}
      trigger={null}
    >
      {/* ── Brand ─────────────────────────────── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '22px 18px 24px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <span
          style={{
            width: 38,
            height: 38,
            borderRadius: 'var(--radius-md)',
            display: 'grid',
            placeItems: 'center',
            color: '#e7ffee',
            background: `linear-gradient(160deg, var(--color-primary-light), var(--color-primary-dark))`,
          }}
        >
          <TreePine size={17} strokeWidth={2.2} />
        </span>
        <div>
          <Title level={4} style={{ margin: 0, color: '#dbe4ff', fontWeight: 800, letterSpacing: '-0.01em' }}>
            Forestince
          </Title>
          <Text style={{ color: 'var(--color-sidebar-text)', fontSize: 13 }}>
            Nature Campus Admin
          </Text>
        </div>
      </div>

      {/* ── Main Menu ─────────────────────────── */}
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[selectedKey]}
        items={menuItems}
        onClick={handleClick}
        style={{
          background: 'transparent',
          borderInlineEnd: 'none',
          marginTop: 8,
        }}
      />

      {/* ── Bottom Settings ───────────────────── */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '0 16px 16px',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}>
        <Menu
          theme="dark"
          mode="inline"
          selectable={false}
          items={[{ key: 'settings', icon: iconWrap(Settings), label: 'Settings' }]}
          onClick={() => message.info('Settings — Coming soon')}
          style={{ background: 'transparent', borderInlineEnd: 'none' }}
        />
      </div>
    </Sider>
  )
}
