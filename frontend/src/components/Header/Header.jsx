import './Header.css'

const Header = () => {
  return (
    <div className='header'>
        <div className='header-content'>
            <h2>Order your food from here</h2>
            <p>Choose from a vast variety of delicious dishes and get them delivered to your doorstep in no time.</p>
            <a href='#explore-menu'><button>View Menu</button></a>
        </div>
    </div>
  )
}

export default Header