import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, KeyValuePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../interfaces/producto.interface';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, KeyValuePipe],
  templateUrl: './detalle-producto.component.html',
  styleUrls: ['./detalle-producto.component.css']
})
export class DetalleProductoComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productoService = inject(ProductoService);
  private carritoService = inject(CarritoService);

  producto: Producto | undefined;
  loading = true;
  error = '';
  cantidad = 1;
  colorSeleccionado: string | null = null;
  agregadoAlCarrito = false;

  ngOnInit(): void {
    const productoIdStr = this.route.snapshot.paramMap.get('id');
    if (productoIdStr) {
      const productoId = parseInt(productoIdStr, 10);
      this.loading = true;
      this.productoService.obtenerProductoPorId(productoId).subscribe({
        next: (data) => {
          if (data) {
            this.producto = data;
            if (data.coloresDisponibles && data.coloresDisponibles.length > 0) {
              this.colorSeleccionado = data.coloresDisponibles[0];
            }
          } else {
            this.error = 'Product not found.';
          }
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Error loading product.';
          this.loading = false;
        }
      });
    }
  }

  cambiarCantidad(valor: number): void {
    this.cantidad = Math.max(1, this.cantidad + valor);
  }

  seleccionarColor(color: string): void {
    this.colorSeleccionado = color;
  }

  agregarAlCarrito(): void {
    if (this.producto) {
      const productoParaCarrito = { ...this.producto, precioActual: this.producto.precioActual };
      this.carritoService.agregarAlCarrito(productoParaCarrito, this.cantidad);
      this.agregadoAlCarrito = true;
      setTimeout(() => { this.agregadoAlCarrito = false; }, 2000);
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
