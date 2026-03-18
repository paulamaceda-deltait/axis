import type { CentroOperativoFormValues } from '../components/CentroOperativoModal';

export interface CentroOperativoData extends CentroOperativoFormValues {
  key: string;
  deleted?: boolean;
}

export const INITIAL_CENTROS_OPERATIVOS: CentroOperativoData[] = [
  {
    key: '1',
    descripcion: 'Centro operativo Córdoba',
    numero: 1,
    ciudad: 'Córdoba',
    calle: 'Av. Colón',
    numeroDireccion: '1250',
    piso: '2',
    departamento: 'B',
    codigoPostal: '5000',
  },
  {
    key: '2',
    descripcion: 'Centro operativo Rosario',
    numero: 2,
    ciudad: 'Rosario',
    calle: 'San Martín',
    numeroDireccion: '980',
    codigoPostal: '2000',
    deleted: true,
  },
  {
    key: '3',
    descripcion: 'Centro operativo Mendoza',
    numero: 3,
    ciudad: 'Mendoza',
    calle: 'Belgrano',
    numeroDireccion: '430',
    piso: '1',
    departamento: '4',
    codigoPostal: '5500',
  },
];
