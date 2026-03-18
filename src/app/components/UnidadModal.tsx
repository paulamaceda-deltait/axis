import { Modal, Form, Input, Select, Checkbox, Button, message } from 'antd';
import { useEffect } from 'react';

interface UnidadModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (values: any) => void;
  isEditMode?: boolean;
  initialData?: any;
  existingDescripciones: string[];
  existingPatentes: string[];
}

export function UnidadModal({
  open,
  onClose,
  onSave,
  isEditMode = false,
  initialData,
  existingDescripciones,
  existingPatentes,
}: UnidadModalProps) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (open) {
      if (isEditMode && initialData) {
        form.setFieldsValue(initialData);
      } else {
        form.resetFields();
      }
    }
  }, [open, isEditMode, initialData, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      // Validar descripción única
      if (existingDescripciones.includes(values.descripcion)) {
        message.error('Ya existe una unidad con esta descripción');
        return;
      }

      // Validar patente única
      if (existingPatentes.includes(values.patente)) {
        message.error('Ya existe una unidad con esta patente');
        return;
      }

      onSave(values);
      form.resetFields();
    } catch (error) {
      console.error('Error al validar el formulario:', error);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={isEditMode ? 'Editar unidad' : 'Nueva unidad'}
      open={open}
      onCancel={handleCancel}
      width={800}
      footer={null}
      destroyOnClose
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
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            motorizada: false,
            subcontratada: false,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item
            label="Descripción"
            name="descripcion"
            rules={[{ required: true, message: 'Ingrese una descripción' }]}
            style={{ gridColumn: '1 / -1' }}
          >
            <Input placeholder="Descripción de la unidad" />
          </Form.Item>

          <Form.Item
            label="Patente"
            name="patente"
            rules={[{ required: true, message: 'Ingrese una patente' }]}
          >
            <Input placeholder="AB123CD" />
          </Form.Item>

          <Form.Item
            label="Marca"
            name="marca"
            rules={[{ required: true, message: 'Seleccione una marca' }]}
          >
            <Select
              placeholder="Seleccione una marca"
              options={[
                { value: 'Ford', label: 'Ford' },
                { value: 'Scania', label: 'Scania' },
                { value: 'Mercedes Benz', label: 'Mercedes Benz' },
                { value: 'Fiat', label: 'Fiat' },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Modelo"
            name="modelo"
            rules={[{ required: true, message: 'Ingrese un modelo' }]}
          >
            <Input placeholder="Modelo del vehículo" />
          </Form.Item>

          <Form.Item
            label="Año del modelo"
            name="anioModelo"
            rules={[
              { required: true, message: 'Ingrese el año del modelo' },
              { pattern: /^\d{4}$/, message: 'Ingrese un año válido (4 dígitos)' },
            ]}
          >
            <Input type="number" placeholder="2024" />
          </Form.Item>

          <Form.Item
            label="Número de motor"
            name="numeroMotor"
          >
            <Input placeholder="Número de motor" />
          </Form.Item>

          <Form.Item
            label="Número de chasis"
            name="numeroChasis"
          >
            <Input placeholder="Número de chasis" />
          </Form.Item>

          <Form.Item
            label="Tara / peso vacío (kg)"
            name="tara"
          >
            <Input type="number" placeholder="0" />
          </Form.Item>

          <Form.Item
            label="Capacidad de carga / payload (kg)"
            name="capacidadCarga"
          >
            <Input type="number" placeholder="0" />
          </Form.Item>

          <Form.Item
            label="Tipo de unidad"
            name="tipoUnidad"
            rules={[{ required: true, message: 'Seleccione un tipo de unidad' }]}
          >
            <Select
              placeholder="Seleccione un tipo"
              options={[
                { value: 'Chasis', label: 'Chasis' },
                { value: 'Semi', label: 'Semi' },
                { value: 'Balancín', label: 'Balancín' },
                { value: 'Carretón', label: 'Carretón' },
                { value: 'Remolque', label: 'Remolque' },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Categoría de unidad"
            name="categoriaUnidad"
            rules={[{ required: true, message: 'Seleccione una categoría' }]}
          >
            <Select
              placeholder="Seleccione una categoría"
              options={[
                { value: 'Térmico refrigerado', label: 'Térmico refrigerado' },
                { value: 'Tolva cerealera', label: 'Tolva cerealera' },
                { value: 'Tanque', label: 'Tanque' },
                { value: 'Jaula ganadera', label: 'Jaula ganadera' },
                { value: 'Batea minera', label: 'Batea minera' },
                { value: 'Atmosférico', label: 'Atmosférico' },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Unidad padre"
            name="unidadPadre"
          >
            <Select
              placeholder="Seleccione una unidad"
              options={[
                { value: '1', label: 'Camión frigorífico principal' },
                { value: '2', label: 'Semi remolque cerealero 1' },
                { value: '3', label: 'Balancín refrigerado' },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Operador de servicio por defecto"
            name="operadorServicio"
          >
            <Select
              placeholder="Seleccione un operador"
              options={[
                { value: '1', label: 'Mario Perez' },
                { value: '5', label: 'Distribuidora Norte SRL' },
                { value: '8', label: 'Ana Martinez' },
                { value: '10', label: 'Roberto Silva' },
                { value: '12', label: 'Patricia Lopez' },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="motorizada"
            valuePropName="checked"
            style={{ gridColumn: '1 / -1', marginBottom: '8px' }}
          >
            <Checkbox>Unidad motorizada</Checkbox>
          </Form.Item>

          <Form.Item
            name="subcontratada"
            valuePropName="checked"
            style={{ gridColumn: '1 / -1', marginBottom: '8px' }}
          >
            <Checkbox>Unidad subcontratada</Checkbox>
          </Form.Item>

          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) =>
              prevValues.subcontratada !== currentValues.subcontratada
            }
          >
            {({ getFieldValue }) => (
              <Form.Item
                label="Proveedor"
                name="proveedor"
                style={{ gridColumn: '1 / -1' }}
                rules={
                  getFieldValue('subcontratada')
                    ? [{ required: true, message: 'Seleccione un proveedor' }]
                    : []
                }
              >
                <Select
                  placeholder="Seleccione un proveedor"
                  disabled={!getFieldValue('subcontratada')}
                  options={[
                    { value: '2', label: 'Logística SRL' },
                    { value: '3', label: 'Transportes del Sur SA' },
                    { value: '5', label: 'Distribuidora Norte SRL' },
                    { value: '7', label: 'Constructora Patagonia SA' },
                    { value: '9', label: 'Servicios Integrales SA' },
                    { value: '11', label: 'Comercial Andina SRL' },
                  ]}
                />
              </Form.Item>
            )}
          </Form.Item>
          </div>
        </Form>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px',
        padding: '16px 24px',
        borderTop: '1px solid #e5e7eb',
        backgroundColor: '#fff',
        position: 'sticky',
        bottom: 0,
        zIndex: 2,
      }}>
        <Button
          size="large"
          onClick={handleCancel}
          style={{
            borderRadius: '6px',
            fontWeight: 500,
          }}
        >
          Cancelar
        </Button>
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
      </div>
    </Modal>
  );
}
