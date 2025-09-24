import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './style.css';
import { useNavigate } from 'react-router-dom';
import FactureStatistics from './FactureStatistics';
const API_URL_FACTURES = 'http://127.0.0.1:8000/api/factures';
const API_URL_PATIENTS = 'http://127.0.0.1:8000/api/patients';

const FactureList = () => {
  const [factures, setFactures] = useState([]);
  const [patients, setPatients] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    fetchFactures();
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await axios.get(API_URL_PATIENTS);
      setPatients(response.data);
    } catch (error) {
      console.error('Erreur de récupération des patients', error);
    }
  };

  const fetchFactures = async () => {
    try {
      const response = await axios.get(API_URL_FACTURES);
      setFactures(response.data);
    } catch (error) {
      console.error('Erreur de récupération des factures', error);
    }
  };

  const handleDeleteFacture = async (id) => {
    try {
      await axios.delete(`${API_URL_FACTURES}/${id}`);
      fetchFactures();
    } catch (error) {
      console.error('Erreur de suppression de facture', error);
    }
  };
  const [searchId, setSearchId] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchId) {
      navigate(`/facture/${searchId}`);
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
         
              <h3><a href="/admin"> Dashboard </a></h3>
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
      
    </div>
    <div className="seance-table"style={{ width: '70%', margin: '20px auto' }}>
      <h2>Liste des factures</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Date de Facture</th>
            <th>Montant</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {factures.map((facture) => (
            <tr key={facture.id}>
              <td>{facture.id}</td>
              <td>{patients.find(p => p.id === facture.patient_id)?.name || 'Inconnu'}</td>
              <td>{facture.date_facture}</td>
              <td>{facture.montant}</td>
              <td>{facture.description}</td>
              <td>
                <button onClick={() => navigate(`/edit-facture/${facture.id}`)}>Modifier</button>
                <button onClick={() => handleDeleteFacture(facture.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
};

export default FactureList;