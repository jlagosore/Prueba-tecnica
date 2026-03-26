import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class UsuariosComponent implements OnInit {
  usuarios: any[] = [];
  roles: any[] = []; 
  
  // Variables del formulario (¡Ahora con Email!)
  nuevoUsuarioNombre: string = '';
  nuevoUsuarioEmail: string = ''; 
  nuevoUsuarioRolId: number | string = ''; 
  
  usuarioEditandoId: number | null = null;
  cargando: boolean = true;

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.cargarRoles(); 
    this.cargarUsuarios();
  }

  cargarRoles() {
    this.apiService.getRoles().subscribe({
      next: (data) => this.roles = data,
      error: (err) => console.error('Error cargando roles:', err)
    });
  }

  cargarUsuarios() {
    this.cargando = true;
    this.apiService.getUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  guardarUsuario() {
    // Validamos que los TRES campos tengan información
    if (!this.nuevoUsuarioNombre.trim() || !this.nuevoUsuarioEmail.trim() || !this.nuevoUsuarioRolId) {
      alert('Por favor completa el nombre, el email y selecciona un rol.');
      return;
    }

    // Adaptamos el objeto exactamente a lo que espera tu clase Usuario.cs
    const datosUsuario: any = { 
      nombre: this.nuevoUsuarioNombre,
      email: this.nuevoUsuarioEmail, // <-- ¡Aquí enviamos el Email al backend!
      rolId: Number(this.nuevoUsuarioRolId) 
    };

    if (this.usuarioEditandoId) {
      datosUsuario['id'] = this.usuarioEditandoId;
      this.apiService.updateUsuario(this.usuarioEditandoId, datosUsuario).subscribe({
        next: () => {
          alert('¡Usuario actualizado con éxito!');
          this.resetFormulario();
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.apiService.createUsuario(datosUsuario).subscribe({
        next: () => {
          alert('¡Usuario creado con éxito!');
          this.resetFormulario();
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  editarUsuario(usuario: any) {
    this.nuevoUsuarioNombre = usuario.nombre;
    this.nuevoUsuarioEmail = usuario.email; // <-- Cargamos el email para editar
    this.nuevoUsuarioRolId = usuario.rolId; 
    this.usuarioEditandoId = usuario.id;
  }

  eliminarUsuario(id: number) {
    if(confirm('¿Estás seguro de eliminar este usuario?')) {
      this.apiService.deleteUsuario(id).subscribe({
        next: () => {
          alert('¡El usuario se borró correctamente!');
          this.cargarUsuarios();
        },
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }

  resetFormulario() {
    this.nuevoUsuarioNombre = '';
    this.nuevoUsuarioEmail = ''; // Limpiamos el email
    this.nuevoUsuarioRolId = '';
    this.usuarioEditandoId = null;
    this.cargarUsuarios();
  }

  obtenerNombreRol(rolId: number): string {
    const rol = this.roles.find(r => r.id === rolId);
    return rol ? rol.nombre : 'ID Rol: ' + rolId;
  }
}