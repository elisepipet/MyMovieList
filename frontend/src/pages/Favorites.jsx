import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import FavoriteMovieCard from '../components/FavoriteMovieCard';

const Favorites = () => {
    const [reviews, setReviews] = useState([]); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchFavorites = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    navigate('/login');
                    return;
                }

                const response = await api.get('reviews/');
                
                const allReviews = Array.isArray(response.data) ? response.data : [];
                console.log(allReviews);
                const favoriteReviews = allReviews.filter(r => r.isfavorite === true);
                
                setReviews(favoriteReviews);
                setLoading(false);
            } catch (err) {
                console.error("API Error:", err);
                setError('Unable to load favorites.');
                setLoading(false);
            }
        };

        fetchFavorites();
    }, [navigate]);

    if (loading) return <div className="main-content">Loading...</div>;

    return (
        <div className="main-content">
            {/* Header corresponding to favorites.html */}
            <header>Welcome !</header>

            <div className="grid" id="movieGrid">
                {reviews.length > 0 ? (
                    reviews.map((review) => (
                        <Link 
                            to={`/movies/${review.movie?.id}`} 
                            key={review.id}
                            style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                            <FavoriteMovieCard review={review} />
                        </Link>
                    ))
                ) : (
                    <div className="main-content">No favorites found.</div>
                )}
            </div>
        </div>
    );
};

export default Favorites;