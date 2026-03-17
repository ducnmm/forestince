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
  { key: 'logout', label: 'Log Out' },
]

export const TopBar = ({ search, onSearchChange }: TopBarProps) => {
  const navigate = useNavigate()

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}
    >
      <Input
        prefix={<Search size={16} strokeWidth={2} style={{ color: '#8a95ab' }} />}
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
          onClick={() => navigate('/requests')}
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
          <Space style={{ cursor: 'pointer', borderLeft: '1px solid #e0e6ee', paddingLeft: 14 }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.3 }}>Elena Wood</div>
              <div style={{ fontSize: 12, color: '#7b879b' }}>Super Admin</div>
            </div>
            <Avatar
              size={36}
              style={{
                background: 'linear-gradient(160deg, #d8a763, #8f4f20)',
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
