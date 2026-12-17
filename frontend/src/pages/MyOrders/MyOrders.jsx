import { useCallback, useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import { StoreContext } from '../../Context/storeContext'
import axios from 'axios'
import { assets } from '../../assets/assets'

const MyOrders = () => {
    const { url, token } = useContext(StoreContext)
    const [data, setData] = useState([])

    const fetchOrders = useCallback(async () => {
        try {
            const response = await axios.post(url + '/api/order/userorders', {}, { headers: { token } })
            if (response.data.success) {
                setData(response.data.data)
            }
        } catch (error) {
            console.error("Error fetching orders:", error)
        }
    }, [url, token])

    useEffect(() => {
        if (!token) return
        let cancelled = false
        axios.post(url + '/api/order/userorders', {}, { headers: { token } })
            .then((response) => {
                if (!cancelled && response.data.success) {
                    setData(response.data.data)
                }
            })
            .catch((error) => {
                if (!cancelled) console.error("Error fetching orders:", error)
            })
        return () => {
            cancelled = true
        }
    }, [url, token])

    if (!token) {
        return (
            <div className='my-orders'>
                <h2>My Orders</h2>
                <div className="container">
                    <p className='no-orders'>Please log in to view your orders.</p>
                </div>
            </div>
        )
    }

    return (
        <div className='my-orders'>
            <h2>My Orders</h2>
            <div className="container">
                {data.length === 0 ? (
                    <p className='no-orders'>No orders placed yet.</p>
                ) : (
                    data.map((order, index) => {
                        return (
                            <div key={index} className='my-orders-order'>
                                <img src={assets.parcel_icon} alt="Order" />
                                <p>
                                    {(order.items || []).map((item, idx) => {
                                        if (idx === (order.items || []).length - 1) {
                                            return item.name + " x " + item.quantity
                                        } else {
                                            return item.name + " x " + item.quantity + ", "
                                        }
                                    })}
                                </p>
                                <p>₹{order.amount || 0}.00</p>
                                <p>Items: {(order.items || []).length}</p>
                                <p><span>&#x25cf;</span> <b>{order.status}</b></p>
                                <button onClick={fetchOrders}>Track Order</button>
                            </div>
                        )
                    })
                )}
            </div>
        </div>
    )
}

export default MyOrders