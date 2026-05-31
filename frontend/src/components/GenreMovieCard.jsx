import React from 'react';

const GenreMovieCard = ({ movie }) => {
    return (
        <div className="card">
            {/* Using movie.image and movie.title according to your API schema */}
            <img src={movie.image} alt={movie.title} />
            <div className="title">
                {movie.title}
                {/* Note: If the movies API doesn't return 'isfavorite',
                    this part will remain empty or needs to be linked to reviews */}
                <span className="like">{movie.isfavorite ? '❤️' : '🤍'}</span>
            </div>
            <div className="director" style={{ fontSize: '0.8rem', opacity: 0.8 }}>
                Dir: {movie.director}
            </div>
        </div>
    );
};

export default GenreMovieCard;