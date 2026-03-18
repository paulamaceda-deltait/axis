import { Layout, Menu } from 'antd';
import { UserOutlined, SettingOutlined, FileTextOutlined, CheckCircleOutlined, CarOutlined } from '@ant-design/icons';

const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Sidebar({ collapsed, onCollapse, currentPage, onPageChange }: SidebarProps) {
  const menuItems = [
    {
      key: 'onboarding',
      icon: <CheckCircleOutlined style={{ fontSize: '16px' }} />,
      label: 'Onboarding',
    },
    {
      key: 'personas',
      icon: <UserOutlined style={{ fontSize: '16px' }} />,
      label: 'Personas',
    },
    {
      key: 'comprobantes',
      icon: <FileTextOutlined style={{ fontSize: '16px' }} />,
      label: 'Documentos de venta',
    },
    {
      key: 'unidades',
      icon: <CarOutlined style={{ fontSize: '16px' }} />,
      label: 'Unidades',
    },
    {
      key: 'configuracion',
      icon: <SettingOutlined style={{ fontSize: '16px' }} />,
      label: 'Configuración',
    },
  ];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      trigger={null}
      width={250}
      collapsedWidth={86}
      style={{
        backgroundColor: '#0d4d4d',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: collapsed ? '0' : '12px',
          marginBottom: '32px',
          color: 'white',
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}>
          <div style={{
            width: '36px',
            height: '36px',
            backgroundColor: '#e67e22',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            flexShrink: 0,
          }}>
            📦
          </div>
          {!collapsed && (
            <span style={{ fontSize: '14px', fontWeight: 500, whiteSpace: 'nowrap' }}>
              DIT Logistics
            </span>
          )}
        </div>

        <Menu
          mode="inline"
          selectedKeys={[currentPage]}
          onClick={({ key }) => onPageChange(key)}
          style={{
            backgroundColor: 'transparent',
            border: 'none',
          }}
          items={menuItems.map((item) => ({
            ...item,
            style: {
              position: 'relative',
              backgroundColor: currentPage === item.key ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
              borderRadius: '8px',
              color: 'white',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              marginBottom: item.key === 'configuracion' ? 0 : '4px',
              transition: 'all 0.18s cubic-bezier(0.4, 0, 0.2, 1)',
              paddingLeft: currentPage === item.key ? '10px' : '12px',
              borderLeft: currentPage === item.key ? '3px solid #5eead4' : '3px solid transparent',
            },
            className: 'sidebar-menu-item',
          }))}
        />
      </div>

      <style>{`
        .sidebar-menu-item:hover {
          background-color: rgba(255, 255, 255, 0.08) !important;
          transform: translateX(2px);
        }
        
        .sidebar-menu-item.ant-menu-item-selected:hover {
          background-color: rgba(255, 255, 255, 0.15) !important;
        }
      `}</style>
    </Sider>
  );
}