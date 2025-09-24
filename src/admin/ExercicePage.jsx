import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './style.css'; // Importer le style CSS
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://127.0.0.1:8000/api/exercices'; // URL pour les exercices
const PATIENTS_API_URL = 'http://127.0.0.1:8000/api/patients'; // URL pour récupérer les patients

const Exercice = () => {
  const [exercices, setExercices] = useState([]);
  const [patients, setPatients] = useState([]); // Stocker les patients
  const [isAddMode, setIsAddMode] = useState(false);
  const [editingExercice, setEditingExercice] = useState(null);
  const [patientId, setPatientId] = useState('');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');
  const [imagePath, setImagePath] = useState(null);

  // Récupérer la liste des patients depuis l'API
  const fetchPatients = async () => {
    try {
      const response = await axios.get(PATIENTS_API_URL);
      setPatients(response.data);
    } catch (error) {
      console.error('Erreur de récupération des patients', error);
    }
  };

  // Récupérer les exercices depuis l'API
  const fetchExercices = async () => {
    try {
      const response = await axios.get(API_URL);
      setExercices(response.data);
    } catch (error) {
      console.error('Erreur de récupération des exercices', error);
    }
  };

  // Ajouter ou mettre à jour un exercice
  const handleAddExercice = async (e) => {
    e.preventDefault();
    const exerciceData = { patient_id: patientId, type, description, image_path: imagePath };

    try {
      if (editingExercice) {
        // Modifier un exercice existant
        await axios.put(`${API_URL}/${editingExercice.id}`, exerciceData);
      } else {
        // Ajouter un nouvel exercice
        await axios.post(API_URL, exerciceData);
      }

      // Réinitialiser le formulaire et recharger les exercices
      resetForm();
      fetchExercices();
    } catch (error) {
      console.error('Erreur de soumission de l\'exercice', error);
    }
  };

  // Supprimer un exercice
  const handleDeleteExercice = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchExercices();
    } catch (error) {
      console.error('Erreur de suppression de l\'exercice', error);
    }
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setIsAddMode(false);
    setEditingExercice(null);
    setPatientId('');
    setType('');
    setDescription('');
    setImagePath(null);
  };

  // Initialiser les données de l'exercice à modifier
  const handleEditExercice = (exercice) => {
    setIsAddMode(true);
    setEditingExercice(exercice);
    setPatientId(exercice.patient_id);
    setType(exercice.type);
    setDescription(exercice.description);
    setImagePath(exercice.image_path);
  };

  // Charger les exercices et les patients au démarrage
  useEffect(() => {
    fetchExercices();
    fetchPatients(); // Charger la liste des patients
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
          <h2>{isAddMode ? 'Modifier' : 'Ajouter'} un exercice</h2>
          <form onSubmit={handleAddExercice} className="exercice-form">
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
                    {patient.name} (ID: {patient.id})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Type d'Exercice</label>
              <input
                type="text"
                value={type}
                onChange={(e) => setType(e.target.value)}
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
            <div className="form-group">
              <label>Image</label>
              <input
                type="file"
                onChange={(e) => setImagePath(e.target.files[0])}
                className="form-input"
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-submit">{isAddMode ? 'Mettre à jour' : 'Ajouter'} l'exercice</button>
              <button type="button" onClick={resetForm} className="btn-cancel">Annuler</button>
            </div>
          </form>
        </div>

        {/* Liste des exercices */}
        <div className="exercice-list-container">
          <h2>Liste des exercices</h2>
          <table className="seance-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient ID</th>
                <th>Type</th>
                <th>Description</th>
                <th>Image</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {exercices.map((exercice) => (
                <tr key={exercice.id}>
                  <td>{exercice.id}</td>
                  <td>{exercice.patient_id}</td>
                  <td>{exercice.type}</td>
                  <td>{exercice.description}</td>
                  <td><img src={`http://localhost:8000/storage/${exercice.image_path}`} alt="image" width={100} height={100} className="image-preview" /></td>
                  <td>
                    <button onClick={() => handleEditExercice(exercice)}>Modifier</button>
                    <button onClick={() => handleDeleteExercice(exercice.id)}>Supprimer</button>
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

export default Exercice;
