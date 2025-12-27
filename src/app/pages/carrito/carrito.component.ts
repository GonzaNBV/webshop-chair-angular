import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent {
  constructor(private carritoService: CarritoService) {}

  obtenerItems() {
    return this.carritoService.obtenerItems();
  }

  obtenerTotal() {
    return this.carritoService.obtenerTotal();
  }

  eliminarProducto(id: number): void {
    this.carritoService.eliminarDelCarrito(id);
  }

  limpiarCarrito(): void {
    if (confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
      this.carritoService.limpiar();
    }
  }
}
