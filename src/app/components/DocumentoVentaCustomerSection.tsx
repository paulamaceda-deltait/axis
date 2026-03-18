import { Button, Card, Col, Form, Row, Select } from 'antd';
import { UserAddOutlined } from '@ant-design/icons';

interface CustomerOption {
  value: string;
  businessName: string;
  cuit: string;
  ivaCondition: string;
  email: string;
  commercialAddress: string;
}

interface DocumentoVentaCustomerSectionProps {
  customers: CustomerOption[];
  selectedCustomer: CustomerOption;
  onCreateCustomer: () => void;
}

export function DocumentoVentaCustomerSection({
  customers,
  selectedCustomer,
  onCreateCustomer,
}: DocumentoVentaCustomerSectionProps) {
  return (
    <Card title="Datos del cliente" style={{ borderRadius: '12px' }}>
      <Form.Item label="Cliente" required>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
          <Form.Item
            name="clienteId"
            rules={[{ required: true, message: 'Selecciona un cliente' }]}
            style={{ flex: 1, marginBottom: 0 }}
          >
            <Select
              showSearch
              size="large"
              optionFilterProp="label"
              placeholder="Buscar cliente por razon social o CUIT"
              options={customers.map((customer) => ({
                value: customer.value,
                label: `${customer.businessName} - ${customer.cuit}`,
              }))}
            />
          </Form.Item>
          <Button
            type="primary"
            icon={<UserAddOutlined />}
            size="large"
            onClick={onCreateCustomer}
            style={{
              backgroundColor: '#2f6666',
              borderColor: '#2f6666',
              color: '#ffffff',
            }}
          >
            Crear nuevo cliente
          </Button>
        </div>
      </Form.Item>

      <div
        style={{
          backgroundColor: '#f7fbfb',
          border: '1px solid #e3eded',
          borderRadius: '10px',
          padding: '16px',
        }}
      >
        <Row gutter={[16, 12]}>
          <Col xs={24} md={12} xl={8}>
            <div style={{ color: '#6b7280', fontSize: '12px' }}>CUIT</div>
            <div style={{ fontWeight: 600 }}>{selectedCustomer.cuit}</div>
          </Col>
          <Col xs={24} md={12} xl={8}>
            <div style={{ color: '#6b7280', fontSize: '12px' }}>Razon social</div>
            <div style={{ fontWeight: 600 }}>{selectedCustomer.businessName}</div>
          </Col>
          <Col xs={24} md={12} xl={8}>
            <div style={{ color: '#6b7280', fontSize: '12px' }}>Condicion frente al IVA</div>
            <div style={{ fontWeight: 600 }}>{selectedCustomer.ivaCondition}</div>
          </Col>
          <Col xs={24} md={12} xl={8}>
            <div style={{ color: '#6b7280', fontSize: '12px' }}>Email</div>
            <div>{selectedCustomer.email}</div>
          </Col>
          <Col xs={24} md={12} xl={16}>
            <div style={{ color: '#6b7280', fontSize: '12px' }}>Domicilio comercial</div>
            <div>{selectedCustomer.commercialAddress}</div>
          </Col>
        </Row>
      </div>
    </Card>
  );
}
