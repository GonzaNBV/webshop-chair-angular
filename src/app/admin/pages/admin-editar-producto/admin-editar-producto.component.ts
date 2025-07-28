import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { ProductoService } from '../../../services/producto.service';
import { Producto } from '../../../interfaces/producto.interface';

@Component({
  selector: 'app-admin-editar-producto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './admin-editar-producto.component.html',
  styleUrls: ['../admin-crear-producto/admin-crear-producto.component.css'] // Reusing CSS
})
export class AdminEditarProductoComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productoService = inject(ProductoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  productForm: FormGroup;
  productoId: number | null = null;
  loading = true;
  error = '';

  constructor() {
    this.productForm = this.fb.group({
      titulo: ['', [Validators.required]],
      descripcionCompleta: ['', [Validators.required]],
      precioActual: [null, [Validators.required]],
      imagenes: this.fb.array([])
    });
  }

  ngOnInit(): void {
    const idStr = this.route.snapshot.paramMap.get('id');
    if (idStr) {
      this.productoId = parseInt(idStr, 10);
      this.productoService.obtenerProductoPorId(this.productoId).subscribe({
        next: (producto) => {
          if (producto) {
            this.productForm.patchValue(producto);
            producto.imagenes.forEach(img => this.imagenes.push(this.fb.control(img, Validators.required)));
            this.loading = false;
          } else {
            this.error = 'Product not found.';
            this.loading = false;
          }
        },
        error: (err) => { this.error = 'Error loading the product.'; this.loading = false; }
      });
    }
  }

  get imagenes(): FormArray {
    return this.productForm.get('imagenes') as FormArray;
  }
  
  agregarImagen(): void {
    this.imagenes.push(this.fb.control('', Validators.required));
  }

  eliminarImagen(index: number): void {
    this.imagenes.removeAt(index);
  }

  actualizarProducto(): void {
    if (this.productForm.invalid || !this.productoId) return;

    this.loading = true;
    this.productoService.actualizarProducto(this.productoId, this.productForm.value).subscribe({
      next: () => {
        alert('Product updated successfully!');
        this.router.navigate(['/admin/productos']);
      },
      error: (err) => { this.error = 'There was an error updating.'; this.loading = false; }
    });
  }
}
