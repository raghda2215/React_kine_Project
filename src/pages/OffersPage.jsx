import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OffersPage = () => {
    const [offres, setOffres] = useState([]);
    const [category, setCategory] = useState('Physical Therapy');

    useEffect(() => {
        // Appeler l'API pour récupérer les offres en fonction de la catégorie sélectionnée
        axios.get(`http://localhost/api/offers/${category}`)
            .then(response => {
                setOffres(response.data);
            })
            .catch(error => {
                console.error('Erreur lors de la récupération des offres:', error);
            });
    }, [category]); // Appel de l'API chaque fois que la catégorie change

    return (
        <div>
            <h1>Offres de {category}</h1>
            <ul>
                {offres.length > 0 ? (
                    offres.map(offre => (
                        <li key={offre.id}>
                            <h3>{offre.titre}</h3>
                            <p>{offre.description}</p>
                            <p>Prix: {offre.prix}</p>
                            <img src={`http://localhost/storage/${offre.image_path}`} alt={offre.titre} />
                        </li>
                    ))
                ) : (
                    <p>Aucune offre disponible pour cette catégorie.</p>
                )}
            </ul>
        </div>
    );
}

export default OffersPage;
