import { NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal-visualizacion',
  templateUrl: './modal-visualizacion.html',
  styleUrl: './modal-visualizacion.css'
})
export class ModalVisualizacionComponent {
  @Input() isOpen = false;
  @Input() imagen = '';
  @Input() titulo = '';
  @Input() descripcion = '';
  @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }

  probarIA() {
    alert('Función de prueba con IA en desarrollo...');
  }
}