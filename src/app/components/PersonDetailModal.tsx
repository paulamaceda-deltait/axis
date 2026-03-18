import { Modal, Card, Space, Button, Tag } from 'antd';
import type { PersonDetailData } from '../data/personas';

interface PersonDetailModalProps {
  open: boolean;
  onClose: () => void;
  personData: PersonDetailData | null;
  onEdit?: () => void;
}

const currencyLabels: Record<string, string> = {
  '000': '$AR - Peso Argentino',
  '002': 'U$S - Dólar Estadounidense',
  '011': 'BRL - Real Brasileño',
  '012': '$UY - Peso Uruguayo',
};

const paymentTermsLabels: Record<string, string> = {
  contado: 'Contado',
  '7dias': '7 días',
  '15dias': '15 días',
  '30dias': '30 días',
  '60dias': '60 días',
  '90dias': '90 días',
};

const operatorLabels: Record<string, string> = {
  op1: 'Juan Pérez',
  op2: 'María García',
  op3: 'Carlos Rodríguez',
};

const cargoTypeLabels: Record<string, string> = {
  '0': 'Arena',
  '1': 'Maíz',
  '2': 'Ripio',
  '3': 'Aceite de soja',
};

const supplierCategoryLabels: Record<string, string> = {
  '1': 'Taller mecánico',
  '2': 'Repuestero',
  '3': 'Gomería',
  '4': 'Combustibles y lubricantes',
  '5': 'Hospedaje',
};

const vehicleLabels: Record<string, string> = {
  v1: 'Camión AB-123-CD',
  v2: 'Camión EF-456-GH',
  v3: 'Van IJ-789-KL',
  v4: 'Utilitario MN-012-OP',
};

function DetailRow({ label, value }: { label: string; value?: string | boolean | null }) {
  const displayValue =
    typeof value === 'boolean' ? (value ? 'Sí' : 'No') : value && `${value}`.trim() !== '' ? value : '—';

  return (
    <div style={{ display: 'flex', alignItems: 'flex-start' }}>
      <span style={{ fontWeight: 600, color: '#4b5563', width: '180px' }}>{label}:</span>
      <span style={{ color: '#1f2937', flex: 1 }}>{displayValue}</span>
    </div>
  );
}

export function PersonDetailModal({ open, onClose, personData, onEdit }: PersonDetailModalProps) {
  if (!personData) return null;

  const isFisica = personData.personType === 'Física';

  const hasClientRole =
    personData.roles.some((role) => role.name === 'Cliente') &&
    Boolean(personData.clientCategory && personData.clientCurrency && personData.clientPaymentTerms);

  const hasSupplierRole =
    personData.roles.some((role) => role.name === 'Proveedor') &&
    Boolean(personData.supplierCategory && personData.supplierCurrency && personData.supplierPaymentTerms);

  const hasCommercialRole = personData.roles.some(
    (role) => role.name === 'Operador comercial' || role.isCommercialOperator,
  );

  const hasServiceRole = personData.roles.some(
    (role) => role.name === 'Operador servicio' || role.name === 'Operador de servicio' || role.isServiceOperator,
  );

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={760}
      centered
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
          paddingBottom: '32px',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
        className="modal-scroll-content"
      >
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 600, color: '#1a1a1a', margin: 0 }}>Detalle de persona</h2>
        </div>

        <Card
          title={<span style={{ fontSize: '16px', fontWeight: 600 }}>Datos Generales</span>}
          style={{ marginBottom: '16px' }}
          styles={{
            header: {
              backgroundColor: '#f9fafb',
              borderBottom: '1px solid #e5e7eb',
            },
          }}
        >
          <Space direction="vertical" size={12} style={{ width: '100%' }}>
            <DetailRow label="Tipo de persona" value={personData.personType} />
            <DetailRow label="Tipo de documento" value={personData.docType} />
            <DetailRow label="Documento" value={personData.docNumber} />
            {isFisica ? (
              <>
                <DetailRow label="Nombre" value={personData.firstName} />
                <DetailRow label="Apellido" value={personData.lastName} />
              </>
            ) : (
              <>
                <DetailRow label="Nombre legal" value={personData.legalName} />
                <DetailRow label="Nombre comercial" value={personData.tradeName} />
              </>
            )}
            <DetailRow label="Descripción" value={personData.description} />
          </Space>
        </Card>

        <Card
          title={<span style={{ fontSize: '16px', fontWeight: 600 }}>Roles</span>}
          style={{ marginBottom: '16px' }}
          styles={{
            header: {
              backgroundColor: '#f9fafb',
              borderBottom: '1px solid #e5e7eb',
            },
          }}
        >
          <Space direction="vertical" size={16} style={{ width: '100%' }}>
            {hasClientRole ? (
              <div>
                <Tag
                  style={{
                    backgroundColor: '#d4f4dd',
                    color: '#0d5959',
                    border: 'none',
                    borderRadius: '16px',
                    padding: '4px 12px',
                    fontWeight: 500,
                    marginBottom: '8px',
                  }}
                >
                  Cliente
                </Tag>
                <Space direction="vertical" size={8} style={{ width: '100%', paddingLeft: '12px' }}>
                  <DetailRow label="Categoría de cliente" value={personData.clientCategory} />
                  <DetailRow label="Moneda por defecto" value={currencyLabels[personData.clientCurrency ?? '']} />
                  <DetailRow label="Condiciones de pago" value={paymentTermsLabels[personData.clientPaymentTerms ?? '']} />
                  <DetailRow
                    label="Operador comercial asignado"
                    value={operatorLabels[personData.clientAssignedOperator ?? '']}
                  />
                  <DetailRow label="Tipo de carga habitual" value={cargoTypeLabels[personData.clientCargoType ?? '']} />
                  <DetailRow label="¿Es gran contribuyente?" value={personData.clientIsLargeTaxpayer} />
                </Space>
              </div>
            ) : null}

            {hasSupplierRole ? (
              <div>
                <Tag
                  style={{
                    backgroundColor: '#e8e8e8',
                    color: '#666',
                    border: 'none',
                    borderRadius: '16px',
                    padding: '4px 12px',
                    fontWeight: 500,
                    marginBottom: '8px',
                  }}
                >
                  Proveedor
                </Tag>
                <Space direction="vertical" size={8} style={{ width: '100%', paddingLeft: '12px' }}>
                  <DetailRow label="Categoría de proveedor" value={supplierCategoryLabels[personData.supplierCategory ?? '']} />
                  <DetailRow label="Moneda por defecto" value={currencyLabels[personData.supplierCurrency ?? '']} />
                  <DetailRow label="Condiciones de pago" value={paymentTermsLabels[personData.supplierPaymentTerms ?? '']} />
                  <DetailRow label="¿Es subcontratado?" value={personData.supplierIsSubcontracted} />
                </Space>
              </div>
            ) : null}

            {hasCommercialRole ? (
              <div>
                <Tag
                  style={{
                    backgroundColor: '#e8e8e8',
                    color: '#666',
                    border: 'none',
                    borderRadius: '16px',
                    padding: '4px 12px',
                    fontWeight: 500,
                    marginBottom: '8px',
                  }}
                >
                  Operador comercial
                </Tag>
              </div>
            ) : null}

            {hasServiceRole ? (
              <div>
                <Tag
                  style={{
                    backgroundColor: '#d4f4dd',
                    color: '#0d5959',
                    border: 'none',
                    borderRadius: '16px',
                    padding: '4px 12px',
                    fontWeight: 500,
                    marginBottom: '8px',
                  }}
                >
                  Operador servicio
                </Tag>
                <Space direction="vertical" size={8} style={{ width: '100%', paddingLeft: '12px' }}>
                  <DetailRow
                    label="Unidad o vehículo asignado por defecto"
                    value={vehicleLabels[personData.serviceOperatorVehicle ?? '']}
                  />
                </Space>
              </div>
            ) : null}
          </Space>
        </Card>

        <Card
          title={<span style={{ fontSize: '16px', fontWeight: 600 }}>Direcciones</span>}
          style={{ marginBottom: '24px' }}
          styles={{
            header: {
              backgroundColor: '#f9fafb',
              borderBottom: '1px solid #e5e7eb',
            },
          }}
        >
          <Space direction="vertical" size={16} style={{ width: '100%' }}>
            {personData.addresses.length === 0 ? (
              <span style={{ color: '#6b7280' }}>Sin direcciones cargadas.</span>
            ) : (
              personData.addresses.map((address, index) => (
                <div
                  key={index}
                  style={{
                    paddingBottom: index < personData.addresses.length - 1 ? '16px' : '0',
                    borderBottom: index < personData.addresses.length - 1 ? '1px solid #e5e7eb' : 'none',
                  }}
                >
                  <div style={{ fontWeight: 600, color: '#1f2937', marginBottom: '8px' }}>Dirección {index + 1}</div>
                  <Space direction="vertical" size={8} style={{ width: '100%' }}>
                    <DetailRow label="Tipo" value={address.type} />
                    <DetailRow label="País" value={address.countryName} />
                    <DetailRow label="Provincia" value={address.regionName} />
                    <DetailRow label="Localidad" value={address.localityName} />
                    <DetailRow label="Calle" value={address.street} />
                    <DetailRow label="Número" value={address.number} />
                    <DetailRow label="Piso" value={address.floor} />
                    <DetailRow label="Departamento" value={address.apartment} />
                    <DetailRow label="Código Postal" value={address.postalCode} />
                  </Space>
                </div>
              ))
            )}
          </Space>
        </Card>

        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '12px',
            marginTop: '8px',
          }}
        >
          {onEdit ? (
            <Button size="large" onClick={onEdit}>
              Editar
            </Button>
          ) : null}
          <Button type="primary" size="large" onClick={onClose} style={{ backgroundColor: '#0d5959', borderColor: '#0d5959' }}>
            Cerrar
          </Button>
        </div>
      </div>
    </Modal>
  );
}
