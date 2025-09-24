import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(''); // Ajout de l'état pour afficher les erreurs
    const navigate = useNavigate(); 

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8000/api/users/login', { email, password });
            const { token, user } = response.data;

            if (token) {
                // Stocke le token dans localStorage
                localStorage.setItem('token', token);

                // Redirection en fonction du rôle
                if (user.role === 'kine') {
                    navigate('/admin');  // Redirection vers le dashboard admin
                } else if (user.role === 'patient') {
                    navigate('/testrendevous');  // Redirection vers le dashboard patient
                }
            }
        } catch (error) {
            console.error('Erreur lors de la connexion', error);
            setError('Email ou mot de passe incorrect.');  // Afficher un message d'erreur à l'utilisateur
        }
    };

    return (
        <div className="container">
            <h2>Connexion</h2>
            {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>} {/* Affichage de l'erreur */}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email</label>
                    <input 
                        type="email" 
                        className="form-control" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                    />
                </div>
                <div className="form-group">
                    <label>Mot de passe</label>
                    <input 
                        type="password" 
                        className="form-control" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                    />
                </div>
                <button type="submit" className="btn btn-primary">Se connecter</button>
                <p className="mt-3">Pas encore de compte? <a href="/register">S'inscrire</a></p>
            </form>
        </div>
    );
};

export default Login;
