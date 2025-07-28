import { Injectable, signal, effect } from '@angular/core';
import { Producto } from '../interfaces/producto.interface';

export interface CarritoItem extends Producto {
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  carritoItems = signal<CarritoItem[]>([]);
  totalItems = signal<number>(0);

  constructor() {
    this.loadCartFromStorage();
    effect(() => {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('carrito', JSON.stringify(this.carritoItems()));
      }
      this.totalItems.set(
        this.carritoItems().reduce((total, item) => total + item.quantity, 0)
      );
    });
  }

  private loadCartFromStorage(): void {
    if (typeof localStorage !== 'undefined') {
      const carritoGuardado = localStorage.getItem('carrito');
      if (carritoGuardado) {
        this.carritoItems.set(JSON.parse(carritoGuardado));
      }
    }
  }

  agregarAlCarrito(producto: Producto, cantidad: number): void {
    const itemsActuales = this.carritoItems();
    const itemExistente = itemsActuales.find(item => item.id === producto.id);

    if (itemExistente) {
      itemExistente.quantity += cantidad;
      this.carritoItems.set([...itemsActuales]);
    } else {
      const nuevoItem: CarritoItem = { ...producto, quantity: cantidad };
      this.carritoItems.set([...itemsActuales, nuevoItem]);
    }
  }

  actualizarCantidad(productoId: number, nuevaCantidad: number): void {
    if (nuevaCantidad < 1) {
      this.eliminarDelCarrito(productoId);
      return;
    }
    this.carritoItems.update(items =>
      items.map(item =>
        item.id === productoId ? { ...item, quantity: nuevaCantidad } : item
      )
    );
  }

  eliminarDelCarrito(productoId: number): void {
    this.carritoItems.update(items => items.filter(item => item.id !== productoId));
  }

  limpiarCarrito(): void {
    this.carritoItems.set([]);
  }
}