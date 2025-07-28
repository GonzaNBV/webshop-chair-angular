import { Injectable, signal } from '@angular/core';

export type ModalType = 'login' | 'registro' | 'contacto' | null;

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  modalActual = signal<ModalType>(null);
  abrirModal(tipo: ModalType): void {
    this.modalActual.set(tipo);
  }

  cerrarModal(): void {
    this.modalActual.set(null);
  }
}