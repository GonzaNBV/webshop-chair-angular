import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { ModalService } from '../../services/modal.service';

export function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  if (password?.value !== confirmPassword?.value) {
    return { passwordMismatch: true };
  }
  return null;
}

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {
  private fb = inject(FormBuilder);
  private modalService = inject(ModalService);

  registroForm: FormGroup;
  loading = false;
  error = '';

  constructor() {
    this.registroForm = this.fb.group({
      nombre: ['', [Validators.required]],
      apellido: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      telefono: [''],
      passwordGroup: this.fb.group({
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required]]
      }, { validators: passwordMatchValidator })
    });
  }

  handleRegister(): void {
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = '';
    console.log("Datos de registro (simulado):", this.registroForm.value);

    setTimeout(() => {
      alert("¡Registro exitoso! Ahora puedes iniciar sesión.");
      this.loading = false;
      this.modalService.abrirModal('login');
    }, 1500);
  }

  irALogin(): void {
    this.modalService.abrirModal('login');
  }

  get nombre() { return this.registroForm.get('nombre'); }
  get apellido() { return this.registroForm.get('apellido'); }
  get email() { return this.registroForm.get('email'); }
  get passwordGroup() { return this.registroForm.get('passwordGroup'); }
  get password() { return this.passwordGroup?.get('password'); }
  get confirmPassword() { return this.passwordGroup?.get('confirmPassword'); }
}