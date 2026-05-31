import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Signup = () => {
    const [formData, setFormData] = useState({ 
        username: '', 
        email: '', 
        password: '', 
        confirmPassword: '' 
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Simple password verification
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        try {
            // 1. Call to the signup route we created in UserViewSet
            // The URL corresponds to /api/user/signup/ according to your configuration
            await api.post('user/signup/', {
                username: formData.username,
                email: formData.email,
                password: formData.password
            });

            // 2. Automatic login: we call the token route with the same credentials
            const loginResponse = await api.post('token/', {
                username: formData.username,
                password: formData.password
            });

            // 3. Token storage
            localStorage.setItem('token', loginResponse.data.access);
            localStorage.setItem('refresh', loginResponse.data.refresh);

            // 4. Redirect to home
            window.location.href = '/';
        } catch (err) {
            // Error handling (ex: username already taken)
            if (err.response && err.response.data) {
                const serverErrors = Object.values(err.response.data).flat().join(' ');
                setError(serverErrors || 'Error during registration');
            } else {
                setError('An error occurred');
            }
        }
    };

    return (
        <div className="login-wrapper">
            <header>Sign Up</header>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    name="username" 
                    placeholder="Username"
                    onChange={handleChange} 
                    required 
                />

                <input 
                    type="email" 
                    name="email" 
                    placeholder="Email"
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

                <input 
                    type="password" 
                    name="confirmPassword" 
                    placeholder="Confirm Password"
                    onChange={handleChange} 
                    required 
                />
                
                {error && <p className="error-text">{error}</p>}
                
                <button type="submit">Create Account</button>
            </form>
        </div>
    );
};

export default Signup;