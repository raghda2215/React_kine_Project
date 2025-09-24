import React, { useState } from 'react';
import axios from 'axios';

const AddOffreForm = () => {
    const [titre, setTitre] = useState('');
    const [description, setDescription] = useState('');
    const [prix, setPrix] = useState('');
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    // Gérer la soumission du formulaire
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('titre', titre);
        formData.append('description', description);
        formData.append('prix', prix);
        if (image) {
            formData.append('image', image);
        }

        setLoading(true);

        try {
            // Envoi de la requête POST
            const response = await axios.post('http://localhost:8000/api/offres', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            setLoading(false);
            setMessage('Offre ajoutée avec succès !');
            console.log(response.data);  // Afficher la réponse du serveur
        } catch (error) {
            setLoading(false);
            setMessage('Erreur lors de l\'ajout de l\'offre.');
            console.error(error);
        }
    };

    return (
        <div>
            <h2>Ajouter une Offre</h2>
            {message && <p>{message}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Titre</label>
                    <input
                        type="text"
                        value={titre}
                        onChange={(e) => setTitre(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Prix</label>
                    <input
                        type="number"
                        value={prix}
                        onChange={(e) => setPrix(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Image</label>
                    <input
                        type="file"
                        onChange={(e) => setImage(e.target.files[0])}
                    />
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? 'Envoi en cours...' : 'Ajouter l\'offre'}
                </button>
            </form>
        </div>
    );
};

export default AddOffreForm;
