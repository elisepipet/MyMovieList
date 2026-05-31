import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import MovieDetails from './pages/MovieDetails';
import RateMovie from './pages/RateMovie';
import Genres from './pages/Genres';
import GenreDetailsPage from './pages/GenreDetailsPage';
import Favorites from './pages/Favorites';
import StaffDashboard from './pages/StaffDashboard';

import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Navbar';
import Signup from './pages/Signup';

function App() {
  return (
    <Router>
      <Sidebar /> {/* It will appear on all pages */}
      <div className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/movies/:id" element={<ProtectedRoute><MovieDetails /></ProtectedRoute>} />
          <Route path="/add" element={<ProtectedRoute><RateMovie /></ProtectedRoute>} />
          <Route path="/stats" element={<ProtectedRoute><StaffDashboard /></ProtectedRoute>} />
          <Route path="/genres" element={<ProtectedRoute><Genres /></ProtectedRoute>} />
          <Route path="/genres/:id" element={<ProtectedRoute><GenreDetailsPage /></ProtectedRoute>} />
          <Route path="/favorites/" element={<ProtectedRoute><Favorites /></ProtectedRoute>} />

          {/* Home is now protected */}
          <Route path="/" element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;