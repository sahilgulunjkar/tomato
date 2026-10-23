import { createContext, useState } from "react";
import { food_list } from "../assets/assets";
export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
    
    const [cartItem, setCartItem] = useState({})

    const addToCart = (id) => {
        if (!cartItem[id]) {
            setCartItem((prev) => ({ ...prev, [id]: 1 }))
        } else {
            setCartItem((prev) => ({ ...prev, [id]: prev[id] + 1 }))
        }
    }

    const removeFromCart = (id) => {
        setCartItem((prev) => ({ ...prev, [id]: prev[id] - 1 }))
    }

    // useEffect(() => {

    // })
    
    const contextValue = {
        food_list,
        cartItem,
        setCartItem,
        addToCart,
        removeFromCart,
        cartItems: cartItem,
        setCartItems: setCartItem
    }
    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}
export default StoreContextProvider