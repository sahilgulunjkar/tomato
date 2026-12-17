import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { assets } from '../../assets/assets';
import './AdminLogin.css';

const AdminLogin = ({ url, setToken }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post(`${url}/api/user/admin`, {
                email: email.trim(),
                password,
            });
            if (response.data.success && response.data.token) {
                localStorage.setItem('adminToken', response.data.token);
                setToken(response.data.token);
                toast.success('Signed in to Admin Panel');
            } else {
                toast.error(response.data.message || 'Invalid credentials');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Admin sign in failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login">
            <form className="admin-login-card" onSubmit={onSubmitHandler}>
                <img src={assets.logo} alt="Tomato Admin" className="admin-login-logo" />
                <h2>Admin Panel Sign In</h2>
                <p className="admin-login-subtitle">Enter your admin credentials to manage menu items and orders.</p>

                <div className="admin-login-field">
                    <label htmlFor="admin-email">Admin Email</label>
                    <input
                        id="admin-email"
                        type="email"
                        placeholder="admin@tomato.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="username"
                    />
                </div>

                <div className="admin-login-field">
                    <label htmlFor="admin-password">Admin Password</label>
                    <input
                        id="admin-password"
                        type="password"
                        placeholder="Enter admin password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Signing in...' : 'Sign In'}
                </button>
            </form>
        </div>
    );
};

export default AdminLogin;
