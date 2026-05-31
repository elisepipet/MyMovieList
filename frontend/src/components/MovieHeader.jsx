import React from 'react';

const MovieHeader = ({ isFavorite, onToggle, onDelete }) => (
    <div className="page-header">
        <header>Movie Details</header>
        <div className="favorite-button">
            <button onClick={onToggle}>
                {isFavorite ? '🤍 Remove from favorites' : '❤️ Add to favorites'}
            </button>
        </div>
        <div className="delete-button">
            <button onClick={onDelete} className="btn-delete">
                Delete
            </button>
        </div>
    </div>
);
export default MovieHeader;