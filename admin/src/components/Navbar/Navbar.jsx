import './Navbar.css'
import { assets } from '../../assets/assets'

const Navbar = ({ onLogout }) => {
    return (
        <div className="navbar">
            <img className="logo" src={assets.logo} alt="Tomato Admin" />
            <div className="navbar-actions">
                {onLogout ? (
                    <button type="button" className="admin-logout-btn" onClick={onLogout}>
                        Logout
                    </button>
                ) : null}
                <img className="profile" src={assets.user} alt="Admin profile" />
            </div>
        </div>
    )
}

export default Navbar