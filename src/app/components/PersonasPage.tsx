import { useMemo, useState } from 'react';
import { Table, Input, Select, Button, Tag, Space, Pagination, Tooltip } from 'antd';
import { EyeOutlined, EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { PersonDetailModal } from './PersonDetailModal';
import { EditPersonModal } from './EditPersonModal';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';
import { INITIAL_PERSON_DATA, INITIAL_PERSON_DETAILS, type PersonData, type PersonDetailData } from '../data/personas';
import { deletedCellStyle, deletedRowStyle, primaryActionStyle, surfaceCardStyle } from '../utils/uiStyles';
import {
  buildFallbackPersonDetail,
  buildPersonDetailFromForm,
  buildPersonRowFromForm,
  getRoleColor,
  getRoleTextColor,
} from '../data/personasHelpers';

export function PersonasPage() {
  const [data, setData] = useState<PersonData[]>(INITIAL_PERSON_DATA);
  const [personDetails, setPersonDetails] = useState<Record<string, PersonDetailData>>(INITIAL_PERSON_DETAILS);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedPersonKey, setSelectedPersonKey] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [personTypeFilter, setPersonTypeFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [currentTablePage, setCurrentTablePage] = useState(1);
  const [pageSize] = useState(10);

  const filteredData = useMemo(() => {
    let filtered = [...data];

    if (searchText.trim() !== '') {
      const searchLower = searchText.toLowerCase();
      filtered = filtered.filter(
        (person) =>
          person.name.toLowerCase().includes(searchLower) ||
          person.docNumber.toLowerCase().includes(searchLower),
      );
    }

    if (personTypeFilter !== 'all') {
      const typeMap: Record<string, string> = {
        natural: 'Física',
        legal: 'Jurídica',
      };
      filtered = filtered.filter((person) => person.personType === typeMap[personTypeFilter]);
    }

    if (roleFilter !== 'all') {
      const roleMap: Record<string, string> = {
        client: 'Cliente',
        supplier: 'Proveedor',
        commercial: 'Operador comercial',
        service: 'Operador servicio',
      };
      filtered = filtered.filter((person) => person.roles.includes(roleMap[roleFilter]));
    }

    return filtered;
  }, [data, personTypeFilter, roleFilter, searchText]);

  const paginatedData = useMemo(() => {
    const start = (currentTablePage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [currentTablePage, filteredData, pageSize]);

  const selectedPerson = selectedPersonKey ? data.find((person) => person.key === selectedPersonKey) ?? null : null;
  const selectedPersonDetail = selectedPersonKey
    ? personDetails[selectedPersonKey] ?? (selectedPerson ? buildFallbackPersonDetail(selectedPerson) : null)
    : null;

  const handleClearFilters = () => {
    setSearchText('');
    setPersonTypeFilter('all');
    setRoleFilter('all');
    setCurrentTablePage(1);
  };

  const handleDeletePerson = () => {
    if (!selectedPersonKey) return;

    setData((current) =>
      current.map((person) => (person.key === selectedPersonKey ? { ...person, deleted: true } : person)),
    );
    setIsDeleteModalOpen(false);
    setSelectedPersonKey(null);
  };

  const columns: ColumnsType<PersonData> = [
    {
      title: 'Nombre / Razón social',
      dataIndex: 'name',
      key: 'name',
      fixed: 'left',
      width: 220,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (text, record) => (
        <span style={{ color: record.deleted ? '#6b7280' : '#0d7373', fontWeight: 500 }}>{text}</span>
      ),
    },
    {
      title: 'Tipo',
      dataIndex: 'personType',
      key: 'personType',
      width: 150,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (text, record) => <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{text}</span>,
    },
    {
      title: 'Tipo de doc',
      dataIndex: 'docType',
      key: 'docType',
      width: 120,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (text, record) => <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{text}</span>,
    },
    {
      title: 'Documento',
      dataIndex: 'docNumber',
      key: 'docNumber',
      width: 150,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (text, record) => <span style={{ color: record.deleted ? '#6b7280' : undefined }}>{text}</span>,
    },
    {
      title: 'Roles',
      key: 'roles',
      dataIndex: 'roles',
      width: 280,
      onCell: (record) => ({ style: record.deleted ? deletedCellStyle : undefined }),
      render: (roles: string[], record) => (
        <Space size={[6, 6]} wrap>
          {roles.map((role) => (
            <Tag
              key={role}
              style={{
                backgroundColor: record.deleted ? '#f3f4f6' : getRoleColor(role),
                color: record.deleted ? '#6b7280' : getRoleTextColor(role),
                border: 'none',
                borderRadius: '16px',
                padding: '4px 12px',
                fontSize: '12px',
                fontWeight: 500,
              }}
            >
              {role}
            </Tag>
          ))}
        </Space>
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
          <Tooltip title="Ver">
            <Button
              type="text"
              icon={<EyeOutlined style={{ fontSize: '16px', color: '#2563eb' }} />}
              onClick={() => {
                setSelectedPersonKey(record.key);
                setIsDetailModalOpen(true);
              }}
            />
          </Tooltip>
          <Tooltip title={record.deleted ? 'Registro eliminado' : 'Editar'}>
            <Button
              type="text"
              icon={<EditOutlined style={{ fontSize: '16px', color: record.deleted ? '#d1d5db' : '#0d5959' }} />}
              onClick={() => {
                if (record.deleted) return;
                setSelectedPersonKey(record.key);
                setIsEditModalOpen(true);
              }}
              disabled={record.deleted}
            />
          </Tooltip>
          <Tooltip title={record.deleted ? 'Registro eliminado' : 'Eliminar'}>
            <Button
              type="text"
              icon={<DeleteOutlined style={{ fontSize: '16px', color: record.deleted ? '#d1d5db' : '#ef4444' }} />}
              onClick={() => {
                if (record.deleted) return;
                setSelectedPersonKey(record.key);
                setIsDeleteModalOpen(true);
              }}
              disabled={record.deleted}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'end', alignItems: 'center', marginBottom: '16px' }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setSelectedPersonKey(null);
            setIsEditModalOpen(true);
          }}
          style={{
            ...primaryActionStyle,
            height: '40px',
            borderRadius: '6px',
          }}
        >
          Nueva persona
        </Button>
      </div>

      <div
        style={{
          ...surfaceCardStyle,
          padding: '24px',
          marginBottom: '16px',
        }}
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
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Buscar</label>
            <Input
              placeholder="Nombre o documento"
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setCurrentTablePage(1);
              }}
              size="large"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Tipo de persona</label>
            <Select
              value={personTypeFilter}
              onChange={(value) => {
                setPersonTypeFilter(value);
                setCurrentTablePage(1);
              }}
              size="large"
              style={{ width: '100%' }}
              options={[
                { value: 'all', label: 'Todos' },
                { value: 'natural', label: 'Física' },
                { value: 'legal', label: 'Jurídica' },
              ]}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Rol</label>
            <Select
              value={roleFilter}
              onChange={(value) => {
                setRoleFilter(value);
                setCurrentTablePage(1);
              }}
              size="large"
              style={{ width: '100%' }}
              options={[
                { value: 'all', label: 'Todos' },
                { value: 'client', label: 'Cliente' },
                { value: 'supplier', label: 'Proveedor' },
                { value: 'commercial', label: 'Operador comercial' },
                { value: 'service', label: 'Operador servicio' },
              ]}
            />
          </div>
          <Button type="primary" size="large" style={primaryActionStyle}>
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

      <div style={surfaceCardStyle}>
        <Table
          className="personas-table"
          columns={columns}
          dataSource={paginatedData}
          pagination={false}
          scroll={{ x: 1030 }}
          rowClassName={(record) => (record.deleted ? 'deleted-row' : '')}
          onRow={(record) => ({
            style: record.deleted ? deletedRowStyle : {},
          })}
          style={{ marginBottom: 16 }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px' }}>
          <div style={{ color: '#666', fontSize: '14px' }}>
            Mostrando {filteredData.length === 0 ? 0 : (currentTablePage - 1) * pageSize + 1} -{' '}
            {Math.min(currentTablePage * pageSize, filteredData.length)} de {filteredData.length} registros
          </div>
          <Pagination
            current={currentTablePage}
            pageSize={pageSize}
            total={filteredData.length}
            showSizeChanger={false}
            onChange={(page) => setCurrentTablePage(page)}
          />
        </div>
      </div>

      <PersonDetailModal
        open={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedPersonKey(null);
        }}
        personData={selectedPersonDetail}
        onEdit={() => {
          setIsDetailModalOpen(false);
          setIsEditModalOpen(true);
        }}
      />

      <EditPersonModal
        open={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedPersonKey(null);
        }}
        personData={selectedPersonDetail}
        onSave={(values) => {
          if (selectedPersonKey) {
            setData((current) =>
              current.map((person) =>
                person.key === selectedPersonKey ? buildPersonRowFromForm(values, person.key, person.deleted) : person,
              ),
            );
            setPersonDetails((current) => ({
              ...current,
              [selectedPersonKey]: buildPersonDetailFromForm(values),
            }));
          } else {
            const newKey = Date.now().toString();
            setData((current) => [buildPersonRowFromForm(values, newKey), ...current]);
            setPersonDetails((current) => ({
              ...current,
              [newKey]: buildPersonDetailFromForm(values),
            }));
            setCurrentTablePage(1);
          }

          setIsEditModalOpen(false);
          setSelectedPersonKey(null);
        }}
      />

      <DeleteConfirmationModal
        open={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedPersonKey(null);
        }}
        onConfirm={handleDeletePerson}
        personName={selectedPerson?.name ?? ''}
      />
    </>
  );
}
