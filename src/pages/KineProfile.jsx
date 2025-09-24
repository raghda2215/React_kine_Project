import React, { useEffect, useState } from 'react';
import axios from 'axios';

const KineProfile = () => {
    const [kineData, setKineData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Obtenez le token JWT du localStorage ou du state global
        const token = localStorage.getItem('token');
        
        axios.get('/api/kine/profile', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        .then(response => {
            setKineData(response.data);
            setLoading(false);
        })
        .catch(error => {
            console.error('Error fetching kine profile:', error);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!kineData) {
        return <div>Unable to load profile.</div>;
    }

    return (
        <div>
            <h1>{kineData.name}'s Profile</h1>
            <p>Email: {kineData.email}</p>
            <p>Role: {kineData.role}</p>
            <p>Status: {kineData.isActive ? 'Active' : 'Inactive'}</p>
            <img src={kineData.avatar} alt={kineData.name} />
        </div>
    );
};

export default KineProfile;
