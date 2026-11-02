import { useContext, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext'
import axios from 'axios'

const LoginPopup = ({ setShowLogin, setLogin }) => {
    const { url, setToken, loadCartData } = useContext(StoreContext)

    const [currState, setCurrState] = useState("Login")
    
    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    })

    const handleClose = () => {
        if (setShowLogin) setShowLogin(false)
        if (setLogin) setLogin(false)
    }

    const onChangeHandler = (e) => {
        const name = e.target.name
        const value = e.target.value
        
        setData(data => ({ ...data, [name]: value }))
    }

    const onLogin = async (e) => {
        e.preventDefault()
        let newURL = url
        if (currState === "Login") {
            newURL += "/api/user/login"
        } else {
            newURL += "/api/user/register"
        }

        const payload = currState === "Login"
            ? { email: data.email.trim(), password: data.password }
            : { name: data.name.trim(), email: data.email.trim(), password: data.password }

        try {
            const response = await axios.post(newURL, payload)
            if (response.data.success) {
                setToken(response.data.token)
                localStorage.setItem("token", response.data.token)
                if (loadCartData) {
                    await loadCartData(response.data.token)
                }
                handleClose()
            } else {
                alert(response.data.message)
            }
        } catch (error) {
            console.error("Auth error:", error)
            alert(error.response?.data?.message || "Error connecting to server")
        }
    }

    return (
        <div className="login-popup" onClick={handleClose}>
            <form className="login-popup-container" onClick={(e) => e.stopPropagation()} onSubmit={onLogin}>
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img onClick={handleClose} src={assets.cross_icon} alt="Close icon" />
                </div>
                <div className="login-popup-inputs">
                    {currState === "Login" ? null : (
                        <input 
                            name="name" 
                            type="text" 
                            placeholder="Your name" 
                            required 
                            onChange={onChangeHandler} 
                            value={data.name} 
                            autoComplete="name"
                        />
                    )}
                    <input 
                        name="email" 
                        type="email" 
                        onChange={onChangeHandler} 
                        value={data.email} 
                        placeholder="Your email" 
                        required 
                        autoComplete="email"
                    />
                    <input 
                        name="password" 
                        type="password" 
                        onChange={onChangeHandler} 
                        value={data.password} 
                        placeholder="Password" 
                        required 
                        minLength={currState === "Sign Up" ? 8 : undefined}
                        autoComplete={currState === "Login" ? "current-password" : "new-password"}
                    />
                </div>
                <button type="submit">
                    {currState === "Sign Up" ? "Create account" : "Login"}
                </button>
                <div className="login-popup-condition">
                    <input type="checkbox" defaultChecked required />
                    <p>By continuing, I agree to the terms of use & privacy policy.</p>
                </div>
                {currState === "Login" ? (
                    <p>
                        Create a new account? <span onClick={() => setCurrState("Sign Up")}>Click here</span>
                    </p>
                ) : (
                    <p>
                        Already have an account? <span onClick={() => setCurrState("Login")}>Login here</span>
                    </p>
                )}
            </form>
        </div>
    )
}

export default LoginPopup
