import { Modal, Button, Upload, message, Badge, Tooltip } from 'antd';
import { UploadOutlined, CheckCircleOutlined, DownloadOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { useState } from 'react';
import type { UploadFile } from 'antd/es/upload/interface';

interface ARCAConfigModalProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
}

export function ARCAConfigModal({ open, onClose, onSave }: ARCAConfigModalProps) {
  const [step1Completed, setStep1Completed] = useState(false);
  const [step2Completed, setStep2Completed] = useState(false);
  const [step3Completed, setStep3Completed] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [csrGenerated, setCsrGenerated] = useState(false);

  // CSR de ejemplo (simulación)
  const mockCSR = `-----BEGIN CERTIFICATE REQUEST-----
MIICvDCCAaQCAQAwdzELMAkGA1UEBhMCQVIxFTATBgNVBAgMDEJ1ZW5vcyBBaXJl
czEVMBMGA1UEBwwMQnVlbm9zIEFpcmVzMRUwEwYDVQQKDAxNaSBFbXByZXNhIFNB
MRMwEQYDVQQLDApGYWN0dXJhY2lvbjEOMAwGA1UEAwwFTWkgRW1wcmVzYSBTQTCC
ASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoCggEBAL7VYLGcv6xNiLJl8Q4F0uKV
bUg3FX6qLCd8eP7nY5V9wH1pQ8mO6WuTvG4K2xR7dS8F3nD2cL4mV8pR7bT3nX6Y
9dF8nT4qL7cY3mV8pR7bT3nX6Y9dF8nT4qL7cY3mV8pR7bT3nX6Y9dF8nT4qL7cY
3mV8p
R7bT3nX6Y9dF8nT4qL7cY3mV8pR7bT3nX6Y9dF8nT4qL7cY3mV8pR7bT3nX6Y9dF
8nT4qL7cY3mV8pR7bT3nX6Y9dF8nT4qL7cY3mV8pR7bT3nX6Y9dF8nT4qL7cY
-----END CERTIFICATE REQUEST-----`;

  const handleGenerateKeys = () => {
    // Simular generación de claves
    message.success('Clave privada y CSR generados correctamente');
    setCsrGenerated(true);
    setStep1Completed(true);
  };

  const handleDownloadCSR = () => {
    // Crear un blob con el contenido del CSR
    const blob = new Blob([mockCSR], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'certificate-request.csr';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    message.success('CSR descargado correctamente');
  };

  const handleUploadChange = (info: any) => {
    setFileList(info.fileList);
    if (info.file.status === 'done') {
      message.success(`${info.file.name} subido correctamente`);
      setStep2Completed(true);
    } else if (info.file.status === 'error') {
      message.error(`${info.file.name} falló al subir`);
    }
  };

  const handleTestConnection = () => {
    // Simular prueba de conexión
    message.success('Conexión verificada correctamente');
    setStep3Completed(true);
  };

  const handleSave = () => {
    if (step1Completed && step2Completed && step3Completed) {
      onSave();
      handleClose();
    } else {
      message.warning('Por favor completa todos los pasos antes de guardar');
    }
  };

  const handleClose = () => {
    setStep1Completed(false);
    setStep2Completed(false);
    setStep3Completed(false);
    setFileList([]);
    setCsrGenerated(false);
    onClose();
  };

  const uploadProps = {
    beforeUpload: (file: File) => {
      const isValidType = file.name.endsWith('.crt') || file.name.endsWith('.pem') || file.name.endsWith('.cer');
      if (!isValidType) {
        message.error('Solo se permiten archivos de certificado (.crt, .pem, .cer)');
      }
      return isValidType || Upload.LIST_IGNORE;
    },
    onChange: handleUploadChange,
    fileList,
  };

  return (
    <Modal
      title="Certificado CAE (ARCA)"
      open={open}
      onCancel={handleClose}
      width={800}
      footer={null}
      styles={{
        body: {
          padding: '24px',
        }
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Paso 1 */}
        <div style={{
          backgroundColor: 'white',
          border: '1px solid #e5e7eb',
          borderRadius: '12px',
          padding: '24px',
        }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: step1Completed ? '#10b981' : '#0d4d4d',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '18px',
              fontWeight: 'bold',
              flexShrink: 0,
            }}>
              {step1Completed ? <CheckCircleOutlined /> : '1'}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <h3 style={{ margin: 0, fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Generar credenciales
                  <Tooltip title="Genera la clave privada y el CSR necesarios para solicitar el certificado en ARCA.">
                    <InfoCircleOutlined style={{ fontSize: '14px', color: '#6b7280', cursor: 'help' }} />
                  </Tooltip>
                </h3>
                {step1Completed && (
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
              <p style={{ margin: '0 0 16px 0', color: '#666', fontSize: '14px' }}>
                Clave privada y CSR para ARCA
              </p>

              {!csrGenerated ? (
                <Button
                  style={{
                    backgroundColor: '#0d5959',
                    borderColor: '#0d5959',
                    color: 'white',
                  }}
                  onClick={handleGenerateKeys}
                >
                  Generar clave y CSR
                </Button>
              ) : (
                <div>
                  <div style={{ marginBottom: '12px', color: '#065f46', fontWeight: 500, fontSize: '14px' }}>
                    CSR generado
                  </div>
                  <Button
                    icon={<DownloadOutlined />}
                    style={{
                      backgroundColor: '#0d5959',
                      borderColor: '#0d5959',
                      color: 'white',
                    }}
                    onClick={handleDownloadCSR}
                  >
                    Descargar
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Paso 2 */}
        <div style={{
          backgroundColor: 'white',
          border: '1px solid #e5e7eb',
          borderRadius: '12px',
          padding: '24px',
        }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: step2Completed ? '#10b981' : '#0d4d4d',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '18px',
              fontWeight: 'bold',
              flexShrink: 0,
            }}>
              {step2Completed ? <CheckCircleOutlined /> : '2'}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Subir certificado X.509
                <Tooltip title="Suba el certificado emitido por ARCA. El archivo debe incluir las líneas BEGIN y END.">
                  <InfoCircleOutlined style={{ fontSize: '14px', color: '#6b7280', cursor: 'help' }} />
                </Tooltip>
              </h3>
              <p style={{ margin: '0 0 16px 0', color: '#666', fontSize: '14px' }}>
                Certificado emitido por ARCA
              </p>
              <Upload {...uploadProps}>
                <Button 
                  icon={<UploadOutlined />}
                  style={{
                    backgroundColor: step2Completed ? '#6b7280' : 'white',
                    borderColor: step2Completed ? '#6b7280' : '#d1d5db',
                    color: step2Completed ? 'white' : 'black',
                  }}
                  disabled={step2Completed}
                >
                  {step2Completed ? 'Archivo subido' : 'Subir archivo'}
                </Button>
              </Upload>
              <p style={{ margin: '12px 0 0 0', color: '#9ca3af', fontSize: '13px' }}>
                Incluya las líneas BEGIN y END
              </p>
            </div>
          </div>
        </div>

        {/* Paso 3 */}
        <div style={{
          backgroundColor: 'white',
          border: '1px solid #e5e7eb',
          borderRadius: '12px',
          padding: '24px',
        }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: step3Completed ? '#10b981' : '#0d4d4d',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '18px',
              fontWeight: 'bold',
              flexShrink: 0,
            }}>
              {step3Completed ? <CheckCircleOutlined /> : '3'}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Probar conexión
                <Tooltip title="Verifica que las credenciales y el certificado funcionen correctamente con ARCA.">
                  <InfoCircleOutlined style={{ fontSize: '14px', color: '#6b7280', cursor: 'help' }} />
                </Tooltip>
              </h3>
              <p style={{ margin: '0 0 16px 0', color: '#666', fontSize: '14px' }}>
                Verificar credenciales con ARCA
              </p>
              <Button
                style={{
                  backgroundColor: step3Completed ? '#10b981' : '#6b7280',
                  borderColor: step3Completed ? '#10b981' : '#6b7280',
                  color: 'white',
                }}
                onClick={handleTestConnection}
                disabled={!step1Completed || !step2Completed || step3Completed}
              >
                {step3Completed ? 'Conexión verificada' : 'Probar conexión'}
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          backgroundColor: 'white',
          border: '1px solid #e5e7eb',
          borderRadius: '12px',
          padding: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div>
            <div style={{ fontWeight: 500, marginBottom: '4px' }}>
              Complete todos los pasos para guardar.
            </div>
            <div style={{ color: '#666', fontSize: '14px' }}>
              Los cambios se aplican al presionar Guardar.
            </div>
          </div>
          <Button
            type="primary"
            onClick={handleSave}
            disabled={!step1Completed || !step2Completed || !step3Completed}
            style={{
              backgroundColor: (step1Completed && step2Completed && step3Completed) ? '#6b7280' : '#d1d5db',
              borderColor: (step1Completed && step2Completed && step3Completed) ? '#6b7280' : '#d1d5db',
              height: '40px',
              paddingLeft: '32px',
              paddingRight: '32px',
            }}
          >
            Guardar
          </Button>
        </div>
      </div>
    </Modal>
  );
}