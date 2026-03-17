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

interface SidebarProps {
  activeView: 'dashboard' | 'requests'
  onSelectView: (view: 'dashboard' | 'requests') => void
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

const targetMap: Record<string, 'dashboard' | 'requests' | null> = {
  dashboard: 'dashboard',
  facilities: null,
  rules: null,
  layers: null,
  users: null,
  reports: 'requests',
}

export const Sidebar = ({ activeView, onSelectView }: SidebarProps) => {
  const selectedKey = activeView === 'requests' ? 'reports' : 'dashboard'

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
        background: 'linear-gradient(180deg, #0c1d47 0%, #09173b 100%)',
        minHeight: '100%',
      }}
      trigger={null}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '20px 16px 22px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <span
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            display: 'grid',
            placeItems: 'center',
            color: '#e7ffee',
            background: 'linear-gradient(160deg, #2b9d40, #197936)',
          }}
        >
          <TreePine size={16} strokeWidth={2.2} />
        </span>
        <div>
          <Title level={4} style={{ margin: 0, color: '#dbe4ff', fontWeight: 700 }}>
            Forestince
          </Title>
          <Text style={{ color: 'rgba(218,229,255,0.72)', fontSize: 13 }}>
            Nature Campus Admin
          </Text>
        </div>
      </div>

      <Menu
        className="sidebar-menu"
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

      <div className="sidebar-divider" />

      <div style={{ marginTop: 'auto', padding: '0 16px 16px', position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <Menu
          className="sidebar-menu sidebar-menu-secondary"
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
