import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import GenreMovieCard from '../components/GenreMovieCard';

const GenreDetailsPage = () => {
    const { id } = useParams(); // Genre ID (ex: 1, 2, 3)
    const [filteredMovies, setFilteredMovies] = useState([]);
    const [genreName, setGenreName] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAndFilter = async () => {
            try {
                // Call to the provided endpoint: /api/movies/
                const response = await api.get('movies/');
                const allMovies = response.data;
                console.log(allMovies);

                // Manual filtering: compare movie.genre with the URL ID
                const matches = allMovies.filter(movie => movie.genre === Number(id));

                if (matches.length > 0) {
                    setGenreName(matches[0].genre_name);
                }

                setFilteredMovies(matches);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setError('Error loading movies.');
                setLoading(false);
            }
        };

        fetchAndFilter();
    }, [id]);

    if (loading) return <div className="main-content">Loading movies...</div>;
    if (error) return <div className="main-content"><div className="error-text">{error}</div></div>;

    return (
        <div className="main-content">
            {/* Structure matching genre_detail.html */}
            <header>{genreName || "Genre"} Movies</header>

            <div className="grid" id="movieGrid">
                {filteredMovies.length > 0 ? (
                    filteredMovies.map((movie) => (
                        <Link 
                            to={`/movies/${movie.id}`} 
                            key={movie.id} 
                            style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                            <GenreMovieCard movie={movie} />
                        </Link>
                    ))
                ) : (
                    <div className="error-text">No movies found for this genre.</div>
                )}
            </div>
        </div>
    );
};

export default GenreDetailsPage;