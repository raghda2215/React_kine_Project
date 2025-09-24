import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const BookAppointment = () => {
    const [availableDates, setAvailableDates] = useState([]);
    const [date, setDate] = useState(new Date());
    const [time, setTime] = useState('');
    const [description, setDescription] = useState('');
    const [availableTimes, setAvailableTimes] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        
        if (!token) {
            navigate('/login');
        } else {
            fetchAvailableDates();
        }
    }, [navigate]);

    const fetchAvailableDates = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await axios.get('http://localhost:8000/api/rendezvous/available-dates', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setAvailableDates(Object.values(response.data));
        } catch (error) {
            console.error('Erreur lors de la récupération des dates disponibles', error);
            if (error.response && error.response.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
            }
        }
    };

    const handleDateChange = async (newDate) => {
        setDate(newDate);
        const formattedDate = newDate.toISOString().split('T')[0];

        const token = localStorage.getItem('token');
        try {
            const response = await axios.get(`http://localhost:8000/api/rendezvous/check?date=${formattedDate}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setAvailableTimes(response.data);
            setTime('');
        } catch (error) {
            console.error('Erreur lors de la vérification des heures disponibles', error);
        }
    };

    const handleBook = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Vous devez être connecté pour réserver un rendez-vous.');
            navigate('/login');
            return;
        }

        try {
            const formattedDate = date.toISOString().split('T')[0];
            await axios.post('http://localhost:8000/api/rendezvous', { 
                date: formattedDate, 
                heure: time, 
                description 
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Rendez-vous réservé avec succès !');
            setDate(new Date());
            setTime('');
            setDescription('');
            setAvailableTimes([]);
            await fetchAvailableDates();
        } catch (error) {
            if (error.response) {
                console.error('Erreur lors de la réservation', error.response.data);
                alert(`Erreur: ${error.response.data.error || 'Erreur inconnue'}`);
            } else {
                console.error('Erreur lors de la réservation', error.message);
                alert('Erreur lors de la réservation: ' + error.message);
            }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <>
            <div className="appointment-form">
                <div className="header">
                    <h2 className="form-title">Réservez votre rendez-vous</h2>
                    <button onClick={handleLogout} className="btn btn-secondary">Déconnexion</button>
                </div>
                <form onSubmit={handleBook} className="form">
                    <div className="form-group">
                        <label htmlFor="date" className="form-label">Sélectionnez une date</label>
                        <Calendar
                            onChange={handleDateChange}
                            value={date}
                            tileDisabled={({ date }) => !availableDates.includes(date.toISOString().split('T')[0])}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="time" className="form-label">Heure</label>
                        <select 
                            id="time" 
                            value={time} 
                            onChange={(e) => setTime(e.target.value)} 
                            required 
                            className="form-control"
                        >
                            <option value="">Choisissez une heure</option>
                            {availableTimes.map((time, index) => (
                                <option key={index} value={time}>{time}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="description" className="form-label">Description</label>
                        <input 
                            id="description" 
                            type="text" 
                            value={description} 
                            onChange={(e) => setDescription(e.target.value)} 
                            placeholder="Description" 
                            className="form-control"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">Réserver</button>
                </form>
            </div>

            <style jsx>{`
                .appointment-form {
                    background-color: #f9f9f9;
                    padding: 30px;
                    border-radius: 8px;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
                    width: 80%;
                    margin: 0 auto;
                }

                .header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .form-title {
                    font-size: 24px;
                    font-weight: 600;
                }

                .form {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                }
                    
            `}</style>
        </>
    );
};

export default BookAppointment;