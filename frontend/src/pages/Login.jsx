import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Login = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('token/', credentials);
            localStorage.setItem('token', response.data.access);
            localStorage.setItem('refresh', response.data.refresh);
            window.location.href = '/'; 
        } catch (err) {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="login-wrapper">
            <header>Login</header>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    name="username" 
                    placeholder="Username"
                    onChange={handleChange} 
                    required 
                />
                
                <input 
                    type="password" 
                    name="password" 
                    placeholder="Password"
                    onChange={handleChange} 
                    required 
                />
                
                {error && <p className="error-text">{error}</p>}
                
                <button type="submit">Sign In</button>
            </form>
        </div>
    );
};

export default Login;