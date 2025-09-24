import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './style.css'; // Importer le style CSS
import { useNavigate } from 'react-router-dom';

const API_URL_SEANCES = 'http://127.0.0.1:8000/api/seances'; // Ton URL API pour les séances
const API_URL_PATIENTS = 'http://127.0.0.1:8000/api/patients'; // Ton URL API pour les patients

const Seance = () => {
  const [seances, setSeances] = useState([]);
  const [patients, setPatients] = useState([]); // Nouveau state pour les patients
  const [isAddMode, setIsAddMode] = useState(false);
  const [editingSeance, setEditingSeance] = useState(null);
  const [patientId, setPatientId] = useState('');
  const [dateSeance, setDateSeance] = useState('');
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

  // Récupérer les séances depuis l'API
  const fetchSeances = async () => {
    try {
      const response = await axios.get(API_URL_SEANCES);
      setSeances(response.data);
    } catch (error) {
      console.error('Erreur de récupération des séances', error);
    }
  };

  // Ajouter ou mettre à jour une séance
  const handleAddSeance = async (e) => {
    e.preventDefault();
    const seanceData = { patient_id: patientId, date_seance: dateSeance, description };

    try {
      if (editingSeance) {
        // Modifier une séance existante
        await axios.put(`${API_URL_SEANCES}/${editingSeance.id}`, seanceData);
      } else {
        // Ajouter une nouvelle séance
        await axios.post(API_URL_SEANCES, seanceData);
      }

      // Réinitialiser le formulaire et recharger les séances
      resetForm();
      fetchSeances();
    } catch (error) {
      console.error('Erreur de soumission de séance', error);
    }
  };

  // Supprimer une séance
  const handleDeleteSeance = async (id) => {
    try {
      await axios.delete(`${API_URL_SEANCES}/${id}`);
      fetchSeances();
    } catch (error) {
      console.error('Erreur de suppression de séance', error);
    }
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setIsAddMode(false);
    setEditingSeance(null);
    setPatientId('');
    setDateSeance('');
    setDescription('');
  };

  // Initialiser les données de la séance à modifier
  const handleEditSeance = (seance) => {
    setIsAddMode(true);
    setEditingSeance(seance);
    setPatientId(seance.patient_id);
    setDateSeance(seance.date_seance);
    setDescription(seance.description);
  };

  // Charger les séances et les patients au démarrage
  useEffect(() => {
    fetchSeances();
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
          <h2>{isAddMode ? 'Modifier' : 'Ajouter'} une séance</h2>
          <form onSubmit={handleAddSeance} className="seance-form">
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
                    {patient.name} {/* Assurez-vous que 'name' est bien le champ de nom dans la réponse de l'API */}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Date de Séance</label>
              <input
                type="datetime-local"
                value={dateSeance}
                onChange={(e) => setDateSeance(e.target.value)}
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
              <button type="submit" className="btn-submit">{isAddMode ? 'Mettre à jour' : 'Ajouter'} la séance</button>
              <button type="button" onClick={resetForm} className="btn-cancel">Annuler</button>
            </div>
          </form>
        </div>

        {/* Liste des séances */}
        <div className="seance-list-container">
          <h2>Liste des séances</h2>
          <table className="seance-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Date de Séance</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {seances.map((seance) => (
                <tr key={seance.id}>
                  <td>{seance.id}</td>
                  <td>{seance.patient_id}</td> {/* Afficher le patient_id ou, mieux, le nom du patient */}
                  <td>{seance.date_seance}</td>
                  <td>{seance.description}</td>
                  <td>
                    <button onClick={() => handleEditSeance(seance)}>Modifier</button>
                    <button onClick={() => handleDeleteSeance(seance.id)}>Supprimer</button>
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

export default Seance;

