import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import BookAppointment from './BookAppointment';  // Le composant de réservation de rendez-vous
import ReviewsPage from './ReviewsPage';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [showBookingForm, setShowBookingForm] = useState(false);
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [errorMessage, setErrorMessage] = useState(''); // Gestion des erreurs
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');

        if (!token) {
            setErrorMessage('Vous devez être connecté pour accéder à cette page.');
            navigate('/login');
        } else {
            // Vérification de la validité du token
            const decodedToken = JSON.parse(atob(token.split('.')[1]));
            const expirationTime = decodedToken.exp * 1000;
            const currentTime = Date.now();

            if (currentTime >= expirationTime) {
                localStorage.removeItem('token');
                setErrorMessage('Votre session a expiré, veuillez vous reconnecter.');
                navigate('/login');
            } else {
                // Récupérer les informations du profil utilisateur
                const fetchUserProfile = async () => {
                    try {
                        const response = await axios.get('http://localhost:8000/api/user', {
                            headers: { Authorization: `Bearer ${token}` }
                        });
                        setUser(response.data);  // Mettre à jour l'état avec les données utilisateur
                    } catch (error) {
                        console.error('Erreur lors de la récupération du profil', error);
                        setErrorMessage('Impossible de récupérer les informations du profil.'); // Afficher une erreur
                    }
                };
                fetchUserProfile();
            }
        }
    }, [navigate]);

    return (
        <div className="dashboard">
            {errorMessage && <div style={{ color: 'red', marginBottom: '20px' }}>{errorMessage}</div>} {/* Affichage des erreurs */}
            
            <h1>Bienvenue, {user ? user.name : 'Utilisateur'}</h1>

            {user && (
                <div className="profile-info">
                    <h2>Profil Utilisateur</h2>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Nom:</strong> {user.name}</p>
                </div>
            )}

            <div className="dashboard-actions">
                <button onClick={() => setShowBookingForm(!showBookingForm)}>
                    {showBookingForm ? 'Annuler Réservation' : 'Réserver un Rendez-vous'}
                </button>
                <button onClick={() => setShowReviewForm(!showReviewForm)}>
                    {showReviewForm ? 'Annuler Avis' : 'Ajouter un Avis'}
                </button>
            </div>

            {showBookingForm && <BookAppointment />}  {/* Afficher le formulaire de réservation */}
            
            {showReviewForm && <ReviewsPage />}

            <style jsx>{`
                .dashboard {
                    padding: 30px;
                    background-color: #f9f9f9;
                    border-radius: 8px;
                    width: 80%;
                    margin: 0 auto;
                }

                .profile-info {
                    margin-bottom: 20px;
                    background-color: #fff;
                    padding: 20px;
                    border-radius: 5px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }

                .dashboard-actions {
                    display: flex;
                    gap: 15px;
                    margin-bottom: 20px;
                }

                .dashboard-actions button {
                    background-color: #007bff;
                    color: white;
                    padding: 10px 20px;
                    font-size: 16px;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                }

                .dashboard-actions button:hover {
                    background-color: #0056b3;
                }

                .review-form {
                    background-color: #fff;
                    padding: 20px;
                    border-radius: 5px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }

                .review-form textarea {
                    width: 100%;
                    padding: 10px;
                    font-size: 16px;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    min-height: 150px;
                    resize: vertical;
                }

                .review-form button {
                    margin-top: 10px;
                    background-color: #007bff;
                    color: white;
                    padding: 10px 20px;
                    font-size: 16px;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                }

                .review-form button:hover {
                    background-color: #0056b3;
                }
            `}</style>
        </div>
    );
};

export default Dashboard;
