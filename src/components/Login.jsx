import { useState } from 'react';

const Login = ({ onLogin, onRegister }) => {
    const [isRegistering, setIsRegistering] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [loginRole, setLoginRole] = useState('');
    const [loginId, setLoginId] = useState('');
    const [registerRole, setRegisterRole] = useState('');
    const [registerName, setRegisterName] = useState('');

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        await onLogin(loginId, loginRole);
        setIsLoading(false);
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        await onRegister(registerName, registerRole);
        setIsLoading(false);
        setIsRegistering(false);
    };

    if (isRegistering) {
        return (
            <div className="glass-card">
                <h2 className="component-title">Register New User</h2>
                <form onSubmit={handleRegisterSubmit}>
                    <select value={registerRole} onChange={(e) => setRegisterRole(e.target.value)} required>
                        <option value="">-- Select Role --</option>
                        <option value="farmer">Farmer</option>
                        <option value="distributor">Distributor</option>
                        <option value="retailer">Retailer</option>
                        <option value="consumer">Consumer</option>
                    </select>
                    <input type="text" value={registerName} onChange={(e) => setRegisterName(e.target.value)} placeholder="Enter Your Full Name" required />
                    <button type="submit" className="button-secondary" disabled={isLoading}>
                        {isLoading ? 'Registering...' : 'Register'}
                    </button>
                </form>
                <button onClick={() => setIsRegistering(false)} className="back-to-login-btn">
                    ⬅ Back to Login
                </button>
            </div>
        );
    }

    return (
        <div className="glass-card">
            <h2 className="component-title">AgriChain Login</h2>
            <form onSubmit={handleLoginSubmit}>
                <select value={loginRole} onChange={(e) => setLoginRole(e.target.value)} required>
                    <option value="">Select Role</option>
                    <option value="farmer">Farmer</option>
                    <option value="distributor">Distributor</option>
                    <option value="retailer">Retailer</option>
                    <option value="consumer">Consumer</option>
                </select>
                <input type="text" value={loginId} onChange={(e) => setLoginId(e.target.value)} placeholder="Enter Your ID" required />
                <button type="submit" className="button-primary" disabled={isLoading}>
                    {isLoading ? 'Logging In...' : 'Login'}
                </button>
            </form>
            <button onClick={() => setIsRegistering(true)} className="button-secondary">
                Register a New Account
            </button>
        </div>
    );
};

export default Login;