import React, { useState ,useEffect } from 'react';
import axios from 'axios';
import './style.css';
import { useNavigate } from 'react-router-dom';
const API_URL_OFFRES = 'http://127.0.0.1:8000/api/offres';

const AddOffre = () => {
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('');

  const handleAddOffre = async (e) => {
    e.preventDefault();
    const offreData = { title, description, price, duration };

    try {
      await axios.post(API_URL_OFFRES, offreData);
      resetForm();
      alert('Offre ajoutée avec succès');
    } catch (error) {
      console.error('Erreur lors de l\'ajout de l\'offre', error);
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPrice('');
    setDuration('');
  };




  const navigate = useNavigate();

  // Vérification d'authentification
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login'); // Redirection si l'utilisateur n'est pas authentifié
    }
  }, [navigate]);

  // Fonction de déconnexion
  const handleLogout = () => {
    localStorage.removeItem('token');  // Supprimer le token d'authentification
    navigate('/login');  // Rediriger vers la page de connexion
  };











  return (
    <div>
    <header className="admin-header">
      <div className="logosec">
        <div className="logo">Admin Page</div>
        <img
          src="https://media.geeksforgeeks.org/wp-content/uploads/20221210182541/Untitled-design-(30).png"
          className="icn menuicn"
          id="menuicn"
          alt="menu-icon"
        />
      </div>
      <div className="searchbar">
        <input type="text" placeholder="Search" />
        <div className="searchbtn">
          <img
            src="https://media.geeksforgeeks.org/wp-content/uploads/20221210180758/Untitled-design-(28).png"
            className="icn srchicn"
            alt="search-icon"
          />
        </div>
      </div>
      <div className="message">
        <div className="circle"></div>
        <img
          src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183322/8.png"
          className="icn"
          alt=""
        />
        <div className="dp">
          <img
            src="https://media.geeksforgeeks.org/wp-content/uploads/20221210180014/profile-removebg-preview.png"
            className="dpicn"
            alt="dp"
          />
        </div>
      </div>
    </header>

    <div className="main-container">
      <div className="navcontainer">
        <nav className="nav">
          <div className="nav-upper-options">
          <div className="option2 nav-option">
              <img
                src="https://media.geeksforgeeks.org/wp-content/uploads/20221210182148/Untitled-design-(29).png"
                className="nav-img"
                alt="dashboard"
              />
              <h3> <a href="/admin"> Dashboard</a></h3>
            </div>
            <div className="option2 nav-option">
              <img
                src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183322/9.png"
                className="nav-img"
                alt="articles"
              />
              <h3><a href="/facture"> Facture </a></h3>
            </div>

            <div className="nav-option option3">
              <img
                src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183320/5.png"
                className="nav-img"
                alt="report"
              />
              <h3><a href="/seances"> Seances </a></h3>
            </div>

            <div className="nav-option option4">
              <img
                src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183321/6.png"
                className="nav-img"
                alt="institution"
              />
              <h3><a href="/exercice"> Exercice </a></h3>
            </div>

            <div className="nav-option option5">
              <img
                src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183323/10.png"
                className="nav-img"
                alt="blog"
              />
              <h3><a href="/ajouter-offre"> Offre </a></h3>
            </div>

   

            <div className="nav-option logout" onClick={handleLogout}>
              <img
                src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183321/7.png"
                className="nav-img"
                alt="logout"
              />
              <h3>Logout</h3>
              </div>
            </div>
          </nav>
        </div>
    <div className="form-container">
      <h2>Ajouter une offre</h2>
      <form onSubmit={handleAddOffre} className="offre-form">
        <div className="form-group">
          <label>Titre de l'offre</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="form-textarea"
          />
        </div>
        <div className="form-group">
          <label>Prix</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label>Durée (en jours)</label>
          <input
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            required
            className="form-input"
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-submit">Ajouter l'offre</button>
          <button type="button" onClick={resetForm} className="btn-cancel">Annuler</button>
        </div>
      </form>
    </div>
 {/* Liste des séances */}

      </div>
    </div>
  );
};

export default AddOffre;

