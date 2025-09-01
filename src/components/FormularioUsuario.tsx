// src/components/FormularioUsuario.tsx
import React, { useState } from 'react';
import { Usuario } from '../types/usuario';

// Definimos las props que recibirá el componente
interface FormularioUsuarioProps {
    onUsuarioCreado: (usuario: Usuario) => void;
}

// React.FC significa "Functional Component" y le pasamos el tipo de props
const FormularioUsuario: React.FC<FormularioUsuarioProps> = ({ onUsuarioCreado }) => {
    // Estados con tipos definidos
    const [nombre, setNombre] = useState<string>('');
    const [email, setEmail] = useState<string>('');

    // Manejador de evento de formulario - MUY IMPORTANTE EL TIPO
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
        e.preventDefault();
        
        if (nombre && email) {
            const nuevoUsuario: Usuario = {
                id: Date.now(),
                nombre,
                email,
                activo: true
            };
            
            onUsuarioCreado(nuevoUsuario);
            setNombre('');
            setEmail('');
        }
    };

    // Manejador de cambio en input - TIPO ESPECÍFICO
    const handleNombreChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setNombre(e.target.value);
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setEmail(e.target.value);
    };

    return (
        <form onSubmit={handleSubmit} style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
            <h3>Crear Nuevo Usuario</h3>
            
            <div style={{ marginBottom: '10px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Nombre: </label>
                <input
                    type="text"
                    value={nombre}
                    onChange={handleNombreChange}
                    placeholder="Ingresa tu nombre"
                    style={{ padding: '5px', width: '200px' }}
                />
            </div>
            
            <div style={{ marginBottom: '10px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>Email: </label>
                <input
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    placeholder="Ingresa tu email"
                    style={{ padding: '5px', width: '200px' }}
                />
            </div>
            
            <button type="submit" style={{ padding: '8px 15px', backgroundColor: '#007bff', color: 'white', border: 'none' }}>
                Crear Usuario
            </button>
        </form>
    );
};

export default FormularioUsuario;