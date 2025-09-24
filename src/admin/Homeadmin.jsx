import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import FactureStatistics from './FactureStatistics';
import './style.css';

const Homeadmin = () => {
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const [searchId, setSearchId] = useState('');

  // Vérification de l'authentification lors du chargement de la page
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');  // Redirection vers la page de connexion si l'utilisateur n'est pas authentifié
    }
  }, [navigate]);

  // Gestion de la déconnexion
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  // Recherche de facture
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchId) {
      setMessage('Facture trouvée !');
    } else {
      setMessage('Aucune facture trouvée.');
    }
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
          <input
            type="text"
            placeholder="Search by Facture ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />
          <div className="searchbtn" onClick={handleSearch}>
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
            alt="notification-icon"
          />
          <div className="dp">
            <img
              src="https://media.geeksforgeeks.org/wp-content/uploads/20221210180014/profile-removebg-preview.png"
              className="dpicn"
              alt="profile-pic"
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
                <h3><Link to="/admin">Dashboard</Link></h3>
              </div>

              <div className="option2 nav-option">
                <img
                  src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183322/9.png"
                  className="nav-img"
                  alt="facture"
                />
                <h3><Link to="/facture">Facture</Link></h3>
              </div>

              <div className="nav-option option3">
                <img
                  src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183320/5.png"
                  className="nav-img"
                  alt="seances"
                />
                <h3><Link to="/seances">Seances</Link></h3>
              </div>

              <div className="nav-option option4">
                <img
                  src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183321/6.png"
                  className="nav-img"
                  alt="exercice"
                />
                <h3><Link to="/exercice">Exercice</Link></h3>
              </div>

              <div className="nav-option option5">
                <img
                  src="https://media.geeksforgeeks.org/wp-content/uploads/20221210183323/10.png"
                  className="nav-img"
                  alt="offre"
                />
                <h3><Link to="/ajouter-offre">Offre</Link></h3>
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

        <div className="dashboard-section" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', width: '80%', margin: '0 auto' }}>
          <FactureStatistics />
        </div>
      </div>
    </div>
  );
};

export default Homeadmin;




