import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { ProductoService } from '../../../services/producto.service';

@Component({
  selector: 'app-admin-crear-producto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './admin-crear-producto.component.html',
  styleUrls: ['./admin-crear-producto.component.css']
})
export class AdminCrearProductoComponent {
  private fb = inject(FormBuilder);
  private productoService = inject(ProductoService);
  private router = inject(Router);

  productForm: FormGroup;
  loading = false;
  error = '';

  constructor() {
    this.productForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      precio: [null, [Validators.required, Validators.min(1)]],
      imagenes: this.fb.array(
        [ this.fb.control('', Validators.required) ],
        Validators.required
      )
    });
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

  crearProducto(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.productoService.crearProducto(this.productForm.value).subscribe({
      next: () => {
        alert('Product created successfully!');
        this.router.navigate(['/admin/productos']);
      },
      error: (err) => {
        this.error = 'There was an error creating the product.';
        this.loading = false;
      }
    });
  }
}
