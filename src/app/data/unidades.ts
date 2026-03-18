export interface UnidadData {
  key: string;
  descripcion: string;
  patente: string;
  marca: string;
  modelo: string;
  anioModelo: number;
  tipoUnidad: string;
  categoriaUnidad: string;
  motorizada: boolean;
  subcontratada: boolean;
  deleted?: boolean;
}

export const INITIAL_UNIDADES: UnidadData[] = [
  { key: '1', descripcion: 'Camión frigorífico principal', patente: 'AB123CD', marca: 'Scania', modelo: 'R450', anioModelo: 2021, tipoUnidad: 'Chasis', categoriaUnidad: 'Térmico refrigerado', motorizada: true, subcontratada: false },
  { key: '2', descripcion: 'Semi remolque cerealero 1', patente: 'EF456GH', marca: 'Mercedes Benz', modelo: 'Actros 2546', anioModelo: 2020, tipoUnidad: 'Semi', categoriaUnidad: 'Tolva cerealera', motorizada: true, subcontratada: false },
  { key: '3', descripcion: 'Balancín refrigerado', patente: 'IJ789KL', marca: 'Ford', modelo: 'Cargo 1723', anioModelo: 2019, tipoUnidad: 'Balancín', categoriaUnidad: 'Térmico refrigerado', motorizada: true, subcontratada: false },
  { key: '4', descripcion: 'Tanque combustible', patente: 'MN012OP', marca: 'Scania', modelo: 'P320', anioModelo: 2022, tipoUnidad: 'Chasis', categoriaUnidad: 'Tanque', motorizada: true, subcontratada: false },
  { key: '5', descripcion: 'Jaula ganadera tercerizada', patente: 'QR345ST', marca: 'Ford', modelo: 'Cargo 1722', anioModelo: 2018, tipoUnidad: 'Carretón', categoriaUnidad: 'Jaula ganadera', motorizada: false, subcontratada: true, deleted: true },
  { key: '6', descripcion: 'Remolque cerealero 2', patente: 'UV678WX', marca: 'Mercedes Benz', modelo: 'Axor 2544', anioModelo: 2020, tipoUnidad: 'Remolque', categoriaUnidad: 'Tolva cerealera', motorizada: false, subcontratada: false },
  { key: '7', descripcion: 'Batea minera', patente: 'YZ901AB', marca: 'Scania', modelo: 'G440', anioModelo: 2021, tipoUnidad: 'Semi', categoriaUnidad: 'Batea minera', motorizada: true, subcontratada: false },
  { key: '8', descripcion: 'Camión atmosférico', patente: 'CD234EF', marca: 'Fiat', modelo: 'Tector 170', anioModelo: 2019, tipoUnidad: 'Chasis', categoriaUnidad: 'Atmosférico', motorizada: true, subcontratada: false },
  { key: '9', descripcion: 'Semi refrigerado tercerizado', patente: 'GH567IJ', marca: 'Mercedes Benz', modelo: 'Atego 1726', anioModelo: 2022, tipoUnidad: 'Semi', categoriaUnidad: 'Térmico refrigerado', motorizada: true, subcontratada: true, deleted: true },
  { key: '10', descripcion: 'Carretón ganadero', patente: 'KL890MN', marca: 'Ford', modelo: 'Cargo 2429', anioModelo: 2020, tipoUnidad: 'Carretón', categoriaUnidad: 'Jaula ganadera', motorizada: false, subcontratada: false },
];

export const UNIDAD_MARCAS = [
  { value: 'all', label: 'Todas' },
  { value: 'Ford', label: 'Ford' },
  { value: 'Scania', label: 'Scania' },
  { value: 'Mercedes Benz', label: 'Mercedes Benz' },
  { value: 'Fiat', label: 'Fiat' },
];

export const UNIDAD_TIPOS = [
  { value: 'all', label: 'Todos' },
  { value: 'Chasis', label: 'Chasis' },
  { value: 'Semi', label: 'Semi' },
  { value: 'Balancín', label: 'Balancín' },
  { value: 'Carretón', label: 'Carretón' },
  { value: 'Remolque', label: 'Remolque' },
];

export const UNIDAD_MOTORIZADA_OPTIONS = [
  { value: 'all', label: 'Todas' },
  { value: 'motorizada', label: 'Sí' },
  { value: 'no-motorizada', label: 'No' },
];

export const normalizeSearchValue = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
