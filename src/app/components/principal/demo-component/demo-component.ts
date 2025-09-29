import { Component, Input } from '@angular/core';
import { ModalVisualizacionComponent } from "../../shared/modal-visualizacion/modal-visualizacion";

@Component({
  selector: 'app-demo-component',
  imports: [ModalVisualizacionComponent],
  templateUrl: './demo-component.html',
  styleUrl: './demo-component.css'
})
export class DemoComponent {
  @Input() imagen: string = 'https://i5.walmartimages.com/asr/d0cb77e0-d6d6-4d46-8506-95cee52f84e7.7a488f99c07a1cb8c403aea97a03becb.webp?odnHeight=612&odnWidth=612&odnBg=FFFFFF';       
  @Input() titulo: string = 'Sudaderas con capucha de dibujos animados para hombre Berserk Guts';
  @Input() descripcion: string = 'Sudaderas con capucha de dibujos animados para hombre Berserk Guts, jerséis de Manga, sudaderas con capucha, sudaderas con estampado de ojos de Anime';

  modalAbierto = false;

  abrirModal() {
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
  }
}