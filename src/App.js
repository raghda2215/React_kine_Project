import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ServicesPage from './pages/ServicesPage';
import BookAppointment from './pages/BookAppointment';
import Homeadmin from './admin/Homeadmin';
import Seance from './admin/Seance';
import ExercicePage from './admin/ExercicePage';
import Facture from './admin/Facture';
import AddOffre from './admin/AddOffre';
import ReviewsPage from './pages/ReviewsPage';
import Dashboard from './pages/Dashboard';
import KineProfile from './pages/KineProfile';
import FactureStatistics from './admin/FactureStatistics';

// Composant de protection des routes
const PrivateRoute = ({ element }) => {
  const location = useLocation();
  const isAuthenticated = localStorage.getItem('token');  // Vérifie si le token existe

  // Si l'utilisateur n'est pas connecté, redirection vers la page login
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return element;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes accessibles à tous */}
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/' element={<Home />} />
        <Route path='/review' element={<ReviewsPage />} />
        <Route path='/OffersPage' element={<ServicesPage />} />
        <Route path='/testrendevous' element={<BookAppointment />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/kine' element={<KineProfile />} />

        {/* Routes protégées par authentification */}
        <Route path='/admin' element={<PrivateRoute element={<Homeadmin />} />} />
        <Route path='/seances' element={<PrivateRoute element={<Seance />} />} />
        <Route path='/ajouter-offre' element={<PrivateRoute element={<AddOffre />} />} />
        <Route path='/exercice' element={<PrivateRoute element={<ExercicePage />} />} />
        <Route path='/facture' element={<PrivateRoute element={<Facture />} />} />
        <Route path='/statistique' element={<PrivateRoute element={<FactureStatistics />} />} />

        {/* Redirection vers la page d'accueil si l'URL est inconnue */}
        <Route path='*' element={<Navigate to='/' />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

