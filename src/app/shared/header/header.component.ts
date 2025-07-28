import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CarritoService } from '../../services/carrito.service';
import { ModalService, ModalType } from '../../services/modal.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  authService = inject(AuthService);
  carritoService = inject(CarritoService);
  modalService = inject(ModalService);

  isLoggedIn = computed(() => !!this.authService.currentUser ());
  isAdmin = computed(() => this.authService.isAdmin());

  abrirModal(tipo: ModalType): void {
    this.modalService.abrirModal(tipo);
  }

  logout(): void {
    this.authService.logout();
  }
}
