import { createContext, useEffect, useState } from "react";
import { food_list as default_food_list } from "../assets/assets";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
    const url = "http://localhost:4000";
    const [token, setToken] = useState("");
    const [cartItem, setCartItem] = useState({});
    const [food_list, setFoodList] = useState(default_food_list);

    const addToCart = (id) => {
        if (!cartItem[id]) {
            setCartItem((prev) => ({ ...prev, [id]: 1 }));
        } else {
            setCartItem((prev) => ({ ...prev, [id]: prev[id] + 1 }));
        }
    };

    const removeFromCart = (id) => {
        setCartItem((prev) => ({ ...prev, [id]: prev[id] - 1 }));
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
            const response = await axios.get(url + "/api/food/list");
            if (response.data.success && response.data.data && response.data.data.length > 0) {
                const formattedList = response.data.data.map(item => ({
                    ...item,
                    image: item.image && !item.image.startsWith("http") && !item.image.startsWith("/src")
                        ? `${url}/images/${item.image}`
                        : item.image
                }));
                setFoodList(formattedList);
            }
        } catch (err) {
            console.log("Error fetching food list:", err);
        }
    };

    useEffect(() => {
        async function loadData() {
            await fetchFoodList();
            const savedToken = localStorage.getItem("token");
            if (savedToken && savedToken !== "undefined" && savedToken !== "null") {
                setToken(savedToken);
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
        setToken
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
