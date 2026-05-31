import React from 'react';

const MovieCard = ({ movie, onClick }) => {
  const { movie_details, rating, isfavorite } = movie;

  return (
    <div className="movie-card" onClick={onClick}>
      <div className="poster-container">
        <img 
          src={movie_details.image} 
          alt={movie_details.title} 
          className="poster-img"
        />
        {/* Rating badge in the top right */}
        <div className="rating-badge">
          ⭐ {rating}/5
        </div>
        {/* Heart for favorites */}
        <div className={`favorite-heart ${isfavorite ? 'is-favorite' : ''}`}>
          {isfavorite ? '❤️' : '🤍'}
        </div>
      </div>

      <div className="movie-info">
        <h3 className="movie-title">{movie_details.title}</h3>
        
        <div className="movie-metadata">
          <span className="genre-tag">{movie_details.genre_name}</span>
          <span className="year-tag">{movie_details.released_year}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;