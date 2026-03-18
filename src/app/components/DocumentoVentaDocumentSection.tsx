import { Card, Col, DatePicker, Form, InputNumber, Row, Select, Tag } from 'antd';

interface OptionItem {
  value: string;
  label: string;
}

interface DocumentoVentaDocumentSectionProps {
  currencies: OptionItem[];
  isForeignCurrency: boolean;
  documentBadgeLabel: string;
}

export function DocumentoVentaDocumentSection({
  currencies,
  isForeignCurrency,
  documentBadgeLabel,
}: DocumentoVentaDocumentSectionProps) {
  return (
    <Card title="Datos de documentos" style={{ borderRadius: '12px', marginTop: '24px' }}>
      <Row gutter={[24, 16]} align="top">
        <Col xs={24} lg={12}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'end' }}>
            <Form.Item
              label="Moneda"
              name="moneda"
              rules={[{ required: true, message: 'Selecciona una moneda' }]}
              style={{ flex: 1, marginBottom: 0 }}
            >
              <Select options={currencies} size="large" />
            </Form.Item>
            <Tag
              color={isForeignCurrency ? 'gold' : 'default'}
              style={{ padding: '8px 14px', borderRadius: '999px', marginBottom: '2px', fontWeight: 600 }}
            >
              {isForeignCurrency ? 'Moneda extranjera' : 'Moneda local'}
            </Tag>
          </div>
        </Col>

        <Col xs={24} lg={12}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'end' }}>
            <Form.Item
              label="Tipo de documento"
              name="tipo"
              rules={[{ required: true, message: 'Selecciona el tipo de documento' }]}
              style={{ flex: 1, marginBottom: 0 }}
            >
              <Select
                size="large"
                options={[
                  { value: 'Factura', label: 'Factura' },
                  { value: 'Recibo', label: 'Recibo' },
                  { value: 'Nota de credito', label: 'Nota de credito' },
                  { value: 'Nota de debito', label: 'Nota de debito' },
                ]}
              />
            </Form.Item>
            <Tag
              color="gold"
              style={{
                padding: '8px 14px',
                borderRadius: '999px',
                marginBottom: '2px',
                fontWeight: 700,
                color: '#0d4d4d',
              }}
            >
              {documentBadgeLabel}
            </Tag>
          </div>
        </Col>

        {isForeignCurrency && (
          <Col xs={24} md={8}>
            <Form.Item
              label="Tipo de cambio"
              name="tipoCambio"
              rules={[{ required: true, message: 'Completa el tipo de cambio' }]}
            >
              <InputNumber min={0} size="large" precision={4} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        )}
      </Row>
    </Card>
  );
}
