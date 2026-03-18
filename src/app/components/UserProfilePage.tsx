import { Avatar, Button, Card, Select } from 'antd';
import { EditOutlined, LockOutlined, LogoutOutlined } from '@ant-design/icons';
import { surfaceCardStyle } from '../utils/uiStyles';

interface UserProfilePageProps {
  onLogout?: () => void;
  onEditProfile?: () => void;
  onChangePassword?: () => void;
}

const cardHeaderStyle = {
  borderBottom: '1px solid #e5e7eb',
  padding: '16px 24px',
};

const cardBodyStyle = {
  padding: '24px',
};

const fieldLabelStyle = {
  display: 'block',
  fontSize: '14px',
  fontWeight: 500,
  color: '#6b7280',
  marginBottom: '6px',
} as const;

export function UserProfilePage({ onLogout, onEditProfile, onChangePassword }: UserProfilePageProps) {
  const userInfo = {
    firstName: 'Juan',
    lastName: 'García',
    email: 'juan.garcia@empresa-demo.com',
    role: 'Administrador',
    company: 'Empresa Demo',
    initials: 'JG',
  };

  return (
    <div
      style={{
        backgroundColor: '#f9fafb',
        minHeight: '100vh',
        padding: '32px',
      }}
    >
      <div style={{ marginBottom: '32px' }}>
        <h1
          style={{
            fontSize: '32px',
            fontWeight: 600,
            color: '#1a1a1a',
            margin: 0,
            marginBottom: '8px',
          }}
        >
          Perfil de usuario
        </h1>
        <p
          style={{
            fontSize: '16px',
            color: '#6b7280',
            margin: 0,
          }}
        >
          Información de la cuenta y configuración personal
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          marginBottom: '32px',
          ...surfaceCardStyle,
          padding: '24px',
          borderRadius: '12px',
        }}
      >
        <Avatar
          size={80}
          style={{
            backgroundColor: '#0d4d4d',
            fontSize: '28px',
            fontWeight: 600,
          }}
        >
          {userInfo.initials}
        </Avatar>
        <div>
          <h2
            style={{
              fontSize: '24px',
              fontWeight: 600,
              color: '#1f2937',
              margin: 0,
              marginBottom: '4px',
            }}
          >
            {userInfo.firstName} {userInfo.lastName}
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: '#6b7280',
              margin: 0,
            }}
          >
            {userInfo.role}
          </p>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          maxWidth: '800px',
        }}
      >
        <Card
          title={<span style={{ fontSize: '18px', fontWeight: 600, color: '#1f2937' }}>Información del usuario</span>}
          extra={
            <Button
              icon={<EditOutlined />}
              onClick={onEditProfile}
              style={{
                borderColor: '#0d4d4d',
                color: '#0d4d4d',
                fontWeight: 500,
              }}
            >
              Editar información
            </Button>
          }
          style={{
            ...surfaceCardStyle,
            borderRadius: '12px',
          }}
          styles={{
            header: cardHeaderStyle,
            body: cardBodyStyle,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={fieldLabelStyle}>Nombre</label>
              <div style={{ fontSize: '15px', color: '#1f2937' }}>{userInfo.firstName}</div>
            </div>

            <div>
              <label style={fieldLabelStyle}>Apellido</label>
              <div style={{ fontSize: '15px', color: '#1f2937' }}>{userInfo.lastName}</div>
            </div>

            <div>
              <label style={fieldLabelStyle}>Correo electrónico</label>
              <div style={{ fontSize: '15px', color: '#1f2937' }}>{userInfo.email}</div>
            </div>

            <div>
              <label style={fieldLabelStyle}>Rol</label>
              <div style={{ fontSize: '15px', color: '#1f2937' }}>{userInfo.role}</div>
            </div>

            <div>
              <label style={fieldLabelStyle}>Empresa</label>
              <div style={{ fontSize: '15px', color: '#1f2937' }}>{userInfo.company}</div>
            </div>
          </div>
        </Card>

        <Card
          title={<span style={{ fontSize: '18px', fontWeight: 600, color: '#1f2937' }}>Seguridad</span>}
          style={{
            ...surfaceCardStyle,
            borderRadius: '12px',
          }}
          styles={{
            header: cardHeaderStyle,
            body: cardBodyStyle,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label
                style={{
                  ...fieldLabelStyle,
                  marginBottom: '8px',
                }}
              >
                Contraseña
              </label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                <div
                  style={{
                    fontSize: '20px',
                    color: '#1f2937',
                    letterSpacing: '2px',
                  }}
                >
                  ••••••••
                </div>
                <Button
                  icon={<LockOutlined />}
                  onClick={onChangePassword}
                  style={{
                    borderColor: '#0d4d4d',
                    color: '#0d4d4d',
                    fontWeight: 500,
                  }}
                >
                  Cambiar contraseña
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <Card
          title={<span style={{ fontSize: '18px', fontWeight: 600, color: '#1f2937' }}>Preferencias</span>}
          style={{
            ...surfaceCardStyle,
            borderRadius: '12px',
          }}
          styles={{
            header: cardHeaderStyle,
            body: cardBodyStyle,
          }}
        >
          <div>
            <label
              style={{
                ...fieldLabelStyle,
                marginBottom: '8px',
              }}
            >
              Tema de la interfaz
            </label>
            <Select
              defaultValue="sistema"
              size="large"
              style={{ width: '100%' }}
              options={[
                { value: 'sistema', label: 'Sistema' },
                { value: 'claro', label: 'Claro' },
                { value: 'oscuro', label: 'Oscuro' },
              ]}
            />
          </div>
        </Card>

        <Card
          title={<span style={{ fontSize: '18px', fontWeight: 600, color: '#1f2937' }}>Sesión activa</span>}
          style={{
            ...surfaceCardStyle,
            borderRadius: '12px',
          }}
          styles={{
            header: cardHeaderStyle,
            body: cardBodyStyle,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <p
              style={{
                fontSize: '15px',
                color: '#6b7280',
                margin: 0,
              }}
            >
              Usuario conectado desde este dispositivo.
            </p>
            <Button
              danger
              type="primary"
              size="large"
              icon={<LogoutOutlined />}
              onClick={onLogout}
              style={{
                fontWeight: 500,
                width: 'fit-content',
              }}
            >
              Cerrar sesión
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
