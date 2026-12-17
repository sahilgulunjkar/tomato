import './Order.css'
import axios from 'axios'
import { useCallback, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { assets } from '../../assets/assets'

const Order = ({ url, token, onUnauthorized }) => {
  const [orders, setOrders] = useState([])

  const fetchAllOrders = useCallback(async () => {
    try {
      const response = await axios.get(url + '/api/order/list', {
        headers: { token }
      })
      if (response.data.success) {
        setOrders(response.data.data)
      } else {
        toast.error('Error fetching orders')
      }
    } catch (error) {
      console.error(error)
      if (error.response?.status === 401 || error.response?.status === 403) {
        toast.error('Admin session expired. Please sign in again.')
        if (onUnauthorized) onUnauthorized()
        return
      }
      toast.error('Error connecting to server')
    }
  }, [url, token, onUnauthorized])

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        url + '/api/order/status',
        { orderId, status: event.target.value },
        { headers: { token } }
      )
      if (response.data.success) {
        toast.success(response.data.message)
        await fetchAllOrders()
      } else {
        toast.error('Failed to update status')
      }
    } catch (error) {
      console.error(error)
      if (error.response?.status === 401 || error.response?.status === 403) {
        toast.error('Admin session expired. Please sign in again.')
        if (onUnauthorized) onUnauthorized()
        return
      }
      toast.error('Error updating status')
    }
  }

  useEffect(() => {
    let cancelled = false
    axios.get(url + '/api/order/list', { headers: { token } })
      .then((response) => {
        if (cancelled) return
        if (response.data.success) {
          setOrders(response.data.data)
        } else {
          toast.error('Error fetching orders')
        }
      })
      .catch((error) => {
        if (cancelled) return
        console.error(error)
        if (error.response?.status === 401 || error.response?.status === 403) {
          toast.error('Admin session expired. Please sign in again.')
          if (onUnauthorized) onUnauthorized()
          return
        }
        toast.error('Error connecting to server')
      })
    return () => {
      cancelled = true
    }
  }, [url, token, onUnauthorized])

  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.length === 0 ? (
          <p className="no-orders">No orders found.</p>
        ) : (
          orders.map((order, index) => (
            <div key={index} className='order-item'>
              <img src={assets.parcel_icon} alt="Parcel" />
              <div>
                <p className='order-item-food'>
                  {(order.items || []).map((item, idx) => {
                    if (idx === (order.items || []).length - 1) {
                      return item.name + ' x ' + item.quantity
                    } else {
                      return item.name + ' x ' + item.quantity + ', '
                    }
                  })}
                </p>
                <p className='order-item-name'>
                  {order.address ? `${order.address.firstName || ''} ${order.address.lastName || ''}`.trim() : 'Customer'}
                </p>
                <div className='order-item-address'>
                  <p>{order.address?.street ? order.address.street + ',' : ''}</p>
                  <p>
                    {order.address
                      ? [order.address.city, order.address.state, order.address.country, order.address.zipcode]
                          .filter(Boolean)
                          .join(', ')
                      : 'No address provided'}
                  </p>
                </div>
                <p className='order-item-phone'>{order.address?.phone || ''}</p>
              </div>
              <p>Items : {(order.items || []).length}</p>
              <p>₹{order.amount || 0}</p>
              <select
                onChange={(event) => statusHandler(event, order._id)}
                value={order.status}
              >
                <option value="Food Processing">Food Processing</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Order