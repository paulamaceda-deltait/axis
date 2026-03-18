import { Card } from 'antd';
import { formatCurrency } from '../utils/formatters';

interface SummaryConcept {
  rowId: string;
  itemLabel: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  taxAmount: number;
}

interface TaxLine {
  taxId: string;
  label: string;
  amount: number;
}

interface DocumentoVentaSummaryProps {
  emitterIvaCondition: string;
  pointOfSaleLabel: string;
  customerBusinessName: string;
  customerCuit: string;
  customerIvaCondition: string;
  selectedDocumentType?: string;
  tipoComprobante: string;
  emissionDateLabel: string;
  dueDateLabel: string;
  currencyLabel: string;
  currencyCode: string;
  isForeignCurrency: boolean;
  exchangeRateLabel?: string | number;
  billedPeriodLabel?: string;
  normalizedConcepts: SummaryConcept[];
  subtotal: number;
  taxBreakdown: TaxLine[];
  total: number;
}

export function DocumentoVentaSummary({
  emitterIvaCondition,
  pointOfSaleLabel,
  customerBusinessName,
  customerCuit,
  customerIvaCondition,
  selectedDocumentType,
  tipoComprobante,
  emissionDateLabel,
  dueDateLabel,
  currencyLabel,
  currencyCode,
  isForeignCurrency,
  exchangeRateLabel,
  billedPeriodLabel,
  normalizedConcepts,
  subtotal,
  taxBreakdown,
  total,
}: DocumentoVentaSummaryProps) {
  const totalsRowStyle = {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) 120px',
    gap: '8px',
    alignItems: 'center' as const,
  };

  const totalsGroupStyle = {
    width: '100%',
    maxWidth: '300px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
  };

  return (
    <Card title="Resumen del documento" style={{ borderRadius: '12px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          <div style={{ border: '1px solid #dbe7e7', borderRadius: '12px', padding: '16px', backgroundColor: '#fcfefe' }}>
            <div style={{ fontSize: '12px', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#6b7280', marginBottom: '12px' }}>
              Emisor
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <div style={{ color: '#6b7280', fontSize: '12px' }}>Razon social</div>
                <div style={{ fontWeight: 600 }}>Transporte del Sur SA</div>
              </div>
              <div>
                <div style={{ color: '#6b7280', fontSize: '12px' }}>CUIT</div>
                <div style={{ fontWeight: 600 }}>30-71234567-8</div>
              </div>
              <div>
                <div style={{ color: '#6b7280', fontSize: '12px' }}>Condicion frente al IVA</div>
                <div style={{ fontWeight: 600 }}>{emitterIvaCondition}</div>
              </div>
              <div>
                <div style={{ color: '#6b7280', fontSize: '12px' }}>Punto de venta</div>
                <div style={{ fontWeight: 600 }}>{pointOfSaleLabel}</div>
              </div>
            </div>
          </div>

          <div style={{ border: '1px solid #dbe7e7', borderRadius: '12px', padding: '16px', backgroundColor: '#fcfefe' }}>
            <div style={{ fontSize: '12px', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#6b7280', marginBottom: '12px' }}>
              Receptor
            </div>
            <div style={{ display: 'grid', gap: '10px' }}>
              <div>
                <div style={{ color: '#6b7280', fontSize: '12px' }}>Razon social</div>
                <div style={{ fontWeight: 600 }}>{customerBusinessName}</div>
              </div>
              <div>
                <div style={{ color: '#6b7280', fontSize: '12px' }}>CUIT</div>
                <div style={{ fontWeight: 600 }}>{customerCuit}</div>
              </div>
              <div>
                <div style={{ color: '#6b7280', fontSize: '12px' }}>Condicion frente al IVA</div>
                <div style={{ fontWeight: 600 }}>{customerIvaCondition}</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ border: '1px solid #dbe7e7', borderRadius: '12px', padding: '16px', backgroundColor: '#fcfefe' }}>
          <div style={{ fontSize: '12px', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#6b7280', marginBottom: '12px' }}>
            Datos generales del documento
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            <div>
              <div style={{ color: '#6b7280', fontSize: '12px' }}>Tipo de documento</div>
              <div style={{ fontWeight: 600 }}>{selectedDocumentType}</div>
            </div>
            <div>
              <div style={{ color: '#6b7280', fontSize: '12px' }}>Tipo de comprobante</div>
              <div style={{ fontWeight: 600 }}>{tipoComprobante}</div>
            </div>
            <div>
              <div style={{ color: '#6b7280', fontSize: '12px' }}>Fecha de emision</div>
              <div style={{ fontWeight: 600 }}>{emissionDateLabel}</div>
            </div>
            <div>
              <div style={{ color: '#6b7280', fontSize: '12px' }}>Fecha de vencimiento</div>
              <div style={{ fontWeight: 600 }}>{dueDateLabel}</div>
            </div>
            <div>
              <div style={{ color: '#6b7280', fontSize: '12px' }}>Moneda</div>
              <div style={{ fontWeight: 600 }}>{currencyLabel}</div>
            </div>
            {isForeignCurrency ? (
              <div>
                <div style={{ color: '#6b7280', fontSize: '12px' }}>Tipo de cambio</div>
                <div style={{ fontWeight: 600 }}>{exchangeRateLabel ?? '-'}</div>
              </div>
            ) : null}
            {billedPeriodLabel ? (
              <div>
                <div style={{ color: '#6b7280', fontSize: '12px' }}>Periodo facturado</div>
                <div style={{ fontWeight: 600 }}>{billedPeriodLabel}</div>
              </div>
            ) : null}
          </div>
        </div>

        <div style={{ border: '1px solid #dbe7e7', borderRadius: '12px', padding: '16px', backgroundColor: '#fcfefe' }}>
          <div style={{ fontSize: '12px', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#6b7280', marginBottom: '12px' }}>
            Detalle / Items
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {normalizedConcepts.map((concept) => (
              <div
                key={concept.rowId}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(220px, 2fr) repeat(5, minmax(120px, 1fr))',
                  gap: '12px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid #edf2f2',
                }}
              >
                <div>
                  <div style={{ color: '#6b7280', fontSize: '12px' }}>Item</div>
                  <div style={{ fontWeight: 600 }}>{concept.itemLabel}</div>
                </div>
                <div>
                  <div style={{ color: '#6b7280', fontSize: '12px' }}>Cantidad</div>
                  <div style={{ fontWeight: 600 }}>{concept.quantity}</div>
                </div>
                <div>
                  <div style={{ color: '#6b7280', fontSize: '12px' }}>Precio unitario</div>
                  <div style={{ fontWeight: 600 }}>{formatCurrency(concept.unitPrice, currencyCode)}</div>
                </div>
                <div>
                  <div style={{ color: '#6b7280', fontSize: '12px' }}>Subtotal</div>
                  <div style={{ fontWeight: 600 }}>{formatCurrency(concept.subtotal, currencyCode)}</div>
                </div>
                <div>
                  <div style={{ color: '#6b7280', fontSize: '12px' }}>IVA</div>
                  <div style={{ fontWeight: 600 }}>{formatCurrency(concept.taxAmount, currencyCode)}</div>
                </div>
                <div>
                  <div style={{ color: '#6b7280', fontSize: '12px' }}>Total</div>
                  <div style={{ fontWeight: 600 }}>{formatCurrency(concept.subtotal + concept.taxAmount, currencyCode)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ border: '1px solid #dbe7e7', borderRadius: '12px', padding: '16px', backgroundColor: '#fcfefe' }}>
          <div style={{ fontSize: '12px', letterSpacing: '0.04em', textTransform: 'uppercase', color: '#6b7280', marginBottom: '12px' }}>
            Totales
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div style={totalsGroupStyle}>
              <div style={totalsRowStyle}>
                <span style={{ color: '#6b7280' }}>Importe neto</span>
                <span style={{ fontWeight: 600, textAlign: 'right' }}>{formatCurrency(subtotal, currencyCode)}</span>
              </div>
              {taxBreakdown.map((taxLine) => (
                <div key={taxLine.taxId} style={totalsRowStyle}>
                  <span style={{ color: '#6b7280' }}>{taxLine.label}</span>
                  <span style={{ fontWeight: 600, textAlign: 'right' }}>{formatCurrency(taxLine.amount, currencyCode)}</span>
                </div>
              ))}
              <div style={{ ...totalsRowStyle, paddingTop: '8px', borderTop: '1px solid #edf2f2' }}>
                <span style={{ fontSize: '24px', fontWeight: 800, color: '#0d4d4d' }}>Total</span>
                <span style={{ fontSize: '24px', fontWeight: 800, color: '#0d4d4d', textAlign: 'right' }}>
                  {formatCurrency(total, currencyCode)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
