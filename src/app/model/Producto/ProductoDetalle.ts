import { Producto } from "./Producto";


export class ProductoDetalle {
  id!: number;
  producto!: Producto;
  tipo!: string;
  valor!: string;

  productoDetalle?: ProductoDetalle[];
}
