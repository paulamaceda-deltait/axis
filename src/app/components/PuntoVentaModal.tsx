import { Modal, Form, Input, InputNumber } from 'antd';
import { useEffect } from 'react';
import { primaryActionStyle } from '../utils/uiStyles';

interface PuntoVentaModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (values: { nombre: string; numero: number }) => void;
  isEditMode?: boolean;
  isViewMode?: boolean;
  initialValues?: {
    nombre: string;
    numero: number;
  };
}

export function PuntoVentaModal({
  open,
  onClose,
  onSave,
  isEditMode = false,
  isViewMode = false,
  initialValues,
}: PuntoVentaModalProps) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (!open) return;

    if ((isEditMode || isViewMode) && initialValues) {
      form.setFieldsValue(initialValues);
      return;
    }

    form.resetFields();
  }, [open, isEditMode, isViewMode, initialValues, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      onSave(values);
      form.resetFields();
    } catch (error) {
      console.error('Error al validar:', error);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={isViewMode ? 'Detalle de punto de venta' : isEditMode ? 'Editar punto de venta' : 'Nuevo punto de venta'}
      open={open}
      onOk={isViewMode ? onClose : handleSubmit}
      onCancel={handleCancel}
      okText={isViewMode ? 'Cerrar' : 'Guardar'}
      cancelText="Cancelar"
      width={600}
      okButtonProps={{
        style: isViewMode ? undefined : primaryActionStyle,
      }}
      cancelButtonProps={{
        style: {
          display: isViewMode ? 'none' : undefined,
        },
      }}
    >
      <Form form={form} layout="vertical" style={{ marginTop: '24px' }}>
        <Form.Item label="Nombre" name="nombre" rules={[{ required: true, message: 'Por favor ingrese el nombre' }]}>
          <Input placeholder="Ej: Facturación Central" size="large" readOnly={isViewMode} />
        </Form.Item>

        <Form.Item
          label="Número"
          name="numero"
          rules={[{ required: true, message: 'Por favor ingrese el número' }]}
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
      </Form>
    </Modal>
  );
}
