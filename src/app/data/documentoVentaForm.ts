import dayjs from 'dayjs';

export const POINTS_OF_SALE = [
  { value: '0001', label: '0001 - Facturacion Central' },
  { value: '0002', label: '0002 - Sucursal Rosario' },
  { value: '0003', label: '0003 - Administracion' },
] as const;

export const CURRENCIES = [
  { value: 'ARS', label: 'Peso argentino', is_foreign_currency: false },
  { value: 'USD', label: 'Dolar estadounidense', is_foreign_currency: true },
  { value: 'EUR', label: 'Euro', is_foreign_currency: true },
] as const;

export const ACTIVITIES = [
  { value: 'Servicios de logistica', label: 'Servicios de logistica' },
  { value: 'Transporte automotor de cargas', label: 'Transporte automotor de cargas' },
  { value: 'Servicios de almacenamiento y deposito', label: 'Servicios de almacenamiento y deposito' },
  { value: 'Venta de autopartes y accesorios', label: 'Venta de autopartes y accesorios' },
  { value: 'Servicios administrativos combinados', label: 'Servicios administrativos combinados' },
] as const;

export const TAXES: Record<string, { id: string; rate: number; label: string }> = {
  iva5: { id: 'iva5', rate: 5, label: '5%' },
  iva105: { id: 'iva105', rate: 10.5, label: '10,5%' },
  iva15: { id: 'iva15', rate: 15, label: '15%' },
  iva20: { id: 'iva20', rate: 20, label: '20%' },
  iva21: { id: 'iva21', rate: 21, label: '21%' },
  iva27: { id: 'iva27', rate: 27, label: '27%' },
  exento: { id: 'exento', rate: 0, label: 'Exento' },
};

export const ITEM_CATALOG = [
  {
    value: 'servicio-transporte',
    label: 'Servicio de transporte internacional',
    description: 'Servicio de traslado puerta a puerta',
    unitPrice: 85000,
    saleItemTypeId: 2,
    taxId: 'iva21',
  },
  {
    value: 'servicio-almacenamiento',
    label: 'Servicio de almacenamiento mensual',
    description: 'Guardado y administracion de stock',
    unitPrice: 45000,
    saleItemTypeId: 2,
    taxId: 'iva105',
  },
  {
    value: 'producto-repuesto',
    label: 'Kit de repuestos',
    description: 'Suministro de repuestos y consumibles',
    unitPrice: 125000,
    saleItemTypeId: 1,
    taxId: 'iva21',
  },
  {
    value: 'producto-embalaje',
    label: 'Material de embalaje',
    description: 'Bultos, pallets y protecciones',
    unitPrice: 18000,
    saleItemTypeId: 1,
    taxId: 'iva21',
  },
  {
    value: 'combo-logistico',
    label: 'Pack logistico integral',
    description: 'Servicios y materiales incluidos',
    unitPrice: 142000,
    saleItemTypeId: 3,
    taxId: 'iva21',
  },
] as const;

export const CUSTOMERS = [
  {
    value: 'cliente-1',
    label: 'Transporte del Sur SA',
    cuit: '30-71234567-8',
    businessName: 'Transporte del Sur SA',
    commercialAddress: 'Ruta 9 Km 45, Cordoba',
    email: 'administracion@transportedelsur.com',
    ivaCondition: 'Responsable Inscripto',
    fiscalCountry: 'Argentina',
    paymentTermsDays: 15,
    activities: [
      { nroActividad: '602200', actividad: 'Servicios de logistica' },
      { nroActividad: '492180', actividad: 'Transporte automotor de cargas' },
    ],
  },
  {
    value: 'cliente-2',
    label: 'Logistica SRL',
    cuit: '20-12345678-1',
    businessName: 'Logistica SRL',
    commercialAddress: 'Av. Libertador 3500, Buenos Aires',
    email: 'facturacion@logisticasrl.com',
    ivaCondition: 'Monotributo',
    fiscalCountry: 'Argentina',
    paymentTermsDays: 30,
    activities: [{ nroActividad: '521020', actividad: 'Servicios de almacenamiento y deposito' }],
  },
  {
    value: 'cliente-3',
    label: 'Distribuidora Norte SRL',
    cuit: '30-65432198-4',
    businessName: 'Distribuidora Norte SRL',
    commercialAddress: 'San Martin 220, Mendoza',
    email: 'compras@dnorte.com',
    ivaCondition: 'Consumidor Final',
    fiscalCountry: 'Argentina',
    paymentTermsDays: 7,
    activities: [{ nroActividad: '453100', actividad: 'Venta de autopartes y accesorios' }],
  },
  {
    value: 'cliente-4',
    label: 'Global Trade LLC',
    cuit: 'EXT-0045123',
    businessName: 'Global Trade LLC',
    commercialAddress: '1450 Brickell Ave, Miami',
    email: 'ap@globaltrade.com',
    ivaCondition: 'Sujeto del Exterior',
    fiscalCountry: 'Estados Unidos',
    paymentTermsDays: 20,
    activities: [],
  },
] as const;

export const EMITTER_IVA_CONDITION = 'Responsable Inscripto';

export interface ConceptRowDraft {
  rowId: string;
  itemId: string;
  description: string;
  quantity: number;
  unitPrice?: number;
  taxId?: string;
}

export interface DocumentoVentaDraft {
  date: string;
  tipo: string;
  puntoVenta: string;
  clienteId: string;
  moneda: string;
  fechaEmision: string;
  fechaVencimientoPago: string;
  tipoCambio?: number;
  exchangeRateSource?: string;
  exchangeRateDate?: string;
  tipoComprobante: string;
  conceptosIncluidos: string;
  incluyeServicios: boolean;
  customerName: string;
  customerCuit: string;
  paymentTermsDays: number;
  conditionTypes: string[];
  conceptos: Array<{
    itemId: string;
    description: string;
    quantity: number;
    unitPrice: number;
    taxId: string;
    taxRate: number;
    subtotal: number;
    taxAmount: number;
  }>;
  subtotal: number;
  impuestos: number;
  importeTotal: number;
  periodoFacturado?: {
    desde: string;
    hasta: string;
  };
  actividadesAsociadas: Array<{
    nroActividad: string;
    actividad: string;
  }>;
}

export interface CustomerOption {
  value: string;
  label: string;
  cuit: string;
  businessName: string;
  commercialAddress: string;
  email: string;
  ivaCondition: string;
  fiscalCountry: string;
  paymentTermsDays: number;
  activities: Array<{
    nroActividad: string;
    actividad: string;
  }>;
}

export interface TaxLine {
  taxId: string;
  label: string;
  amount: number;
}

export interface NormalizedConcept {
  rowId: string;
  itemId: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxId: string;
  taxRate: number;
  subtotal: number;
  taxAmount: number;
  saleItemTypeId: number;
  itemLabel: string;
  taxLabel: string;
}

let conceptRowSequence = 0;

export const createConceptRowId = () => `concept-row-${conceptRowSequence += 1}`;

const amountFormatter = new Intl.NumberFormat('es-AR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatAmount = (value: number) => amountFormatter.format(Number.isFinite(value) ? value : 0);

export const parseLocalizedNumber = (value?: string | number | null) => {
  if (typeof value === 'number') {
    return value;
  }

  if (!value) {
    return 0;
  }

  const normalizedValue = String(value).replace(/\./g, '').replace(',', '.').replace(/[^\d.-]/g, '');
  const parsedValue = Number(normalizedValue);
  return Number.isFinite(parsedValue) ? parsedValue : 0;
};

export const formatEditableAmount = (value?: string | number | null) => {
  if (value === undefined || value === null || value === '') {
    return '';
  }

  return formatAmount(parseLocalizedNumber(value));
};

export const getComprobanteType = (customerIvaCondition: string, customerCountry: string) => {
  if (customerCountry !== 'Argentina') {
    return 'Factura E';
  }
  if (EMITTER_IVA_CONDITION === 'Responsable Inscripto' && customerIvaCondition === 'Responsable Inscripto') {
    return 'Factura A';
  }
  if (customerIvaCondition === 'Monotributo' || customerIvaCondition === 'Consumidor Final') {
    return 'Factura B';
  }
  return 'Factura C';
};

export const getDocumentBadgeLabel = (documentType: string | undefined, comprobanteType: string) => {
  const selectedType = documentType?.trim() || 'Factura';
  const comprobanteParts = comprobanteType.trim().split(' ');
  const suffix = comprobanteParts[comprobanteParts.length - 1];
  return `${selectedType} ${suffix}`;
};

export const hasServiceConcepts = (saleItemTypeIds: number[]) => saleItemTypeIds.some((saleItemTypeId) => saleItemTypeId === 2 || saleItemTypeId === 3);

const hasProductConcepts = (saleItemTypeIds: number[]) => saleItemTypeIds.some((saleItemTypeId) => saleItemTypeId === 1 || saleItemTypeId === 3);

export const getDocumentConceptType = (saleItemTypeIds: number[]) => {
  const includesServices = hasServiceConcepts(saleItemTypeIds);
  const includesProducts = hasProductConcepts(saleItemTypeIds);

  if (includesServices && includesProducts) {
    return 'Productos y Servicios';
  }
  if (includesServices) {
    return 'Servicios';
  }
  return 'Productos';
};

export const requiresAssociatedActivities = (documentType: string, comprobanteType: string) =>
  comprobanteType === 'Factura E' && (documentType === 'Factura' || documentType === 'Remito');

export const createDefaultDraft = (): DocumentoVentaDraft => ({
  tipo: 'Factura',
  date: dayjs().format('DD/MM/YYYY'),
  puntoVenta: POINTS_OF_SALE[0].value,
  clienteId: CUSTOMERS[0].value,
  moneda: 'ARS',
  fechaEmision: dayjs().format('DD/MM/YYYY'),
  fechaVencimientoPago: dayjs().add(CUSTOMERS[0].paymentTermsDays, 'day').format('DD/MM/YYYY'),
  tipoCambio: undefined,
  exchangeRateSource: undefined,
  exchangeRateDate: undefined,
  tipoComprobante: 'Factura A',
  conceptosIncluidos: 'Productos',
  incluyeServicios: false,
  customerName: CUSTOMERS[0].businessName,
  customerCuit: CUSTOMERS[0].cuit,
  paymentTermsDays: CUSTOMERS[0].paymentTermsDays,
  conditionTypes: [],
  conceptos: [
    {
      itemId: ITEM_CATALOG[2].value,
      description: ITEM_CATALOG[2].description,
      quantity: 1,
      unitPrice: 0,
      taxId: ITEM_CATALOG[2].taxId,
      taxRate: TAXES[ITEM_CATALOG[2].taxId].rate,
      subtotal: 0,
      taxAmount: 0,
    },
  ],
  subtotal: 0,
  impuestos: 0,
  importeTotal: 0,
  periodoFacturado: undefined,
  actividadesAsociadas: [...CUSTOMERS[0].activities],
});

const parseDateValue = (value?: string) => {
  if (!value) {
    return undefined;
  }

  const parsedDate = dayjs(value, 'DD/MM/YYYY', true);
  return parsedDate.isValid() ? parsedDate : undefined;
};

export const buildFormValuesFromDraft = (draft: DocumentoVentaDraft) => ({
  puntoVenta: draft.puntoVenta,
  fechaEmision: parseDateValue(draft.fechaEmision) ?? dayjs(),
  clienteId: draft.clienteId,
  moneda: draft.moneda,
  tipo: draft.tipo,
  fechaVencimientoPago: parseDateValue(draft.fechaVencimientoPago) ?? dayjs(),
  conceptos: draft.conceptos.map((concept) => ({
    rowId: createConceptRowId(),
    itemId: concept.itemId,
    description: concept.description,
    quantity: concept.quantity,
    unitPrice: concept.unitPrice,
    taxId: concept.taxId,
  })),
  actividadesAsociadas: draft.actividadesAsociadas.length > 0 ? draft.actividadesAsociadas : [],
  tipoCambio: draft.tipoCambio,
  periodoFacturado: draft.periodoFacturado
    ? {
        desde: parseDateValue(draft.periodoFacturado.desde),
        hasta: parseDateValue(draft.periodoFacturado.hasta),
      }
    : undefined,
});

export const calculateDocumentConceptSummary = (conceptRows?: ConceptRowDraft[]) => {
  const normalizedConcepts: NormalizedConcept[] = (conceptRows ?? []).map((concept) => {
    const item = ITEM_CATALOG.find((catalogItem) => catalogItem.value === concept.itemId) ?? ITEM_CATALOG[0];
    const quantity = Number(concept.quantity ?? 0);
    const unitPrice = Number(concept.unitPrice ?? 0);
    const subtotal = quantity * unitPrice;
    const tax = TAXES[concept.taxId ?? item.taxId] ?? TAXES[item.taxId];
    const taxAmount = subtotal * (tax.rate / 100);

    return {
      rowId: concept.rowId ?? createConceptRowId(),
      itemId: item.value,
      description: concept.description ?? item.description,
      quantity,
      unitPrice,
      taxId: tax.id,
      taxRate: tax.rate,
      subtotal,
      taxAmount,
      saleItemTypeId: item.saleItemTypeId,
      itemLabel: item.label,
      taxLabel: tax.label,
    };
  });

  const saleItemTypeIds = normalizedConcepts.map((concept) => concept.saleItemTypeId);
  const subtotal = normalizedConcepts.reduce((acc, concept) => acc + concept.subtotal, 0);
  const impuestos = normalizedConcepts.reduce((acc, concept) => acc + concept.taxAmount, 0);
  const total = subtotal + impuestos;
  const taxBreakdown: TaxLine[] = Array.from(
    normalizedConcepts.reduce((accumulator, concept) => {
      const existingTax = accumulator.get(concept.taxId);

      if (existingTax) {
        existingTax.amount += concept.taxAmount;
        return accumulator;
      }

      accumulator.set(concept.taxId, {
        taxId: concept.taxId,
        label: `IVA (${concept.taxLabel})`,
        amount: concept.taxAmount,
      });

      return accumulator;
    }, new Map<string, TaxLine>()),
  ).map(([, value]) => value);

  return {
    normalizedConcepts,
    saleItemTypeIds,
    incluyeServicios: hasServiceConcepts(saleItemTypeIds),
    conceptosIncluidos: getDocumentConceptType(saleItemTypeIds),
    subtotal,
    impuestos,
    total,
    taxBreakdown,
  };
};

export const ensureDraftCustomer = (customers: CustomerOption[], initialDraft?: DocumentoVentaDraft) => {
  if (!initialDraft) {
    return customers;
  }

  const alreadyExists = customers.some((customer) => customer.value === initialDraft.clienteId);
  if (alreadyExists) {
    return customers;
  }

  return [
    ...customers,
    {
      value: initialDraft.clienteId,
      label: initialDraft.customerName,
      cuit: initialDraft.customerCuit,
      businessName: initialDraft.customerName,
      commercialAddress: '',
      email: '',
      ivaCondition: 'Consumidor Final',
      fiscalCountry: 'Argentina',
      paymentTermsDays: initialDraft.paymentTermsDays,
      activities: initialDraft.actividadesAsociadas,
    },
  ];
};

export const buildAutofillValues = ({
  baseDate,
  paymentTermsDays,
  isForeignCurrency,
  showActivities,
  activities,
  incluyeServicios,
}: {
  baseDate: dayjs.Dayjs;
  paymentTermsDays: number;
  isForeignCurrency: boolean;
  showActivities: boolean;
  activities: CustomerOption['activities'];
  incluyeServicios: boolean;
}) => {
  const nextValues: Record<string, unknown> = {
    fechaVencimientoPago: baseDate.add(paymentTermsDays, 'day'),
  };

  if (!isForeignCurrency) {
    nextValues.tipoCambio = undefined;
  }

  if (showActivities) {
    nextValues.actividadesAsociadas = activities.length > 0 ? activities : [{ nroActividad: '', actividad: undefined }];
  } else {
    nextValues.actividadesAsociadas = [];
  }

  if (incluyeServicios) {
    nextValues.periodoFacturado = {
      desde: baseDate.startOf('month'),
      hasta: baseDate.endOf('month'),
    };
  } else {
    nextValues.periodoFacturado = undefined;
  }

  return nextValues;
};

export const getPaymentTermsDays = (paymentTerm?: string) => {
  switch (paymentTerm) {
    case '7dias':
      return 7;
    case '15dias':
      return 15;
    case '30dias':
      return 30;
    case '60dias':
      return 60;
    case '90dias':
      return 90;
    default:
      return 0;
  }
};

export const buildCommercialAddress = (values: Record<string, unknown>) => {
  const addressId = Object.keys(values)
    .find((key) => key.startsWith('address_street_'))
    ?.replace('address_street_', '');

  if (!addressId) {
    return '';
  }

  const street = String(values[`address_street_${addressId}`] ?? '').trim();
  const number = String(values[`address_number_${addressId}`] ?? '').trim();
  const locality = String(values[`address_locality_${addressId}`] ?? '').trim();

  return [street && number ? `${street} ${number}` : street || number, locality]
    .filter(Boolean)
    .join(', ');
};

export const buildCustomerFromPersonValues = ({
  values,
  nextIndex,
}: {
  values: Record<string, unknown>;
  nextIndex: number;
}): CustomerOption => {
  const businessName = values.personType === 'juridica'
    ? String(values.legalName ?? '').trim()
    : [values.firstName, values.lastName].filter(Boolean).join(' ').trim();

  return {
    value: `cliente-${nextIndex}`,
    label: businessName,
    cuit: String(values.documentNumber ?? ''),
    businessName,
    commercialAddress: buildCommercialAddress(values),
    email: '',
    ivaCondition: 'Consumidor Final',
    fiscalCountry: 'Argentina',
    paymentTermsDays: getPaymentTermsDays(String(values.clientPaymentTerms ?? '')),
    activities: [],
  };
};
