import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-variables',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './variables.html',
  styleUrl: './variables.css'
})
export class VariablesComponent implements OnInit {
  variables: any[] = [];
  
  // ¡Agregamos el Tipo!
  nuevaVariableNombre: string = '';
  nuevaVariableValor: string = ''; 
  nuevaVariableTipo: string = ''; 
  
  variableEditandoId: number | null = null;
  cargando: boolean = true;

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.cargarVariables();
  }

  cargarVariables() {
    this.cargando = true;
    this.apiService.getVariables().subscribe({
      next: (data) => {
        this.variables = data;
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

  guardarVariable() {
    // Validamos que los TRES campos vengan con texto
    if (!this.nuevaVariableNombre.trim() || !this.nuevaVariableValor.trim() || !this.nuevaVariableTipo.trim()) {
      alert('Por favor completa el nombre, el valor y el tipo.');
      return;
    }

    // El objeto exacto que C# está pidiendo a gritos
    const datosVariable: any = { 
      nombre: this.nuevaVariableNombre,
      valor: this.nuevaVariableValor,
      tipo: this.nuevaVariableTipo
    };

    if (this.variableEditandoId) {
      datosVariable['id'] = this.variableEditandoId;
      this.apiService.updateVariable(this.variableEditandoId, datosVariable).subscribe({
        next: () => {
          alert('¡Variable actualizada con éxito!');
          this.resetFormulario();
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.apiService.createVariable(datosVariable).subscribe({
        next: () => {
          alert('¡Variable creada con éxito!');
          this.resetFormulario();
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  editarVariable(variable: any) {
    this.nuevaVariableNombre = variable.nombre;
    this.nuevaVariableValor = variable.valor; 
    this.nuevaVariableTipo = variable.tipo; // Cargamos el tipo
    this.variableEditandoId = variable.id;
  }

  eliminarVariable(id: number) {
    if(confirm('¿Estás seguro de eliminar esta variable?')) {
      this.apiService.deleteVariable(id).subscribe({
        next: () => {
          alert('¡La variable se borró correctamente!');
          this.cargarVariables();
        },
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }

  resetFormulario() {
    this.nuevaVariableNombre = '';
    this.nuevaVariableValor = '';
    this.nuevaVariableTipo = ''; // Limpiamos el tipo
    this.variableEditandoId = null;
    this.cargarVariables();
  }
}