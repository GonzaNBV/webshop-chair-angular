import { Injectable } from '@angular/core';
import { Producto } from '../interfaces/producto.interface';

export interface CarritoItem extends Producto {
  cantidad: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private carritoItems: CarritoItem[] = [];

  agregarAlCarrito(producto: Producto, cantidad: number): void {
    const itemExistente = this.carritoItems.find(item => item.id === producto.id);

    if (itemExistente) {
      itemExistente.cantidad += cantidad;
    } else {
      const nuevoItem: CarritoItem = { ...producto, cantidad: cantidad };
      this.carritoItems.push(nuevoItem);
    }
  }

  actualizarCantidad(productoId: number, nuevaCantidad: number): void {
    if (nuevaCantidad < 1) {
      this.eliminarDelCarrito(productoId);
      return;
    }
    const item = this.carritoItems.find(item => item.id === productoId);
    if (item) {
      item.cantidad = nuevaCantidad;
    }
  }

  eliminarDelCarrito(productoId: number): void {
    const index = this.carritoItems.findIndex(item => item.id === productoId);
    if (index > -1) {
      this.carritoItems.splice(index, 1);
    }
  }

  limpiar(): void {
    this.carritoItems = [];
  }

  obtenerItems(): CarritoItem[] {
    return this.carritoItems;
  }

  obtenerTotal(): number {
    return this.carritoItems.reduce((total, item) => total + item.precioActual * item.cantidad, 0);
  }
}