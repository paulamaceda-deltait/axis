import { Avatar, Dropdown, Space } from 'antd';
import { 
  UserOutlined, 
  LogoutOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';

interface UserMenuProps {
  userName: string;
  userEmail: string;
  userInitials: string;
  onLogout?: () => void;
  onNavigateToProfile?: () => void;
}

export function UserMenu({ userName, userEmail, userInitials, onLogout, onNavigateToProfile }: UserMenuProps) {
  const menuItems: MenuProps['items'] = [
    {
      key: 'user-info',
      label: (
        <div style={{ 
          padding: '12px 8px',
          borderBottom: '1px solid #e5e7eb',
          marginBottom: '8px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Avatar 
              size={48} 
              style={{ 
                backgroundColor: '#0d4d4d',
                fontSize: '18px',
              }}
            >
              {userInitials}
            </Avatar>
            <div>
              <div style={{ fontWeight: 500, fontSize: '15px', color: '#1f2937' }}>
                {userName}
              </div>
              <div style={{ fontSize: '13px', color: '#6b7280' }}>
                {userEmail}
              </div>
            </div>
          </div>
        </div>
      ),
      disabled: true,
      style: { cursor: 'default' },
    },
    {
      key: 'profile',
      icon: <UserOutlined style={{ fontSize: '16px' }} />,
      label: 'Perfil',
      style: { padding: '10px 16px', fontSize: '14px' },
      onClick: () => {
        if (onNavigateToProfile) {
          onNavigateToProfile();
        }
      },
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined style={{ fontSize: '16px', color: '#dc2626' }} />,
      label: <span style={{ color: '#dc2626' }}>Cerrar sesión</span>,
      style: { padding: '10px 16px', fontSize: '14px' },
      onClick: () => {
        if (onLogout) {
          onLogout();
        }
      },
    },
  ];

  return (
    <Dropdown 
      menu={{ items: menuItems }} 
      trigger={['click']}
      placement="bottomRight"
      styles={{ root: { minWidth: '280px' } }}
    >
      <Avatar 
        size={40} 
        style={{ 
          backgroundColor: '#0d4d4d',
          cursor: 'pointer',
          fontSize: '16px',
        }}
      >
        {userInitials}
      </Avatar>
    </Dropdown>
  );
}