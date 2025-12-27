import { Injectable } from '@angular/core';
import { Producto } from '../interfaces/producto.interface';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private productos: Producto[] = [];

  constructor() {
    this.cargarProductos();
  }

  private cargarProductos(): void {
    // Simulación con datos locales
    this.productos = [
      {
        id: 1,
        titulo: 'Silla Oslo',
        categoria: 'premium',
        miniDescripcion: 'Diseño escandinavo minimalista',
        precioActual: 450,
        precioAnterior: 600,
        descripcionCompleta: 'Silla de madera natural con respaldo ergonómico.',
        caracteristicas: ['Madera natural', 'Ergonómica', 'Sostenible'],
        medidas: { alto: '85cm', ancho: '60cm', profundo: '65cm' },
        imagenPublica: '/assets/imagenes/sillas/sillas/oslo/publico-oslo.png',
        imagenes: [
          '/assets/imagenes/sillas/sillas/oslo/0-oslo.png',
          '/assets/imagenes/sillas/sillas/oslo/1-oslo.png'
        ]
      },
      {
        id: 2,
        titulo: 'Silla Mussi',
        categoria: 'tapizadas',
        miniDescripcion: 'Confort tapizado premium',
        precioActual: 550,
        precioAnterior: 750,
        descripcionCompleta: 'Silla tapizada con espuma de alta densidad.',
        caracteristicas: ['Tapizada', 'Cómoda', 'Moderna'],
        medidas: { alto: '90cm', ancho: '65cm', profundo: '70cm' },
        imagenPublica: '/assets/imagenes/sillas/sillas/mussi/publico-mussi.png',
        imagenes: [
          '/assets/imagenes/sillas/sillas/mussi/0-mussi.png',
          '/assets/imagenes/sillas/sillas/mussi/1-mussi.png'
        ]
      },
      {
        id: 3,
        titulo: 'Silla Eames',
        categoria: 'diseño',
        miniDescripcion: 'Icono del diseño moderno',
        precioActual: 650,
        precioAnterior: 900,
        descripcionCompleta: 'Réplica de la famosa silla Eames con estructura de acero.',
        caracteristicas: ['Acero', 'Diseño clásico', 'Icónica'],
        medidas: { alto: '82cm', ancho: '62cm', profundo: '68cm' },
        imagenPublica: '/assets/imagenes/sillas/sillas/eames-capitone/publico-eames.png',
        imagenes: [
          '/assets/imagenes/sillas/sillas/eames-capitone/0-eames.png',
          '/assets/imagenes/sillas/sillas/eames-capitone/1-eames.png'
        ]
      },
      {
        id: 4,
        titulo: 'Silla Río',
        categoria: 'versátiles',
        miniDescripcion: 'Versátil y resistente',
        precioActual: 380,
        precioAnterior: 520,
        descripcionCompleta: 'Silla multiusos de polipropileno resistente.',
        caracteristicas: ['Polipropileno', 'Liviana', 'Resistente'],
        medidas: { alto: '80cm', ancho: '58cm', profundo: '62cm' },
        imagenPublica: '/assets/imagenes/sillas/sillas/rio/publico-rio.png',
        imagenes: [
          '/assets/imagenes/sillas/sillas/rio/0-rio.png',
          '/assets/imagenes/sillas/sillas/rio/1-rio.png'
        ]
      }
    ];
  }

  getProductos(): Producto[] {
    return this.productos;
  }

  addProducto(producto: Omit<Producto, 'id'>): void {
    const nuevoProducto: Producto = {
      id: Math.max(...this.productos.map(p => p.id), 0) + 1,
      ...producto
    };
    this.productos.push(nuevoProducto);
  }

  deleteProducto(id: number): void {
    const index = this.productos.findIndex(p => p.id === id);
    if (index > -1) {
      this.productos.splice(index, 1);
    }
  }
}
