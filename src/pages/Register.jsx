import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [avatar, setAvatar] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password !== passwordConfirmation) {
            alert('Passwords do not match');
        } else {
            const userData = {
                name: name,
                email: email,
                password: password,
                password_confirmation: passwordConfirmation,
                role: 'patient',
                avatar: avatar
            };
            axios.post('http://localhost:8000/api/users/register', userData, {
                headers: {
                    'Content-Type': 'application/json',
                },
            }).then((res) => { console.log(res)
                if(res) navigate('/login')
                else alert("Register with errors");
                })
                .catch((err) => {alert("Register with errors");console.log(err)})
        }
    };

    return (
        <div className="container">
            <h2 className="mt-5">Créer un compte </h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Nom</label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Mot de passe</label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password_confirmation">Confirmer le mot de passe</label>
                    <input
                        type="password"
                        className="form-control"
                        id="password_confirmation"
                        value={passwordConfirmation}
                        onChange={(e) => setPasswordConfirmation(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="avatar">Avatar</label>
                    <input
                        type="text"
                        className="form-control"
                        id="avatar"
                        value={avatar}
                        onChange={(e) => setAvatar(e.target.value)}
                    />
                </div>
                <button type="submit" className="btn btn-primary">S'inscrire</button>
            </form>

            {successMessage && (
                <div className="alert alert-success mt-3">
                    {successMessage}
                </div>
            )}

            {errorMessage && (
                <div className="alert alert-danger mt-3">
                    {errorMessage}
                </div>
            )}

            <p className="mt-3">Déjà un compte? <a href="/login">Connectez-vous ici</a></p>
        </div>
    );
};

export default Register;