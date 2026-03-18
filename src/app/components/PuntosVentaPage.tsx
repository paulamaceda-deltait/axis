import { useEffect, useState } from 'react';
import { Table, Button, Space, Pagination, Tooltip } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { PuntoVentaModal } from './PuntoVentaModal';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';
import { deletedCellStyle, deletedRowStyle, primaryActionStyle, surfaceCardStyle } from '../utils/uiStyles';

interface PuntoVentaData {
  key: string;
  nombre: string;
  numero: number;
  deleted?: boolean;
}

interface PuntosVentaPageProps {
  onConfigurationStatusChange?: (hasConfiguredPoints: boolean) => void;
  onBack?: () => void;
}

export function PuntosVentaPage({ onConfigurationStatusChange, onBack }: PuntosVentaPageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isViewMode, setIsViewMode] = useState(false);
  const [selectedPuntoVenta, setSelectedPuntoVenta] = useState<PuntoVentaData | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);

  const [data, setData] = useState<PuntoVentaData[]>([
    {
      key: '1',
      nombre: 'Facturación Central',
      numero: 1,
    },
    {
      key: '2',
      nombre: 'Facturación Secundaria',
      numero: 2,
      deleted: true,
    },
    {
      key: '3',
      nombre: 'Administración',
      numero: 3,
    },
  ]);

  const columns: ColumnsType<PuntoVentaData> = [
    {
      title: 'Número',
      dataIndex: 'numero',
      key: 'numero',
      fixed: 'left',
      width: 150,
      onCell: (record) => ({
        style: record.deleted ? deletedCellStyle : undefined,
      }),
      render: (value, record) => <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{value}</span>,
    },
    {
      title: 'Nombre',
      dataIndex: 'nombre',
      key: 'nombre',
      width: 300,
      onCell: (record) => ({
        style: record.deleted ? deletedCellStyle : undefined,
      }),
      render: (text, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : '#0d7373', fontWeight: 500 }}>{text}</span>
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
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Ver">
            <Button
              type="text"
              icon={<EyeOutlined style={{ fontSize: '16px', color: '#6b7280' }} />}
              onClick={() => {
                setSelectedPuntoVenta(record);
                setIsViewMode(true);
                setIsEditMode(false);
                setIsModalOpen(true);
              }}
            />
          </Tooltip>
          <Tooltip title={record.deleted ? 'Registro eliminado' : 'Editar'}>
            <Button
              type="text"
              icon={<EditOutlined style={{ fontSize: '16px', color: record.deleted ? '#d1d5db' : '#666' }} />}
              onClick={() => {
                if (record.deleted) return;
                setSelectedPuntoVenta(record);
                setIsViewMode(false);
                setIsEditMode(true);
                setIsModalOpen(true);
              }}
              disabled={record.deleted}
            />
          </Tooltip>
          <Tooltip title={record.deleted ? 'Registro eliminado' : 'Eliminar'}>
            <Button
              type="text"
              icon={<DeleteOutlined style={{ fontSize: '16px', color: record.deleted ? '#d1d5db' : '#666' }} />}
              onClick={() => {
                if (record.deleted) return;
                setSelectedPuntoVenta(record);
                setIsDeleteModalOpen(true);
              }}
              disabled={record.deleted}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const visiblePuntosVenta = data;

  useEffect(() => {
    onConfigurationStatusChange?.(data.some((item) => !item.deleted));
  }, [data, onConfigurationStatusChange]);

  const handleSavePuntoVenta = (values: { nombre: string; numero: number }) => {
    if (isEditMode && selectedPuntoVenta) {
      setData(
        data.map((item) =>
          item.key === selectedPuntoVenta.key ? { ...item, nombre: values.nombre, numero: values.numero } : item,
        ),
      );
    } else {
      const newPuntoVenta: PuntoVentaData = {
        key: String(data.length + 1),
        nombre: values.nombre,
        numero: values.numero,
      };
      setData([...data, newPuntoVenta]);
    }
    setIsModalOpen(false);
    setIsEditMode(false);
    setIsViewMode(false);
    setSelectedPuntoVenta(null);
  };

  const handleDeletePuntoVenta = () => {
    if (selectedPuntoVenta) {
      setData(data.map((item) => (item.key === selectedPuntoVenta.key ? { ...item, deleted: true } : item)));
      setSelectedPuntoVenta(null);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditMode(false);
    setIsViewMode(false);
    setSelectedPuntoVenta(null);
  };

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
            setIsEditMode(false);
            setIsViewMode(false);
            setSelectedPuntoVenta(null);
            setIsModalOpen(true);
          }}
          style={{
            ...primaryActionStyle,
            height: '40px',
            borderRadius: '6px',
          }}
        >
          Nuevo punto de venta
        </Button>
      </div>

      <div style={surfaceCardStyle}>
        <Table
          columns={columns}
          dataSource={visiblePuntosVenta}
          pagination={false}
          scroll={{ x: 640 }}
          rowClassName={(record) => (record.deleted ? 'deleted-row' : '')}
          onRow={(record) => ({
            style: record.deleted ? deletedRowStyle : {},
          })}
          style={{
            marginBottom: 16,
          }}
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
            Mostrando {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, visiblePuntosVenta.length)} de{' '}
            {visiblePuntosVenta.length} registros
          </div>

          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={visiblePuntosVenta.length}
            showSizeChanger={false}
            onChange={(page) => setCurrentPage(page)}
          />
        </div>
      </div>

      <PuntoVentaModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSavePuntoVenta}
        isEditMode={isEditMode}
        isViewMode={isViewMode}
        initialValues={
          selectedPuntoVenta
            ? {
                nombre: selectedPuntoVenta.nombre,
                numero: selectedPuntoVenta.numero,
              }
            : undefined
        }
      />

      <DeleteConfirmationModal
        open={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setIsViewMode(false);
          setSelectedPuntoVenta(null);
        }}
        onConfirm={handleDeletePuntoVenta}
        personName={selectedPuntoVenta?.nombre || ''}
      />
    </div>
  );
}
