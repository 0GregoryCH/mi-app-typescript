// src/types/usuario.ts
export interface Usuario {
    id: number;
    nombre: string;
    email: string;
    activo?: boolean; // El signo ? significa que es opcional
}

export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

export interface ApiResponse<T> {
    data: T;
    status: number;
}