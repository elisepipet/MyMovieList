import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios'; 
import GenreCard from '../components/GenreCard';

const Genres = () => {
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchGenres = async () => {
            try {
                const token = localStorage.getItem('token');
                
                if (!token) {
                    navigate('/login');
                    return;
                }

                const response = await api.get('genres/'); 
                setGenres(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching genres", err);
                setError('Unable to load genres.');
                setLoading(false);
                if (err.response && err.response.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                }
            }
        };

        fetchGenres();
    }, [navigate]);

    if (loading) return <div className="main-content">Loading genres...</div>;
    if (error) return <div className="main-content"><div className="error-text">{error}</div></div>;

    return (
        <div className="main-content">
            {/* Header similar to list_genres.html */}
            <header>Genres</header>
            
            <div className="grid">
                {genres.map((genre) => (
                    <GenreCard 
                        key={genre.id} 
                        genre={genre} 
                        // Redirect to genre detail page
                        onClick={() => navigate(`/genres/${genre.id}`)} 
                    />
                ))}
            </div>
        </div>
    );
};

export default Genres;