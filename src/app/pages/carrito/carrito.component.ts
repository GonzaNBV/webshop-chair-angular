import { Component, computed, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent {
  carritoService = inject(CarritoService);
  private router = inject(Router);

  totalCarrito = computed(() => 
    this.carritoService.carritoItems().reduce((acc, item) => acc + (item.precioActual * item.quantity), 0)
  );

  actualizarCantidad(id: number, nuevaCantidad: number): void {
    this.carritoService.actualizarCantidad(id, nuevaCantidad);
  }

  eliminarItem(id: number): void {
    this.carritoService.eliminarDelCarrito(id);
  }

  limpiarCarrito(): void {
    if (confirm('Are you sure you want to empty the cart?')) {
      this.carritoService.limpiarCarrito();
    }
  }

  irAlCheckout(): void {
    this.router.navigate(['/checkout']);
  }
}
