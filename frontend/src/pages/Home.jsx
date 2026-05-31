import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios'; 
import MovieCard from '../components/MovieCard';

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const token = localStorage.getItem('token');
                
                if (!token) {
                    navigate('/login');
                    return;
                }

                const response = await api.get('reviews/');
                
                setMovies(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching movies", err);
                setError('Unable to load movies. Please log in again.');
                setLoading(false);
                if (err.response && err.response.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                }
            }
        };

        fetchMovies();
    }, [navigate]);

    if (loading) return <div className="main-content">Loading movies...</div>;
    if (error) return <div className="main-content"><div className="error-text">{error}</div></div>;

    return (
        <div className="main-content">
            <header>My Movie List</header>
            
            <div className="grid">
                {movies.map((movie) => (
                    <MovieCard 
                        key={movie.id} 
                        movie={movie} 
                        onClick={() => navigate(`/movies/${movie.id}`)} 
                    />
                ))}
            </div>
        </div>
    );
};

export default Home;