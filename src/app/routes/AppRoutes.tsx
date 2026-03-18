import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router';

const UserProfilePage = lazy(() => import('../components/UserProfilePage').then((module) => ({ default: module.UserProfilePage })));
const PersonasPage = lazy(() => import('../components/PersonasPage').then((module) => ({ default: module.PersonasPage })));
const DocumentosVentaPage = lazy(() => import('../components/DocumentosVentaPage').then((module) => ({ default: module.DocumentosVentaPage })));
const OnboardingPage = lazy(() => import('../components/OnboardingPage').then((module) => ({ default: module.OnboardingPage })));
const PuntosVentaPage = lazy(() => import('../components/PuntosVentaPage').then((module) => ({ default: module.PuntosVentaPage })));
const ItemsCatalogPage = lazy(() => import('../components/ItemsCatalogPage').then((module) => ({ default: module.ItemsCatalogPage })));
const ARCAConfigPage = lazy(() => import('../components/ARCAConfigPage').then((module) => ({ default: module.ARCAConfigPage })));
const UnidadesPage = lazy(() => import('../components/UnidadesPage').then((module) => ({ default: module.UnidadesPage })));
const CentrosOperativosPage = lazy(() => import('../components/CentrosOperativosPage').then((module) => ({ default: module.CentrosOperativosPage })));
const ConfigurationPage = lazy(() => import('../components/ConfigurationPage').then((module) => ({ default: module.ConfigurationPage })));

interface AppRoutesProps {
  arcaConfigured: boolean;
  hasConfiguredPuntosVenta: boolean;
  hasConfiguredItems: boolean;
  onHeaderTitleChange: (title: string) => void;
  onSaveArca: () => void;
  onPuntosVentaConfiguredChange: (configured: boolean) => void;
  onItemsConfiguredChange: (configured: boolean) => void;
  onNavigate: (path: string) => void;
  onboardingSteps: Array<{
    key: string;
    title: string;
    description: string;
    completed: boolean;
    actionLabel: string;
    onAction: () => void;
  }>;
}

export function AppRoutes({
  arcaConfigured,
  hasConfiguredPuntosVenta,
  hasConfiguredItems,
  onHeaderTitleChange,
  onSaveArca,
  onPuntosVentaConfiguredChange,
  onItemsConfiguredChange,
  onNavigate,
  onboardingSteps,
}: AppRoutesProps) {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: '50vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#6b7280',
            fontSize: '14px',
          }}
        >
          Cargando...
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Navigate to="/personas" replace />} />
        <Route path="/personas" element={<PersonasPage />} />
        <Route path="/perfil" element={<UserProfilePage onEditProfile={() => {}} onChangePassword={() => {}} />} />
        <Route path="/comprobantes" element={<DocumentosVentaPage onHeaderTitleChange={onHeaderTitleChange} />} />
        <Route path="/onboarding" element={<OnboardingPage steps={onboardingSteps} />} />
        <Route
          path="/puntos-venta"
          element={<PuntosVentaPage onConfigurationStatusChange={onPuntosVentaConfiguredChange} onBack={() => onNavigate('/configuracion')} />}
        />
        <Route path="/centros-operativos" element={<CentrosOperativosPage onBack={() => onNavigate('/configuracion')} />} />
        <Route
          path="/items"
          element={<ItemsCatalogPage onConfigurationStatusChange={onItemsConfiguredChange} onBack={() => onNavigate('/configuracion')} />}
        />
        <Route path="/arca" element={<ARCAConfigPage configured={arcaConfigured} onBack={() => onNavigate('/configuracion')} onSave={onSaveArca} />} />
        <Route path="/unidades" element={<UnidadesPage />} />
        <Route
          path="/configuracion"
          element={
            <ConfigurationPage
              arcaConfigured={arcaConfigured}
              onNavigateToArca={() => onNavigate('/arca')}
              onNavigateToPuntosVenta={() => onNavigate('/puntos-venta')}
              onNavigateToCentrosOperativos={() => onNavigate('/centros-operativos')}
              onNavigateToItems={() => onNavigate('/items')}
            />
          }
        />
        <Route path="*" element={<Navigate to="/personas" replace />} />
      </Routes>
    </Suspense>
  );
}
