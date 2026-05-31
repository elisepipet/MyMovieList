import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('token'); // Check if JWT exists
    
    if (!token) {
        // If no token, forced redirect to login
        return <Navigate to="/login" />;
    }
    return children;
};

export default ProtectedRoute;