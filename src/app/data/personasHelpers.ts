import type { PersonData, PersonDetailData } from './personas';

export function getRoleColor(role: string) {
  const colors: Record<string, string> = {
    Cliente: '#d4f4dd',
    Proveedor: '#e8e8e8',
    'Operador comercial': '#e8e8e8',
    'Operador servicio': '#d4f4dd',
  };

  return colors[role] || '#e8e8e8';
}

export function getRoleTextColor(role: string) {
  const colors: Record<string, string> = {
    Cliente: '#0d5959',
    Proveedor: '#666',
    'Operador comercial': '#666',
    'Operador servicio': '#0d5959',
  };

  return colors[role] || '#666';
}

export function normalizeRoleFromForm(role: string) {
  const roleMap: Record<string, string> = {
    cliente: 'Cliente',
    proveedor: 'Proveedor',
    operador_comercial: 'Operador comercial',
    operador_servicio: 'Operador servicio',
  };

  return roleMap[role] ?? role;
}

export function buildPersonRowFromForm(values: any, key: string, deleted = false): PersonData {
  const isFisica = values.personType === 'fisica';

  return {
    key,
    name: isFisica
      ? `${values.firstName ?? ''} ${values.lastName ?? ''}`.trim()
      : values.legalName || values.tradeName || 'Sin nombre',
    personType: isFisica ? 'Física' : 'Jurídica',
    docType: values.documentType,
    docNumber: values.documentNumber,
    roles: (values.roles ?? []).map((role: string) => normalizeRoleFromForm(role)),
    deleted,
  };
}

export function buildPersonDetailFromForm(values: any): PersonDetailData {
  const isFisica = values.personType === 'fisica';
  const selectedRoles = values.roles ?? [];
  const roles = selectedRoles.map((role: string) => {
    const normalized = normalizeRoleFromForm(role);
    return {
      name: normalized,
      isCommercialOperator: normalized === 'Operador comercial',
      isServiceOperator: normalized === 'Operador servicio',
    };
  });

  const addressEntries = Object.keys(values)
    .filter((field) => field.startsWith('address_type_'))
    .map((field) => field.replace('address_type_', ''));

  const addresses = addressEntries.map((addressId) => {
    const addressTypes = values[`address_type_${addressId}`] ?? [];
    let type = 'Otra';

    if (addressTypes.includes('fiscal')) type = 'Fiscal';
    else if (addressTypes.includes('comercial')) type = 'Comercial';
    else if (addressTypes.includes('entrega')) type = 'Entrega';

    return {
      type,
      street: values[`address_street_${addressId}`] ?? '',
      number: values[`address_number_${addressId}`] ?? '',
      floor: values[`address_floor_${addressId}`] ?? '',
      apartment: values[`address_apartment_${addressId}`] ?? '',
      localityName: values[`address_locality_${addressId}`] ?? '',
      regionName: values[`address_region_${addressId}`] ?? '',
      countryName: values[`address_country_${addressId}`] ?? '',
      postalCode: values[`address_postalCode_${addressId}`] ?? '',
    };
  });

  return {
    firstName: isFisica ? values.firstName ?? '' : '',
    lastName: isFisica ? values.lastName ?? '' : '',
    legalName: isFisica ? '' : values.legalName ?? '',
    tradeName: isFisica ? '' : values.tradeName ?? '',
    description: values.description ?? '',
    personType: isFisica ? 'Física' : 'Jurídica',
    docType: values.documentType ?? '',
    docNumber: values.documentNumber ?? '',
    clientCategory: values.clientCategory,
    clientCurrency: values.clientCurrency,
    clientPaymentTerms: values.clientPaymentTerms,
    clientAssignedOperator: values.clientAssignedOperator,
    clientCargoType: values.clientCargoType,
    clientIsLargeTaxpayer: values.clientIsLargeTaxpayer,
    supplierCategory: values.supplierCategory,
    supplierCurrency: values.supplierCurrency,
    supplierPaymentTerms: values.supplierPaymentTerms,
    supplierIsSubcontracted: values.supplierIsSubcontracted,
    serviceOperatorVehicle: values.serviceOperatorVehicle,
    roles,
    addresses,
  };
}

export function buildFallbackPersonDetail(person: PersonData): PersonDetailData {
  const isFisica = person.personType === 'Física';
  const nameParts = person.name.trim().split(/\s+/);

  return {
    firstName: isFisica ? nameParts[0] ?? person.name : '',
    lastName: isFisica ? nameParts.slice(1).join(' ') : '',
    legalName: isFisica ? '' : person.name,
    tradeName: '',
    description: 'Descripción de ejemplo para visualizar el detalle de la persona.',
    personType: person.personType,
    docType: person.docType,
    docNumber: person.docNumber,
    roles: person.roles.map((role) => ({
      name: role,
      isCommercialOperator: role === 'Operador comercial',
      isServiceOperator: role === 'Operador servicio',
    })),
    addresses: [],
  };
}
