import React, { useEffect, useState } from "react";
import { Usuario } from "../types";
import { usuarioApi } from "../../api/usuarios";
import { Link } from 'react-router-dom';

const Canais: React.FC = () => {
    const [canais, setCanais] = useState<Usuario[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const userData = await usuarioApi.getUsuarios();
                setCanais(userData);
            } catch (error) {
                console.error("Erro ao carregar dados:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    
    if (loading) {
        return <div className="loading-message">Carregando canais...</div>;
    }

    return (
        <div className="canais-container">
            <h1 className="page-title">Canais</h1>
            <ul className="canais-list">
                {canais.map(c => (
                    <li key={c.id} className="canal-item">
                        <Link to={`/perfil/${c.id}`} className="canal-link">
                            <span className="canal-avatar">📺</span>
                            <p className="canal-nome">{c.nome}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Canais;