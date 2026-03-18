import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Table, Button, Tag, Space, Tooltip, Input, Select, Pagination } from 'antd';
import { PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';
import { INITIAL_DOCUMENTOS, type DocumentoVentaData } from '../data/documentosVenta';
import { formatCurrency } from '../utils/formatters';
import { deletedCellStyle, deletedRowStyle, primaryActionStyle, surfaceCardStyle } from '../utils/uiStyles';

const DocumentoVentaFormPage = lazy(() =>
  import('./DocumentoVentaFormPage').then((module) => ({ default: module.DocumentoVentaFormPage })),
);

interface DocumentosVentaPageProps {
  onHeaderTitleChange: (title: string) => void;
}

export function DocumentosVentaPage({ onHeaderTitleChange }: DocumentosVentaPageProps) {
  const [pageMode, setPageMode] = useState<'list' | 'create' | 'edit' | 'view'>('list');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedDocumentoKey, setSelectedDocumentoKey] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [tipoFilter, setTipoFilter] = useState('all');
  const [estadoFilter, setEstadoFilter] = useState('all');
  const [currentTablePage, setCurrentTablePage] = useState(1);
  const [pageSize] = useState(10);
  const [data, setData] = useState<DocumentoVentaData[]>(INITIAL_DOCUMENTOS);

  useEffect(() => {
    const nextTitle = pageMode === 'create'
      ? 'Nuevo documento de venta'
      : pageMode === 'edit'
        ? 'Editar documento de venta'
        : pageMode === 'view'
          ? 'Resumen del documento'
          : 'Documentos de venta';

    onHeaderTitleChange(nextTitle);
  }, [onHeaderTitleChange, pageMode]);

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'En proceso':
        return '#f59e0b';
      case 'Emitido':
        return '#3b82f6';
      case 'Cobrado':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  const handleView = (key: string) => {
    setSelectedDocumentoKey(key);
    setPageMode('view');
  };

  const handleEdit = (key: string) => {
    setSelectedDocumentoKey(key);
    setPageMode('edit');
  };

  const handleDelete = (key: string) => {
    setSelectedDocumentoKey(key);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedDocumentoKey) {
      setData((currentData) =>
        currentData.map((doc) => (doc.key === selectedDocumentoKey ? { ...doc, deleted: true } : doc)),
      );
      setSelectedDocumentoKey(null);
    }
  };

  const buildDocumentNumber = (puntoVenta: string, currentData: DocumentoVentaData[]) => {
    const lastSequence = currentData
      .filter((doc) => doc.numero.startsWith(`${puntoVenta}-`))
      .map((doc) => Number(doc.numero.split('-')[1]))
      .filter((sequence) => Number.isFinite(sequence))
      .sort((a, b) => b - a)[0] ?? 0;

    return `${puntoVenta}-${String(lastSequence + 1).padStart(8, '0')}`;
  };

  const handleSaveNew = (values: DocumentoVentaDraft, action: 'draft' | 'emit') => {
    setData((currentData) => [
      ...currentData,
      {
        key: String(currentData.length + 1),
        date: values.date,
        tipo: values.tipo,
        numero: buildDocumentNumber(values.puntoVenta, currentData),
        importeTotal: values.importeTotal,
        moneda: values.moneda,
        fechaEmision: values.fechaEmision,
        fechaVencimientoPago: values.fechaVencimientoPago,
        exchangeRateSource: values.exchangeRateSource,
        exchangeRateDate: values.exchangeRateDate,
        clienteNombre: values.customerName,
        clienteCuit: values.customerCuit,
        estado: action === 'emit' ? 'Emitido' : 'En proceso',
        draft: values,
      },
    ]);
    setCurrentTablePage(1);
    setPageMode('list');
  };

  const handleSaveEdit = (values: DocumentoVentaDraft, action: 'draft' | 'emit') => {
    if (!selectedDocumentoKey) {
      return;
    }

    setData((currentData) =>
      currentData.map((doc) => (doc.key === selectedDocumentoKey ? {
        ...doc,
        date: values.date,
        tipo: values.tipo,
        importeTotal: values.importeTotal,
        moneda: values.moneda,
        fechaEmision: values.fechaEmision,
        fechaVencimientoPago: values.fechaVencimientoPago,
        exchangeRateSource: values.exchangeRateSource,
        exchangeRateDate: values.exchangeRateDate,
        clienteNombre: values.customerName,
        clienteCuit: values.customerCuit,
        estado: action === 'emit' ? 'Emitido' : 'En proceso',
        draft: values,
      } : doc)),
    );
    setSelectedDocumentoKey(null);
    setPageMode('list');
  };

  const handleApplyFilters = () => {
    setCurrentTablePage(1);
  };

  const handleClearFilters = () => {
    setSearchText('');
    setTipoFilter('all');
    setEstadoFilter('all');
    setCurrentTablePage(1);
  };

  useEffect(() => {
    setCurrentTablePage(1);
  }, [estadoFilter, searchText, tipoFilter]);

  const filteredData = useMemo(() => {
    return data.filter((doc) => {
      const matchesSearch =
        searchText.trim() === '' ||
        doc.numero.toLowerCase().includes(searchText.toLowerCase()) ||
        doc.clienteNombre.toLowerCase().includes(searchText.toLowerCase()) ||
        doc.clienteCuit.toLowerCase().includes(searchText.toLowerCase());

      const matchesTipo = tipoFilter === 'all' || doc.tipo === tipoFilter;
      const matchesEstado = estadoFilter === 'all' || doc.estado === estadoFilter;

      return matchesSearch && matchesTipo && matchesEstado;
    });
  }, [data, estadoFilter, searchText, tipoFilter]);

  const visibleDocuments = filteredData;

  const paginatedData = useMemo(() => {
    const start = (currentTablePage - 1) * pageSize;
    return visibleDocuments.slice(start, start + pageSize);
  }, [currentTablePage, pageSize, visibleDocuments]);

  const columns: ColumnsType<DocumentoVentaData> = [
    {
      title: 'Tipo',
      dataIndex: 'tipo',
      key: 'tipo',
      fixed: 'left',
      width: 150,
      onCell: (record) => ({
        style: record.deleted ? deletedCellStyle : undefined,
      }),
      render: (text: string, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{text}</span>
      ),
    },
    {
      title: 'Numero',
      dataIndex: 'numero',
      key: 'numero',
      width: 150,
      onCell: (record) => ({
        style: record.deleted ? deletedCellStyle : undefined,
      }),
      render: (text: string, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{text}</span>
      ),
    },
    {
      title: 'Importe total',
      dataIndex: 'importeTotal',
      key: 'importeTotal',
      width: 160,
      align: 'right',
      onCell: (record) => ({
        style: record.deleted ? deletedCellStyle : undefined,
      }),
      render: (value: number, record) => (
        <span style={{ fontVariantNumeric: 'tabular-nums', color: record.deleted ? '#6b7280' : undefined }}>
          {formatCurrency(value, record.moneda)}
        </span>
      ),
    },
    {
      title: 'Fecha emision',
      dataIndex: 'fechaEmision',
      key: 'fechaEmision',
      width: 130,
      onCell: (record) => ({
        style: record.deleted ? deletedCellStyle : undefined,
      }),
      onHeaderCell: () => ({
        style: { whiteSpace: 'nowrap' },
      }),
      render: (text: string, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{text}</span>
      ),
    },
    {
      title: 'Cliente',
      key: 'cliente',
      width: 250,
      onCell: (record) => ({
        style: record.deleted ? deletedCellStyle : undefined,
      }),
      render: (_, record) => (
        <div>
          <div style={{ fontWeight: 500, color: record.deleted ? '#6b7280' : '#0d7373' }}>{record.clienteNombre}</div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>CUIT: {record.clienteCuit}</div>
        </div>
      ),
    },
    {
      title: 'Estado',
      dataIndex: 'estado',
      key: 'estado',
      width: 130,
      onCell: (record) => ({
        style: record.deleted ? deletedCellStyle : undefined,
      }),
      render: (estado: string, record) => (
        <Tag
          style={{
            backgroundColor: record.deleted ? '#f3f4f6' : estado === 'En proceso' ? '#fef3c7' : estado === 'Emitido' ? '#dbeafe' : '#d1fae5',
            color: record.deleted ? '#6b7280' : estado === 'En proceso' ? '#92400e' : estado === 'Emitido' ? '#1e40af' : '#065f46',
            borderRadius: '12px',
            padding: '2px 12px',
            fontWeight: 500,
            border: 'none',
          }}
        >
          {record.deleted ? 'Eliminado' : estado}
        </Tag>
      ),
    },
    {
      title: 'Acciones',
      key: 'actions',
      fixed: 'right',
      width: 168,
      onCell: (record) => ({
        style: record.deleted ? deletedCellStyle : undefined,
      }),
      render: (_, record) => {
        const canEdit = record.estado === 'En proceso';
        const canDelete = record.estado === 'En proceso';

        return (
          <Space size="small">
            <Tooltip title="Ver">
              <Button
                type="text"
                icon={<EyeOutlined style={{ fontSize: '16px', color: '#2563eb' }} />}
                onClick={() => handleView(record.key)}
              />
            </Tooltip>
            <Tooltip title={canEdit ? 'Editar' : 'No se puede editar'}>
              <Button
                type="text"
                icon={<EditOutlined style={{ fontSize: '16px', color: canEdit && !record.deleted ? '#0d4d4d' : '#d1d5db' }} />}
                onClick={() => canEdit && !record.deleted && handleEdit(record.key)}
                disabled={!canEdit || record.deleted}
              />
            </Tooltip>
            <Tooltip title={canDelete ? 'Eliminar' : 'No se puede eliminar'}>
              <Button
                type="text"
                icon={<DeleteOutlined style={{ fontSize: '16px', color: canDelete && !record.deleted ? '#ef4444' : '#d1d5db' }} />}
                onClick={() => canDelete && !record.deleted && handleDelete(record.key)}
                disabled={!canDelete || record.deleted}
              />
            </Tooltip>
          </Space>
        );
      },
    },
  ];

  const selectedDocumento = data.find((item) => item.key === selectedDocumentoKey);

  if (pageMode === 'create') {
    return (
      <Suspense fallback={<div style={{ padding: '32px', textAlign: 'center', color: '#6b7280' }}>Cargando formulario...</div>}>
        <DocumentoVentaFormPage onCancel={() => setPageMode('list')} onSave={handleSaveNew} mode="create" />
      </Suspense>
    );
  }

  if (pageMode === 'edit' && selectedDocumento) {
    return (
      <Suspense fallback={<div style={{ padding: '32px', textAlign: 'center', color: '#6b7280' }}>Cargando formulario...</div>}>
        <DocumentoVentaFormPage
          onCancel={() => {
            setPageMode('list');
            setSelectedDocumentoKey(null);
          }}
          onSave={handleSaveEdit}
          initialDraft={selectedDocumento.draft}
          mode="edit"
        />
      </Suspense>
    );
  }

  if (pageMode === 'view' && selectedDocumento) {
    return (
      <Suspense fallback={<div style={{ padding: '32px', textAlign: 'center', color: '#6b7280' }}>Cargando formulario...</div>}>
        <DocumentoVentaFormPage
          onCancel={() => {
            setPageMode('list');
            setSelectedDocumentoKey(null);
          }}
          initialDraft={selectedDocumento.draft}
          mode="view"
        />
      </Suspense>
    );
  }

  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'end',
          alignItems: 'center',
          marginBottom: '16px',
        }}
      >
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setPageMode('create')}
          style={{ ...primaryActionStyle, height: '40px', borderRadius: '6px' }}
        >
          Nuevo documento
        </Button>
      </div>

      <div
        style={{ ...surfaceCardStyle, padding: '24px', marginBottom: '16px' }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr auto auto',
            gap: '16px',
            alignItems: 'end',
          }}
        >
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>
              Buscar
            </label>
            <Input
              placeholder="Número, cliente o CUIT"
              prefix={<SearchOutlined style={{ color: '#999' }} />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              size="large"
              style={{
                width: '100%',
                borderRadius: '6px',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>
              Tipo de documento
            </label>
            <Select
              value={tipoFilter}
              size="large"
              onChange={setTipoFilter}
              style={{ width: '100%' }}
              options={[
                { value: 'all', label: 'Todos' },
                { value: 'Factura', label: 'Factura' },
                { value: 'Recibo', label: 'Recibo' },
                { value: 'Nota de credito', label: 'Nota de credito' },
                { value: 'Nota de debito', label: 'Nota de debito' },
              ]}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>
              Estado
            </label>
            <Select
              value={estadoFilter}
              size="large"
              onChange={setEstadoFilter}
              style={{ width: '100%' }}
              options={[
                { value: 'all', label: 'Todos' },
                { value: 'En proceso', label: 'En proceso' },
                { value: 'Emitido', label: 'Emitido' },
                { value: 'Cobrado', label: 'Cobrado' },
              ]}
            />
          </div>

          <Button
            type="primary"
            size="large"
            onClick={handleApplyFilters}
            style={primaryActionStyle}
          >
            Aplicar
          </Button>

          <Button
            type="default"
            size="large"
            onClick={handleClearFilters}
            style={{
              borderColor: '#d1d5db',
              color: '#6b7280',
            }}
          >
            Limpiar
          </Button>
        </div>
      </div>

      <div
        style={surfaceCardStyle}
      >
        <Table
          className="documentos-venta-table"
          columns={columns}
          dataSource={paginatedData}
          pagination={false}
          scroll={{ x: 1020 }}
          rowClassName={(record) => record.deleted ? 'deleted-row' : ''}
          onRow={(record) => ({
            style: record.deleted
                ? deletedRowStyle
                : {},
          })}
          style={{
            marginBottom: 16,
          }}
        />

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px'
        }}>
          <div style={{ color: '#666', fontSize: '14px' }}>
            Mostrando {visibleDocuments.length === 0 ? 0 : ((currentTablePage - 1) * pageSize) + 1} - {Math.min(currentTablePage * pageSize, visibleDocuments.length)} de {visibleDocuments.length} registros
          </div>

          <Pagination
            current={currentTablePage}
            pageSize={pageSize}
            total={visibleDocuments.length}
            onChange={(page) => setCurrentTablePage(page)}
            showSizeChanger={false}
          />
        </div>
      </div>

      <DeleteConfirmationModal
        open={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedDocumentoKey(null);
        }}
        onConfirm={handleConfirmDelete}
        itemName={selectedDocumento?.numero || ''}
        itemType="documento"
      />
    </>
  );
}
