// src/components/ListaUsuarios.tsx
import React from 'react';
import { Usuario } from '../types/usuario';

interface ListaUsuariosProps {
    usuarios: Usuario[];
}

const ListaUsuarios: React.FC<ListaUsuariosProps> = ({ usuarios }) => {
    if (usuarios.length === 0) {
        return <div style={{ padding: '20px' }}>No hay usuarios registrados</div>;
    }

    return (
        <div style={{ padding: '20px', margin: '10px', border: '1px solid #ccc' }}>
            <h3>Lista de Usuarios</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {usuarios.map(usuario => (
                    <li key={usuario.id} style={{ 
                        padding: '10px', 
                        margin: '5px 0', 
                        backgroundColor: '#f8f9fa',
                        border: '1px solid #dee2e6'
                    }}>
                        <strong>{usuario.nombre}</strong> - {usuario.email}
                        {usuario.activo && <span style={{ color: 'green', marginLeft: '10px' }}>✓ Activo</span>}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ListaUsuarios;