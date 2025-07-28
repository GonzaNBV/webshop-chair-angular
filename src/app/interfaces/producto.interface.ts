export interface Producto {
  id: number;
  titulo: string;
  categoria: string;
  miniDescripcion: string;
  precioActual: number;
  precioAnterior: number;
  descripcionCompleta: string;
  caracteristicas: string[];
  medidas: { [key: string]: string };
  imagenPublica: string;
  imagenes: string[];
  coloresDisponibles?: string[];
}