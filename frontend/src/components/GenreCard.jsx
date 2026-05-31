import React from 'react';

const GenreCard = ({ genre, onClick }) => {
    return (
        <div className="card" onClick={onClick} style={{ cursor: 'pointer' }}>
            {genre.name}
        </div>
    );
};

export default GenreCard;