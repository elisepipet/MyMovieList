import React from 'react';

const MovieHero = ({ movie, rating, isFavorite }) => (
    <div className="movie-detail-wrapper">
        <div className="movie-poster-section">
            <img src={movie.image || "placeholder.png"} alt={movie.title} />
        </div>
        <div className="movie-info-section">
            <h1>{movie.title} {isFavorite ? '❤️' : ''}</h1>
            <div className="movie-meta">
                <p>🎜 <strong>Director:</strong> {movie.director}</p>
                <p>📅 <strong>Year:</strong> {movie.released_year}</p>
                <p>⏱️ <strong>Duration:</strong> {movie.duration}</p>
                <p>⭐ <strong>Rating:</strong> {rating}/5</p>
                <p>🏷️ <strong>Genre:</strong> {movie.genre_name}</p>
            </div>
        </div>
    </div>
);
export default MovieHero;