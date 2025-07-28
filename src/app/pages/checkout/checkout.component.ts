import { Component, computed, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  carritoService = inject(CarritoService);

  checkoutForm: FormGroup;
  etapaActual = 1;
  loading = false;
  compraFinalizada = false;

  total = computed(() => 
    this.carritoService.carritoItems().reduce((acc, item) => acc + (item.precioActual * item.quantity), 0)
  );

  constructor() {
    this.checkoutForm = this.fb.group({
      datosPersonales: this.fb.group({
        nombre: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
      }),
      datosEnvio: this.fb.group({
        direccion: ['', [Validators.required]],
        ciudad: ['', [Validators.required]],
      }),
      metodoPago: this.fb.group({
        tipo: ['tarjeta', [Validators.required]],
      })
    });
  }

  irSiguienteEtapa(): void {
    if (this.validarEtapaActual()) {
      if (this.etapaActual < 3) {
        this.etapaActual++;
      } else {
        this.finalizarCompra();
      }
    }
  }

  irEtapaAnterior(): void {
    if (this.etapaActual > 1) {
      this.etapaActual--;
    }
  }

  validarEtapaActual(): boolean {
    const grupoActual = this.getGrupoDeEtapa(this.etapaActual);
    if (grupoActual.invalid) {
      grupoActual.markAllAsTouched();
      return false;
    }
    return true;
  }

  getGrupoDeEtapa(etapa: number): FormGroup {
    const groupMap: { [key: number]: string } = { 1: 'datosPersonales', 2: 'datosEnvio', 3: 'metodoPago' };
    return this.checkoutForm.get(groupMap[etapa]) as FormGroup;
  }
  
  finalizarCompra(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    console.log("Order Completed (simulated):", this.checkoutForm.value);
    
    setTimeout(() => {
      this.carritoService.limpiarCarrito();
      this.loading = false;
      this.compraFinalizada = true;
    }, 2000);
  }

  volverAlHome(): void {
    this.router.navigate(['/']);
  }
}
