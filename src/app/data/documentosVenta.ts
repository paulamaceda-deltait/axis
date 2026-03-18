import type { DocumentoVentaDraft } from '../components/DocumentoVentaFormPage';

export interface DocumentoVentaData {
  key: string;
  date?: string;
  tipo: string;
  numero: string;
  importeTotal: number;
  moneda: string;
  fechaEmision: string;
  fechaVencimientoPago?: string;
  exchangeRateSource?: string;
  exchangeRateDate?: string;
  clienteNombre: string;
  clienteCuit: string;
  estado: 'En proceso' | 'Emitido' | 'Cobrado';
  deleted?: boolean;
  draft: DocumentoVentaDraft;
}

const buildDraftSnapshot = (
  overrides: Partial<DocumentoVentaDraft> &
    Pick<
      DocumentoVentaDraft,
      'tipo' | 'fechaEmision' | 'fechaVencimientoPago' | 'customerName' | 'customerCuit' | 'importeTotal'
    >,
): DocumentoVentaDraft => {
  const defaultConcept = overrides.conceptos?.[0] ?? {
    itemId: 'servicio-transporte',
    description: 'Servicio de traslado puerta a puerta',
    quantity: 1,
    unitPrice: 85000,
    taxId: 'iva21',
    taxRate: 21,
    subtotal: 85000,
    taxAmount: 17850,
  };

  return {
    date: overrides.fechaEmision,
    tipo: overrides.tipo,
    puntoVenta: overrides.puntoVenta ?? '0001',
    clienteId: overrides.clienteId ?? `cliente-${overrides.customerCuit}`,
    moneda: overrides.moneda ?? 'ARS',
    fechaEmision: overrides.fechaEmision,
    fechaVencimientoPago: overrides.fechaVencimientoPago,
    tipoCambio: overrides.tipoCambio,
    exchangeRateSource: overrides.exchangeRateSource,
    exchangeRateDate: overrides.exchangeRateDate,
    tipoComprobante: overrides.tipoComprobante ?? 'Factura A',
    conceptosIncluidos: overrides.conceptosIncluidos ?? 'Servicios',
    incluyeServicios: overrides.incluyeServicios ?? true,
    customerName: overrides.customerName,
    customerCuit: overrides.customerCuit,
    paymentTermsDays: overrides.paymentTermsDays ?? 15,
    conditionTypes: overrides.conditionTypes ?? [],
    conceptos: overrides.conceptos ?? [defaultConcept],
    subtotal: overrides.subtotal ?? defaultConcept.subtotal,
    impuestos: overrides.impuestos ?? defaultConcept.taxAmount,
    importeTotal: overrides.importeTotal,
    periodoFacturado: overrides.periodoFacturado ?? {
      desde: '01/03/2026',
      hasta: '31/03/2026',
    },
    actividadesAsociadas: overrides.actividadesAsociadas ?? [],
  };
};

export const INITIAL_DOCUMENTOS: DocumentoVentaData[] = [
  {
    key: '1',
    tipo: 'Factura',
    numero: '0001-00001234',
    importeTotal: 150000,
    moneda: 'ARS',
    fechaEmision: '15/03/2026',
    fechaVencimientoPago: '30/03/2026',
    clienteNombre: 'Transporte del Sur SA',
    clienteCuit: '30-71234567-8',
    estado: 'Cobrado',
    draft: buildDraftSnapshot({
      tipo: 'Factura',
      fechaEmision: '15/03/2026',
      fechaVencimientoPago: '30/03/2026',
      customerName: 'Transporte del Sur SA',
      customerCuit: '30-71234567-8',
      importeTotal: 150000,
      subtotal: 123966.94,
      impuestos: 26033.06,
      conceptos: [
        {
          itemId: 'servicio-transporte',
          description: 'Servicio de traslado puerta a puerta',
          quantity: 1,
          unitPrice: 123966.94,
          taxId: 'iva21',
          taxRate: 21,
          subtotal: 123966.94,
          taxAmount: 26033.06,
        },
      ],
    }),
  },
  {
    key: '2',
    tipo: 'Recibo',
    numero: '0001-00001235',
    importeTotal: 85000,
    moneda: 'ARS',
    fechaEmision: '16/03/2026',
    fechaVencimientoPago: '15/04/2026',
    clienteNombre: 'Logistica SRL',
    clienteCuit: '20-12345678-1',
    estado: 'Emitido',
    draft: buildDraftSnapshot({
      tipo: 'Recibo',
      fechaEmision: '16/03/2026',
      fechaVencimientoPago: '15/04/2026',
      customerName: 'Logistica SRL',
      customerCuit: '20-12345678-1',
      importeTotal: 85000,
      subtotal: 70247.93,
      impuestos: 14752.07,
      conceptos: [
        {
          itemId: 'servicio-almacenamiento',
          description: 'Guardado y administracion de stock',
          quantity: 1,
          unitPrice: 70247.93,
          taxId: 'iva21',
          taxRate: 21,
          subtotal: 70247.93,
          taxAmount: 14752.07,
        },
      ],
    }),
  },
  {
    key: '3',
    tipo: 'Nota de credito',
    numero: '0001-00000045',
    importeTotal: 25000,
    moneda: 'ARS',
    fechaEmision: '18/03/2026',
    fechaVencimientoPago: '28/03/2026',
    clienteNombre: 'Distribuidora Norte SRL',
    clienteCuit: '30-65432198-4',
    estado: 'En proceso',
    deleted: true,
    draft: buildDraftSnapshot({
      tipo: 'Nota de credito',
      fechaEmision: '18/03/2026',
      fechaVencimientoPago: '28/03/2026',
      customerName: 'Distribuidora Norte SRL',
      customerCuit: '30-65432198-4',
      importeTotal: 25000,
      subtotal: 20661.16,
      impuestos: 4338.84,
      conceptos: [
        {
          itemId: 'producto-embalaje',
          description: 'Bultos, pallets y protecciones',
          quantity: 1,
          unitPrice: 20661.16,
          taxId: 'iva21',
          taxRate: 21,
          subtotal: 20661.16,
          taxAmount: 4338.84,
        },
      ],
      conceptosIncluidos: 'Productos',
      incluyeServicios: false,
      periodoFacturado: undefined,
    }),
  },
  {
    key: '4',
    tipo: 'Factura',
    numero: '0001-00001236',
    importeTotal: 9347.56,
    moneda: 'ARS',
    fechaEmision: '20/03/2026',
    fechaVencimientoPago: '04/04/2026',
    clienteNombre: 'Mario Perez',
    clienteCuit: '20-12345678-1',
    estado: 'Emitido',
    draft: buildDraftSnapshot({
      tipo: 'Factura',
      fechaEmision: '20/03/2026',
      fechaVencimientoPago: '04/04/2026',
      customerName: 'Mario Perez',
      customerCuit: '20-12345678-1',
      importeTotal: 9347.56,
      subtotal: 8269,
      impuestos: 1078.56,
      conceptos: [
        {
          itemId: 'producto-repuesto',
          description: 'Suministro de repuestos y consumibles',
          quantity: 1,
          unitPrice: 2003,
          taxId: 'iva21',
          taxRate: 21,
          subtotal: 2003,
          taxAmount: 420.63,
        },
        {
          itemId: 'servicio-almacenamiento',
          description: 'Guardado y administracion de stock',
          quantity: 1,
          unitPrice: 6266,
          taxId: 'iva105',
          taxRate: 10.5,
          subtotal: 6266,
          taxAmount: 657.93,
        },
      ],
      conceptosIncluidos: 'Productos y servicios',
      incluyeServicios: true,
    }),
  },
  {
    key: '5',
    tipo: 'Nota de debito',
    numero: '0001-00000012',
    importeTotal: 12500,
    moneda: 'ARS',
    fechaEmision: '22/03/2026',
    fechaVencimientoPago: '31/03/2026',
    clienteNombre: 'Laura Gonzalez',
    clienteCuit: '28-33456789-5',
    estado: 'En proceso',
    deleted: true,
    draft: buildDraftSnapshot({
      tipo: 'Nota de debito',
      fechaEmision: '22/03/2026',
      fechaVencimientoPago: '31/03/2026',
      customerName: 'Laura Gonzalez',
      customerCuit: '28-33456789-5',
      importeTotal: 12500,
      subtotal: 10330.58,
      impuestos: 2169.42,
      conceptos: [
        {
          itemId: 'servicio-transporte',
          description: 'Servicio de traslado puerta a puerta',
          quantity: 1,
          unitPrice: 10330.58,
          taxId: 'iva21',
          taxRate: 21,
          subtotal: 10330.58,
          taxAmount: 2169.42,
        },
      ],
    }),
  },
];
