import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { MenuOutlined } from '@ant-design/icons';
import { Sidebar } from '../components/Sidebar';
import { UserMenu } from '../components/UserMenu';
import { AppRoutes } from '../routes/AppRoutes';

const routeByPageKey: Record<string, string> = {
  onboarding: '/onboarding',
  personas: '/personas',
  comprobantes: '/comprobantes',
  unidades: '/unidades',
  configuracion: '/configuracion',
};

export function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [comprobantesHeaderTitle, setComprobantesHeaderTitle] = useState('Documentos de venta');
  const [arcaConfigured, setArcaConfigured] = useState(false);
  const [hasConfiguredPuntosVenta, setHasConfiguredPuntosVenta] = useState(true);
  const [hasConfiguredItems, setHasConfiguredItems] = useState(true);

  const currentPage = useMemo(() => {
    const pathname = location.pathname;
    if (pathname.startsWith('/onboarding')) return 'onboarding';
    if (pathname.startsWith('/personas')) return 'personas';
    if (pathname.startsWith('/comprobantes')) return 'comprobantes';
    if (pathname.startsWith('/unidades')) return 'unidades';
    if (
      pathname.startsWith('/configuracion') ||
      pathname.startsWith('/puntos-venta') ||
      pathname.startsWith('/centros-operativos') ||
      pathname.startsWith('/items') ||
      pathname.startsWith('/arca')
    ) {
      return 'configuracion';
    }
    if (pathname.startsWith('/perfil')) return 'perfil';
    return 'personas';
  }, [location.pathname]);

  const pageTitle = useMemo(() => {
    if (location.pathname.startsWith('/personas')) return 'Persona';
    if (location.pathname.startsWith('/comprobantes')) return comprobantesHeaderTitle;
    if (location.pathname.startsWith('/onboarding')) return 'Onboarding';
    if (location.pathname.startsWith('/puntos-venta')) return 'Puntos de venta';
    if (location.pathname.startsWith('/centros-operativos')) return 'Centros operativos';
    if (location.pathname.startsWith('/items')) return 'Conceptos / Ítems';
    if (location.pathname.startsWith('/arca')) return 'ARCA';
    if (location.pathname.startsWith('/unidades')) return 'Unidades';
    if (location.pathname.startsWith('/perfil')) return '';
    return 'Configuración';
  }, [comprobantesHeaderTitle, location.pathname]);

  const pageSubtitle = useMemo(() => {
    if (location.pathname.startsWith('/personas')) return 'Gestionar clientes, proveedores y operadores';
    if (location.pathname.startsWith('/comprobantes')) return 'Gestionar facturas, notas de crédito y otros documentos de venta';
    if (location.pathname.startsWith('/onboarding')) return 'Configuraciones necesarias para operar el sistema';
    if (location.pathname.startsWith('/puntos-venta')) return 'Administrar puntos de venta para facturación electrónica';
    if (location.pathname.startsWith('/centros-operativos')) return 'Administrar centros operativos';
    if (location.pathname.startsWith('/items')) return 'Administrar catálogo base para facturación';
    if (location.pathname.startsWith('/arca')) return 'Configuración de certificado y credenciales';
    if (location.pathname.startsWith('/unidades')) return 'Administrar vehículos y equipos de transporte';
    return '';
  }, [location.pathname]);

  const onboardingSteps = useMemo(
    () => [
      {
        key: 'arca',
        title: 'Certificado ARCA',
        description: 'Configuración del certificado y credenciales para facturación electrónica.',
        completed: arcaConfigured,
        actionLabel: 'Ir a ARCA',
        onAction: () => navigate('/arca'),
      },
      {
        key: 'punto-venta',
        title: 'Punto de venta',
        description: 'Debe existir al menos un punto de venta disponible para emitir comprobantes.',
        completed: hasConfiguredPuntosVenta,
        actionLabel: 'Ir a puntos de venta',
        onAction: () => navigate('/puntos-venta'),
      },
      {
        key: 'items',
        title: 'Conceptos / Ítems',
        description: 'Catálogo base de productos y servicios con descripción, tipo, categoría e impuestos.',
        completed: hasConfiguredItems,
        actionLabel: 'Ir a Ítems',
        onAction: () => navigate('/items'),
      },
    ],
    [arcaConfigured, hasConfiguredItems, hasConfiguredPuntosVenta, navigate],
  );

  return (
    <div style={{ display: 'flex', backgroundColor: '#ebf1f4', minHeight: '100vh' }}>
      <Sidebar
        collapsed={collapsed}
        onCollapse={setCollapsed}
        currentPage={currentPage}
        onPageChange={(page) => navigate(routeByPageKey[page] ?? '/personas')}
      />

      <div
        style={{
          width: 'stretch',
          marginLeft: collapsed ? '86px' : '250px',
          flex: 1,
          transition: 'margin-left 0.2s',
          paddingBottom: '48px',
          position: 'relative',
        }}
      >
        {currentPage !== 'perfil' ? (
          <div
            style={{
              backgroundColor: 'white',
              padding: '16px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #e5e7eb',
              marginBottom: '24px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <MenuOutlined
                style={{ fontSize: '20px', color: '#666', cursor: 'pointer' }}
                onClick={() => setCollapsed(!collapsed)}
              />
              <div>
                <h1 style={{ fontSize: '24px', margin: 0 }}>{pageTitle}</h1>
                {pageSubtitle ? <p style={{ color: '#666', margin: 0, fontSize: '14px' }}>{pageSubtitle}</p> : null}
              </div>
            </div>

            <UserMenu
              userName="Juan Garcia"
              userEmail="juan.garcia@empresa-demo.com"
              userInitials="JG"
              onNavigateToProfile={() => navigate('/perfil')}
            />
          </div>
        ) : (
          <div
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              zIndex: 1000,
            }}
          >
            <UserMenu
              userName="Juan Garcia"
              userEmail="juan.garcia@empresa-demo.com"
              userInitials="JG"
              onNavigateToProfile={() => navigate('/perfil')}
            />
          </div>
        )}

        <div style={{ padding: currentPage === 'perfil' ? '0' : '0 24px' }}>
          <AppRoutes
            arcaConfigured={arcaConfigured}
            hasConfiguredPuntosVenta={hasConfiguredPuntosVenta}
            hasConfiguredItems={hasConfiguredItems}
            onHeaderTitleChange={setComprobantesHeaderTitle}
            onSaveArca={() => setArcaConfigured(true)}
            onPuntosVentaConfiguredChange={setHasConfiguredPuntosVenta}
            onItemsConfiguredChange={setHasConfiguredItems}
            onNavigate={navigate}
            onboardingSteps={onboardingSteps}
          />
        </div>
      </div>
    </div>
  );
}
