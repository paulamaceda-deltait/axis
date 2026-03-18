import { Modal, Descriptions, Tag, Card, Table, Empty } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { formatCurrency } from '../utils/formatters';

interface DocumentoVentaData {
  key: string;
  tipo: string;
  numero: string;
  importeTotal: number;
  moneda?: string;
  fechaEmision: string;
  clienteNombre: string;
  clienteCuit: string;
  estado: 'En proceso' | 'Emitido' | 'Cobrado';
}

interface OrdenServicioData {
  key: string;
  numero: string;
  fecha: string;
  servicio: string;
  importe: number;
}

interface CobranzaData {
  key: string;
  fecha: string;
  metodoPago: string;
  importe: number;
  referencia: string;
}

interface DocumentoVentaDetailModalProps {
  open: boolean;
  onClose: () => void;
  documento: DocumentoVentaData;
}

export function DocumentoVentaDetailModal({ open, onClose, documento }: DocumentoVentaDetailModalProps) {
  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'En proceso':
        return '#f59e0b';
      case 'Emitido':
        return '#3b82f6';
      case 'Cobrado':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  // Datos de ejemplo de órdenes de servicio
  const ordenesServicio: OrdenServicioData[] = documento.key === '1' ? [
    {
      key: '1',
      numero: 'OS-2026-001',
      fecha: '10/03/2026',
      servicio: 'Transporte de carga',
      importe: 100000,
    },
    {
      key: '2',
      numero: 'OS-2026-002',
      fecha: '12/03/2026',
      servicio: 'Almacenamiento',
      importe: 50000,
    },
  ] : [];

  // Datos de ejemplo de cobranzas
  const cobranzas: CobranzaData[] = documento.estado === 'Cobrado' ? [
    {
      key: '1',
      fecha: '20/03/2026',
      metodoPago: 'Transferencia bancaria',
      importe: documento.importeTotal,
      referencia: 'TRANSF-2026-0045',
    },
  ] : [];

  const ordenesColumns: ColumnsType<OrdenServicioData> = [
    {
      title: 'Número',
      dataIndex: 'numero',
      key: 'numero',
    },
    {
      title: 'Fecha',
      dataIndex: 'fecha',
      key: 'fecha',
    },
    {
      title: 'Servicio',
      dataIndex: 'servicio',
      key: 'servicio',
    },
    {
      title: 'Importe',
      dataIndex: 'importe',
      key: 'importe',
      align: 'right',
      render: (value: number) => (
        <span style={{ fontVariantNumeric: 'tabular-nums' }}>
          {formatCurrency(value, documento.moneda ?? 'ARS')}
        </span>
      ),
    },
  ];

  const cobranzasColumns: ColumnsType<CobranzaData> = [
    {
      title: 'Fecha',
      dataIndex: 'fecha',
      key: 'fecha',
    },
    {
      title: 'Método de pago',
      dataIndex: 'metodoPago',
      key: 'metodoPago',
    },
    {
      title: 'Importe',
      dataIndex: 'importe',
      key: 'importe',
      align: 'right',
      render: (value: number) => (
        <span style={{ fontVariantNumeric: 'tabular-nums' }}>
          {formatCurrency(value, documento.moneda ?? 'ARS')}
        </span>
      ),
    },
    {
      title: 'Referencia',
      dataIndex: 'referencia',
      key: 'referencia',
    },
  ];

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={900}
      title={
        <div style={{ fontSize: '20px', fontWeight: 600, color: '#1f2937' }}>
          Detalle del documento
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Información del documento */}
        <Card
          title="Información general"
          style={{
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
          }}
          styles={{
            header: {
              backgroundColor: '#f9fafb',
              borderBottom: '1px solid #e5e7eb',
              fontSize: '16px',
              fontWeight: 600,
            },
          }}
        >
          <Descriptions column={2}>
            <Descriptions.Item label="Tipo">{documento.tipo}</Descriptions.Item>
            <Descriptions.Item label="Número">{documento.numero}</Descriptions.Item>
            <Descriptions.Item label="Fecha emisión">{documento.fechaEmision}</Descriptions.Item>
            <Descriptions.Item label="Estado">
              <Tag
                color={getEstadoColor(documento.estado)}
                style={{
                  borderRadius: '12px',
                  padding: '2px 12px',
                  fontWeight: 500,
                  border: 'none',
                }}
              >
                {documento.estado}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Cliente" span={2}>
              <div>
                <div style={{ fontWeight: 500 }}>{documento.clienteNombre}</div>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>CUIT: {documento.clienteCuit}</div>
              </div>
            </Descriptions.Item>
            <Descriptions.Item label="Importe total" span={2}>
              <span style={{ fontSize: '18px', fontWeight: 600, color: '#0d4d4d', fontVariantNumeric: 'tabular-nums' }}>
                {formatCurrency(documento.importeTotal, documento.moneda ?? 'ARS')}
              </span>
            </Descriptions.Item>
          </Descriptions>
        </Card>

        {/* Órdenes de servicio asociadas */}
        <Card
          title="Órdenes de servicio asociadas"
          style={{
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
          }}
          styles={{
            header: {
              backgroundColor: '#f9fafb',
              borderBottom: '1px solid #e5e7eb',
              fontSize: '16px',
              fontWeight: 600,
            },
          }}
        >
          {ordenesServicio.length > 0 ? (
            <Table
              columns={ordenesColumns}
              dataSource={ordenesServicio}
              pagination={false}
              size="small"
            />
          ) : (
            <Empty
              description="No hay órdenes de servicio asociadas"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
          )}
        </Card>

        {/* Cobranzas asociadas */}
        <Card
          title="Cobranzas asociadas"
          style={{
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
          }}
          styles={{
            header: {
              backgroundColor: '#f9fafb',
              borderBottom: '1px solid #e5e7eb',
              fontSize: '16px',
              fontWeight: 600,
            },
          }}
        >
          {cobranzas.length > 0 ? (
            <Table
              columns={cobranzasColumns}
              dataSource={cobranzas}
              pagination={false}
              size="small"
            />
          ) : (
            <Empty
              description="No hay cobranzas registradas"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
          )}
        </Card>
      </div>
    </Modal>
  );
}
