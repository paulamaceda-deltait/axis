import { Modal, Form, Input, Select, DatePicker, Button, Row, Col } from 'antd';
import dayjs from 'dayjs';

interface CreateDocumentoVentaModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (values: any) => void;
}

export function CreateDocumentoVentaModal({ open, onClose, onSave }: CreateDocumentoVentaModalProps) {
  const [form] = Form.useForm();

  const handleSave = () => {
    form.validateFields().then(values => {
      onSave({
        ...values,
        fechaEmision: values.fechaEmision.format('DD/MM/YYYY'),
      });
      form.resetFields();
      onClose();
    });
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={handleCancel}
      footer={null}
      width={700}
      centered
      title={null}
      closable={false}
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
        <h2 style={{
          fontSize: '20px',
          fontWeight: 600,
          color: '#1f2937',
          marginBottom: '24px',
        }}>
          Nuevo documento de venta
        </h2>

        <Form
          form={form}
          layout="vertical"
          initialValues={{
            tipo: 'Factura',
            estado: 'En proceso',
            fechaEmision: dayjs(),
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Tipo de documento"
                name="tipo"
                rules={[{ required: true, message: 'Seleccione el tipo de documento' }]}
              >
                <Select
                  options={[
                    { value: 'Factura', label: 'Factura' },
                    { value: 'Recibo', label: 'Recibo' },
                    { value: 'Nota de crédito', label: 'Nota de crédito' },
                    { value: 'Nota de débito', label: 'Nota de débito' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Número"
                name="numero"
                rules={[{ required: true, message: 'Ingrese el número de documento' }]}
              >
                <Input placeholder="0001-00001234" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Fecha de emisión"
                name="fechaEmision"
                rules={[{ required: true, message: 'Seleccione la fecha' }]}
              >
                <DatePicker
                  format="DD/MM/YYYY"
                  style={{ width: '100%' }}
                  placeholder="Seleccionar fecha"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Estado"
                name="estado"
                rules={[{ required: true, message: 'Seleccione el estado' }]}
              >
                <Select
                  options={[
                    { value: 'En proceso', label: 'En proceso' },
                    { value: 'Emitido', label: 'Emitido' },
                    { value: 'Cobrado', label: 'Cobrado' },
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            label="Cliente"
            name="clienteNombre"
            rules={[{ required: true, message: 'Ingrese el nombre del cliente' }]}
          >
            <Input placeholder="Nombre del cliente" />
          </Form.Item>

          <Form.Item
            label="CUIT del cliente"
            name="clienteCuit"
            rules={[{ required: true, message: 'Ingrese el CUIT del cliente' }]}
          >
            <Input placeholder="30-71234567-8" />
          </Form.Item>

          <Form.Item
            label="Importe total"
            name="importeTotal"
            rules={[{ required: true, message: 'Ingrese el importe total' }]}
          >
            <Input
              type="number"
              prefix="$"
              placeholder="0.00"
            />
          </Form.Item>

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
          onClick={handleSave}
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
