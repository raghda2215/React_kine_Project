import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './style.css'; // Importer le style CSS
import { useNavigate } from 'react-router-dom';
const API_URL_FACTURES = 'http://127.0.0.1:8000/api/factures'; // Ton URL API pour les factures
const API_URL_PATIENTS = 'http://127.0.0.1:8000/api/patients'; // Ton URL API pour les patients

const Facture = () => {
  const [factures, setFactures] = useState([]);
  const [patients, setPatients] = useState([]); // Nouveau state pour les patients
  const [isAddMode, setIsAddMode] = useState(false);
  const [editingFacture, setEditingFacture] = useState(null);
  const [patientId, setPatientId] = useState('');
  const [dateFacture, setDateFacture] = useState('');
  const [montant, setMontant] = useState('');
  const [description, setDescription] = useState('');

  // Récupérer les patients depuis l'API
  const fetchPatients = async () => {
    try {
      const response = await axios.get(API_URL_PATIENTS);
      setPatients(response.data);
    } catch (error) {
      console.error('Erreur de récupération des patients', error);
    }
  };

  // Récupérer les factures depuis l'API
  const fetchFactures = async () => {
    try {
      const response = await axios.get(API_URL_FACTURES);
      setFactures(response.data);
    } catch (error) {
      console.error('Erreur de récupération des factures', error);
    }
  };

  // Ajouter ou mettre à jour une facture
  const handleAddFacture = async (e) => {
    e.preventDefault();
    const factureData = { patient_id: patientId, date_facture: dateFacture, montant, description };

    try {
      if (editingFacture) {
        // Modifier une facture existante
        await axios.put(`${API_URL_FACTURES}/${editingFacture.id}`, factureData);
      } else {
        // Ajouter une nouvelle facture
        await axios.post(API_URL_FACTURES, factureData);
      }

      // Réinitialiser le formulaire et recharger les factures
      resetForm();
      fetchFactures();
    } catch (error) {
      console.error('Erreur de soumission de facture', error);
    }
  };

  // Supprimer une facture
  const handleDeleteFacture = async (id) => {
    try {
      await axios.delete(`${API_URL_FACTURES}/${id}`);
      fetchFactures();
    } catch (error) {
      console.error('Erreur de suppression de facture', error);
    }
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setIsAddMode(false);
    setEditingFacture(null);
    setPatientId('');
    setDateFacture('');
    setMontant('');
    setDescription('');
  };

  // Initialiser les données de la facture à modifier
  const handleEditFacture = (facture) => {
    setIsAddMode(true);
    setEditingFacture(facture);
    setPatientId(facture.patient_id);
    setDateFacture(facture.date_facture);
    setMontant(facture.montant);
    setDescription(facture.description);
  };

  // Charger les factures et les patients au démarrage
  useEffect(() => {
    fetchFactures();
    fetchPatients();
  }, []);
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
          <h2>{isAddMode ? 'Modifier' : 'Ajouter'} une facture</h2>
          <form onSubmit={handleAddFacture} className="seance-form">
            <div className="form-group">
              <label>Patient</label>
              <select
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                required
                className="form-input"
              >
                <option value="">Sélectionner un patient</option>
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Date de Facture</label>
              <input
                type="datetime-local"
                value={dateFacture}
                onChange={(e) => setDateFacture(e.target.value)}
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Montant</label>
              <input
                type="number"
                value={montant}
                onChange={(e) => setMontant(e.target.value)}
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="form-textarea"
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-submit">{isAddMode ? 'Mettre à jour' : 'Ajouter'} la facture</button>
              <button type="button" onClick={resetForm} className="btn-cancel">Annuler</button>
              </div>
          </form>
        </div>
     {/* Liste des séances */}
     <div className="seance-list-container">
          <h2>Liste des factures</h2>
          <table className="seance-table">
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
                <button onClick={() => handleEditFacture(facture)}>Modifier</button>
                <button onClick={() => handleDeleteFacture(facture.id)}>Supprimer</button>
                </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>



  );
};

export default Facture;
