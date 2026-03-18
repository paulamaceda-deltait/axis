import { Button, Card, Col, DatePicker, Form, Input, Row, Select, Space } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

interface ActivityOption {
  value: string;
  label: string;
}

interface DocumentoVentaPeriodActivitiesSectionProps {
  incluyeServicios: boolean;
  showDueDateOnly: boolean;
  showActivities: boolean;
  activities: ActivityOption[];
}

export function DocumentoVentaPeriodActivitiesSection({
  incluyeServicios,
  showDueDateOnly,
  showActivities,
  activities,
}: DocumentoVentaPeriodActivitiesSectionProps) {
  return (
    <>
      {incluyeServicios && (
        <Card title="Periodo facturado" style={{ borderRadius: '12px', marginTop: '24px' }}>
          <Row gutter={16}>
            <Col xs={24} md={8}>
              <Form.Item
                label="Desde"
                name={['periodoFacturado', 'desde']}
                rules={[{ required: true, message: 'Selecciona la fecha desde' }]}
              >
                <DatePicker format="DD/MM/YYYY" size="large" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item
                label="Hasta"
                name={['periodoFacturado', 'hasta']}
                dependencies={[['periodoFacturado', 'desde']]}
                rules={[
                  { required: true, message: 'Selecciona la fecha hasta' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      const desde = getFieldValue(['periodoFacturado', 'desde']);

                      if (!desde || !value || dayjs(desde).isSame(value, 'day') || dayjs(desde).isBefore(value, 'day')) {
                        return Promise.resolve();
                      }

                      return Promise.reject(new Error('La fecha desde no puede ser posterior a la fecha hasta'));
                    },
                  }),
                ]}
              >
                <DatePicker format="DD/MM/YYYY" size="large" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item
                label="Fecha de vencimiento de pago"
                name="fechaVencimientoPago"
                rules={[{ required: true, message: 'Selecciona la fecha de vencimiento' }]}
              >
                <DatePicker format="DD/MM/YYYY" size="large" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
        </Card>
      )}

      {showDueDateOnly && (
        <Card style={{ borderRadius: '12px', marginTop: '24px' }}>
          <Row gutter={16}>
            <Col xs={24} md={8}>
              <Form.Item
                label="Fecha de vencimiento de pago"
                name="fechaVencimientoPago"
                rules={[{ required: true, message: 'Selecciona la fecha de vencimiento' }]}
                style={{ marginBottom: 0 }}
              >
                <DatePicker format="DD/MM/YYYY" size="large" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
        </Card>
      )}

      {showActivities && (
        <Card title="Actividades asociadas" style={{ borderRadius: '12px', opacity: 0.96, marginTop: '24px' }}>
          <p style={{ color: '#6b7280', marginTop: 0 }}>
            Obligatorio solo segun regimen especifico. En empresas de transporte puede no aplicar, pero se conserva por compatibilidad.
          </p>
          <Form.List name="actividadesAsociadas">
            {(fields, { add, remove }) => (
              <Space direction="vertical" size={12} style={{ width: '100%' }}>
                {fields.map((field) => (
                  <Card key={field.key} size="small" style={{ backgroundColor: '#fafafa' }}>
                    <Row gutter={12} align="middle">
                      <Col xs={24} md={7}>
                        <Form.Item
                          label="Nro. actividad"
                          name={[field.name, 'nroActividad']}
                          rules={[{ required: true, message: 'Ingresa el numero' }]}
                          style={{ marginBottom: 0 }}
                        >
                          <Input />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={15}>
                        <Form.Item
                          label="Actividad"
                          name={[field.name, 'actividad']}
                          rules={[{ required: true, message: 'Selecciona la actividad' }]}
                          style={{ marginBottom: 0 }}
                        >
                          <Select options={activities} />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={2}>
                        <Button
                          type="text"
                          danger
                          icon={<MinusCircleOutlined />}
                          onClick={() => remove(field.name)}
                          disabled={fields.length === 1}
                          style={{ marginTop: '22px' }}
                        />
                      </Col>
                    </Row>
                  </Card>
                ))}
                <Button icon={<PlusOutlined />} onClick={() => add({ nroActividad: '', actividad: undefined })}>
                  Agregar actividad
                </Button>
              </Space>
            )}
          </Form.List>
        </Card>
      )}
    </>
  );
}
