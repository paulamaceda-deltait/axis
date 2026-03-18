import { useEffect, useState } from 'react';
import { Modal, Form, Input, Radio, Select, Checkbox, Button, Tabs, Space } from 'antd';
import { CloseOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import type { PersonDetailData } from '../data/personas';

interface AddressFormState {
  id: string;
}

interface EditPersonModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (values: any) => void;
  personData?: PersonDetailData | null;
}

const regionsByCountry: Record<string, string[]> = {
  Argentina: ['Buenos Aires', 'Córdoba', 'Santa Fe', 'Mendoza', 'Entre Ríos', 'Salta', 'Tucumán', 'Corrientes'],
  Brasil: ['São Paulo', 'Rio de Janeiro', 'Minas Gerais', 'Bahia', 'Paraná'],
  Uruguay: ['Montevideo', 'Canelones', 'Maldonado', 'Salto', 'Paysandú'],
};

const localitiesByRegion: Record<string, string[]> = {
  'Buenos Aires': ['La Plata', 'Mar del Plata', 'Bahía Blanca', 'San Isidro'],
  Córdoba: ['Córdoba', 'Villa Carlos Paz', 'Río Cuarto', 'Villa María'],
  'Santa Fe': ['Rosario', 'Santa Fe', 'Rafaela', 'Venado Tuerto'],
  'Entre Ríos': ['Paraná', 'Concordia', 'Gualeguaychú', 'Concepción del Uruguay'],
  Mendoza: ['Mendoza', 'San Rafael', 'Godoy Cruz', 'Maipú'],
  'São Paulo': ['São Paulo', 'Campinas', 'Santos'],
  'Rio de Janeiro': ['Rio de Janeiro', 'Niterói', 'Nova Iguaçu'],
  'Minas Gerais': ['Belo Horizonte', 'Uberlândia', 'Contagem'],
  Montevideo: ['Montevideo Centro', 'Pocitos', 'Carrasco'],
  Canelones: ['Ciudad de la Costa', 'Las Piedras', 'Pando'],
  Maldonado: ['Punta del Este', 'Maldonado', 'San Carlos'],
};

function mapRoleToValue(role: string) {
  if (role === 'Cliente') return 'cliente';
  if (role === 'Proveedor') return 'proveedor';
  if (role === 'Operador comercial') return 'operador_comercial';
  if (role === 'Operador servicio' || role === 'Operador de servicio') return 'operador_servicio';
  return role;
}

export function EditPersonModal({ open, onClose, onSave, personData }: EditPersonModalProps) {
  const [form] = Form.useForm();
  const [personType, setPersonType] = useState<'fisica' | 'juridica'>('fisica');
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [addresses, setAddresses] = useState<AddressFormState[]>([]);
  const [selectedCountries, setSelectedCountries] = useState<Record<string, string>>({});
  const [selectedRegions, setSelectedRegions] = useState<Record<string, string>>({});
  const [activeTabKey, setActiveTabKey] = useState('');

  const isCreateMode = !personData;

  useEffect(() => {
    if (!open) return;

    if (!personData) {
      form.resetFields();
      setPersonType('fisica');
      setSelectedRoles([]);
      setAddresses([]);
      setSelectedCountries({});
      setSelectedRegions({});
      setActiveTabKey('');
      form.setFieldsValue({ personType: 'fisica', roles: [] });
      return;
    }

    const nextPersonType = personData.personType === 'Física' ? 'fisica' : 'juridica';
    const roleValues = personData.roles.map((role) => mapRoleToValue(role.name));

    setPersonType(nextPersonType);
    setSelectedRoles(roleValues);

    const nextAddresses = personData.addresses.map((_, index) => ({ id: `addr-${index}` }));
    const nextCountries: Record<string, string> = {};
    const nextRegions: Record<string, string> = {};
    const formValues: Record<string, any> = {
      personType: nextPersonType,
      roles: roleValues,
      documentType: personData.docType,
      documentNumber: personData.docNumber,
      firstName: personData.firstName,
      lastName: personData.lastName,
      legalName: personData.legalName,
      tradeName: personData.tradeName,
      description: personData.description,
      clientCategory: personData.clientCategory,
      clientCurrency: personData.clientCurrency,
      clientPaymentTerms: personData.clientPaymentTerms,
      clientAssignedOperator: personData.clientAssignedOperator,
      clientCargoType: personData.clientCargoType,
      clientIsLargeTaxpayer: personData.clientIsLargeTaxpayer,
      supplierCategory: personData.supplierCategory,
      supplierCurrency: personData.supplierCurrency,
      supplierPaymentTerms: personData.supplierPaymentTerms,
      supplierIsSubcontracted: personData.supplierIsSubcontracted,
      serviceOperatorVehicle: personData.serviceOperatorVehicle,
    };

    personData.addresses.forEach((address, index) => {
      const addressId = `addr-${index}`;
      nextCountries[addressId] = address.countryName || 'Argentina';
      nextRegions[addressId] = address.regionName || '';

      const typeValues: string[] = [];
      if (address.type === 'Fiscal') typeValues.push('fiscal');
      if (address.type === 'Comercial' || address.type === 'Operativa') typeValues.push('comercial');
      if (address.type === 'Entrega') typeValues.push('entrega');
      if (typeValues.length === 0) typeValues.push('otro');

      formValues[`address_type_${addressId}`] = typeValues;
      formValues[`address_country_${addressId}`] = address.countryName || 'Argentina';
      formValues[`address_region_${addressId}`] = address.regionName || '';
      formValues[`address_locality_${addressId}`] = address.localityName || '';
      formValues[`address_street_${addressId}`] = address.street || '';
      formValues[`address_number_${addressId}`] = address.number || '';
      formValues[`address_floor_${addressId}`] = address.floor || '';
      formValues[`address_apartment_${addressId}`] = address.apartment || '';
      formValues[`address_postalCode_${addressId}`] = address.postalCode || '';
    });

    setAddresses(nextAddresses);
    setSelectedCountries(nextCountries);
    setSelectedRegions(nextRegions);
    setActiveTabKey(nextAddresses[0]?.id ?? '');
    form.setFieldsValue(formValues);
  }, [form, open, personData]);

  const handleCancel = () => {
    form.resetFields();
    setPersonType('fisica');
    setSelectedRoles([]);
    setAddresses([]);
    setSelectedCountries({});
    setSelectedRegions({});
    setActiveTabKey('');
    onClose();
  };

  const handleSave = async () => {
    const values = await form.validateFields();
    onSave(values);
    handleCancel();
  };

  const handleRolesChange = (checkedValues: string[]) => {
    setSelectedRoles(checkedValues);
  };

  const handleAddAddress = () => {
    const newId = `addr-${Date.now()}`;
    setAddresses((current) => [...current, { id: newId }]);
    setActiveTabKey(newId);
  };

  const handleDeleteAddress = (addressId: string) => {
    setAddresses((current) => current.filter((address) => address.id !== addressId));
    setSelectedCountries((current) => {
      const next = { ...current };
      delete next[addressId];
      return next;
    });
    setSelectedRegions((current) => {
      const next = { ...current };
      delete next[addressId];
      return next;
    });
    if (activeTabKey === addressId) {
      const fallback = addresses.find((address) => address.id !== addressId);
      setActiveTabKey(fallback?.id ?? '');
    }
  };

  const handleCountryChange = (addressId: string, country: string) => {
    setSelectedCountries((current) => ({ ...current, [addressId]: country }));
    setSelectedRegions((current) => ({ ...current, [addressId]: '' }));
    form.setFieldsValue({
      [`address_region_${addressId}`]: undefined,
      [`address_locality_${addressId}`]: undefined,
    });
  };

  const handleRegionChange = (addressId: string, region: string) => {
    setSelectedRegions((current) => ({ ...current, [addressId]: region }));
    form.setFieldsValue({
      [`address_locality_${addressId}`]: undefined,
    });
  };

  const addressTabs = addresses.map((address, index) => ({
    key: address.id,
    label: `Dirección ${index + 1}`,
    children: (
      <div style={{ paddingTop: '12px' }}>
        <Form.Item
          label="Tipo de dirección"
          name={`address_type_${address.id}`}
          rules={[{ required: true, message: 'Seleccioná al menos un tipo de dirección' }]}
        >
          <Checkbox.Group>
            <Space direction="vertical">
              <Checkbox value="fiscal">Fiscal</Checkbox>
              <Checkbox value="comercial">Comercial</Checkbox>
              <Checkbox value="entrega">Entrega</Checkbox>
              <Checkbox value="otro">Otro</Checkbox>
            </Space>
          </Checkbox.Group>
        </Form.Item>

        <Form.Item
          label="País"
          name={`address_country_${address.id}`}
          rules={[{ required: true, message: 'Seleccioná el país' }]}
        >
          <Select
            placeholder="Seleccionar"
            size="large"
            onChange={(value) => handleCountryChange(address.id, value)}
            options={[
              { value: 'Argentina', label: 'Argentina' },
              { value: 'Brasil', label: 'Brasil' },
              { value: 'Uruguay', label: 'Uruguay' },
            ]}
          />
        </Form.Item>

        <Form.Item
          label="Provincia"
          name={`address_region_${address.id}`}
          rules={[{ required: true, message: 'Seleccioná la provincia' }]}
        >
          <Select
            placeholder="Seleccionar"
            size="large"
            disabled={!selectedCountries[address.id]}
            onChange={(value) => handleRegionChange(address.id, value)}
            options={(regionsByCountry[selectedCountries[address.id]] || []).map((region) => ({
              value: region,
              label: region,
            }))}
          />
        </Form.Item>

        <Form.Item
          label="Localidad"
          name={`address_locality_${address.id}`}
          rules={[{ required: true, message: 'Seleccioná la localidad' }]}
        >
          <Select
            placeholder="Seleccionar"
            size="large"
            disabled={!selectedRegions[address.id]}
            options={(localitiesByRegion[selectedRegions[address.id]] || []).map((locality) => ({
              value: locality,
              label: locality,
            }))}
          />
        </Form.Item>

        <Form.Item
          label="Calle"
          name={`address_street_${address.id}`}
          rules={[{ required: true, message: 'Ingresá la calle' }]}
        >
          <Input placeholder="Av. Rivadavia" size="large" />
        </Form.Item>

        <Form.Item
          label="Número"
          name={`address_number_${address.id}`}
          rules={[{ required: true, message: 'Ingresá el número' }]}
        >
          <Input placeholder="1234" size="large" />
        </Form.Item>

        <Form.Item label="Piso" name={`address_floor_${address.id}`}>
          <Input placeholder="1" size="large" />
        </Form.Item>

        <Form.Item label="Departamento" name={`address_apartment_${address.id}`}>
          <Input placeholder="A" size="large" />
        </Form.Item>

        <Form.Item
          label="Código Postal"
          name={`address_postalCode_${address.id}`}
          rules={[{ required: true, message: 'Ingresá el código postal' }]}
          style={{ marginBottom: 0 }}
        >
          <Input placeholder="5000" size="large" />
        </Form.Item>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
          <Button type="text" danger onClick={() => handleDeleteAddress(address.id)}>
            <DeleteOutlined /> Eliminar dirección
          </Button>
        </div>
      </div>
    ),
  }));

  return (
    <Modal
      open={open}
      onCancel={handleCancel}
      width={800}
      centered
      closeIcon={<CloseOutlined style={{ fontSize: '16px', color: '#666' }} />}
      footer={null}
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
          paddingBottom: '48px',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
        className="modal-scroll-content"
      >
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 600, color: '#1a1a1a', margin: 0, marginBottom: '8px' }}>
            {isCreateMode ? 'Nueva persona' : 'Editar persona'}
          </h2>
          <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
            {isCreateMode ? 'Completá los datos de la nueva persona.' : 'Modificá los datos de la persona y guardá los cambios.'}
          </p>
        </div>

        <Form form={form} layout="vertical" initialValues={{ personType: 'fisica', roles: [] }}>
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1f2937', marginBottom: '20px' }}>Datos Generales</h3>

            <Form.Item label="Tipo de persona" name="personType">
              <Radio.Group
                onChange={(e) => {
                  setPersonType(e.target.value);
                  form.setFieldsValue({
                    documentType: undefined,
                    documentNumber: undefined,
                    firstName: undefined,
                    lastName: undefined,
                    legalName: undefined,
                    tradeName: undefined,
                    description: undefined,
                  });
                }}
              >
                <Radio value="fisica">Física</Radio>
                <Radio value="juridica">Jurídica</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              label="Tipo de documento"
              name="documentType"
              rules={[{ required: true, message: 'Seleccioná un tipo de documento' }]}
            >
              <Select
                placeholder="Seleccionar"
                size="large"
                options={[
                  { value: 'DNI', label: 'DNI' },
                  { value: 'CUIL', label: 'CUIL' },
                  { value: 'CUIT', label: 'CUIT' },
                  { value: 'RUT', label: 'RUT' },
                  { value: 'CPF', label: 'CPF' },
                ]}
              />
            </Form.Item>

            <Form.Item label="Documento" name="documentNumber" rules={[{ required: true, message: 'Ingresá el documento' }]}>
              <Input placeholder="20-12345678-1" size="large" />
            </Form.Item>

            {personType === 'fisica' ? (
              <>
                <Form.Item label="Nombre" name="firstName" rules={[{ required: true, message: 'Ingresá el nombre' }]}>
                  <Input placeholder="Mario" size="large" />
                </Form.Item>
                <Form.Item label="Apellido" name="lastName" rules={[{ required: true, message: 'Ingresá el apellido' }]}>
                  <Input placeholder="Pérez" size="large" />
                </Form.Item>
              </>
            ) : (
              <>
                <Form.Item label="Nombre legal" name="legalName" rules={[{ required: true, message: 'Ingresá el nombre legal' }]}>
                  <Input placeholder="Transportes del Sur SA" size="large" />
                </Form.Item>
                <Form.Item label="Nombre comercial" name="tradeName">
                  <Input placeholder="TransSur" size="large" />
                </Form.Item>
              </>
            )}

            <Form.Item label="Descripción" name="description">
              <Input.TextArea placeholder="Información adicional (opcional)" rows={4} />
            </Form.Item>
          </div>

          <div style={{ marginBottom: '24px', paddingTop: '24px', borderTop: '1px solid #e5e7eb' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1f2937', marginBottom: '20px' }}>Roles</h3>

            <Form.Item name="roles">
              <Checkbox.Group onChange={(values) => handleRolesChange(values as string[])}>
                <Space direction="vertical" size={14}>
                  <Checkbox value="cliente">Cliente</Checkbox>
                  <Checkbox value="proveedor">Proveedor</Checkbox>
                  <Checkbox value="operador_comercial">Operador comercial</Checkbox>
                  <Checkbox value="operador_servicio">Operador servicio</Checkbox>
                </Space>
              </Checkbox.Group>
            </Form.Item>

            {selectedRoles.includes('cliente') ? (
              <div style={{ marginTop: '20px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px' }}>Datos de cliente</h4>
                <Form.Item
                  label="Categoría de cliente"
                  name="clientCategory"
                  rules={[{ required: true, message: 'Seleccioná la categoría' }]}
                >
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: 'Cerealero', label: 'Cerealero' },
                      { value: 'Cantera', label: 'Cantera' },
                      { value: 'Minera', label: 'Minera' },
                    ]}
                  />
                </Form.Item>
                <Form.Item
                  label="Moneda por defecto"
                  name="clientCurrency"
                  rules={[{ required: true, message: 'Seleccioná la moneda' }]}
                >
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: '000', label: '$AR - Peso Argentino' },
                      { value: '002', label: 'U$S - Dólar Estadounidense' },
                      { value: '011', label: 'BRL - Real Brasileño' },
                    ]}
                  />
                </Form.Item>
                <Form.Item
                  label="Condiciones de pago"
                  name="clientPaymentTerms"
                  rules={[{ required: true, message: 'Seleccioná la condición' }]}
                >
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: 'contado', label: 'Contado' },
                      { value: '15dias', label: '15 días' },
                      { value: '30dias', label: '30 días' },
                      { value: '60dias', label: '60 días' },
                    ]}
                  />
                </Form.Item>
                <Form.Item label="Operador comercial asignado" name="clientAssignedOperator">
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: 'op1', label: 'Juan Pérez' },
                      { value: 'op2', label: 'María García' },
                      { value: 'op3', label: 'Carlos Rodríguez' },
                    ]}
                  />
                </Form.Item>
                <Form.Item label="Tipo de carga habitual" name="clientCargoType">
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: '0', label: 'Arena' },
                      { value: '1', label: 'Maíz' },
                      { value: '2', label: 'Ripio' },
                      { value: '3', label: 'Aceite de soja' },
                    ]}
                  />
                </Form.Item>
                <Form.Item name="clientIsLargeTaxpayer" valuePropName="checked">
                  <Checkbox>Es gran contribuyente</Checkbox>
                </Form.Item>
              </div>
            ) : null}

            {selectedRoles.includes('proveedor') ? (
              <div style={{ marginTop: '20px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px' }}>Datos de proveedor</h4>
                <Form.Item
                  label="Categoría de proveedor"
                  name="supplierCategory"
                  rules={[{ required: true, message: 'Seleccioná la categoría' }]}
                >
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: '1', label: 'Taller mecánico' },
                      { value: '2', label: 'Repuestero' },
                      { value: '3', label: 'Gomería' },
                      { value: '4', label: 'Combustibles y lubricantes' },
                      { value: '5', label: 'Hospedaje' },
                    ]}
                  />
                </Form.Item>
                <Form.Item
                  label="Moneda por defecto"
                  name="supplierCurrency"
                  rules={[{ required: true, message: 'Seleccioná la moneda' }]}
                >
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: '000', label: '$AR - Peso Argentino' },
                      { value: '002', label: 'U$S - Dólar Estadounidense' },
                      { value: '011', label: 'BRL - Real Brasileño' },
                    ]}
                  />
                </Form.Item>
                <Form.Item
                  label="Condiciones de pago"
                  name="supplierPaymentTerms"
                  rules={[{ required: true, message: 'Seleccioná la condición' }]}
                >
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: 'contado', label: 'Contado' },
                      { value: '15dias', label: '15 días' },
                      { value: '30dias', label: '30 días' },
                      { value: '60dias', label: '60 días' },
                    ]}
                  />
                </Form.Item>
                <Form.Item name="supplierIsSubcontracted" valuePropName="checked">
                  <Checkbox>Es subcontratado</Checkbox>
                </Form.Item>
              </div>
            ) : null}

            {selectedRoles.includes('operador_servicio') ? (
              <div style={{ marginTop: '20px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px' }}>Datos de operador servicio</h4>
                <Form.Item label="Unidad o vehículo asignado por defecto" name="serviceOperatorVehicle">
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: 'v1', label: 'Camión AB-123-CD' },
                      { value: 'v2', label: 'Camión EF-456-GH' },
                      { value: 'v3', label: 'Van IJ-789-KL' },
                      { value: 'v4', label: 'Utilitario MN-012-OP' },
                    ]}
                  />
                </Form.Item>
              </div>
            ) : null}
          </div>

          <div style={{ paddingTop: '24px', borderTop: '1px solid #e5e7eb', marginBottom: '40px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1f2937', marginBottom: '20px' }}>Direcciones</h3>

            <Button
              type="default"
              icon={<PlusOutlined />}
              onClick={handleAddAddress}
              style={{
                height: '56px',
                paddingInline: '28px',
                borderRadius: '12px',
                backgroundColor: '#fff',
                borderColor: '#d1d5db',
                marginBottom: '20px',
              }}
            >
              Agregar dirección
            </Button>

            {addresses.length > 0 ? (
              <Tabs activeKey={activeTabKey} onChange={setActiveTabKey} items={addressTabs} />
            ) : (
              <div style={{ color: '#6b7280', padding: '8px 0 0' }}>Todavía no hay direcciones cargadas.</div>
            )}
          </div>
        </Form>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <Button size="large" onClick={handleCancel}>
            Cancelar
          </Button>
          <Button
            type="primary"
            size="large"
            onClick={handleSave}
            style={{ backgroundColor: '#0d5959', borderColor: '#0d5959' }}
          >
            Guardar
          </Button>
        </div>
      </div>
    </Modal>
  );
}
