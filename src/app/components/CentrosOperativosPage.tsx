import { useEffect, useState } from 'react';
import { ArrowLeftOutlined, DeleteOutlined, EditOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Pagination, Space, Table, Tooltip, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { CentroOperativoModal, type CentroOperativoFormValues } from './CentroOperativoModal';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';
import { INITIAL_CENTROS_OPERATIVOS, type CentroOperativoData } from '../data/centrosOperativos';
import { deletedCellStyle, deletedRowStyle, primaryActionStyle, surfaceCardStyle } from '../utils/uiStyles';

interface CentrosOperativosPageProps {
  onBack?: () => void;
}

export function CentrosOperativosPage({ onBack }: CentrosOperativosPageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isViewMode, setIsViewMode] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCentro, setSelectedCentro] = useState<CentroOperativoData | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [data, setData] = useState<CentroOperativoData[]>(INITIAL_CENTROS_OPERATIVOS);

  useEffect(() => {
    if (currentPage > 1 && (currentPage - 1) * pageSize >= data.length) {
      setCurrentPage(1);
    }
  }, [currentPage, data.length, pageSize]);

  const columns: ColumnsType<CentroOperativoData> = [
    {
      title: 'Número',
      dataIndex: 'numero',
      key: 'numero',
      fixed: 'left',
      width: 120,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (value, record) => <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{value}</span>,
    },
    {
      title: 'Descripción',
      dataIndex: 'descripcion',
      key: 'descripcion',
      width: 260,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (value, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : '#0d7373', fontWeight: 500 }}>{value}</span>
      ),
    },
    {
      title: 'Ciudad',
      dataIndex: 'ciudad',
      key: 'ciudad',
      width: 160,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (value, record) => <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{value}</span>,
    },
    {
      title: 'Calle',
      dataIndex: 'calle',
      key: 'calle',
      width: 180,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (value, record) => <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{value}</span>,
    },
    {
      title: 'Número de dirección',
      dataIndex: 'numeroDireccion',
      key: 'numeroDireccion',
      width: 180,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (value, record) => <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{value}</span>,
    },
    {
      title: 'Código Postal',
      dataIndex: 'codigoPostal',
      key: 'codigoPostal',
      width: 150,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (value, record) => <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{value}</span>,
    },
    {
      title: 'Acciones',
      key: 'actions',
      fixed: 'right',
      width: 168,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Ver">
            <Button
              type="text"
              icon={<EyeOutlined style={{ fontSize: '16px', color: '#6b7280' }} />}
              onClick={() => {
                setSelectedCentro(record);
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
                if (record.deleted) {
                  return;
                }
                setSelectedCentro(record);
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
                if (record.deleted) {
                  return;
                }
                setSelectedCentro(record);
                setIsDeleteModalOpen(true);
              }}
              disabled={record.deleted}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const paginatedData = data.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditMode(false);
    setIsViewMode(false);
    setSelectedCentro(null);
  };

  const handleSave = (values: CentroOperativoFormValues) => {
    if (isEditMode && selectedCentro) {
      setData((currentData) =>
        currentData.map((item) => (item.key === selectedCentro.key ? { ...item, ...values } : item)),
      );
      message.success('Centro operativo actualizado correctamente');
    } else {
      setData((currentData) => [
        {
          key: String(Date.now()),
          ...values,
        },
        ...currentData,
      ]);
      message.success('Centro operativo creado correctamente');
    }

    setCurrentPage(1);
    handleCloseModal();
  };

  const handleDelete = () => {
    if (!selectedCentro) {
      return;
    }

    setData((currentData) =>
      currentData.map((item) => (item.key === selectedCentro.key ? { ...item, deleted: true } : item)),
    );
    message.success('Centro operativo eliminado correctamente');
    setIsDeleteModalOpen(false);
    setSelectedCentro(null);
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
            setSelectedCentro(null);
            setIsEditMode(false);
            setIsViewMode(false);
            setIsModalOpen(true);
          }}
          style={{ ...primaryActionStyle, height: '40px', borderRadius: '6px' }}
        >
          Nuevo centro operativo
        </Button>
      </div>

      <div
        style={surfaceCardStyle}
      >
        <Table
          columns={columns}
          dataSource={paginatedData}
          pagination={false}
          scroll={{ x: 1220 }}
          rowClassName={(record) => (record.deleted ? 'deleted-row' : '')}
          onRow={(record) => ({
            style: record.deleted
                ? deletedRowStyle
                : {},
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
            Mostrando {data.length === 0 ? 0 : (currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, data.length)} de {data.length} registros
          </div>

          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={data.length}
            showSizeChanger={false}
            onChange={(page) => setCurrentPage(page)}
          />
        </div>
      </div>

      <CentroOperativoModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        isEditMode={isEditMode}
        isViewMode={isViewMode}
        initialValues={
          selectedCentro
            ? {
                descripcion: selectedCentro.descripcion,
                numero: selectedCentro.numero,
                ciudad: selectedCentro.ciudad,
                calle: selectedCentro.calle,
                numeroDireccion: selectedCentro.numeroDireccion,
                piso: selectedCentro.piso,
                departamento: selectedCentro.departamento,
                codigoPostal: selectedCentro.codigoPostal,
              }
            : undefined
        }
        existingDescriptions={data.filter((item) => item.key !== selectedCentro?.key).map((item) => item.descripcion)}
        existingNumbers={data.filter((item) => item.key !== selectedCentro?.key).map((item) => item.numero)}
      />

      <DeleteConfirmationModal
        open={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedCentro(null);
        }}
        onConfirm={handleDelete}
        personName={selectedCentro?.descripcion || ''}
      />
    </div>
  );
}
