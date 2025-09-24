import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ServicesPage = () => {
    const [offres, setOffres] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        axios.get('http://localhost:8000/api/offres')
            .then(response => {
                setOffres(response.data);
                setLoading(false);
            })
            .catch(error => {
                setError('Erreur lors du chargement des offres');
                setLoading(false);
            });
    }, []);

    return (
        <section className="services section-padding">
            <div className="container">
                <div className="row">
                    <div className="col-12 text-center">
                        <h2 className="section-title">Nos Offres</h2>
                    </div>
                </div>
                <div className="row">
                    {loading ? (
                        <p>Chargement...</p>
                    ) : error ? (
                        <p>{error}</p>
                    ) : (
                        offres.map((offre) => (
                            <div className="col-lg-4 col-md-6 mb-4" key={offre.id}>
                                <div className="service-item">
                           {/* Utilisation du chemin relatif dans le src de l'image */}
                           <img src={`http://localhost:8000/storage/${offre.image_path}`} alt={offre.titre} width={100} height={100} />

                                    <h3>{offre.titre}</h3>
                                    <p>{offre.description}</p>
                                    <span className="service-price">{offre.prix} TND</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
};

export default ServicesPage;
