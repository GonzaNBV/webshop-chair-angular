import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ProductoService } from '../../services/producto.service';
import { CarritoService } from '../../services/carrito.service';
import { Producto } from '../../interfaces/producto.interface';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  productos: Producto[] = [];
  productoAgregado: number | null = null;

  constructor(
    private productoService: ProductoService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.productos = this.productoService.getProductos();
  }

  agregarAlCarrito(producto: Producto): void {
    this.carritoService.agregarAlCarrito(producto, 1);
    this.productoAgregado = producto.id;
    setTimeout(() => this.productoAgregado = null, 2000);
  }

  obtenerDescuento(precioActual: number, precioAnterior: number): number {
    return Math.round(((precioAnterior - precioActual) / precioAnterior) * 100);
  }
}