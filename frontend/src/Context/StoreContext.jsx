import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
    const url = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";
    
    const [token, setToken] = useState("");
    const [cartItem, setCartItem] = useState({});
    const [food_list, setFoodList] = useState([]);

    const addToCart = async (id) => {
        if (!cartItem[id]) {
            setCartItem((prev) => ({ ...prev, [id]: 1 }));
        } else {
            setCartItem((prev) => ({ ...prev, [id]: prev[id] + 1 }));
        }

        if (token) {
            try {
                await axios.post(url + '/api/cart/add', { itemId: id }, { headers: { token } });
            } catch (error) {
                console.error("Error adding to cart:", error);
            }
        }
    };

    const removeFromCart = async (id) => {
        setCartItem((prev) => {
            if (!prev[id] || prev[id] <= 1) {
                const updated = { ...prev };
                delete updated[id];
                return updated;
            }
            return { ...prev, [id]: prev[id] - 1 };
        });
        if (token) {
            try {
                await axios.post(url + '/api/cart/remove', { itemId: id }, { headers: { token } });
            } catch (error) {
                console.error("Error removing from cart:", error);
            }
        }
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItem) {
            if (cartItem[item] > 0) {
                let itemInfo = food_list.find((product) => String(product._id) === String(item));
                if (itemInfo) {
                    totalAmount += itemInfo.price * cartItem[item];
                }
            }
        }
        return totalAmount;
    };

    const fetchFoodList = async () => {
        try {
            const res = await axios.get(url + '/api/food/list');
            if (res.data && res.data.data) {
                setFoodList(res.data.data);
            }
        } catch (error) {
            console.error("Error fetching food list:", error);
        }
    };

    const loadCartData = async (tokenToUse) => {
        try {
            const currentToken = tokenToUse || token;
            if (currentToken) {
                const response = await axios.get(url + '/api/cart/get', { headers: { token: currentToken } });
                if (response.data && response.data.cartData) {
                    setCartItem(response.data.cartData);
                }
            }
        } catch (error) {
            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                setToken("");
                setCartItem({});
            }
            console.error("Error loading cart data:", error);
        }
    };

    useEffect(() => {
        async function loadData() {
            await fetchFoodList();
            const savedToken = localStorage.getItem("token");
            if (savedToken && savedToken !== "undefined" && savedToken !== "null") {
                setToken(savedToken);
                await loadCartData(savedToken);
            }
        }
        loadData();
    }, []);

    const contextValue = {
        food_list,
        cartItem,
        setCartItem,
        addToCart,
        removeFromCart,
        cartItems: cartItem,
        setCartItems: setCartItem,
        getTotalCartAmount,
        url,
        token,
        setToken,
        fetchFoodList,
        fetchFoodData: fetchFoodList,
        loadCartData
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
