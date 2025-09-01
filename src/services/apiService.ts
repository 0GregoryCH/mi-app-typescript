// src/services/apiService.ts
import axios from 'axios';
import { Post, ApiResponse, Usuario } from '../types/usuario'; // ¡Agregar Usuario aquí!

// Función que retorna una promesa tipada con Post[]
export async function obtenerPosts(): Promise<Post[]> {
    try {
        console.log('Obteniendo posts...');
        const response = await axios.get<Post[]>('https://jsonplaceholder.typicode.com/posts');
        return response.data;
    } catch (error) {
        console.error('Error al obtener posts:', error);
        throw error;
    }
}

// Función genérica para cualquier API
export async function obtenerDatos<T>(url: string): Promise<ApiResponse<T>> {
    const response = await axios.get<T>(url);
    return {
        data: response.data,
        status: response.status
    };
}

// Ejemplo de promesa con timeout simulado
export function crearUsuario(nombre: string, email: string): Promise<Usuario> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (nombre && email) {
                resolve({
                    id: Date.now(),
                    nombre,
                    email,
                    activo: true
                });
            } else {
                reject(new Error('Nombre y email son requeridos'));
            }
        }, 1000); // Simula 1 segundo de delay
    });
}