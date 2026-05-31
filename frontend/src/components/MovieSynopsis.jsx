import React from 'react';

const MovieSynopsis = ({ summary }) => (
    <div className="synopsis-box">
        <h3>Synopsis</h3>
        <p>{summary || "No summary available."}</p>
    </div>
);
export default MovieSynopsis;