import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const RateMovie = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        director: '',
        released_year: '',
        summary: '',
        duration: '',
        genre: '',
        image: '',
        rating: '1',
        isfavorite: false
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }
            const genresResponse = await api.get('genres/');
            const genres = genresResponse.data;
            
            let genreId;
            const existingGenre = genres.find(
                g => g.name.toLowerCase() === formData.genre.toLowerCase()
            );

            if (existingGenre) {
                genreId = existingGenre.id;
            } else {
                const newGenreResponse = await api.post('genres/', { 
                    name: formData.genre 
                });
                genreId = newGenreResponse.data.id;
            }
            const movieResponse = await api.post('movies/', {
                "title": formData.title,
                "director": formData.director,
                "released_year": formData.released_year,
                "summary": formData.summary,
                "duration": formData.duration,
                "genre": genreId,
                "image": formData.image,
            });

            const user = await api.get('user/');
            const createdMovieId = movieResponse.data.id;
            const userId = user.data[0].id;
    
            await api.post('reviews/', {
                "user" : userId,
                "movie": createdMovieId,
                "isfavorite": formData.isfavorite,
                "rating": Number(formData.rating)
            });

            navigate('/');

        } catch (err) {
            console.error("Error when sending:", err);
            setError("Error adding the movie. Please check the data.");
            setLoading(false);
        }
    };

    return (
        <div className="main-content">
            <header>Rate new movies ...</header>

            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    {error && <div className="error-text">{error}</div>}

                    <h2>Movie information</h2>

                    <div className="form-group">
                        <label>Title</label>
                        <input type="text" name="title" value={formData.title} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Director</label>
                        <input type="text" name="director" value={formData.director} onChange={handleChange} required />
                    </div>

                    <div className="form-group row">
                        <div className="col">
                            <label>Released year</label>
                            <input type="number" name="released_year" value={formData.released_year} onChange={handleChange} required />
                        </div>
                        <div className="col">
                            <label>Duration (ex: 02:15:00)</label>
                            <input type="text" name="duration" value={formData.duration} onChange={handleChange} placeholder="HH:MM:SS" required />
                        </div>
                    </div>

                    {/* THE GENRE FIELD HAS BECOME A TEXT INPUT AGAIN */}
                    <div className="form-group">
                        <label>Genre</label>
                        <input type="text" name="genre" value={formData.genre} onChange={handleChange} placeholder="Action, Drama, Comedy..." required />
                    </div>

                    <div className="form-group">
                        <label>Summary</label>
                        <textarea name="summary" value={formData.summary} onChange={handleChange} rows="4" required></textarea>
                    </div>

                    <div className="form-group">
                        <label>Image (URL)</label>
                        <input type="url" name="image" value={formData.image} onChange={handleChange} placeholder="https://..." />
                    </div>

                    <h2 style={{ marginTop: '40px' }}>Your review</h2>

                    <div className="form-group rating-group">
                        <label>Rating</label>
                        <div className="rating-stars">
                            {[5, 4, 3, 2, 1].map((star) => (
                                <React.Fragment key={star}>
                                    <input
                                        type="radio"
                                        name="rating"
                                        value={star}
                                        id={`star${star}`}
                                        checked={Number(formData.rating) === star}
                                        onChange={handleChange}
                                    />
                                    <label htmlFor={`star${star}`}>★</label>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    <div className="form-group checkbox-group">
                        <input
                            type="checkbox"
                            name="isfavorite"
                            id="isfavorite"
                            checked={formData.isfavorite}
                            onChange={handleChange}
                        />
                        <label htmlFor="isfavorite">  Favorite ?</label>
                    </div>

                    <button type="submit" disabled={loading} style={{ marginTop: '20px' }}>
                        {loading ? 'Adding...' : 'Add Movie'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RateMovie;