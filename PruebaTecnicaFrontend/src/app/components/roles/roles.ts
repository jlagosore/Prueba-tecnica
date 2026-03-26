import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './roles.html',
  styleUrl: './roles.css'
})
export class RolesComponent implements OnInit {
  roles: any[] = [];
  nuevoRolNombre: string = '';
  rolEditandoId: number | null = null;
  cargando: boolean = true; // Para saber si estamos esperando a la base de datos

  // Añadimos ChangeDetectorRef (el "despertador" de Angular)
  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void { this.cargarRoles(); }

  cargarRoles() {
    this.cargando = true;
    this.apiService.getRoles().subscribe({
      next: (data) => {
        this.roles = data;
        this.cargando = false;
        this.cdr.detectChanges(); // ¡Obligamos a Angular a mostrar la tabla YA MISMO!
      },
      error: (err) => {
        console.error('Error:', err);
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  guardarRol() {
    if (!this.nuevoRolNombre.trim()) return;
    const datosRol: any = { nombre: this.nuevoRolNombre };

    if (this.rolEditandoId) {
      datosRol['id'] = this.rolEditandoId; 
      this.apiService.updateRol(this.rolEditandoId, datosRol).subscribe({
        next: () => {
          alert('¡Rol actualizado con éxito!');
          this.resetFormulario();
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.apiService.createRol(datosRol).subscribe({
        next: () => {
          alert('¡Rol creado con éxito!');
          this.resetFormulario();
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  editarRol(rol: any) {
    this.nuevoRolNombre = rol.nombre;
    this.rolEditandoId = rol.id;
  }

  eliminarRol(id: number) {
    if(confirm('¿Estás seguro de eliminar este rol?')) {
      this.apiService.deleteRol(id).subscribe({
        next: () => {
          alert('¡El rol se borró correctamente!'); // <--- TU MENSAJE AQUÍ
          this.cargarRoles();
        },
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }

  resetFormulario() {
    this.nuevoRolNombre = '';
    this.rolEditandoId = null;
    this.cargarRoles();
  }
}