import { Modal, Form, Input, Radio, Select, Checkbox, Button, Tabs } from 'antd';
import { CloseOutlined, PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';

interface Address {
  id: string;
  type: string;
  country: string;
  region: string;
  locality: string;
  street: string;
  number: string;
  floor: string;
  apartment: string;
  postalCode: string;
}

interface PersonModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (values: any) => void;
  defaultRoles?: string[];
  lockedRoles?: string[];
}

// Datos de provincias/estados por país
const regionsByCountry: Record<string, string[]> = {
  Argentina: ['Buenos Aires', 'Córdoba', 'Santa Fe', 'Mendoza', 'Entre Ríos', 'Salta', 'Tucumán', 'Corrientes', 'Misiones', 'San Juan'],
  Brasil: ['São Paulo', 'Rio de Janeiro', 'Minas Gerais', 'Bahia', 'Paraná', 'Rio Grande do Sul', 'Pernambuco', 'Ceará', 'Pará', 'Santa Catarina'],
  Uruguay: ['Montevideo', 'Canelones', 'Maldonado', 'Salto', 'Paysandú', 'Rivera', 'Tacuarembó', 'Colonia', 'Artigas', 'San José'],
};

// Datos de localidades por provincia/estado
const localitiesByRegion: Record<string, string[]> = {
  // Argentina
  'Buenos Aires': ['La Plata', 'Mar del Plata', 'Bahía Blanca', 'San Isidro', 'Quilmes', 'Lanús', 'Lomas de Zamora'],
  'Córdoba': ['Córdoba', 'Villa Carlos Paz', 'Río Cuarto', 'Villa María', 'San Francisco'],
  'Santa Fe': ['Rosario', 'Santa Fe', 'Rafaela', 'Venado Tuerto', 'Reconquista'],
  'Entre Ríos': ['Paraná', 'Concordia', 'Gualeguaychú', 'Concepción del Uruguay', 'San José'],
  'Mendoza': ['Mendoza', 'San Rafael', 'Godoy Cruz', 'Luján de Cuyo', 'Maipú'],
  // Brasil
  'São Paulo': ['São Paulo', 'Campinas', 'Santos', 'São Bernardo do Campo', 'Santo André'],
  'Rio de Janeiro': ['Rio de Janeiro', 'Niterói', 'Nova Iguaçu', 'Duque de Caxias', 'São Gonçalo'],
  'Minas Gerais': ['Belo Horizonte', 'Uberlândia', 'Contagem', 'Juiz de Fora', 'Betim'],
  // Uruguay
  'Montevideo': ['Montevideo Centro', 'Pocitos', 'Carrasco', 'Punta Carretas', 'Ciudad Vieja'],
  'Canelones': ['Ciudad de la Costa', 'Las Piedras', 'Pando', 'Canelones', 'Santa Lucía'],
  'Maldonado': ['Punta del Este', 'Maldonado', 'San Carlos', 'Piriápolis'],
};

export function PersonModal({ open, onClose, onSave, defaultRoles = [], lockedRoles = [] }: PersonModalProps) {
  const [form] = Form.useForm();
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [personType, setPersonType] = useState<'fisica' | 'juridica'>('fisica');
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedCountries, setSelectedCountries] = useState<Record<string, string>>({});
  const [selectedRegions, setSelectedRegions] = useState<Record<string, string>>({});
  const [activeTabKey, setActiveTabKey] = useState<string>('');

  useEffect(() => {
    if (!open) {
      return;
    }

    setSelectedRoles(defaultRoles);
    setPersonType('fisica');
    form.setFieldsValue({
      personType: 'fisica',
      roles: Array.from(new Set([...defaultRoles, ...lockedRoles])),
    });
  }, [defaultRoles, form, lockedRoles, open]);

  const handleSave = () => {
    form.validateFields().then((values) => {
      onSave(values);
      handleCancel();
    });
  };

  const handleCancel = () => {
    form.resetFields();
    setSelectedRoles([]);
    setPersonType('fisica');
    setAddresses([]);
    setSelectedCountries({});
    setSelectedRegions({});
    setActiveTabKey('');
    onClose();
  };

  const handleRolesChange = (checkedValues: string[]) => {
    const nextRoles = Array.from(new Set([...checkedValues, ...lockedRoles]));
    setSelectedRoles(nextRoles);
    form.setFieldValue('roles', nextRoles);
  };

  const handleAddAddress = () => {
    const newAddress: Address = {
      id: Date.now().toString(),
      type: '',
      country: '',
      region: '',
      locality: '',
      street: '',
      number: '',
      floor: '',
      apartment: '',
      postalCode: '',
    };
    setAddresses([...addresses, newAddress]);
    setActiveTabKey(newAddress.id);
  };

  const handleDeleteAddress = (addressId: string) => {
    const newAddresses = addresses.filter((address) => address.id !== addressId);
    setAddresses(newAddresses);
    
    // Limpiar los estados de país y región para esta dirección
    const newSelectedCountries = { ...selectedCountries };
    const newSelectedRegions = { ...selectedRegions };
    delete newSelectedCountries[addressId];
    delete newSelectedRegions[addressId];
    setSelectedCountries(newSelectedCountries);
    setSelectedRegions(newSelectedRegions);

    // Si eliminamos el tab activo, cambiar al primero disponible
    if (activeTabKey === addressId && newAddresses.length > 0) {
      setActiveTabKey(newAddresses[0].id);
    } else if (newAddresses.length === 0) {
      setActiveTabKey('');
    }
  };

  const handleCountryChange = (addressId: string, country: string) => {
    setSelectedCountries({ ...selectedCountries, [addressId]: country });
    setSelectedRegions({ ...selectedRegions, [addressId]: '' });
    form.setFieldsValue({
      [`address_region_${addressId}`]: undefined,
      [`address_locality_${addressId}`]: undefined,
    });
  };

  const handleRegionChange = (addressId: string, region: string) => {
    setSelectedRegions({ ...selectedRegions, [addressId]: region });
    form.setFieldsValue({
      [`address_locality_${addressId}`]: undefined,
    });
  };

  const tabItems = addresses.map((address, index) => ({
    key: address.id,
    label: `Dirección ${index + 1}`,
    children: (
      <div style={{ padding: '16px 0' }}>
        <Form.Item
          label={<span style={{ fontWeight: 500 }}>Tipo de dirección</span>}
          name={`address_type_${address.id}`}
          rules={[{ required: true, message: 'Selecciona al menos un tipo de dirección' }]}
        >
          <Checkbox.Group>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <Checkbox value="fiscal" style={{ marginBottom: '8px' }}>Fiscal</Checkbox>
              <Checkbox value="comercial" style={{ marginBottom: '8px' }}>Comercial</Checkbox>
              <Checkbox value="entrega" style={{ marginBottom: '8px' }}>Entrega</Checkbox>
              <Checkbox value="otro">Otro</Checkbox>
            </div>
          </Checkbox.Group>
        </Form.Item>

        <Form.Item
          label={<span style={{ fontWeight: 500 }}>País</span>}
          name={`address_country_${address.id}`}
          rules={[{ required: true, message: 'Selecciona el país' }]}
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
          label={<span style={{ fontWeight: 500 }}>Provincia</span>}
          name={`address_region_${address.id}`}
          rules={[{ required: true, message: 'Selecciona la región' }]}
        >
          <Select
            placeholder="Seleccionar"
            size="large"
            disabled={!selectedCountries[address.id]}
            onChange={(value) => handleRegionChange(address.id, value)}
            options={
              selectedCountries[address.id]
                ? regionsByCountry[selectedCountries[address.id]].map((region) => ({
                    value: region,
                    label: region,
                  }))
                : []
            }
          />
        </Form.Item>

        <Form.Item
          label={<span style={{ fontWeight: 500 }}>Localidad</span>}
          name={`address_locality_${address.id}`}
          rules={[{ required: true, message: 'Selecciona la localidad' }]}
        >
          <Select
            placeholder="Seleccionar"
            size="large"
            disabled={!selectedRegions[address.id]}
            options={
              selectedRegions[address.id]
                ? (localitiesByRegion[selectedRegions[address.id]] || []).map((locality) => ({
                    value: locality,
                    label: locality,
                  }))
                : []
            }
          />
        </Form.Item>

        <Form.Item
          label={<span style={{ fontWeight: 500 }}>Calle</span>}
          name={`address_street_${address.id}`}
          rules={[{ required: true, message: 'Ingresa la calle' }]}
        >
          <Input 
            placeholder="Av. Rivadavia" 
            size="large"
          />
        </Form.Item>

        <Form.Item
          label={<span style={{ fontWeight: 500 }}>Número</span>}
          name={`address_number_${address.id}`}
          rules={[{ required: true, message: 'Ingresa el número' }]}
        >
          <Input 
            placeholder="1234" 
            size="large"
          />
        </Form.Item>

        <Form.Item
          label={<span style={{ fontWeight: 500 }}>Piso</span>}
          name={`address_floor_${address.id}`}
        >
          <Input 
            placeholder="2" 
            size="large"
          />
        </Form.Item>

        <Form.Item
          label={<span style={{ fontWeight: 500 }}>Departamento</span>}
          name={`address_apartment_${address.id}`}
        >
          <Input 
            placeholder="B" 
            size="large"
          />
        </Form.Item>

        <Form.Item
          label={<span style={{ fontWeight: 500 }}>Código Postal</span>}
          name={`address_postalCode_${address.id}`}
          rules={[{ required: true, message: 'Ingresa el código postal' }]}
          style={{ marginBottom: 0 }}
        >
          <Input 
            placeholder="1900" 
            size="large"
          />
        </Form.Item>

        <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            type="text"
            danger
            onClick={() => handleDeleteAddress(address.id)}
          >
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
      footer={null}
      width={800}
      centered
      styles={{
        body: {
          padding: 0,
          maxHeight: '80vh',
          overflow: 'hidden',
        },
      }}
    >
      <div style={{ 
        maxHeight: '80vh',
        overflowY: 'auto',
        padding: '24px',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }}
      className="modal-scroll-content"
      >
        {/* Título y subtítulo */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 600, color: '#1a1a1a', margin: 0, marginBottom: '8px' }}>
            Nueva persona
          </h2>
          <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
            Complete los datos de la nueva persona.
          </p>
        </div>

        <Form
          form={form}
          layout="vertical"
          initialValues={{
            personType: 'fisica',
            roles: [],
          }}
        >
          {/* Sección: Datos Generales */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1f2937', marginBottom: '20px' }}>
              Datos Generales
            </h3>

            <Form.Item 
              label={<span style={{ fontWeight: 500 }}>Tipo de persona</span>}
              name="personType"
            >
              <Radio.Group
                onChange={(e) => {
                  setPersonType(e.target.value);
                  // Limpiar campos al cambiar el tipo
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

            {/* Campos para Persona Física */}
            {personType === 'fisica' && (
              <>
                <Form.Item
                  label={<span style={{ fontWeight: 500 }}>Tipo de documento</span>}
                  name="documentType"
                  rules={[{ required: true, message: 'Selecciona un tipo de documento' }]}
                >
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: 'DNI', label: 'DNI' },
                      { value: 'CUIL', label: 'CUIL' },
                      { value: 'RUT', label: 'RUT' },
                      { value: 'CPF', label: 'CPF' },
                      { value: 'SSN', label: 'SSN' },
                    ]}
                  />
                </Form.Item>

                <Form.Item
                  label={<span style={{ fontWeight: 500 }}>Documento</span>}
                  name="documentNumber"
                  rules={[{ required: true, message: 'Ingresa el número de documento' }]}
                >
                  <Input 
                    placeholder="20-12345678-1" 
                    size="large"
                  />
                </Form.Item>

                <Form.Item
                  label={<span style={{ fontWeight: 500 }}>Nombre</span>}
                  name="firstName"
                  rules={[{ required: true, message: 'Ingresa el nombre' }]}
                >
                  <Input 
                    placeholder="Mario" 
                    size="large"
                  />
                </Form.Item>

                <Form.Item
                  label={<span style={{ fontWeight: 500 }}>Apellido</span>}
                  name="lastName"
                  rules={[{ required: true, message: 'Ingresa el apellido' }]}
                >
                  <Input 
                    placeholder="Perez" 
                    size="large"
                  />
                </Form.Item>

                <Form.Item
                  label={<span style={{ fontWeight: 500 }}>Descripción</span>}
                  name="description"
                >
                  <Input.TextArea 
                    placeholder="Información adicional (opcional)" 
                    size="large"
                    rows={3}
                  />
                </Form.Item>
              </>
            )}

            {/* Campos para Persona Jurídica */}
            {personType === 'juridica' && (
              <>
                <Form.Item
                  label={<span style={{ fontWeight: 500 }}>Tipo de documento</span>}
                  name="documentType"
                  rules={[{ required: true, message: 'Selecciona un tipo de documento' }]}
                >
                  <Select
                    placeholder="Seleccionar"
                    size="large"
                    options={[
                      { value: 'CUIT', label: 'CUIT' },
                      { value: 'RUT', label: 'RUT' },
                      { value: 'CNPJ', label: 'CNPJ' },
                      { value: 'EIN', label: 'EIN' },
                    ]}
                  />
                </Form.Item>

                <Form.Item
                  label={<span style={{ fontWeight: 500 }}>Documento</span>}
                  name="documentNumber"
                  rules={[{ required: true, message: 'Ingresa el número de documento' }]}
                >
                  <Input 
                    placeholder="30-12345678-9" 
                    size="large"
                  />
                </Form.Item>

                <Form.Item
                  label={<span style={{ fontWeight: 500 }}>Nombre Legal</span>}
                  name="legalName"
                  rules={[{ required: true, message: 'Ingresa el nombre legal' }]}
                >
                  <Input 
                    placeholder="Empresa S.A." 
                    size="large"
                  />
                </Form.Item>

                <Form.Item
                  label={<span style={{ fontWeight: 500 }}>Nombre Comercial</span>}
                  name="tradeName"
                >
                  <Input 
                    placeholder="Nombre comercial o marca (opcional)" 
                    size="large"
                  />
                </Form.Item>

                <Form.Item
                  label={<span style={{ fontWeight: 500 }}>Descripción</span>}
                  name="description"
                >
                  <Input.TextArea 
                    placeholder="Información adicional (opcional)" 
                    size="large"
                    rows={3}
                  />
                </Form.Item>
              </>
            )}
          </div>

          {/* Separador visual */}
          <div style={{ 
            height: '1px', 
            backgroundColor: '#e5e7eb', 
            margin: '24px 0' 
          }} />

          {/* Sección: Roles */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1f2937', marginBottom: '20px' }}>
              Roles
            </h3>

            <Form.Item name="roles">
              <Checkbox.Group 
                onChange={handleRolesChange}
                style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
              >
                {/* Cliente */}
                <div>
                  <Checkbox value="cliente" style={{ fontWeight: 500 }} disabled={lockedRoles.includes('cliente')}>
                    Cliente
                  </Checkbox>
                  
                  {selectedRoles.includes('cliente') && (
                    <div style={{
                      marginTop: '16px',
                      marginLeft: '24px',
                      backgroundColor: '#ebf1f4',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '20px',
                    }}>
                      <Form.Item
                        label={<span style={{ fontWeight: 500 }}>Categoría de cliente</span>}
                        name="clientCategory"
                        rules={[{ required: true, message: 'Selecciona una categoría' }]}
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
                        label={<span style={{ fontWeight: 500 }}>Moneda por defecto</span>}
                        name="clientCurrency"
                        rules={[{ required: true, message: 'Selecciona una moneda' }]}
                      >
                        <Select
                          placeholder="Seleccionar"
                          size="large"
                          options={[
                            { value: '000', label: '$AR - Peso Argentino' },
                            { value: '002', label: 'U$S - Dólar Estadounidense' },
                            { value: '011', label: 'BRL - Real Brasileño' },
                            { value: '012', label: '$UY - Peso Uruguayo' },
                          ]}
                        />
                      </Form.Item>

                      <Form.Item
                        label={<span style={{ fontWeight: 500 }}>Condiciones de pago</span>}
                        name="clientPaymentTerms"
                        rules={[{ required: true, message: 'Selecciona las condiciones de pago' }]}
                      >
                        <Select
                          placeholder="Seleccionar"
                          size="large"
                          options={[
                            { value: 'contado', label: 'Contado' },
                            { value: '7dias', label: '7 días' },
                            { value: '15dias', label: '15 días' },
                            { value: '30dias', label: '30 días' },
                            { value: '60dias', label: '60 días' },
                            { value: '90dias', label: '90 días' },
                          ]}
                        />
                      </Form.Item>

                      <Form.Item
                        label={<span style={{ fontWeight: 500 }}>Operador comercial asignado</span>}
                        name="clientAssignedOperator"
                      >
                        <Select
                          placeholder="Seleccionar operador"
                          size="large"
                          options={[
                            { value: 'op1', label: 'Juan Pérez' },
                            { value: 'op2', label: 'María García' },
                            { value: 'op3', label: 'Carlos Rodríguez' },
                          ]}
                        />
                      </Form.Item>

                      <Form.Item
                        label={<span style={{ fontWeight: 500 }}>Tipo de carga habitual</span>}
                        name="clientCargoType"
                      >
                        <Select
                          placeholder="Seleccionar tipo"
                          size="large"
                          options={[
                            { value: '0', label: 'Arena' },
                            { value: '1', label: 'Maiz' },
                            { value: '2', label: 'Ripio' },
                            { value: '3', label: 'Aceite de soja' },
                          ]}
                        />
                      </Form.Item>

                      <Form.Item
                        name="clientIsLargeTaxpayer"
                        valuePropName="checked"
                        style={{ marginBottom: 0 }}
                      >
                        <Checkbox>¿Es gran contribuyente?</Checkbox>
                      </Form.Item>
                    </div>
                  )}
                </div>

                {/* Proveedor */}
                <div>
                  <Checkbox value="proveedor" style={{ fontWeight: 500 }}>
                    Proveedor
                  </Checkbox>
                  
                  {selectedRoles.includes('proveedor') && (
                    <div style={{
                      marginTop: '16px',
                      marginLeft: '24px',
                      backgroundColor: '#ebf1f4',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '20px',
                    }}>
                      <Form.Item
                        label={<span style={{ fontWeight: 500 }}>Categoría de proveedor</span>}
                        name="supplierCategory"
                        rules={[{ required: true, message: 'Selecciona una categoría' }]}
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
                        label={<span style={{ fontWeight: 500 }}>Moneda por defecto</span>}
                        name="supplierCurrency"
                        rules={[{ required: true, message: 'Selecciona una moneda' }]}
                      >
                        <Select
                          placeholder="Seleccionar"
                          size="large"
                          options={[
                            { value: '000', label: '$AR - Peso Argentino' },
                            { value: '002', label: 'U$S - Dólar Estadounidense' },
                            { value: '011', label: 'BRL - Real Brasileño' },
                            { value: '012', label: '$UY - Peso Uruguayo' },
                          ]}
                        />
                      </Form.Item>

                      <Form.Item
                        label={<span style={{ fontWeight: 500 }}>Condiciones de pago</span>}
                        name="supplierPaymentTerms"
                        rules={[{ required: true, message: 'Selecciona las condiciones de pago' }]}
                      >
                        <Select
                          placeholder="Seleccionar"
                          size="large"
                          options={[
                            { value: 'contado', label: 'Contado' },
                            { value: '7dias', label: '7 días' },
                            { value: '15dias', label: '15 días' },
                            { value: '30dias', label: '30 días' },
                            { value: '60dias', label: '60 días' },
                            { value: '90dias', label: '90 días' },
                          ]}
                        />
                      </Form.Item>

                      <Form.Item
                        name="supplierIsSubcontracted"
                        valuePropName="checked"
                        style={{ marginBottom: 0 }}
                      >
                        <Checkbox>¿Es subcontratado?</Checkbox>
                      </Form.Item>
                    </div>
                  )}
                </div>

                {/* Operador comercial */}
                <Checkbox value="operador_comercial" style={{ fontWeight: 500 }}>
                  Operador comercial
                </Checkbox>

                {/* Operador servicio */}
                <div>
                  <Checkbox value="operador_servicio" style={{ fontWeight: 500 }}>
                    Operador servicio
                  </Checkbox>
                  
                  {selectedRoles.includes('operador_servicio') && (
                    <div style={{
                      marginTop: '16px',
                      marginLeft: '24px',
                      backgroundColor: '#ebf1f4',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '20px',
                    }}>
                      <Form.Item
                        label={<span style={{ fontWeight: 500 }}>Unidad o vehículo asignado por defecto</span>}
                        name="serviceOperatorVehicle"
                        style={{ marginBottom: 0 }}
                      >
                        <Select
                          placeholder="Seleccionar vehículo"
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
                  )}
                </div>
              </Checkbox.Group>
            </Form.Item>
          </div>

          {/* Separador visual */}
          <div style={{ 
            height: '1px', 
            backgroundColor: '#e5e7eb', 
            margin: '24px 0' 
          }} />

          {/* Sección: Direcciones */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1f2937', marginBottom: '20px' }}>
              Direcciones
            </h3>

            <Button
              type="dashed"
              size="large"
              onClick={handleAddAddress}
              style={{
                borderRadius: '6px',
                fontWeight: 500,
                marginBottom: '16px',
              }}
            >
              <PlusOutlined style={{ marginRight: '8px' }} />
              Agregar dirección
            </Button>

            {addresses.length > 0 && (
              <Tabs 
                activeKey={activeTabKey}
                onChange={setActiveTabKey}
                items={tabItems}
                style={{ marginTop: '16px' }}
              />
            )}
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
