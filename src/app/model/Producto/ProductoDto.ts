import { ProductoDetalleDto } from "./ProductoDetalleDto";

export interface ProductoDto {
  descripcion: string;
  idCategoria: number;
  precio: number;
  imagen: string | ArrayBuffer | null;
  estado: string;
  detalles: ProductoDetalleDto[];
}
