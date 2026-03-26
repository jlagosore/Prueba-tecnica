import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:5018/api';

  constructor(private http: HttpClient) { }

  // --- MÉTODOS PARA ROLES ---
  getRoles(): Observable<any[]> { return this.http.get<any[]>(`${this.apiUrl}/Roles`); }
  createRol(rol: any): Observable<any> { return this.http.post<any>(`${this.apiUrl}/Roles`, rol); }
  updateRol(id: number, rol: any): Observable<any> { return this.http.put<any>(`${this.apiUrl}/Roles/${id}`, rol); }
  deleteRol(id: number): Observable<any> { return this.http.delete<any>(`${this.apiUrl}/Roles/${id}`); }

  // --- MÉTODOS PARA USUARIOS ---
  getUsuarios(): Observable<any[]> { return this.http.get<any[]>(`${this.apiUrl}/Usuarios`); }
  createUsuario(usuario: any): Observable<any> { return this.http.post<any>(`${this.apiUrl}/Usuarios`, usuario); }
  updateUsuario(id: number, usuario: any): Observable<any> { return this.http.put<any>(`${this.apiUrl}/Usuarios/${id}`, usuario); }
  deleteUsuario(id: number): Observable<any> { return this.http.delete<any>(`${this.apiUrl}/Usuarios/${id}`); }
  
  // --- MÉTODOS PARA VARIABLES ---
  getVariables(): Observable<any[]> { return this.http.get<any[]>(`${this.apiUrl}/Variables`); }
  createVariable(variable: any): Observable<any> { return this.http.post<any>(`${this.apiUrl}/Variables`, variable); }
  updateVariable(id: number, variable: any): Observable<any> { return this.http.put<any>(`${this.apiUrl}/Variables/${id}`, variable); }
  deleteVariable(id: number): Observable<any> { return this.http.delete<any>(`${this.apiUrl}/Variables/${id}`); }
}

