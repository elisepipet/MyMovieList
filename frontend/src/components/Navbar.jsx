import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../api/axios';

const Sidebar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const [isStaff, setIsStaff] = useState(false);

    useEffect(() => {
        const checkStaffStatus = async () => {
            if (token) {
                try {
                    const response = await api.get('user/');
                    // Ton log montre que c'est un tableau [ { "is_staff": false, ... } ]
                    if (response.data && response.data.length > 0) {
                        setIsStaff(response.data[0].is_staff);
                    }
                } catch (err) {
                    console.error("Erreur de vérification staff", err);
                    setIsStaff(false);
                }
            }
        };

        checkStaffStatus();
    }, [token]);

    const handleLogout = () => {
        localStorage.clear(); // Nettoie tout (token, refresh, etc.)
        setIsStaff(false);
        navigate('/login');
    };

    return (
        <aside className="sidebar">
            <div className="logo-section">
                <span className="logo-icon">🎬</span>
                <span className="logo-text">My Movie List</span>
            </div>
            
            <nav className="nav-menu">
                <Link to="/">Home</Link>
                {/* Liens visibles seulement si connecté */}
                {token && (
                    <>
                        <Link to="/add">Rate new movies</Link>
                        <Link to="/favorites">Favorites</Link>
                    </>
                )}
                <Link to="/genres">Genres</Link>

                {/* LIEN STAFF : Apparaît seulement si is_staff est true dans ton JSON */}
                {token && isStaff && (
                    <Link to="/stats">
                        Admin Stats
                    </Link>
                )}
                
                {!token ? (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Signup</Link>
                    </>
                ) : (
                    <button onClick={handleLogout} className="logout-link">Logout</button>
                )}
            </nav>
        </aside>
    );
};

export default Sidebar;