import { Button, Tag } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, RightOutlined } from '@ant-design/icons';
import { surfaceCardStyle } from '../utils/uiStyles';

interface StepItem {
  key: string;
  title: string;
  description: string;
  completed: boolean;
  actionLabel: string;
  onAction: () => void;
}

interface DocumentosVentaOnboardingProps {
  steps: StepItem[];
}

export function DocumentosVentaOnboarding({ steps }: DocumentosVentaOnboardingProps) {
  const completedCount = steps.filter((step) => step.completed).length;

  return (
    <div
      style={{
        ...surfaceCardStyle,
        padding: '24px',
      }}
    >
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ margin: 0, marginBottom: '8px', fontSize: '24px' }}>Configuración previa requerida</h2>
        <p style={{ margin: 0, color: '#6b7280', fontSize: '14px', maxWidth: '720px' }}>
          Antes de usar el módulo de Documentos de venta, necesitás completar las configuraciones obligatorias disponibles hoy en el sistema.
        </p>
      </div>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 12px',
          borderRadius: '999px',
          backgroundColor: '#f3f4f6',
          color: '#374151',
          fontSize: '13px',
          marginBottom: '24px',
        }}
      >
        <span>
          {completedCount} de {steps.length} pasos completos
        </span>
      </div>

      <div style={{ display: 'grid', gap: '16px' }}>
        {steps.map((step) => (
          <div
            key={step.key}
            style={{
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
              backgroundColor: step.completed ? '#f9fafb' : '#fff',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '999px',
                  backgroundColor: step.completed ? '#d1fae5' : '#fef3c7',
                  color: step.completed ? '#065f46' : '#92400e',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {step.completed ? <CheckCircleOutlined /> : <ClockCircleOutlined />}
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
                  <h3 style={{ margin: 0, fontSize: '16px', color: '#111827' }}>{step.title}</h3>
                  <Tag
                    style={{
                      margin: 0,
                      border: 'none',
                      borderRadius: '999px',
                      backgroundColor: step.completed ? '#d1fae5' : '#fef3c7',
                      color: step.completed ? '#065f46' : '#92400e',
                      fontWeight: 500,
                    }}
                  >
                    {step.completed ? 'Completado' : 'Pendiente'}
                  </Tag>
                </div>
                <p style={{ margin: 0, color: '#6b7280', fontSize: '14px' }}>{step.description}</p>
              </div>
            </div>

            <Button
              onClick={step.onAction}
              style={{
                borderColor: '#d1d5db',
                color: '#374151',
                height: '40px',
                borderRadius: '6px',
              }}
            >
              {step.actionLabel} <RightOutlined />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
