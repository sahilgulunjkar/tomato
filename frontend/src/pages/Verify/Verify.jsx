import { useContext, useEffect } from 'react'
import './Verify.css'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'
import axios from 'axios'

const Verify = () => {
    const [searchParams] = useSearchParams()
    const success = searchParams.get("success")
    const orderId = searchParams.get("orderId")
    const razorpay_order_id = searchParams.get("razorpay_order_id")
    const razorpay_payment_id = searchParams.get("razorpay_payment_id")
    const razorpay_signature = searchParams.get("razorpay_signature")

    const { url, setCartItem } = useContext(StoreContext)
    const navigate = useNavigate()

    const verifyPayment = async () => {
        try {
            const payload = {
                orderId,
                success,
                razorpay_order_id,
                razorpay_payment_id,
                razorpay_signature,
            }

            const response = await axios.post(`${url}/api/order/verify`, payload)

            if (response.data.success) {
                if (setCartItem) {
                    setCartItem({})
                }
                navigate("/myorders")
            } else {
                navigate("/")
            }
        } catch (error) {
            console.error("Verification error:", error)
            navigate("/")
        }
    }

    useEffect(() => {
        verifyPayment()
    }, [])

    return (
        <div className='verify'>
            <div className="spinner"></div>
        </div>
    )
}

export default Verify
