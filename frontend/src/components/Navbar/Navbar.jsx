import { useContext, useState } from 'react'
import "./Navbar.css"
import { assets } from '../../assets/assets'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../Context/storeContext'

const Navbar = ({ setLogin, setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const [showSearch, setShowSearch] = useState(false);
  const { getTotalCartAmount, token, setToken, setCartItem, searchQuery, setSearchQuery } = useContext(StoreContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleOpenLogin = () => {
    if (setShowLogin) setShowLogin(true);
    if (setLogin) setLogin(true);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    if (setCartItem) setCartItem({});
    navigate("/");
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (location.pathname !== "/") {
      navigate("/");
    }
    setTimeout(() => {
      const el = document.getElementById("food-display");
      if (el && value.trim().length === 1) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 50);
  };

  const toggleSearch = () => {
    if (showSearch && searchQuery) {
      setSearchQuery("");
    }
    setShowSearch((prev) => !prev);
  };

  return (
    <div className='navbar'>
      <Link to='/'><img src={assets.logo} alt="logo" className='logo' /></Link>
      <ul className='navbar-menu'>
        <Link to="/" onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>Home</Link>
        <a href='#explore-menu' onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>Menu</a>
        <a href='#app-download' onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>Mobile App</a>
        <a href='#footer' onClick={() => setMenu("contact-us")} className={menu === "contact-us" ? "active" : ""}>Contact us</a>
      </ul>

      <div className='navbar-right'>
        <div className="navbar-search-wrapper">
          {showSearch ? (
            <div className="navbar-search-input-box">
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={handleSearchChange}
                autoFocus
              />
              {searchQuery ? (
                <span className="navbar-search-clear" onClick={() => setSearchQuery("")}>×</span>
              ) : null}
            </div>
          ) : null}
          <img
            src={assets.search_icon}
            alt="search icon"
            className="navbar-search-trigger"
            onClick={toggleSearch}
          />
        </div>
        <div className="navbar-search-icon">
          <Link to='/cart'><img src={assets.basket_icon} alt="basket icon" /></Link>
          <div className={getTotalCartAmount() > 0 ? "dot" : ""}></div>
        </div>

        {!token ? (
          <button onClick={handleOpenLogin}>Sign In</button>
        ) : (
          <div className="navbar-profile">
            <img src={assets.profile_icon} alt="profile" />
            <ul className='nav-profile-dropdown'>
              <li onClick={() => navigate('/myorders')}>
                <img src={assets.bag_icon} alt="orders" />
                <p>Orders</p>
              </li>
              <hr />
              <li onClick={logout}>
                <img src={assets.logout_icon} alt="logout" />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
