import './Footer.css'
import { assets } from '../../assets/assets'
import { Link, useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate()

  const handleScroll = (id) => {
    navigate('/')
    setTimeout(() => {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }, 100)
  }

  return (
    <div className="footer" id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <Link to='/' onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                  <img src={assets.logo} alt="Tomato" />
                </Link>
                <p>Delivering your favorite meals hot, fresh, and right to your doorstep. Satisfy your cravings anytime with our wide selection of delicious cuisines crafted by the best local restaurants.</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt="Facebook" />
                    <img src={assets.twitter_icon} alt="Twitter" />
                    <img src={assets.linkedin_icon} alt="LinkedIn" />
                </div>
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li onClick={() => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Home</li>
                    <li onClick={() => handleScroll('footer')}>About us</li>
                    <li onClick={() => handleScroll('explore-menu')}>Delivery</li>
                    <li onClick={() => handleScroll('footer')}>Privacy policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li><a href="tel:+911234567890">+91 1234567890</a></li>
                    <li><a href="mailto:contact@tomato.com">contact@tomato.com</a></li>
                </ul>
            </div>
        </div>
        <hr />
        <p className='footer-copyright'>Copyright 2026 © Tomato.com - All Rights Reserved.</p>
    </div>
  )
}

export default Footer
