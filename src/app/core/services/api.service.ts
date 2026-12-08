import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface ApiHealth {
  nombre: string;
  estado: string;
  version: string;
  mensaje: string;
  fecha: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;
  health() { return this.http.get<ApiHealth>(this.baseUrl + '/health'); }
}
