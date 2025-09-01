// src/App.tsx
import React, { useState } from 'react';
import FormularioUsuario from './components/FormularioUsuario';
import ListaUsuarios from './components/ListaUsuarios';
import ListaPosts from './components/ListaPosts';
import { Usuario } from './types/usuario';
import './App.css';

// React.FC significa Functional Component
const App: React.FC = () => {
    // Estado tipado como array de Usuario
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);

    // Callback tipado que se pasa como prop
    const handleUsuarioCreado = (usuario: Usuario): void => {
        setUsuarios(prevUsuarios => [...prevUsuarios, usuario]);
        console.log('Nuevo usuario creado:', usuario);
    };

    return (
        <div className="App">
            <h1 style={{ textAlign: 'center', color: '#333' }}>Aplicación con TypeScript</h1>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <FormularioUsuario onUsuarioCreado={handleUsuarioCreado} />
                <ListaUsuarios usuarios={usuarios} />
                <ListaPosts />
            </div>
        </div>
    );
};

export default App;