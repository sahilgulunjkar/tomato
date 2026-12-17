import { useContext, useState } from 'react'
import './Cart.css'
import { StoreContext } from "../../Context/storeContext"
import { useNavigate } from 'react-router-dom'

const Cart = ({ setShowLogin }) => {
  const {
    cartItem,
    food_list,
    removeFromCart,
    getOrderTotals,
    url,
    token,
    promoCode,
    applyPromoCode,
    removePromoCode,
  } = useContext(StoreContext);
  const navigate = useNavigate();
  const [promoInput, setPromoInput] = useState(promoCode || "");
  const [promoStatus, setPromoStatus] = useState(null);

  const { subtotal, discount, deliveryFee, total } = getOrderTotals();

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoStatus(res);
  };

  const handleRemovePromo = () => {
    removePromoCode();
    setPromoInput("");
    setPromoStatus(null);
  };

  const handleCheckout = () => {
    if (!token) {
      if (setShowLogin) {
        setShowLogin(true);
      } else {
        alert("Please sign in first to proceed to checkout.");
      }
      return;
    }
    navigate('/place-order');
  };

  if (subtotal === 0) {
    return (
      <div className='cart cart-empty'>
        <div className='cart-empty-content'>
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <button onClick={() => navigate('/')}>Explore Menu</button>
        </div>
      </div>
    );
  }

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Product</p>
          <p>Name</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item) => {
          if (cartItem && cartItem[item._id] > 0) {
            return (
              <div key={item._id}>
                <div className="cart-items-title cart-items-item">
                  <img src={item.image?.startsWith('http') ? item.image : `${url}/images/${item.image}`} alt={item.name} />
                  <p>{item.name}</p>
                  <p>₹{item.price}</p>
                  <p>{cartItem[item._id]}</p>
                  <p>₹{item.price * cartItem[item._id]}</p>
                  <p className="cross" onClick={() => removeFromCart(item._id)}>x</p>
                </div>
                <hr />
              </div>
            )
          }
          return null;
        })}
      </div>

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>₹{subtotal}</p>
            </div>
            {discount > 0 ? (
              <>
                <hr />
                <div className="cart-total-details cart-discount-row">
                  <p>Promo Discount ({promoCode})</p>
                  <p>-₹{discount}</p>
                </div>
              </>
            ) : null}
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>₹{total}</b>
            </div>
          </div>
          <button onClick={handleCheckout}>Proceed to Checkout</button>
        </div>

        <div className="cart-promocode">
          <form onSubmit={handleApplyPromo}>
            <p>If you have a promo code, enter it here (try <b>TOMATO20</b> or <b>FREEDEL</b>)</p>
            <div className="cart-promocode-input">
              <input
                type="text"
                placeholder='promo code'
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
              />
              {promoCode ? (
                <button type="button" onClick={handleRemovePromo}>Remove</button>
              ) : (
                <button type="submit">Submit</button>
              )}
            </div>
            {promoStatus ? (
              <p className={`cart-promo-message ${promoStatus.success ? "success" : "error"}`}>
                {promoStatus.message}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </div>
  )
}

export default Cart
