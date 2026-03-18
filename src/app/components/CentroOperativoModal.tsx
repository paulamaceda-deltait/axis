import { Button, Form, Input, InputNumber, Modal, Select } from 'antd';
import { useEffect } from 'react';

const CITY_OPTIONS = [
  { value: 'Córdoba', label: 'Córdoba' },
  { value: 'Rosario', label: 'Rosario' },
  { value: 'Buenos Aires', label: 'Buenos Aires' },
  { value: 'Mendoza', label: 'Mendoza' },
  { value: 'San Miguel de Tucumán', label: 'San Miguel de Tucumán' },
  { value: 'Mar del Plata', label: 'Mar del Plata' },
];

export interface CentroOperativoFormValues {
  descripcion: string;
  numero: number;
  ciudad: string;
  calle: string;
  numeroDireccion: string;
  piso?: string;
  departamento?: string;
  codigoPostal: string;
}

interface CentroOperativoModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (values: CentroOperativoFormValues) => void;
  isEditMode?: boolean;
  isViewMode?: boolean;
  initialValues?: CentroOperativoFormValues;
  existingDescriptions: string[];
  existingNumbers: number[];
}

export function CentroOperativoModal({
  open,
  onClose,
  onSave,
  isEditMode = false,
  isViewMode = false,
  initialValues,
  existingDescriptions,
  existingNumbers,
}: CentroOperativoModalProps) {
  const [form] = Form.useForm<CentroOperativoFormValues>();

  useEffect(() => {
    if (!open) return;

    if ((isEditMode || isViewMode) && initialValues) {
      form.setFieldsValue(initialValues);
      return;
    }

    form.resetFields();
  }, [form, initialValues, isEditMode, isViewMode, open]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      onSave(values);
      form.resetFields();
    } catch (error) {
      console.error('Error al validar centro operativo:', error);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={isViewMode ? 'Detalle de centro operativo' : isEditMode ? 'Editar centro operativo' : 'Nuevo centro operativo'}
      open={open}
      onCancel={handleCancel}
      footer={null}
      width={760}
      styles={{
        body: {
          padding: 0,
          maxHeight: '80vh',
          overflow: 'hidden',
        },
      }}
    >
      <div
        style={{
          maxHeight: '80vh',
          overflowY: 'auto',
          padding: '24px',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
        className="modal-scroll-content"
      >
        <Form form={form} layout="vertical" style={{ marginTop: '8px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Form.Item
              label="Descripción"
              name="descripcion"
              style={{ gridColumn: '1 / -1' }}
              rules={[
                { required: true, message: 'Ingresá la descripción' },
                {
                  validator: async (_, value) => {
                    if (!value) return;
                    const normalizedValue = String(value).trim().toLowerCase();
                    const duplicated = existingDescriptions.some(
                      (description) => description.trim().toLowerCase() === normalizedValue,
                    );

                    if (duplicated) {
                      throw new Error('La descripción ya existe');
                    }
                  },
                },
              ]}
            >
              <Input placeholder="Ej: Centro operativo Córdoba" size="large" readOnly={isViewMode} />
            </Form.Item>

            <Form.Item
              label="Número"
              name="numero"
              rules={[
                { required: true, message: 'Ingresá el número' },
                {
                  validator: async (_, value) => {
                    if (value === undefined || value === null || value === '') return;
                    if (existingNumbers.includes(Number(value))) {
                      throw new Error('El número ya existe');
                    }
                  },
                },
              ]}
            >
              <InputNumber
                placeholder="Ej: 1"
                size="large"
                style={{ width: '100%' }}
                min={1}
                readOnly={isViewMode}
                controls={!isViewMode}
              />
            </Form.Item>

            <Form.Item
              label="Ciudad"
              name="ciudad"
              rules={[{ required: true, message: 'Seleccioná la ciudad' }]}
            >
              <Select
                placeholder="Seleccionar ciudad"
                size="large"
                disabled={isViewMode}
                options={CITY_OPTIONS}
              />
            </Form.Item>

            <Form.Item
              label="Calle"
              name="calle"
              rules={[{ required: true, message: 'Ingresá la calle' }]}
            >
              <Input placeholder="Ej: Av. Colón" size="large" readOnly={isViewMode} />
            </Form.Item>

            <Form.Item
              label="Número de dirección"
              name="numeroDireccion"
              rules={[{ required: true, message: 'Ingresá el número de dirección' }]}
            >
              <Input placeholder="Ej: 1250" size="large" readOnly={isViewMode} />
            </Form.Item>

            <Form.Item label="Piso" name="piso">
              <Input placeholder="Opcional" size="large" readOnly={isViewMode} />
            </Form.Item>

            <Form.Item label="Departamento" name="departamento">
              <Input placeholder="Opcional" size="large" readOnly={isViewMode} />
            </Form.Item>

            <Form.Item
              label="Código Postal"
              name="codigoPostal"
              rules={[{ required: true, message: 'Ingresá el código postal' }]}
            >
              <Input placeholder="Ej: 5000" size="large" readOnly={isViewMode} />
            </Form.Item>
          </div>
        </Form>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px',
          padding: '16px 24px',
          borderTop: '1px solid #e5e7eb',
          backgroundColor: '#fff',
          position: 'sticky',
          bottom: 0,
          zIndex: 2,
        }}
      >
        <Button
          size="large"
          onClick={isViewMode ? onClose : handleCancel}
          style={{
            borderRadius: '6px',
            fontWeight: 500,
          }}
        >
          {isViewMode ? 'Cerrar' : 'Cancelar'}
        </Button>
        {!isViewMode && (
          <Button
            type="primary"
            size="large"
            onClick={handleSubmit}
            style={{
              backgroundColor: '#0d4d4d',
              borderColor: '#0d4d4d',
              borderRadius: '6px',
              fontWeight: 500,
            }}
          >
            Guardar
          </Button>
        )}
      </div>
    </Modal>
  );
}
