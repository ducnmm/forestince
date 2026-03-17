import { Avatar, Badge, Button, Dropdown, Input, Popover, Space, message } from 'antd'
import type { MenuProps } from 'antd'
import { Bell, Search } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { notificationsSeed } from '../../data/mockData'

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
  const [notifications, setNotifications] = useState(notificationsSeed)
  const hasUnreadNotifications = notifications.some((notification) => notification.unread)

  const handleMarkAllRead = () => {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        unread: false,
      })),
    )
  }

  const notificationContent = (
    <div style={{ width: 320, display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#182338' }}>Notifications</div>
        <button
          type="button"
          onClick={handleMarkAllRead}
          style={{
            border: 0,
            background: 'transparent',
            color: hasUnreadNotifications ? '#1f8b39' : '#9aa7ba',
            fontSize: 12,
            fontWeight: 700,
            cursor: hasUnreadNotifications ? 'pointer' : 'default',
            padding: 0,
          }}
          disabled={!hasUnreadNotifications}
        >
          Mark all read
        </button>
      </div>

      <div style={{ display: 'grid', gap: 8 }}>
        {notifications.map((notification) => (
          <div
            key={notification.id}
            style={{
              display: 'grid',
              gap: 4,
              padding: '10px 12px',
              borderRadius: 12,
              background: notification.unread ? '#f4faf4' : '#f8fafc',
              border: `1px solid ${notification.unread ? '#d7eddc' : '#e6ebf2'}`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                {notification.unread && (
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 999,
                      background: '#2f9b47',
                      flexShrink: 0,
                    }}
                  />
                )}
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#182338',
                    minWidth: 0,
                  }}
                >
                  {notification.title}
                </div>
              </div>
              <div style={{ fontSize: 11, color: '#7b879b', flexShrink: 0 }}>{notification.time}</div>
            </div>
            <div style={{ fontSize: 12, lineHeight: 1.45, color: '#607089' }}>
              {notification.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <header className="topbar">
      <div className="topbar-search">
        <Input
          prefix={<Search size={16} strokeWidth={2} style={{ color: '#8a95ab' }} />}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search facilities, users, or bookings..."
          allowClear
          size="large"
          style={{ width: '100%' }}
        />
      </div>

      <Space size="middle" className="topbar-actions">
        <Button
          className="topbar-report-button"
          type="default"
          onClick={() => navigate('/requests')}
        >
          View Reports
        </Button>

        <Popover
          trigger="click"
          placement="bottomRight"
          content={notificationContent}
          overlayInnerStyle={{ padding: 12, borderRadius: 16 }}
        >
          <Badge dot={hasUnreadNotifications} offset={[-2, 4]}>
            <Button
              type="text"
              shape="circle"
              icon={<Bell size={18} strokeWidth={2} />}
            />
          </Badge>
        </Popover>

        <Dropdown
          menu={{
            items: profileMenuItems,
            onClick: ({ key }) => message.info(`${key} — Coming soon`),
          }}
          placement="bottomRight"
        >
          <Space className="topbar-profile" style={{ cursor: 'pointer', borderLeft: '1px solid #e0e6ee', paddingLeft: 14 }}>
            <div className="topbar-profile-text" style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.3 }}>Elena Wood</div>
              <div style={{ fontSize: 12, color: '#7b879b' }}>Super Admin</div>
            </div>
            <Avatar
              className="topbar-avatar"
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
