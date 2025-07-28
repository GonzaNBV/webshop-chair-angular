import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalService } from '../../services/modal.service';
import { LoginComponent } from '../../pages/login/login.component';
import { RegistroComponent } from '../../pages/registro/registro.component';
import { ContactoComponent } from '../../pages/contacto/contacto.component';

@Component({
  selector: 'app-modal-wrapper',
  standalone: true,
  imports: [
    CommonModule,
    LoginComponent,
    RegistroComponent,
    ContactoComponent
  ],
  templateUrl: './modal-wrapper.component.html',
  styleUrls: ['./modal-wrapper.component.css']
})
export class ModalWrapperComponent {
  modalService = inject(ModalService);

  cerrar() {
    this.modalService.cerrarModal();
  }
}