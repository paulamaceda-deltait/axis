import type { ReactNode } from 'react';
import { Badge, Tooltip } from 'antd';
import { CheckCircleOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { surfaceCardStyle } from '../utils/uiStyles';

interface ARCAConfigStepCardProps {
  index: number;
  title: string;
  description: string;
  completed: boolean;
  tooltip: string;
  children: ReactNode;
}

export function ARCAConfigStepCard({
  index,
  title,
  description,
  completed,
  tooltip,
  children,
}: ARCAConfigStepCardProps) {
  return (
    <div
      style={{
        ...surfaceCardStyle,
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        padding: '24px',
      }}
    >
      <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            backgroundColor: completed ? '#10b981' : '#0d4d4d',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '18px',
            fontWeight: 'bold',
            flexShrink: 0,
          }}
        >
          {completed ? <CheckCircleOutlined /> : index}
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '8px',
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              {title}
              <Tooltip title={tooltip}>
                <InfoCircleOutlined
                  style={{
                    fontSize: '14px',
                    color: '#6b7280',
                    cursor: 'help',
                  }}
                />
              </Tooltip>
            </h3>
            {completed && (
              <Badge
                count="Completado"
                style={{
                  backgroundColor: '#10b981',
                  color: 'white',
                  fontSize: '12px',
                  height: '22px',
                  lineHeight: '22px',
                  borderRadius: '11px',
                  padding: '0 10px',
                }}
              />
            )}
          </div>

          <p style={{ margin: '0 0 16px 0', color: '#666', fontSize: '14px' }}>{description}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
