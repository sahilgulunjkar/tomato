import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import './PlaceOrder.css'
import { StoreContext } from '../../Context/StoreContext'

const PlaceOrder = () => {
  const { getTotalCartAmount } = useContext(StoreContext)
  const navigate = useNavigate()

  const subtotal = getTotalCartAmount ? getTotalCartAmount() : 0
  const deliveryFee = subtotal === 0 ? 0 : 20
  const total = subtotal === 0 ? 0 : subtotal + deliveryFee

  const onSubmitHandler = (e) => {
    e.preventDefault()
    if (subtotal === 0) {
      alert("Your cart is empty. Please add items to your cart first.")
      navigate('/')
      return
    }
    alert("Order placed successfully! Thank you for your purchase.")
    navigate('/')
  }

  return (
    <form className='place-order' onSubmit={onSubmitHandler}>
      <div className="place-order-left">
        <p className='title'>Delivery Information</p>
        <div className="multi-fields">
          <input required type="text" placeholder='First Name' />
          <input required type="text" placeholder='Last Name' />
        </div>
        <input required type="email" placeholder='Email address' />
        <input required type="text" placeholder='Street' />
        <div className="multi-fields">
          <input required type="text" placeholder='City' />
          <input required type="text" placeholder='State' />
        </div>
        <div className="multi-fields">
          <input required type="text" placeholder='Zip Code' />
          <input required type="text" placeholder='Country' />
        </div>
        <input required type="tel" placeholder='Phone' />
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>₹{subtotal}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>₹{deliveryFee}</p>
            </div>
            <hr />
            <div className="cart-total-details total-row">
              <b>Total</b>
              <b>₹{total}</b>
            </div>
          </div>
          <button type='submit'>Proceed to Payment</button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder