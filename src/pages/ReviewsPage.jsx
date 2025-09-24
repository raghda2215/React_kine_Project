import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://127.0.0.1:8000/api/reviews';

const ReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [isAddMode, setIsAddMode] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(1);
  const [patientId, setPatientId] = useState(null); // Cette ligne peut être supprimée si tu ne veux pas de patient_id
  const navigate = useNavigate();

  const fetchReviews = async () => {
    try {
      const response = await axios.get(API_URL);
      setReviews(response.data);
    } catch (error) {
      console.error('Erreur lors de la récupération des avis', error);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    const reviewData = { review, rating };

    try {
      await axios.post(API_URL, reviewData);
      resetForm();
      fetchReviews();
    } catch (error) {
      console.error('Erreur de soumission de l\'avis', error);
    }
  };

  const handleDeleteReview = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchReviews();
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'avis', error);
    }
  };

  const resetForm = () => {
    setIsAddMode(false);
    setEditingReview(null);
    setReview('');
    setRating(1);
  };

  const handleEditReview = (reviewToEdit) => {
    setIsAddMode(true);
    setEditingReview(reviewToEdit);
    setReview(reviewToEdit.review);
    setRating(reviewToEdit.rating);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  return (
    <div>
      <h1>Gestion des Avis</h1>

      <div>
        <h2>{isAddMode ? 'Modifier' : 'Ajouter'} un avis</h2>
        <form onSubmit={handleAddReview}>
          <div>
            <label>Votre avis</label>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Note (1 à 5)</label>
            <input
              type="number"
              value={rating}
              min="1"
              max="5"
              onChange={(e) => setRating(e.target.value)}
              required
            />
          </div>
          <button type="submit">{isAddMode ? 'Mettre à jour' : 'Ajouter'} l'avis</button>
          <button type="button" onClick={resetForm}>Annuler</button>
        </form>
      </div>

      <div>
        <h2>Liste des avis</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Avis</th>
              <th>Note</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((reviewItem) => (
              <tr key={reviewItem.id}>
                <td>{reviewItem.id}</td>
                <td>{reviewItem.review}</td>
                <td>{reviewItem.rating}</td>
                <td>
                  <button onClick={() => handleEditReview(reviewItem)}>Modifier</button>
                  <button onClick={() => handleDeleteReview(reviewItem.id)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReviewsPage;
