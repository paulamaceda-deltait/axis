import { useEffect, useState } from 'react';
import { Button, Upload, message } from 'antd';
import {
  ArrowLeftOutlined,
  DownloadOutlined,
  CheckCircleOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import type { UploadFile } from 'antd/es/upload/interface';
import { MOCK_CSR } from '../data/arcaConfig';
import { ARCAConfigStepCard } from './ARCAConfigStepCard';
import { primaryActionStyle, surfaceCardStyle } from '../utils/uiStyles';

interface ARCAConfigPageProps {
  onBack?: () => void;
  onSave: () => void;
  configured?: boolean;
}

export function ARCAConfigPage({ onBack, onSave, configured = false }: ARCAConfigPageProps) {
  const [step1Completed, setStep1Completed] = useState(false);
  const [step2Completed, setStep2Completed] = useState(false);
  const [step3Completed, setStep3Completed] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [csrGenerated, setCsrGenerated] = useState(false);
  const [showConfiguredView, setShowConfiguredView] = useState(configured);

  const handleGenerateKeys = () => {
    message.success('Clave privada y CSR generados correctamente');
    setCsrGenerated(true);
    setStep1Completed(true);
  };

  const handleDownloadCSR = () => {
    const blob = new Blob([MOCK_CSR], { type: 'text/plain' });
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

  const handleUploadChange = (info: { fileList: UploadFile[] }) => {
    const nextFileList = info.fileList.slice(-1).map((file) => ({
      ...file,
      status: 'done' as const,
    }));

    setFileList(nextFileList);

    if (nextFileList.length > 0) {
      message.success(`${nextFileList[0].name} subido correctamente`);
      setStep2Completed(true);
    }
  };

  const handleTestConnection = () => {
    message.success('Conexión verificada correctamente');
    setStep3Completed(true);
  };

  const uploadProps = {
    beforeUpload: (file: File) => {
      const isValidType = file.name.endsWith('.crt') || file.name.endsWith('.pem') || file.name.endsWith('.cer');

      if (!isValidType) {
        message.error('Solo se permiten archivos de certificado (.crt, .pem, .cer)');
      }

      return isValidType ? false : Upload.LIST_IGNORE;
    },
    onChange: handleUploadChange,
    fileList,
  };

  const canSave = step1Completed && step2Completed && step3Completed;

  useEffect(() => {
    setShowConfiguredView(configured);
  }, [configured]);

  const handleSaveConfiguration = () => {
    setShowConfiguredView(true);
    onSave();
  };

  const handleReconfigure = () => {
    setShowConfiguredView(false);
    setStep1Completed(false);
    setStep2Completed(false);
    setStep3Completed(false);
    setFileList([]);
    setCsrGenerated(false);
  };

  return (
    <div>
      <Button
        type="text"
        icon={<ArrowLeftOutlined />}
        onClick={onBack}
        style={{
          padding: 0,
          height: '40px',
          marginBottom: '16px',
          color: '#0d5959',
          fontWeight: 500,
        }}
      >
        Volver
      </Button>

      {showConfiguredView ? (
        <div
          style={{
            ...surfaceCardStyle,
            border: '1px solid #e5e7eb',
            borderRadius: '12px',
            padding: '24px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '999px',
                  backgroundColor: '#d1fae5',
                  color: '#065f46',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: '20px',
                }}
              >
                <CheckCircleOutlined />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '18px', color: '#111827' }}>ARCA configurado</h3>
                <p style={{ margin: '8px 0 0 0', color: '#6b7280', fontSize: '14px' }}>
                  El certificado, la carga del archivo y la prueba de conexión ya quedaron registradas.
                </p>
              </div>
            </div>

            <Button
              onClick={handleReconfigure}
              style={{
                borderColor: '#d1d5db',
                color: '#374151',
                height: '40px',
              }}
            >
              Reconfigurar
            </Button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {[
            {
              index: 1,
              title: 'Generar credenciales',
              description: 'Clave privada y CSR para ARCA',
              completed: step1Completed,
              content: !csrGenerated ? (
                <Button style={{ ...primaryActionStyle, color: 'white' }} onClick={handleGenerateKeys}>
                  Generar clave y CSR
                </Button>
              ) : (
                <div>
                  <div style={{ marginBottom: '12px', color: '#065f46', fontWeight: 500, fontSize: '14px' }}>
                    CSR generado
                  </div>
                  <Button icon={<DownloadOutlined />} style={{ ...primaryActionStyle, color: 'white' }} onClick={handleDownloadCSR}>
                    Descargar
                  </Button>
                </div>
              ),
              tooltip: 'Genera la clave privada y el CSR necesarios para solicitar el certificado en ARCA.',
            },
            {
              index: 2,
              title: 'Subir certificado X.509',
              description: 'Certificado emitido por ARCA',
              completed: step2Completed,
              content: (
                <>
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
                  <p style={{ margin: '12px 0 0 0', color: '#9ca3af', fontSize: '13px' }}>Incluya las líneas BEGIN y END</p>
                </>
              ),
              tooltip: 'Suba el certificado emitido por ARCA. El archivo debe incluir las líneas BEGIN y END.',
            },
            {
              index: 3,
              title: 'Probar conexión',
              description: 'Verificar credenciales con ARCA',
              completed: step3Completed,
              content: (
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
              ),
              tooltip: 'Verifica que las credenciales y el certificado funcionen correctamente con ARCA.',
            },
          ].map((step) => (
            <ARCAConfigStepCard
              key={step.index}
              index={step.index}
              title={step.title}
              description={step.description}
              completed={step.completed}
              tooltip={step.tooltip}
            >
              {step.content}
            </ARCAConfigStepCard>
          ))}

          <div
            style={{
              ...surfaceCardStyle,
              border: '1px solid #e5e7eb',
              borderRadius: '12px',
              padding: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontWeight: 500, marginBottom: '4px' }}>Complete todos los pasos para guardar.</div>
              <div style={{ color: '#666', fontSize: '14px' }}>Los cambios se aplican al presionar Guardar.</div>
            </div>
            <Button
              type="primary"
              onClick={handleSaveConfiguration}
              disabled={!canSave}
              style={{
                backgroundColor: canSave ? primaryActionStyle.backgroundColor : '#d1d5db',
                borderColor: canSave ? primaryActionStyle.borderColor : '#d1d5db',
                height: '40px',
                paddingLeft: '32px',
                paddingRight: '32px',
              }}
            >
              Guardar
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
