export interface Libro {
  _id?: string;
  titulo: string;
  autor: string;
  editorial: string;
  categoria: string;
  paginas: number;
  imagen?: string;   // 🔥 AÑADIDO
}
