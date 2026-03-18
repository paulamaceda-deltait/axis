import { useEffect, useMemo, useState } from 'react';
import { Button, Form, Input, Modal, Select, Space, Table, Tag, Tooltip, Pagination } from 'antd';
import { ArrowLeftOutlined, DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { deletedCellStyle, deletedRowStyle, primaryActionStyle, surfaceCardStyle } from '../utils/uiStyles';

interface ConfigurableItem {
  key: string;
  nombre: string;
  descripcion: string;
  tipo: 'Producto' | 'Servicio';
  categoria: string;
  impuestoId: string;
  deleted?: boolean;
}

interface ItemsCatalogPageProps {
  onConfigurationStatusChange?: (configured: boolean) => void;
  onBack?: () => void;
}

const TAX_OPTIONS = [
  { value: 'iva5', label: '5%' },
  { value: 'iva105', label: '10,5%' },
  { value: 'iva15', label: '15%' },
  { value: 'iva20', label: '20%' },
  { value: 'iva21', label: '21%' },
  { value: 'iva27', label: '27%' },
  { value: 'exento', label: 'Exento' },
];

const CATEGORY_OPTIONS = [
  { value: 'Transporte', label: 'Transporte' },
  { value: 'Almacenamiento', label: 'Almacenamiento' },
  { value: 'Logística', label: 'Logística' },
  { value: 'Embalaje', label: 'Embalaje' },
  { value: 'Repuestos', label: 'Repuestos' },
  { value: 'Materiales', label: 'Materiales' },
  { value: 'Cantera', label: 'Cantera' },
  { value: 'Balanceado', label: 'Balanceado' },
  { value: 'Combustible', label: 'Combustible' },
  { value: 'Mantenimiento', label: 'Mantenimiento' },
  { value: 'Servicios generales', label: 'Servicios generales' },
  { value: 'Otros', label: 'Otros' },
];

const INITIAL_ITEMS: ConfigurableItem[] = [
  {
    key: 'servicio-transporte',
    nombre: 'Servicio de transporte internacional',
    descripcion: 'Servicio de traslado puerta a puerta',
    tipo: 'Servicio',
    categoria: '',
    impuestoId: 'iva21',
    deleted: true,
  },
  {
    key: 'servicio-almacenamiento',
    nombre: 'Servicio de almacenamiento mensual',
    descripcion: 'Guardado y administración de stock',
    tipo: 'Servicio',
    categoria: '',
    impuestoId: 'iva105',
  },
  {
    key: 'producto-repuesto',
    nombre: 'Kit de repuestos',
    descripcion: 'Suministro de repuestos y consumibles',
    tipo: 'Producto',
    categoria: '',
    impuestoId: 'iva21',
    deleted: true,
  },
  {
    key: 'producto-embalaje',
    nombre: 'Material de embalaje',
    descripcion: 'Bultos, pallets y protecciones',
    tipo: 'Producto',
    categoria: '',
    impuestoId: 'iva21',
  },
  {
    key: 'combo-logistico',
    nombre: 'Pack logístico integral',
    descripcion: 'Servicios y materiales incluidos',
    tipo: 'Servicio',
    categoria: '',
    impuestoId: 'iva21',
  },
];

interface ItemConfigModalProps {
  open: boolean;
  title: string;
  initialValues?: ConfigurableItem | null;
  onClose: () => void;
  onSave: (values: Omit<ConfigurableItem, 'key'>) => void;
}

function ItemConfigModal({ open, title, initialValues, onClose, onSave }: ItemConfigModalProps) {
  const [form] = Form.useForm();

  return (
    <Modal
      title={title}
      open={open}
      onCancel={() => {
        form.resetFields();
        onClose();
      }}
      onOk={async () => {
        const values = await form.validateFields();
        onSave(values);
        form.resetFields();
      }}
      okText="Guardar"
      cancelText="Cancelar"
      width={720}
      afterOpenChange={(visible) => {
        if (!visible) return;
        if (initialValues) {
          form.setFieldsValue(initialValues);
          return;
        }
        form.resetFields();
      }}
      okButtonProps={{
        style: primaryActionStyle,
      }}
    >
      <Form form={form} layout="vertical" style={{ marginTop: '24px' }}>
        <Form.Item label="Nombre" name="nombre" rules={[{ required: true, message: 'Ingresá el nombre del item' }]}>
          <Input placeholder="Por ej: Flete" size="large" />
        </Form.Item>

        <Form.Item
          label="Descripción"
          name="descripcion"
          rules={[{ required: true, message: 'Ingresá la descripción' }]}
        >
          <Input placeholder="Es lo que se muestra en la factura" size="large" />
        </Form.Item>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item label="Tipo" name="tipo" rules={[{ required: true, message: 'Seleccioná el tipo' }]}>
            <Select
              size="large"
              placeholder="Seleccionar tipo"
              options={[
                { value: 'Producto', label: 'Producto' },
                { value: 'Servicio', label: 'Servicio' },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Categoría"
            name="categoria"
            rules={[{ required: true, message: 'Seleccioná la categoría' }]}
          >
            <Select size="large" placeholder="Seleccionar categoría" options={CATEGORY_OPTIONS} />
          </Form.Item>
        </div>

        <Form.Item
          label="Impuestos"
          name="impuestoId"
          rules={[{ required: true, message: 'Seleccioná el impuesto' }]}
        >
          <Select size="large" options={TAX_OPTIONS} />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export function ItemsCatalogPage({ onConfigurationStatusChange, onBack }: ItemsCatalogPageProps) {
  const [items, setItems] = useState<ConfigurableItem[]>(INITIAL_ITEMS);
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ConfigurableItem | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);

  useEffect(() => {
    onConfigurationStatusChange?.(items.some((item) => !item.deleted));
  }, [items, onConfigurationStatusChange]);

  const taxMap = useMemo(
    () =>
      TAX_OPTIONS.reduce<Record<string, string>>((accumulator, option) => {
        accumulator[option.value] = option.label;
        return accumulator;
      }, {}),
    [],
  );

  const columns: ColumnsType<ConfigurableItem> = [
    {
      title: 'Nombre',
      dataIndex: 'nombre',
      key: 'nombre',
      fixed: 'left',
      width: 220,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (value, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : '#0d7373', fontWeight: 500 }}>{value}</span>
      ),
    },
    {
      title: 'Descripción',
      dataIndex: 'descripcion',
      key: 'descripcion',
      width: 280,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (value, record) => <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{value}</span>,
    },
    {
      title: 'Tipo',
      dataIndex: 'tipo',
      key: 'tipo',
      width: 140,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (value: ConfigurableItem['tipo'], record) => (
        <Tag
          style={{
            margin: 0,
            border: 'none',
            borderRadius: '999px',
            backgroundColor: record.deleted ? '#e5e7eb' : value === 'Servicio' ? '#dbeafe' : '#d1fae5',
            color: record.deleted ? '#6b7280' : value === 'Servicio' ? '#1d4ed8' : '#065f46',
            fontWeight: 500,
          }}
        >
          {value}
        </Tag>
      ),
    },
    {
      title: 'Categoría',
      dataIndex: 'categoria',
      key: 'categoria',
      width: 180,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (value: string, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{value || '-'}</span>
      ),
    },
    {
      title: 'Impuesto',
      dataIndex: 'impuestoId',
      key: 'impuestoId',
      width: 120,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (value: string, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{taxMap[value] ?? value}</span>
      ),
    },
    {
      title: 'Acciones',
      key: 'actions',
      fixed: 'right',
      width: 168,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Editar">
            <Button
              type="text"
              icon={<EditOutlined style={{ color: record.deleted ? '#d1d5db' : '#0d5959' }} />}
              onClick={() => {
                if (record.deleted) return;
                setEditingItem(record);
                setIsItemModalOpen(true);
              }}
              disabled={record.deleted}
            />
          </Tooltip>
          <Tooltip title="Eliminar">
            <Button
              type="text"
              icon={<DeleteOutlined style={{ color: record.deleted ? '#d1d5db' : '#ef4444' }} />}
              onClick={() => {
                if (record.deleted) return;
                setItems((currentItems) =>
                  currentItems.map((item) => (item.key === record.key ? { ...item, deleted: true } : item)),
                );
              }}
              disabled={record.deleted}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const paginatedItems = items.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px',
        }}
      >
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={onBack}
          style={{
            padding: 0,
            height: '40px',
            color: '#0d5959',
            fontWeight: 500,
          }}
        >
          Volver
        </Button>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingItem(null);
            setIsItemModalOpen(true);
          }}
          style={{
            ...primaryActionStyle,
            height: '40px',
            borderRadius: '6px',
          }}
        >
          Nuevo ítem
        </Button>
      </div>

      <div style={surfaceCardStyle}>
        <Table
          columns={columns}
          dataSource={paginatedItems}
          pagination={false}
          scroll={{ x: 1000 }}
          rowClassName={(record) => (record.deleted ? 'deleted-row' : '')}
          onRow={(record) => ({
            style: record.deleted ? deletedRowStyle : {},
          })}
          style={{ marginBottom: 16 }}
        />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px',
          }}
        >
          <div style={{ color: '#666', fontSize: '14px' }}>
            Mostrando {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, items.length)} de {items.length}{' '}
            registros
          </div>

          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={items.length}
            showSizeChanger={false}
            onChange={(page) => setCurrentPage(page)}
          />
        </div>
      </div>

      <ItemConfigModal
        open={isItemModalOpen}
        title={editingItem ? 'Editar ítem' : 'Nuevo ítem'}
        initialValues={editingItem}
        onClose={() => {
          setIsItemModalOpen(false);
          setEditingItem(null);
        }}
        onSave={(values) => {
          if (editingItem) {
            setItems((currentItems) =>
              currentItems.map((item) => (item.key === editingItem.key ? { ...item, ...values } : item)),
            );
          } else {
            setItems((currentItems) => [
              ...currentItems,
              {
                key: `item-${currentItems.length + 1}`,
                ...values,
              },
            ]);
          }

          setIsItemModalOpen(false);
          setEditingItem(null);
        }}
      />
    </div>
  );
}
