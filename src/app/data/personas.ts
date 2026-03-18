export interface PersonData {
  key: string;
  name: string;
  personType: string;
  docType: string;
  docNumber: string;
  roles: string[];
  deleted?: boolean;
}

export interface PersonRoleDetail {
  name: string;
  isCommercialOperator?: boolean;
  isServiceOperator?: boolean;
}

export interface PersonAddress {
  type: string;
  street: string;
  number: string;
  floor?: string;
  apartment?: string;
  localityName?: string;
  regionName?: string;
  countryName?: string;
  postalCode: string;
}

export interface PersonDetailData {
  firstName?: string;
  lastName?: string;
  legalName?: string;
  tradeName?: string;
  description?: string;
  personType: string;
  docType: string;
  docNumber: string;
  clientCategory?: string;
  clientCurrency?: string;
  clientPaymentTerms?: string;
  clientAssignedOperator?: string;
  clientCargoType?: string;
  clientIsLargeTaxpayer?: boolean;
  supplierCategory?: string;
  supplierCurrency?: string;
  supplierPaymentTerms?: string;
  supplierIsSubcontracted?: boolean;
  serviceOperatorVehicle?: string;
  roles: PersonRoleDetail[];
  addresses: PersonAddress[];
}

export const INITIAL_PERSON_DATA: PersonData[] = [
  {
    key: '1',
    name: 'Mario Pérez',
    personType: 'Física',
    docType: 'DNI',
    docNumber: '20-12345678-1',
    roles: ['Cliente'],
  },
  {
    key: '2',
    name: 'Carla Suárez',
    personType: 'Física',
    docType: 'DNI',
    docNumber: '27-33456789-4',
    roles: ['Proveedor'],
  },
  {
    key: '3',
    name: 'Transportes del Sur SA',
    personType: 'Jurídica',
    docType: 'CUIT',
    docNumber: '30-71234567-8',
    roles: ['Cliente', 'Proveedor'],
  },
  {
    key: '4',
    name: 'Constructora Patagonia SA',
    personType: 'Jurídica',
    docType: 'CUIT',
    docNumber: '30-70987654-1',
    roles: ['Cliente', 'Proveedor'],
  },
  {
    key: '5',
    name: 'Servicios Integrales SA',
    personType: 'Jurídica',
    docType: 'CUIT',
    docNumber: '30-81234567-9',
    roles: ['Operador servicio'],
  },
];

export const INITIAL_PERSON_DETAILS: Record<string, PersonDetailData> = {
  '1': {
    firstName: 'Mario',
    lastName: 'Pérez',
    description: 'Cliente habitual con operaciones cerealistas en Córdoba y Rosario.',
    personType: 'Física',
    docType: 'DNI',
    docNumber: '20-12345678-1',
    clientCategory: 'Cerealero',
    clientCurrency: '000',
    clientPaymentTerms: '30dias',
    clientAssignedOperator: 'op1',
    clientCargoType: '1',
    clientIsLargeTaxpayer: true,
    roles: [{ name: 'Cliente' }],
    addresses: [
      {
        type: 'Fiscal',
        street: 'Sarmiento',
        number: '546',
        floor: '2',
        apartment: 'B',
        localityName: 'Córdoba',
        regionName: 'Córdoba',
        countryName: 'Argentina',
        postalCode: '5000',
      },
    ],
  },
  '2': {
    firstName: 'Carla',
    lastName: 'Suárez',
    description: 'Proveedor de repuestos y servicios de mantenimiento preventivo.',
    personType: 'Física',
    docType: 'DNI',
    docNumber: '27-33456789-4',
    supplierCategory: '2',
    supplierCurrency: '000',
    supplierPaymentTerms: 'contado',
    supplierIsSubcontracted: false,
    roles: [{ name: 'Proveedor' }],
    addresses: [
      {
        type: 'Fiscal',
        street: 'Belgrano',
        number: '789',
        localityName: 'Rosario',
        regionName: 'Santa Fe',
        countryName: 'Argentina',
        postalCode: '2000',
      },
    ],
  },
  '3': {
    legalName: 'Transportes del Sur SA',
    tradeName: 'TransSur',
    description: 'Cuenta corporativa con roles de cliente y proveedor para operaciones regionales.',
    personType: 'Jurídica',
    docType: 'CUIT',
    docNumber: '30-71234567-8',
    clientCategory: 'Cantera',
    clientCurrency: '000',
    clientPaymentTerms: '15dias',
    clientAssignedOperator: 'op2',
    clientCargoType: '2',
    clientIsLargeTaxpayer: false,
    supplierCategory: '4',
    supplierCurrency: '000',
    supplierPaymentTerms: '30dias',
    supplierIsSubcontracted: true,
    roles: [{ name: 'Cliente' }, { name: 'Proveedor' }],
    addresses: [
      {
        type: 'Fiscal',
        street: 'Ruta 9',
        number: 'Km 45',
        localityName: 'Mendoza',
        regionName: 'Mendoza',
        countryName: 'Argentina',
        postalCode: '5500',
      },
    ],
  },
  '4': {
    legalName: 'Constructora Patagonia SA',
    tradeName: 'Patagonia Obras',
    description: 'Empresa jurídica con operaciones cruzadas de compra y venta de servicios.',
    personType: 'Jurídica',
    docType: 'CUIT',
    docNumber: '30-70987654-1',
    clientCategory: 'Minera',
    clientCurrency: '002',
    clientPaymentTerms: '60dias',
    clientAssignedOperator: 'op3',
    clientCargoType: '3',
    clientIsLargeTaxpayer: true,
    supplierCategory: '5',
    supplierCurrency: '002',
    supplierPaymentTerms: '30dias',
    supplierIsSubcontracted: false,
    roles: [{ name: 'Cliente' }, { name: 'Proveedor' }],
    addresses: [
      {
        type: 'Fiscal',
        street: 'San Martín',
        number: '1250',
        localityName: 'Neuquén',
        regionName: 'Neuquén',
        countryName: 'Argentina',
        postalCode: '8300',
      },
    ],
  },
  '5': {
    legalName: 'Servicios Integrales SA',
    tradeName: 'SI Logística',
    description: 'Operador de servicio con unidad asignada por defecto para traslados programados.',
    personType: 'Jurídica',
    docType: 'CUIT',
    docNumber: '30-81234567-9',
    serviceOperatorVehicle: 'v2',
    roles: [{ name: 'Operador servicio', isServiceOperator: true }],
    addresses: [
      {
        type: 'Operativa',
        street: 'Av. Colón',
        number: '3200',
        localityName: 'Córdoba',
        regionName: 'Córdoba',
        countryName: 'Argentina',
        postalCode: '5000',
      },
    ],
  },
};
