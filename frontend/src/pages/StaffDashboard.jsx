import { useState, useEffect } from 'react';
import api from '../api/axios';

const StaffDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('stats/')
            .then(res => {
                setStats(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading || !stats) return <main><div className="loading">Loading...</div></main>;

    return (
        <main className="staff-dashboard">
            <header className="page-header">
                <h1>Staff Dashboard</h1>
            </header>

            {/* Utilisation de la classe .grid existante */}
            <div className="grid">
                <div className="card stat-card">
                    <span className="stat-label">TOTAL MOVIES</span>
                    <span className="stat-value">{stats.movies_count}</span>
                </div>
                <div className="card stat-card">
                    <span className="stat-label">TOTAL REVIEWS</span>
                    <span className="stat-value">{stats.reviews_count}</span>
                </div>
                <div className="card stat-card">
                    <span className="stat-label">TOTAL USERS</span>
                    <span className="stat-value">{stats.users_count}</span>
                </div>
                <div className="card stat-card">
                    <span className="stat-label">AVERAGE RATING</span>
                    <span className="stat-value">{stats.avg_rating.toFixed(1)}</span>
                </div>
            </div>

            <section className="synopsis-box top-movies-list">
                <h2>Top Rated Movies</h2>
                <div className="movie-rows">
                    {stats.top_movies.map((m, i) => (
                        <div key={i} className="dashboard-row">
                            <span className="title">{m.movie__title}</span>
                            <span className="rating">⭐ {m.avg_rating.toFixed(1)}</span>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default StaffDashboard;