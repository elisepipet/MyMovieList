import React from 'react';

const FavoriteMovieCard = ({ review }) => {
    return (
        <div className="card">
            <img src={review.movie_details.image} alt={review.movie_details.title} />
            <div className="title">
                {review.movie_details.title}
                <span className="like">
                    {review.isfavorite ? '❤️' : '🤍'}
                </span>
            </div>
            <div className="rating">★ {review.rating}/5</div>
        </div>
    );
};

export default FavoriteMovieCard;