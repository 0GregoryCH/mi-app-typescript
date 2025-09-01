// src/components/ListaPosts.tsx
import React, { useState, useEffect } from 'react';
import { obtenerPosts } from '../services/apiService';
import { Post } from '../types/usuario';

const ListaPosts: React.FC = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // useEffect con función async
    useEffect(() => {
        const cargarPosts = async (): Promise<void> => {
            try {
                setLoading(true);
                // Aquí usamos la promesa tipada
                const postsData = await obtenerPosts();
                setPosts(postsData);
                setError(null);
            } catch (err) {
                setError('Error al cargar los posts. Intenta nuevamente.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        cargarPosts();
    }, []);

    const recargarPosts = async (): Promise<void> => {
        try {
            setLoading(true);
            const postsData = await obtenerPosts();
            setPosts(postsData);
            setError(null);
        } catch (err) {
            setError('Error al recargar posts');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div style={{ padding: '20px' }}>Cargando posts...</div>;
    if (error) return <div style={{ padding: '20px', color: 'red' }}>{error}</div>;

    return (
        <div style={{ padding: '20px', margin: '10px', border: '1px solid #ccc' }}>
            <h3>Posts desde API</h3>
            <button 
                onClick={recargarPosts}
                style={{ padding: '8px 15px', marginBottom: '10px' }}
            >
                Recargar Posts
            </button>
            
            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {posts.slice(0, 8).map(post => (
                    <div key={post.id} style={{ 
                        padding: '10px', 
                        margin: '5px 0', 
                        border: '1px solid #eee',
                        backgroundColor: '#f0f0f0'
                    }}>
                        <h4>{post.title}</h4>
                        <p>{post.body.substring(0, 100)}...</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ListaPosts;