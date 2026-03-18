import { useEffect, useMemo, useState } from 'react';
import { Table, Input, Select, Button, Tag, Space, Pagination, Tooltip, message, Modal, Descriptions } from 'antd';
import { SearchOutlined, EyeOutlined, EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import {
  INITIAL_UNIDADES,
  UNIDAD_MARCAS,
  UNIDAD_MOTORIZADA_OPTIONS,
  UNIDAD_TIPOS,
  normalizeSearchValue,
  type UnidadData,
} from '../data/unidades';
import { deletedRowStyle, primaryActionStyle, surfaceCardStyle } from '../utils/uiStyles';
import { UnidadModal } from './UnidadModal';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';

export function UnidadesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedUnidadKey, setSelectedUnidadKey] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [marcaFilter, setMarcaFilter] = useState('all');
  const [tipoFilter, setTipoFilter] = useState('all');
  const [motorizadaFilter, setMotorizadaFilter] = useState('all');
  const [currentTablePage, setCurrentTablePage] = useState(1);
  const [pageSize] = useState(10);
  const [data, setData] = useState<UnidadData[]>(INITIAL_UNIDADES);

  const handleApplyFilters = () => {
    setCurrentTablePage(1);
  };

  const handleClearFilters = () => {
    setSearchText('');
    setMarcaFilter('all');
    setTipoFilter('all');
    setMotorizadaFilter('all');
    setCurrentTablePage(1);
  };

  useEffect(() => {
    setCurrentTablePage(1);
  }, [marcaFilter, motorizadaFilter, searchText, tipoFilter]);

  const handleDeleteUnidad = () => {
    if (!selectedUnidadKey) {
      return;
    }

    setData((currentData) =>
      currentData.map((unidad) =>
        unidad.key === selectedUnidadKey ? { ...unidad, deleted: true } : unidad,
      ),
    );
    setSelectedUnidadKey(null);
    message.success('Unidad eliminada correctamente');
  };

  const handleSaveUnidad = (values: Partial<UnidadData>) => {
    if (isEditMode && selectedUnidadKey) {
      setData((currentData) =>
        currentData.map((unidad) =>
          unidad.key === selectedUnidadKey ? { ...unidad, ...values } : unidad,
        ),
      );
      message.success('Unidad actualizada correctamente');
    } else {
      const newUnidad: UnidadData = {
        key: Date.now().toString(),
        descripcion: '',
        patente: '',
        marca: '',
        modelo: '',
        anioModelo: new Date().getFullYear(),
        tipoUnidad: '',
        categoriaUnidad: '',
        motorizada: false,
        subcontratada: false,
        ...values,
      };
      setData((currentData) => [...currentData, newUnidad]);
      message.success('Unidad creada correctamente');
    }

    setIsModalOpen(false);
    setIsEditMode(false);
    setSelectedUnidadKey(null);
  };

  const columns: ColumnsType<UnidadData> = [
    {
      title: 'Descripción',
      dataIndex: 'descripcion',
      key: 'descripcion',
      width: 250,
      fixed: 'left',
      render: (text: string, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : '#0d7373', fontWeight: 500 }}>{text}</span>
      ),
    },
    {
      title: 'Patente',
      dataIndex: 'patente',
      key: 'patente',
      width: 130,
      render: (text: string, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{text}</span>
      ),
    },
    {
      title: 'Marca',
      dataIndex: 'marca',
      key: 'marca',
      width: 150,
      render: (text: string, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{text}</span>
      ),
    },
    {
      title: 'Modelo',
      dataIndex: 'modelo',
      key: 'modelo',
      width: 180,
      render: (text: string, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{text}</span>
      ),
    },
    {
      title: 'Año del modelo',
      dataIndex: 'anioModelo',
      key: 'anioModelo',
      width: 140,
      render: (text: number, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{text}</span>
      ),
    },
    {
      title: 'Tipo de unidad',
      dataIndex: 'tipoUnidad',
      key: 'tipoUnidad',
      width: 150,
      render: (text: string, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{text}</span>
      ),
    },
    {
      title: 'Categoría de unidad',
      dataIndex: 'categoriaUnidad',
      key: 'categoriaUnidad',
      width: 200,
      render: (text: string, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{text}</span>
      ),
    },
    {
      title: 'Unidad motorizada',
      dataIndex: 'motorizada',
      key: 'motorizada',
      width: 160,
      render: (motorizada: boolean, record) => (
        <Tag
          style={{
            backgroundColor: record.deleted ? '#f3f4f6' : motorizada ? '#d4f4dd' : '#e8e8e8',
            color: record.deleted ? '#6b7280' : motorizada ? '#0d5959' : '#666',
            border: 'none',
            borderRadius: '12px',
            padding: '2px 10px',
            fontSize: '12px',
          }}
        >
          {motorizada ? 'Sí' : 'No'}
        </Tag>
      ),
    },
    {
      title: 'Unidad subcontratada',
      dataIndex: 'subcontratada',
      key: 'subcontratada',
      width: 180,
      render: (subcontratada: boolean, record) => (
        <Tag
          style={{
            backgroundColor: record.deleted ? '#f3f4f6' : subcontratada ? '#e8e8e8' : '#d4f4dd',
            color: record.deleted ? '#6b7280' : subcontratada ? '#666' : '#0d5959',
            border: 'none',
            borderRadius: '12px',
            padding: '2px 10px',
            fontSize: '12px',
          }}
        >
          {subcontratada ? 'Sí' : 'No'}
        </Tag>
      ),
    },
    {
      title: 'Acciones',
      key: 'actions',
      fixed: 'right',
      width: 168,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Ver">
            <Button
              type="text"
              icon={<EyeOutlined style={{ fontSize: '16px', color: '#2563eb' }} />}
              onClick={() => {
                setSelectedUnidadKey(record.key);
                setIsDetailModalOpen(true);
              }}
            />
          </Tooltip>
          <Tooltip title={record.deleted ? 'Registro eliminado' : 'Editar'}>
            <Button
              type="text"
              icon={<EditOutlined style={{ fontSize: '16px', color: record.deleted ? '#d1d5db' : '#0d5959' }} />}
              onClick={() => {
                if (record.deleted) {
                  return;
                }
                setSelectedUnidadKey(record.key);
                setIsEditMode(true);
                setIsModalOpen(true);
              }}
              disabled={record.deleted}
            />
          </Tooltip>
          <Tooltip title={record.deleted ? 'Registro eliminado' : 'Eliminar'}>
            <Button
              type="text"
              icon={<DeleteOutlined style={{ fontSize: '16px', color: record.deleted ? '#d1d5db' : '#ef4444' }} />}
              onClick={() => {
                if (record.deleted) {
                  return;
                }
                setSelectedUnidadKey(record.key);
                setIsDeleteModalOpen(true);
              }}
              disabled={record.deleted}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const visibleColumns = columns.filter((column) =>
    ['descripcion', 'marca', 'modelo', 'tipoUnidad', 'categoriaUnidad', 'actions'].includes(String(column.key)),
  );

  const visibleUnidades = useMemo(() => {
    const normalizedSearchText = normalizeSearchValue(searchText);

    return data.filter((unidad) => {
      const matchesSearch =
        normalizedSearchText === '' ||
        normalizeSearchValue(unidad.descripcion).includes(normalizedSearchText) ||
        normalizeSearchValue(unidad.patente).includes(normalizedSearchText) ||
        normalizeSearchValue(unidad.modelo).includes(normalizedSearchText);

      const matchesMarca = marcaFilter === 'all' || unidad.marca === marcaFilter;
      const matchesTipo = tipoFilter === 'all' || unidad.tipoUnidad === tipoFilter;
      const matchesMotorizada =
        motorizadaFilter === 'all' ||
        unidad.motorizada === (motorizadaFilter === 'motorizada');

      return matchesSearch && matchesMarca && matchesTipo && matchesMotorizada;
    });
  }, [data, marcaFilter, motorizadaFilter, searchText, tipoFilter]);

  const selectedUnidad = selectedUnidadKey ? data.find((unidad) => unidad.key === selectedUnidadKey) : undefined;

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'end', alignItems: 'center', marginBottom: '16px' }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setIsEditMode(false);
            setSelectedUnidadKey(null);
            setIsModalOpen(true);
          }}
          style={{ ...primaryActionStyle, height: '40px', borderRadius: '6px' }}
        >
          Nueva unidad
        </Button>
      </div>

      <div
        style={{ ...surfaceCardStyle, padding: '24px', marginBottom: '16px' }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(280px, 1.5fr) repeat(3, minmax(180px, 1fr)) auto auto',
            gap: '16px',
            alignItems: 'end',
          }}
        >
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Buscar</label>
            <Input
              prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
              placeholder="Descripción, patente o modelo"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              size="large"
              style={{ width: '100%', borderRadius: '6px' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Marca</label>
            <Select value={marcaFilter} onChange={setMarcaFilter} size="large" style={{ width: '100%' }} options={UNIDAD_MARCAS} />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Tipo de unidad</label>
            <Select value={tipoFilter} onChange={setTipoFilter} size="large" style={{ width: '100%' }} options={UNIDAD_TIPOS} />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Motorizada</label>
            <Select
              value={motorizadaFilter}
              onChange={setMotorizadaFilter}
              size="large"
              style={{ width: '100%' }}
              options={UNIDAD_MOTORIZADA_OPTIONS}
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
            style={{ borderColor: '#d1d5db', color: '#6b7280' }}
          >
            Limpiar
          </Button>
        </div>
      </div>

      <div
        style={surfaceCardStyle}
      >
        <Table
          className="unidades-table"
          columns={visibleColumns}
          dataSource={visibleUnidades.slice((currentTablePage - 1) * pageSize, currentTablePage * pageSize)}
          pagination={false}
          rowClassName={(record) => (record.deleted ? 'deleted-row' : '')}
          onRow={(record) => ({
            style: record.deleted
                ? deletedRowStyle
                : {},
          })}
          style={{ marginBottom: 16 }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px' }}>
          <div style={{ color: '#666', fontSize: '14px' }}>
            Mostrando {visibleUnidades.length === 0 ? 0 : (currentTablePage - 1) * pageSize + 1} -{' '}
            {Math.min(currentTablePage * pageSize, visibleUnidades.length)} de {visibleUnidades.length} registros
          </div>

          <Pagination
            current={currentTablePage}
            pageSize={pageSize}
            total={visibleUnidades.length}
            showSizeChanger={false}
            onChange={(page) => setCurrentTablePage(page)}
          />
        </div>
      </div>

      <UnidadModal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setIsEditMode(false);
          setSelectedUnidadKey(null);
        }}
        onSave={handleSaveUnidad}
        isEditMode={isEditMode}
        initialData={selectedUnidad}
        existingDescripciones={data.filter((unidad) => unidad.key !== selectedUnidadKey).map((unidad) => unidad.descripcion)}
        existingPatentes={data.filter((unidad) => unidad.key !== selectedUnidadKey).map((unidad) => unidad.patente)}
      />

      <DeleteConfirmationModal
        open={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedUnidadKey(null);
        }}
        onConfirm={handleDeleteUnidad}
        title="Eliminar unidad"
        message="¿Está seguro que desea eliminar esta unidad? Esta acción no se puede deshacer."
      />

      {selectedUnidad && (
        <Modal
          open={isDetailModalOpen}
          onCancel={() => {
            setIsDetailModalOpen(false);
            setSelectedUnidadKey(null);
          }}
          footer={null}
          width={820}
          title="Detalle de unidad"
        >
          <Descriptions column={2} bordered size="middle">
            <Descriptions.Item label="Descripción">{selectedUnidad.descripcion}</Descriptions.Item>
            <Descriptions.Item label="Patente">{selectedUnidad.patente}</Descriptions.Item>
            <Descriptions.Item label="Marca">{selectedUnidad.marca}</Descriptions.Item>
            <Descriptions.Item label="Modelo">{selectedUnidad.modelo}</Descriptions.Item>
            <Descriptions.Item label="Año del modelo">{selectedUnidad.anioModelo}</Descriptions.Item>
            <Descriptions.Item label="Tipo de unidad">{selectedUnidad.tipoUnidad}</Descriptions.Item>
            <Descriptions.Item label="Categoría de unidad">{selectedUnidad.categoriaUnidad}</Descriptions.Item>
            <Descriptions.Item label="Unidad motorizada">
              <Tag color={selectedUnidad.motorizada ? 'green' : 'default'}>
                {selectedUnidad.motorizada ? 'Sí' : 'No'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Unidad subcontratada">
              <Tag color={selectedUnidad.subcontratada ? 'default' : 'green'}>
                {selectedUnidad.subcontratada ? 'Sí' : 'No'}
              </Tag>
            </Descriptions.Item>
          </Descriptions>
        </Modal>
      )}
    </>
  );
}
