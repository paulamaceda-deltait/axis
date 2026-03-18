import { Modal, Button } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';

interface DeleteConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  personName: string;
}

export function DeleteConfirmationModal({ 
  open, 
  onClose, 
  onConfirm, 
  personName 
}: DeleteConfirmationModalProps) {
  
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      width={480}
      centered
      closable={false}
      footer={null}
      styles={{
        body: {
          padding: '24px',
        },
      }}
    >
      {/* Icono de advertencia y título */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '20px' }}>
        <ExclamationCircleOutlined 
          style={{ 
            fontSize: '24px', 
            color: '#dc2626',
            marginTop: '2px'
          }} 
        />
        <div style={{ flex: 1 }}>
          <h2 style={{ 
            fontSize: '20px', 
            fontWeight: 600, 
            color: '#1a1a1a', 
            margin: 0, 
            marginBottom: '12px' 
          }}>
            Confirmar eliminación
          </h2>
          <p style={{ 
            fontSize: '14px', 
            color: '#4b5563', 
            margin: 0,
            lineHeight: '1.6'
          }}>
            ¿Está seguro que desea eliminar a <strong style={{ color: '#1a1a1a' }}>{personName}</strong>? Esta acción no se puede deshacer.
          </p>
        </div>
      </div>

      {/* Botones */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'flex-end', 
        gap: '12px',
        marginTop: '24px'
      }}>
        <Button 
          size="large" 
          onClick={onClose}
          style={{
            borderRadius: '6px',
            fontWeight: 500,
          }}
        >
          Cancelar
        </Button>
        <Button
          danger
          type="primary"
          size="large"
          onClick={handleConfirm}
          style={{
            borderRadius: '6px',
            fontWeight: 500,
          }}
        >
          Eliminar
        </Button>
      </div>
    </Modal>
  );
}
