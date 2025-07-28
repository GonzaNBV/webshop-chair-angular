import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ProductoService } from '../../../services/producto.service';
import { Producto } from '../../../interfaces/producto.interface';

@Component({
  selector: 'app-admin-listado-productos',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './admin-listado-productos.component.html',
  styleUrls: ['./admin-listado-productos.component.css']
})
export class AdminListadoProductosComponent implements OnInit {
  private productoService = inject(ProductoService);
  private router = inject(Router);

  productos: Producto[] = [];
  loading = true;
  error = '';

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.loading = true;
    this.productoService.obtenerProductos().subscribe({
      next: (data) => {
        this.productos = data;
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Error loading products.';
        this.loading = false;
      }
    });
  }

  editarProducto(id: number): void {
    this.router.navigate(['/admin/editar-producto', id]);
  }

  eliminarProducto(id: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productoService.eliminarProducto(id).subscribe({
        next: () => {
          this.productos = this.productos.filter(p => p.id !== id);
        },
        error: (err: any) => {
          alert('There was an error deleting the product.');
        }
      });
    }
  }
}
