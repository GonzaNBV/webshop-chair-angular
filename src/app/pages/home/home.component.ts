import { Component, OnInit, inject, computed, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../interfaces/producto.interface';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  private productoService = inject(ProductoService);

  todosLosProductos: Producto[] = [];
  loading = true;
  error = '';

  categoriaActiva = signal<string>('premium');

  imagenesPublicidad = [
    '/assets/imagenes/commercial/publicity-uno.png',
    '/assets/imagenes/commercial/publicity-dos.png',
    '/assets/imagenes/commercial/publicity-tres.png'
  ];
  publicidadIndex = 0;
  productoCarouselIndex = 0;

  productoFiltrado = computed(() => {
    const categoriaMap: { [key: string]: string } = {
      premium: 'oslo',
      tapizadas: 'mussi',
      diseño: 'eames',
      versátiles: 'río'
    };
    const terminoBusqueda = categoriaMap[this.categoriaActiva()];
    return this.todosLosProductos.find(p => p.titulo.toLowerCase().includes(terminoBusqueda));
  });

  ngOnInit(): void {
    this.loading = true;
    this.productoService.obtenerProductos().subscribe({
      next: (data: Producto[]) => {
        this.todosLosProductos = data;
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Error loading products.';
        this.loading = false;
      }
    });

    setInterval(() => this.siguienteImagenPublicidad(), 5000);
    setInterval(() => this.siguienteImagenProducto(), 4000);
  }

  siguienteImagenPublicidad(): void {
    this.publicidadIndex = (this.publicidadIndex + 1) % this.imagenesPublicidad.length;
  }

  selectImagenPublicidad(index: number): void {
    this.publicidadIndex = index;
  }

  siguienteImagenProducto(): void {
    this.productoCarouselIndex = (this.productoCarouselIndex + 1) % this.todosLosProductos.length;
  }

  selectImagenProducto(index: number): void {
    this.productoCarouselIndex = index;
  }

  seleccionarCategoria(categoria: string): void {
    this.categoriaActiva.set(categoria);
    document.getElementById('seccion-filtrada')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}