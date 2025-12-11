import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Libro } from '../../models/libro.model';
import { LibrosService } from '../../services/libros.service';

@Component({
  selector: 'app-libros',
  templateUrl: './libros.component.html',
  standalone: false,
  styleUrls: ['./libros.component.css']
})
export class LibrosComponent implements OnInit {

  libros: Libro[] = [];
  modelo: Libro = {
    titulo: '',
    autor: '',
    editorial: '',
    categoria: '',
    paginas: 0
  };

  editMode = false;
  editId: string | null = null;

  original: Libro | null = null;

  images = [
    'https://plus.unsplash.com/premium_photo-1677187301660-5e557d9c0724?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505063366573-38928ae5567e?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1589159856415-286795c9eb3c?q=80&w=600&q=80&auto=format&fit=crop'
  ];

  constructor(private librosSvc: LibrosService) {}

  ngOnInit(): void {
    this.cargarLibros();
  }

  cargarLibros() {
    this.librosSvc.getLibros().subscribe({
      next: data => {
        this.libros = data || [];
      },
      error: err => console.error('Error al cargar libros', err)
    });
  }

  hayCambios(): boolean {
    if (!this.original) return true;

    return (
      this.modelo.titulo !== this.original.titulo ||
      this.modelo.autor !== this.original.autor ||
      this.modelo.editorial !== this.original.editorial ||
      this.modelo.categoria !== this.original.categoria ||
      this.modelo.paginas !== this.original.paginas
    );
  }

  // 🔥🔥 AHORA guardamos limpiando el formulario correctamente 🔥🔥
  guardar(form: NgForm) {

    if (this.editMode && !this.hayCambios()) {
      return;
    }

    if (this.editMode && this.editId) {
      this.librosSvc.actualizarLibro(this.editId, this.modelo).subscribe({
        next: () => {
          form.resetForm();  // <-- 💖 Limpia errores, touched y dirty
          this.reset();
          this.cargarLibros();
        },
        error: err => console.error('Error al actualizar', err)
      });

    } else {
      this.librosSvc.crearLibro(this.modelo).subscribe({
        next: () => {
          form.resetForm();  // <-- 💖 NECESARIO PARA QUE NO SALGAN ERRORES
          this.reset();
          this.cargarLibros();
        },
        error: err => console.error('Error al crear', err)
      });
    }
  }

  editar(libro: Libro) {
    this.editMode = true;
    this.editId = libro._id ?? null;
    this.modelo = { ...libro };
    this.original = { ...libro };
  }

  eliminar(id?: string) {
    if (!id) return;
    if (!confirm('¿Eliminar este libro?')) return;

    this.librosSvc.eliminarLibro(id).subscribe({
      next: () => this.cargarLibros(),
      error: err => console.error('Error al eliminar', err)
    });
  }

  reset() {
    this.modelo = {
      titulo: '',
      autor: '',
      editorial: '',
      categoria: '',
      paginas: 0
    };
    this.editMode = false;
    this.editId = null;
    this.original = null;
  }

  getImageForIndex(i: number): string {
    return this.images[i % this.images.length];
  }
}
