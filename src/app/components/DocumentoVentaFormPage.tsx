import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Row,
  Select,
} from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { formatCurrency } from '../utils/formatters';
import {
  ACTIVITIES,
  CURRENCIES,
  CUSTOMERS,
  EMITTER_IVA_CONDITION,
  ITEM_CATALOG,
  POINTS_OF_SALE,
  TAXES,
  buildAutofillValues,
  buildCustomerFromPersonValues,
  buildFormValuesFromDraft,
  calculateDocumentConceptSummary,
  createConceptRowId,
  createDefaultDraft,
  ensureDraftCustomer,
  formatAmount,
  formatEditableAmount,
  getComprobanteType,
  getDocumentBadgeLabel,
  requiresAssociatedActivities,
  parseLocalizedNumber,
  type ConceptRowDraft,
  type CustomerOption,
  type DocumentoVentaDraft,
} from '../data/documentoVentaForm';
import { DocumentoVentaConceptsSection } from './DocumentoVentaConceptsSection';
import { DocumentoVentaCustomerSection } from './DocumentoVentaCustomerSection';
import { DocumentoVentaDocumentSection } from './DocumentoVentaDocumentSection';
import { DocumentoVentaPeriodActivitiesSection } from './DocumentoVentaPeriodActivitiesSection';
import { DocumentoVentaSummary } from './DocumentoVentaSummary';

const PersonModal = lazy(() =>
  import('./PersonModal').then((module) => ({ default: module.PersonModal })),
);

interface DocumentoVentaFormPageProps {
  onCancel: () => void;
  onSave?: (values: DocumentoVentaDraft, action: 'draft' | 'emit') => void;
  initialDraft?: DocumentoVentaDraft;
  mode?: 'create' | 'edit' | 'view';
}

export function DocumentoVentaFormPage({
  onCancel,
  onSave,
  initialDraft,
  mode = 'create',
}: DocumentoVentaFormPageProps) {
  const [form] = Form.useForm();
  const [customers, setCustomers] = useState<CustomerOption[]>(CUSTOMERS);
  const [isPersonModalOpen, setIsPersonModalOpen] = useState(false);
  const [hasHydratedInitialDraft, setHasHydratedInitialDraft] = useState(false);
  const isViewMode = mode === 'view';
  const isEditMode = mode === 'edit';
  const draftValues = initialDraft ?? createDefaultDraft();
  const selectedPointOfSaleCode = Form.useWatch('puntoVenta', form);
  const selectedCustomerId = Form.useWatch('clienteId', form);
  const selectedCurrencyCode = Form.useWatch('moneda', form);
  const selectedEmissionDate = Form.useWatch('fechaEmision', form);
  const selectedDueDate = Form.useWatch('fechaVencimientoPago', form);
  const selectedDocumentType = Form.useWatch('tipo', form);
  const selectedExchangeRate = Form.useWatch('tipoCambio', form);
  const billedPeriod = Form.useWatch('periodoFacturado', form) as { desde?: dayjs.Dayjs; hasta?: dayjs.Dayjs } | undefined;
  const conceptRows = Form.useWatch('conceptos', form) as ConceptRowDraft[] | undefined;

  const selectedCustomer = useMemo(
    () => customers.find((customer) => customer.value === selectedCustomerId) ?? customers[0],
    [customers, selectedCustomerId],
  );

  const selectedCurrency = useMemo(
    () => CURRENCIES.find((currency) => currency.value === selectedCurrencyCode) ?? CURRENCIES[0],
    [selectedCurrencyCode],
  );

  const selectedPointOfSale = useMemo(
    () => POINTS_OF_SALE.find((point) => point.value === selectedPointOfSaleCode) ?? POINTS_OF_SALE[0],
    [selectedPointOfSaleCode],
  );

  const { normalizedConcepts, incluyeServicios, conceptosIncluidos, subtotal, impuestos, total, taxBreakdown } = useMemo(
    () => calculateDocumentConceptSummary(conceptRows),
    [conceptRows],
  );
  const isForeignCurrency = selectedCurrency.is_foreign_currency;
  const tipoComprobante = getComprobanteType(selectedCustomer.ivaCondition, selectedCustomer.fiscalCountry);
  const documentBadgeLabel = getDocumentBadgeLabel(selectedDocumentType, tipoComprobante);
  const showActivities = requiresAssociatedActivities(selectedDocumentType ?? 'Factura', tipoComprobante);
  const showDueDateOnly = conceptosIncluidos === 'Productos';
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
  const alignedTotalsWrapperStyle = {
    width: '100%',
    maxWidth: '880px',
    display: 'flex',
    justifyContent: 'flex-end' as const,
    marginLeft: 'auto',
  };

  useEffect(() => {
    if (!initialDraft) {
      return;
    }

    setCustomers((currentCustomers) => ensureDraftCustomer(currentCustomers, initialDraft));

    form.setFieldsValue(buildFormValuesFromDraft(initialDraft));
    setHasHydratedInitialDraft(true);
  }, [form, initialDraft]);

  useEffect(() => {
    if (initialDraft && !hasHydratedInitialDraft) {
      return;
    }

    form.setFieldsValue(
      buildAutofillValues({
        baseDate: dayjs(selectedEmissionDate ?? dayjs()),
        paymentTermsDays: selectedCustomer.paymentTermsDays,
        isForeignCurrency,
        showActivities,
        activities: selectedCustomer.activities,
        incluyeServicios,
      }),
    );
  }, [form, hasHydratedInitialDraft, incluyeServicios, initialDraft, isForeignCurrency, selectedCustomer, selectedEmissionDate, showActivities]);

  const handleSave = async (action: 'draft' | 'emit') => {
    if (!onSave) {
      return;
    }

    const values = await form.validateFields();

    onSave(
      {
        tipo: values.tipo,
        date: values.fechaEmision.format('DD/MM/YYYY'),
        puntoVenta: values.puntoVenta,
        clienteId: values.clienteId,
        moneda: values.moneda,
        fechaEmision: values.fechaEmision.format('DD/MM/YYYY'),
        fechaVencimientoPago: values.fechaVencimientoPago.format('DD/MM/YYYY'),
        tipoCambio: values.tipoCambio,
        exchangeRateSource: isForeignCurrency ? 'Manual' : undefined,
        exchangeRateDate: isForeignCurrency ? values.fechaEmision.format('DD/MM/YYYY') : undefined,
        tipoComprobante,
        conceptosIncluidos,
        incluyeServicios,
        customerName: selectedCustomer.businessName,
        customerCuit: selectedCustomer.cuit,
        paymentTermsDays: selectedCustomer.paymentTermsDays,
        conditionTypes: values.condicionVenta ?? [],
        conceptos: normalizedConcepts.map((concept) => ({
          itemId: concept.itemId,
          description: concept.description,
          quantity: concept.quantity,
          unitPrice: concept.unitPrice,
          taxId: concept.taxId,
          taxRate: concept.taxRate,
          subtotal: concept.subtotal,
          taxAmount: concept.taxAmount,
        })),
        subtotal,
        impuestos,
        importeTotal: total,
        periodoFacturado: values.periodoFacturado ? {
          desde: values.periodoFacturado.desde.format('DD/MM/YYYY'),
          hasta: values.periodoFacturado.hasta.format('DD/MM/YYYY'),
        } : undefined,
        actividadesAsociadas: (values.actividadesAsociadas ?? []).map((actividad: { nroActividad: string; actividad: string }) => ({
          nroActividad: actividad.nroActividad,
          actividad: actividad.actividad,
        })),
      },
      action,
    );
  };

  const handleCreateCustomer = (values: Record<string, unknown>) => {
    const newCustomer: CustomerOption = buildCustomerFromPersonValues({
      values,
      nextIndex: customers.length + 1,
    });

    setCustomers((currentCustomers) => [...currentCustomers, newCustomer]);
    form.setFieldValue('clienteId', newCustomer.value);
    setIsPersonModalOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', flexWrap: 'wrap' }}>
          <div>
            <Button type="text" icon={<ArrowLeftOutlined />} onClick={onCancel} style={{ paddingInline: 0, color: '#0d5959' }}>
              Volver al listado
            </Button>
          </div>
        </div>
      </div>

      <Form
        form={form}
        layout="vertical"
        initialValues={buildFormValuesFromDraft(draftValues)}
      >
        {!isViewMode && (
          <Row gutter={[16, 24]} align="top">
            <Col xs={24}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <Card title="Datos generales" style={{ borderRadius: '12px' }} bodyStyle={{ padding: '28px 24px 24px' }}>
                <Row gutter={[24, 0]}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="Punto de venta"
                      name="puntoVenta"
                      rules={[{ required: true, message: 'Selecciona un punto de venta' }]}
                      style={{ marginBottom: 0 }}
                    >
                      <Select options={POINTS_OF_SALE} size="large" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="Fecha de emision"
                      name="fechaEmision"
                      rules={[{ required: true, message: 'Selecciona la fecha de emision' }]}
                      style={{ marginBottom: 0 }}
                    >
                      <DatePicker format="DD/MM/YYYY" size="large" style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>
                </Row>
              </Card>

              <DocumentoVentaCustomerSection
                customers={customers}
                selectedCustomer={selectedCustomer}
                onCreateCustomer={() => setIsPersonModalOpen(true)}
              />
            </div>

            <DocumentoVentaDocumentSection
              currencies={CURRENCIES.map(({ value, label }) => ({ value, label }))}
              isForeignCurrency={isForeignCurrency}
              documentBadgeLabel={documentBadgeLabel}
            />

            <Form.List name="conceptos">
              {(fields, { add, remove }) => (
                <DocumentoVentaConceptsSection
                  fields={fields}
                  add={add}
                  remove={remove}
                  form={form}
                  itemCatalog={ITEM_CATALOG}
                  taxes={TAXES}
                  createConceptRowId={createConceptRowId}
                  formatEditableAmount={formatEditableAmount}
                  parseLocalizedNumber={parseLocalizedNumber}
                  formatAmount={formatAmount}
                  subtotal={subtotal}
                  total={total}
                  taxBreakdown={taxBreakdown}
                  totalsRowStyle={totalsRowStyle}
                  totalsGroupStyle={totalsGroupStyle}
                  alignedTotalsWrapperStyle={alignedTotalsWrapperStyle}
                />
              )}
            </Form.List>

            <DocumentoVentaPeriodActivitiesSection
              incluyeServicios={incluyeServicios}
              showDueDateOnly={showDueDateOnly}
              showActivities={showActivities}
              activities={ACTIVITIES}
            />
            </Col>

          </Row>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '24px' }}>
          <DocumentoVentaSummary
            emitterIvaCondition={EMITTER_IVA_CONDITION}
            pointOfSaleLabel={selectedPointOfSale.label}
            customerBusinessName={selectedCustomer.businessName}
            customerCuit={selectedCustomer.cuit}
            customerIvaCondition={selectedCustomer.ivaCondition}
            selectedDocumentType={selectedDocumentType}
            tipoComprobante={tipoComprobante}
            emissionDateLabel={selectedEmissionDate ? dayjs(selectedEmissionDate).format('DD/MM/YYYY') : '-'}
            dueDateLabel={selectedDueDate ? dayjs(selectedDueDate).format('DD/MM/YYYY') : '-'}
            currencyLabel={selectedCurrency.label}
            currencyCode={selectedCurrency.value}
            isForeignCurrency={isForeignCurrency}
            exchangeRateLabel={selectedExchangeRate ?? '-'}
            billedPeriodLabel={
              incluyeServicios && billedPeriod?.desde && billedPeriod?.hasta
                ? `${dayjs(billedPeriod.desde).format('DD/MM/YYYY')} - ${dayjs(billedPeriod.hasta).format('DD/MM/YYYY')}`
                : undefined
            }
            normalizedConcepts={normalizedConcepts}
            subtotal={subtotal}
            taxBreakdown={taxBreakdown}
            total={total}
          />

          {!isViewMode && (
            <Card title="Acciones" style={{ borderRadius: '12px' }}>
              <div style={{ ...alignedTotalsWrapperStyle, justifyContent: 'flex-end' }}>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', flexWrap: 'wrap' }}>
                  <Button size="large" onClick={onCancel}>
                    Cancelar
                  </Button>
                  <Button size="large" onClick={() => void handleSave('draft')}>
                    {isEditMode ? 'Guardar cambios' : 'Guardar como borrador'}
                  </Button>
                  <Button
                    type="primary"
                    size="large"
                    onClick={() => void handleSave('emit')}
                    style={{ backgroundColor: '#0d5959', borderColor: '#0d5959' }}
                  >
                    Guardar / Emitir comprobante
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </Form>

      {!isViewMode && (
        <Suspense fallback={null}>
          <PersonModal
            open={isPersonModalOpen}
            onClose={() => setIsPersonModalOpen(false)}
            onSave={handleCreateCustomer}
            defaultRoles={['cliente']}
            lockedRoles={['cliente']}
          />
        </Suspense>
      )}
    </div>
  );
}

export type { DocumentoVentaDraft };
