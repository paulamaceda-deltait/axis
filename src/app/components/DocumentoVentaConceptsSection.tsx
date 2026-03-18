import { Button, Card, Divider, Form, Input, InputNumber, Select, Space } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';

interface TaxLine {
  taxId: string;
  label: string;
  amount: number;
}

interface CatalogItem {
  value: string;
  label: string;
  description: string;
  taxId: string;
}

interface TaxOption {
  id: string;
  label: string;
  rate: number;
}

interface DocumentoVentaConceptsSectionProps {
  fields: any[];
  add: (defaultValue?: any) => void;
  remove: (index: number) => void;
  form: any;
  itemCatalog: CatalogItem[];
  taxes: Record<string, TaxOption>;
  createConceptRowId: () => string;
  formatEditableAmount: (value?: string | number | null) => string;
  parseLocalizedNumber: (value?: string | number | null) => number;
  formatAmount: (value: number) => string;
  subtotal: number;
  total: number;
  taxBreakdown: TaxLine[];
  totalsRowStyle: {
    display: 'grid';
    gridTemplateColumns: string;
    gap: string;
    alignItems: 'center';
  };
  totalsGroupStyle: {
    width: string;
    maxWidth: string;
    display: 'flex';
    flexDirection: 'column';
    gap: string;
  };
  alignedTotalsWrapperStyle: {
    width: string;
    maxWidth: string;
    display: 'flex';
    justifyContent: 'flex-end';
    marginLeft: string;
  };
}

export function DocumentoVentaConceptsSection({
  fields,
  add,
  remove,
  form,
  itemCatalog,
  taxes,
  createConceptRowId,
  formatEditableAmount,
  parseLocalizedNumber,
  formatAmount,
  subtotal,
  total,
  taxBreakdown,
  totalsRowStyle,
  totalsGroupStyle,
  alignedTotalsWrapperStyle,
}: DocumentoVentaConceptsSectionProps) {
  return (
    <Card title="Conceptos / Items del documento" style={{ borderRadius: '12px', marginTop: '24px' }}>
      <Space direction="vertical" size={16} style={{ width: '100%' }}>
        {fields.map((field) => {
          const currentItemId = form.getFieldValue(['conceptos', field.name, 'itemId']);
          const selectedItem = itemCatalog.find((item) => item.value === currentItemId) ?? itemCatalog[0];
          const currentTaxId = form.getFieldValue(['conceptos', field.name, 'taxId']) ?? selectedItem.taxId;
          const selectedTax = taxes[currentTaxId] ?? taxes[selectedItem.taxId];
          const currentQuantity = Number(form.getFieldValue(['conceptos', field.name, 'quantity']) ?? 0);
          const currentUnitPrice = Number(form.getFieldValue(['conceptos', field.name, 'unitPrice']) ?? 0);
          const currentSubtotal = currentQuantity * currentUnitPrice;
          const currentTaxAmount = currentSubtotal * (selectedTax.rate / 100);
          const currentTotal = currentSubtotal + currentTaxAmount;

          return (
            <Card key={field.key} size="small" style={{ backgroundColor: '#fbfdfd', borderRadius: '10px' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns:
                    'minmax(220px, 2.1fr) 88px minmax(150px, 1.2fr) minmax(150px, 1.15fr) 110px minmax(150px, 1.15fr) 32px',
                  gap: '12px',
                  alignItems: 'start',
                }}
              >
                <Form.Item
                  label="Item"
                  name={[field.name, 'itemId']}
                  rules={[{ required: true, message: 'Selecciona un item' }]}
                >
                  <Select
                    options={itemCatalog.map((item) => ({ value: item.value, label: item.label }))}
                    onChange={(value) => {
                      const catalogItem = itemCatalog.find((item) => item.value === value) ?? itemCatalog[0];
                      const nextRows = [...(form.getFieldValue('conceptos') ?? [])];
                      nextRows[field.name] = {
                        ...nextRows[field.name],
                        rowId: nextRows[field.name]?.rowId ?? createConceptRowId(),
                        itemId: catalogItem.value,
                        description: catalogItem.description,
                        quantity: nextRows[field.name]?.quantity ?? 1,
                        taxId: catalogItem.taxId,
                      };
                      form.setFieldsValue({ conceptos: nextRows });
                    }}
                  />
                </Form.Item>
                <Form.Item label="Cantidad" name={[field.name, 'quantity']} rules={[{ required: true, message: 'Cantidad' }]}>
                  <InputNumber min={1} precision={0} style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item
                  label="Precio unitario"
                  name={[field.name, 'unitPrice']}
                  rules={[{ required: true, message: 'Precio' }]}
                >
                  <InputNumber
                    min={0}
                    precision={2}
                    style={{ width: '100%' }}
                    formatter={(value) => formatEditableAmount(value)}
                    parser={(value) => {
                      if (!value) {
                        return '';
                      }

                      return String(parseLocalizedNumber(value));
                    }}
                  />
                </Form.Item>
                <Form.Item label="Subtotal">
                  <Input value={formatAmount(currentSubtotal)} readOnly disabled />
                </Form.Item>
                <Form.Item label="IVA" name={[field.name, 'taxId']} rules={[{ required: true, message: 'IVA' }]}>
                  <Select
                    disabled
                    options={Object.values(taxes).map((tax) => ({
                      value: tax.id,
                      label: tax.label,
                    }))}
                  />
                </Form.Item>
                <Form.Item label="Total del item">
                  <Input value={formatAmount(currentTotal)} readOnly disabled />
                </Form.Item>
                <div style={{ paddingTop: '30px' }}>
                  <Button
                    danger
                    type="text"
                    icon={<MinusCircleOutlined />}
                    onClick={() => remove(field.name)}
                    disabled={fields.length === 1}
                  />
                </div>
              </div>
            </Card>
          );
        })}

        <Button
          icon={<PlusOutlined />}
          onClick={() =>
            add({
              rowId: createConceptRowId(),
              itemId: itemCatalog[0].value,
              description: itemCatalog[0].description,
              quantity: 1,
              unitPrice: undefined,
              taxId: itemCatalog[0].taxId,
            })
          }
        >
          Agregar item
        </Button>
      </Space>

      <Divider />

      <div
        style={{
          marginTop: '16px',
          paddingTop: '16px',
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        <div style={alignedTotalsWrapperStyle}>
          <div style={totalsGroupStyle}>
            <div style={totalsRowStyle}>
              <span style={{ color: '#6b7280' }}>Importe neto</span>
              <span style={{ fontWeight: 600, textAlign: 'right' }}>{formatAmount(subtotal)}</span>
            </div>
            {taxBreakdown.map((taxLine) => (
              <div key={taxLine.taxId} style={totalsRowStyle}>
                <span style={{ color: '#6b7280' }}>{taxLine.label}</span>
                <span style={{ fontWeight: 600, textAlign: 'right' }}>{formatAmount(taxLine.amount)}</span>
              </div>
            ))}
            <div style={totalsRowStyle}>
              <span style={{ color: '#102a2a', fontWeight: 700 }}>Total del documento</span>
              <span style={{ fontSize: '20px', fontWeight: 800, color: '#0d4d4d', textAlign: 'right' }}>
                {formatAmount(total)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
