import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

// Import des composants
import MovieHeader from '../components/MovieHeader';
import MovieHero from '../components/MovieHero';
import MovieSynopsis from '../components/MovieSynopsis';

const MovieDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [reviewData, setReviewData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // 🔥 NEW STATES
    const [isEditing, setIsEditing] = useState(false);
    const [newRating, setNewRating] = useState(0);

    useEffect(() => {
        const fetchMovieDetails = async () => {
            try {
                const response = await api.get(`reviews/${id}/`);
                setReviewData(response.data);
                setNewRating(response.data.rating); // 🔥 init rating
            } catch (err) {
                setError('Unable to load details.');
            } finally {
                setLoading(false);
            }
        };
        fetchMovieDetails();
    }, [id]);

    const handleToggleFavorite = async () => {
        try {
            const newIsFavorite = !reviewData.isfavorite;
            const payload = { ...reviewData, isfavorite: newIsFavorite };

            const response = await api.put(`reviews/${id}/`, payload);
            setReviewData(response.data);
        } catch (err) { 
            console.error(err); 
        }
    };

    // 🔥 NEW FUNCTION (UPDATE REVIEW)
    const handleUpdateReview = async () => {
        try {
            const payload = {
                ...reviewData,
                rating: newRating,
            };

            const response = await api.put(`reviews/${id}/`, payload);

            setReviewData(response.data);
            setIsEditing(false);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async () => {
        if (window.confirm("Delete this movie?")) {
            try {
                // 🔥 FIX : delete review, not movie
                await api.delete(`reviews/${id}/`);
                navigate('/');
            } catch (err) { 
                console.error(err); 
            }
        }
    };

    if (loading) return <div className="main-content">Loading...</div>;
    if (error || !reviewData) return <div className="main-content">{error || "No movie found."}</div>;

    return (
        <div className="main-content">
            <MovieHeader 
                isFavorite={reviewData.isfavorite} 
                onToggle={handleToggleFavorite} 
                onDelete={handleDelete} 
            />

            <MovieHero 
                movie={reviewData.movie_details} 
                rating={reviewData.rating}
                isFavorite={reviewData.isfavorite}
            />

            {/* 🔥 EDIT REVIEW SECTION */}
            <div style={{ marginTop: "20px" }}>
                {!isEditing ? (
                    <button onClick={() => setIsEditing(true)}>
                        Edit review
                    </button>
                ) : (
                    <div>
                        <label>Rating: </label>
                        <input
                            type="number"
                            min="1"
                            max="5"
                            value={newRating}
                            onChange={(e) => setNewRating(e.target.value)}
                        />

                        <div style={{ marginTop: "10px" }}>
                            <button onClick={handleUpdateReview}>Save</button>
                            <button onClick={() => setIsEditing(false)}>Cancel</button>
                        </div>
                    </div>
                )}
            </div>

            <MovieSynopsis summary={reviewData.movie_details.summary} />
        </div>
    );
};

export default MovieDetailsPage;