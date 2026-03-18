import { Button } from 'antd';
import { CheckCircleOutlined, SettingOutlined, ShopOutlined, AppstoreOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { primaryActionStyle, surfaceCardStyle } from '../utils/uiStyles';

interface ConfigurationPageProps {
  onNavigateToPuntosVenta?: () => void;
  onNavigateToItems?: () => void;
  onNavigateToArca?: () => void;
  onNavigateToCentrosOperativos?: () => void;
  arcaConfigured: boolean;
}

export function ConfigurationPage({
  onNavigateToPuntosVenta,
  onNavigateToItems,
  onNavigateToArca,
  onNavigateToCentrosOperativos,
  arcaConfigured,
}: ConfigurationPageProps) {
  return (
    <div>
      <div style={{ ...surfaceCardStyle, padding: '24px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '24px', marginTop: 0 }}>Integraciones</h2>

        <div
          style={{
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            padding: '20px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: arcaConfigured ? '#f0fdf4' : 'white',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                backgroundColor: arcaConfigured ? '#10b981' : '#e0f2fe',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
              }}
            >
              {arcaConfigured ? <CheckCircleOutlined style={{ color: 'white' }} /> : <SettingOutlined style={{ color: '#0369a1' }} />}
            </div>
            <div>
              <h3
                style={{
                  margin: 0,
                  fontSize: '16px',
                  fontWeight: 600,
                  color: arcaConfigured ? '#065f46' : '#1f2937',
                }}
              >
                ARCA
              </h3>
              <p
                style={{
                  margin: '4px 0 0 0',
                  color: arcaConfigured ? '#047857' : '#6b7280',
                  fontSize: '14px',
                }}
              >
                {arcaConfigured
                  ? 'Configuración completada - Facturación electrónica activa'
                  : 'Generación y carga del certificado CAE para facturación electrónica'}
              </p>
            </div>
          </div>

          <Button type="primary" onClick={onNavigateToArca} style={{ ...primaryActionStyle, height: '40px' }}>
            Administrar
          </Button>
        </div>
      </div>

      <div style={{ ...surfaceCardStyle, padding: '24px', marginTop: '24px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '24px', marginTop: 0 }}>Puntos de venta</h2>

        <div
          style={{
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            padding: '20px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: 'white',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#dcfce7',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
              }}
            >
              <ShopOutlined style={{ color: '#15803d' }} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1f2937' }}>Puntos de venta</h3>
              <p style={{ margin: '4px 0 0 0', color: '#6b7280', fontSize: '14px' }}>
                Administrar puntos de venta para facturación electrónica
              </p>
            </div>
          </div>

          <Button type="primary" onClick={onNavigateToPuntosVenta} style={{ ...primaryActionStyle, height: '40px' }}>
            Administrar
          </Button>
        </div>
      </div>

      <div style={{ ...surfaceCardStyle, padding: '24px', marginTop: '24px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '24px', marginTop: 0 }}>Conceptos / Ítems</h2>

        <div
          style={{
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            padding: '20px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: 'white',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#ede9fe',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
              }}
            >
              <AppstoreOutlined style={{ color: '#7c3aed' }} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1f2937' }}>Conceptos / Ítems</h3>
              <p style={{ margin: '4px 0 0 0', color: '#6b7280', fontSize: '14px' }}>
                Administrar catálogo de productos y servicios para facturación
              </p>
            </div>
          </div>

          <Button type="primary" onClick={onNavigateToItems} style={{ ...primaryActionStyle, height: '40px' }}>
            Administrar
          </Button>
        </div>
      </div>

      <div style={{ ...surfaceCardStyle, padding: '24px', marginTop: '24px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '24px', marginTop: 0 }}>Centros operativos</h2>

        <div
          style={{
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            padding: '20px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: 'white',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#dbeafe',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
              }}
            >
              <EnvironmentOutlined style={{ color: '#2563eb' }} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1f2937' }}>Centros operativos</h3>
              <p style={{ margin: '4px 0 0 0', color: '#6b7280', fontSize: '14px' }}>
                Administrar centros operativos y sus datos de ubicación
              </p>
            </div>
          </div>

          <Button
            type="primary"
            onClick={onNavigateToCentrosOperativos}
            style={{ ...primaryActionStyle, height: '40px' }}
          >
            Administrar
          </Button>
        </div>
      </div>
    </div>
  );
}
