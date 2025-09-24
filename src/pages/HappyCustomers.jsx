import React, { useEffect, useState } from 'react';
import axios from 'axios';

const HappyCustomers = () => {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get(process.env.REACT_APP_API_URL + '/reviews');
        if (response.data && Array.isArray(response.data)) {
          setReviews(response.data);
        } else {
          setError('Données invalides reçues');
        }
      } catch (err) {
        setError('Erreur lors de la récupération des avis');
        console.error('Erreur:', err);
      }
    };

    fetchReviews();
  }, []);

  return (
    <div className="site-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-md-12 text-center">
            <h2 className="site-section-heading text-center font-secondary">Happy Customers</h2>
          </div>
        </div>
        {error ? (
          <div className="alert alert-danger text-center">{error}</div>
        ) : (
          <div className="row">
            <div className="col-12">
              <div className="owl-carousel-2 owl-carousel">
                {reviews.length > 0 ? (
                  reviews.map((review, index) => (
                    <div key={index} className="d-block block-testimony mx-auto text-center">
                      <div className="person w-25 mx-auto mb-4">
                        <img
                          src={`images/${review.patient?.profile_picture || 'default.jpg'}`}
                          alt="Patient"
                          className="img-fluid rounded-circle w-50 mx-auto"
                        />
                      </div>
                      <div>
                        <h2 className="h5 mb-4">{review.patient?.name || 'Anonyme'}</h2>
                        <blockquote>
                          &ldquo;{review.review || 'Aucun avis disponible'}&rdquo;
                        </blockquote>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center">Aucun avis pour le moment.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HappyCustomers;
