import React, { useState } from 'react';
import './LoginPage.css'; // Importation du fichier CSS pour styliser la page

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ajoutez ici votre logique d'authentification (API, validation)
    alert("Connexion réussie !");
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2 className="login-title">Connexion</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Entrez votre email"
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Entrez votre mot de passe"
              required
            />
          </div>
          <button type="submit" className="login-btn">Se connecter</button>
          <p className="signup-link">
            Vous n'avez pas de compte ? <a href="/signup">Créer un compte</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
