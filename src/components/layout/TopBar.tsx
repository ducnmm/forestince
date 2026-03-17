import { Avatar, Badge, Button, Dropdown, Input, Space, message } from 'antd'
import type { MenuProps } from 'antd'
import { Bell, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface TopBarProps {
  search: string
  onSearchChange: (value: string) => void
}

const profileMenuItems: MenuProps['items'] = [
  { key: 'profile', label: 'My Profile' },
  { key: 'preferences', label: 'Preferences' },
  { type: 'divider' },
  { key: 'logout', label: 'Log Out', danger: true },
]

export const TopBar = ({ search, onSearchChange }: TopBarProps) => {
  const navigate = useNavigate()

  return (
    <header
      className="animate-fade-in"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}
    >
      <Input
        prefix={<Search size={16} strokeWidth={2} style={{ color: 'var(--color-text-dim)' }} />}
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search facilities, users, or bookings..."
        allowClear
        size="large"
        style={{ maxWidth: 480 }}
      />

      <Space size="middle">
        <Button
          type="default"
          onClick={() => navigate('/reports')}
        >
          View Reports
        </Button>

        <Badge dot offset={[-2, 4]}>
          <Button
            type="text"
            shape="circle"
            icon={<Bell size={18} strokeWidth={2} />}
            onClick={() => message.info('No new notifications')}
          />
        </Badge>

        <Dropdown
          menu={{
            items: profileMenuItems,
            onClick: ({ key }) => message.info(`${key} — Coming soon`),
          }}
          placement="bottomRight"
        >
          <Space style={{ cursor: 'pointer', borderLeft: '1px solid var(--color-border)', paddingLeft: 14 }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.3 }}>Elena Wood</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Super Admin</div>
            </div>
            <Avatar
              size={36}
              src="https://api.dicebear.com/9.x/avataaars/svg?seed=Elena&backgroundColor=b6e3f4"
              style={{
                background: `linear-gradient(160deg, var(--color-avatar-start), var(--color-avatar-end))`,
                fontWeight: 700,
                fontSize: 11,
              }}
            >
              EW
            </Avatar>
          </Space>
        </Dropdown>
      </Space>
    </header>
  )
}
