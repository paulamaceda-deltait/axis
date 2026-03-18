import { Modal, Form, Select, DatePicker, Button, Row, Col, Alert } from 'antd';
import dayjs from 'dayjs';
import { formatCurrency } from '../utils/formatters';

interface EditDocumentoVentaModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (values: {
    tipo: string;
    fechaEmision: string;
    fechaVencimientoPago?: string;
    moneda: string;
  }) => void;
  documento: {
    tipo: string;
    numero: string;
    importeTotal: number;
    moneda?: string;
    fechaEmision: string;
    fechaVencimientoPago?: string;
    clienteNombre: string;
    clienteCuit: string;
    estado: string;
  };
}

export function EditDocumentoVentaModal({ open, onClose, onSave, documento }: EditDocumentoVentaModalProps) {
  const [form] = Form.useForm();

  const parseFecha = (fechaStr?: string) => {
    if (!fechaStr) {
      return undefined;
    }
    const [dia, mes, anio] = fechaStr.split('/');
    return dayjs(`${anio}-${mes}-${dia}`);
  };

  const handleSave = async () => {
    const values = await form.validateFields();
    onSave({
      tipo: values.tipo,
      moneda: values.moneda,
      fechaEmision: values.fechaEmision.format('DD/MM/YYYY'),
      fechaVencimientoPago: values.fechaVencimientoPago?.format('DD/MM/YYYY'),
    });
    onClose();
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
      width={720}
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
        <h2
          style={{
            fontSize: '20px',
            fontWeight: 600,
            color: '#1f2937',
            marginBottom: '24px',
          }}
        >
          Editar documento de venta
        </h2>

        <Alert
          type="info"
          showIcon
          style={{ marginBottom: '24px' }}
          message="Numero, estado y datos del cliente son administrados automaticamente por el sistema."
        />

        <Form
          form={form}
          layout="vertical"
          initialValues={{
            tipo: documento.tipo,
            moneda: documento.moneda ?? 'ARS',
            fechaEmision: parseFecha(documento.fechaEmision),
            fechaVencimientoPago: parseFecha(documento.fechaVencimientoPago),
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Tipo de documento"
                name="tipo"
                rules={[{ required: true, message: 'Selecciona el tipo de documento' }]}
              >
                <Select
                  options={[
                    { value: 'Factura', label: 'Factura' },
                    { value: 'Recibo', label: 'Recibo' },
                    { value: 'Nota de credito', label: 'Nota de credito' },
                    { value: 'Nota de debito', label: 'Nota de debito' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Numero asignado">
                <div style={{ minHeight: '32px', display: 'flex', alignItems: 'center', color: '#4b5563' }}>
                  {documento.numero}
                </div>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Fecha de emision"
                name="fechaEmision"
                rules={[{ required: true, message: 'Selecciona la fecha' }]}
              >
                <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Fecha de vencimiento de pago"
                name="fechaVencimientoPago"
              >
                <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Moneda"
                name="moneda"
                rules={[{ required: true, message: 'Selecciona la moneda' }]}
              >
                <Select
                  options={[
                    { value: 'ARS', label: 'Peso argentino' },
                    { value: 'USD', label: 'Dolar estadounidense' },
                    { value: 'EUR', label: 'Euro' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Importe total">
                <div style={{ minHeight: '32px', display: 'flex', alignItems: 'center', color: '#4b5563' }}>
                  {formatCurrency(documento.importeTotal, documento.moneda ?? 'ARS')}
                </div>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Cliente">
                <div style={{ minHeight: '32px', display: 'flex', alignItems: 'center', color: '#4b5563' }}>
                  {documento.clienteNombre}
                </div>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="CUIT del cliente">
                <div style={{ minHeight: '32px', display: 'flex', alignItems: 'center', color: '#4b5563' }}>
                  {documento.clienteCuit}
                </div>
              </Form.Item>
            </Col>
          </Row>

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
