import { Categoria } from "../Categoria/Categoria";

export class Producto {
  id!: number;
  precio!: number;         
  categoria!: Categoria;   
  descripcion!: string;
  estado!: string;
}
