import { useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './PlaceOrder.css'
import { StoreContext } from '../../Context/storeContext'
import axios from 'axios'

const PlaceOrder = ({ setShowLogin }) => {
  const {
    getOrderTotals,
    token,
    food_list,
    cartItem,
    url,
    setCartItem,
    isDataLoaded,
    promoCode,
    removePromoCode,
  } = useContext(StoreContext)
  const navigate = useNavigate()

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: ""
  })

  const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value
    setData(prev => ({ ...prev, [name]: value }))
  }

  const { subtotal, discount, deliveryFee, total } = getOrderTotals()

  // Ensure Razorpay checkout script is loaded
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true)
        return
      }
      const script = document.createElement("script")
      script.src = "https://checkout.razorpay.com/v1/checkout.js"
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    if (!token) {
      alert("Please login first to place an order.")
      return
    }

    if (subtotal === 0) {
      alert("Your cart is empty. Please add items to your cart first.")
      navigate('/cart')
      return
    }

    const isScriptLoaded = await loadRazorpayScript()
    if (!isScriptLoaded) {
      alert("Razorpay SDK failed to load. Please check your internet connection.")
      return
    }

    let orderItems = []
    food_list.forEach((item) => {
      if (cartItem && cartItem[item._id] > 0) {
        let itemInfo = { ...item, quantity: cartItem[item._id] }
        orderItems.push(itemInfo)
      }
    })

    let orderData = {
      address: data,
      items: orderItems,
      amount: total,
      promoCode,
    }

    try {
      const response = await axios.post(url + "/api/order/place", orderData, { headers: { token } })

      if (response.data.success) {
        // If Razorpay order is returned
        if (response.data.order && response.data.key_id) {
          const { order, orderId, key_id } = response.data

          const options = {
            key: key_id,
            amount: order.amount,
            currency: order.currency || "INR",
            name: "Tomato",
            description: "Food Delivery Payment",
            order_id: order.id,
            handler: async function (razorpayResponse) {
              try {
                const verifyRes = await axios.post(
                  url + "/api/order/verify",
                  {
                    razorpay_order_id: razorpayResponse.razorpay_order_id,
                    razorpay_payment_id: razorpayResponse.razorpay_payment_id,
                    razorpay_signature: razorpayResponse.razorpay_signature,
                    orderId: orderId,
                  },
                  { headers: { token } }
                )

                if (verifyRes.data.success) {
                  if (setCartItem) {
                    setCartItem({})
                  }
                  if (removePromoCode) {
                    removePromoCode()
                  }
                  navigate('/myorders')
                } else {
                  alert(verifyRes.data.message || "Payment verification failed.")
                }
              } catch (verifyErr) {
                console.error("Payment verification error:", verifyErr)
                alert("Error during payment verification.")
              }
            },
            prefill: {
              name: `${data.firstName} ${data.lastName}`,
              email: data.email,
              contact: data.phone,
            },
            theme: {
              color: "#ff6347",
            },
          }

          const rzp = new window.Razorpay(options)
          rzp.on("payment.failed", function (response) {
            alert(response.error.description || "Payment failed. Please try again.")
          })
          rzp.open()
        } else {
          // Cash on Delivery / Direct fallback
          if (setCartItem) {
            setCartItem({})
          }
          if (removePromoCode) {
            removePromoCode()
          }
          alert(response.data.message || "Order placed successfully!")
          navigate('/myorders')
        }
      } else {
        alert(response.data.message || "Error creating order.")
      }
    } catch (error) {
      console.error("Order placement error:", error)
      alert("Error placing order. Please try again.")
    }
  }

  useEffect(() => {
    if (!token) {
      if (setShowLogin) setShowLogin(true)
      navigate('/cart')
    } else if (isDataLoaded && subtotal === 0) {
      navigate('/cart')
    }
  }, [token, isDataLoaded, subtotal, navigate, setShowLogin])

  return (
    <form className='place-order' onSubmit={onSubmitHandler}>
      <div className="place-order-left">
        <p className='title'>Delivery Information</p>
        <div className="multi-fields">
          <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder='First Name' />
          <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last Name' />
        </div>
        <input required name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email address' />
        <input required name='street' onChange={onChangeHandler} value={data.street} type="text" placeholder='Street' />
        <div className="multi-fields">
          <input required name='city' onChange={onChangeHandler} value={data.city} type="text" placeholder='City' />
          <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='State' />
        </div>
        <div className="multi-fields">
          <input required name='zipcode' onChange={onChangeHandler} value={data.zipcode} type="text" placeholder='Zip Code' />
          <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Country' />
        </div>
        <input required name='phone' onChange={onChangeHandler} value={data.phone} type="tel" placeholder='Phone' />
      </div>

      <div className="place-order-right">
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
                <div className="cart-total-details">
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
