export type Rol = 'Administrador' | 'Cliente' | 'Ferreteria';
export interface UsuarioSesion { nombre: string; correo: string; rol: Rol; }
