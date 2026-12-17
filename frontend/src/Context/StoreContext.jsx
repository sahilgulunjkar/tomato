import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { StoreContext } from "./storeContext";

const DELIVERY_FEE = 20;
const PROMO_CODES = {
    TOMATO20: { type: "percent", value: 20, maxDiscount: 100, label: "20% off (up to ₹100)" },
    FREEDEL: { type: "free_delivery", label: "Free delivery (₹20 saved)" },
};

const StoreContextProvider = (props) => {
    const url = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

    const [token, setToken] = useState(() => {
        const saved = localStorage.getItem("token");
        return saved && saved !== "undefined" && saved !== "null" ? saved : "";
    });
    const [cartItem, setCartItem] = useState({});
    const [food_list, setFoodList] = useState([]);
    const [isDataLoaded, setIsDataLoaded] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [promoCode, setPromoCode] = useState("");

    const addToCart = async (id) => {
        setCartItem((prev) => ({
            ...prev,
            [id]: prev[id] ? prev[id] + 1 : 1,
        }));

        if (token) {
            try {
                await axios.post(url + "/api/cart/add", { itemId: id }, { headers: { token } });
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
                await axios.post(url + "/api/cart/remove", { itemId: id }, { headers: { token } });
            } catch (error) {
                console.error("Error removing from cart:", error);
            }
        }
    };

    const getTotalCartAmount = useCallback(() => {
        let totalAmount = 0;
        for (const item in cartItem) {
            if (cartItem[item] > 0) {
                const itemInfo = food_list.find((product) => String(product._id) === String(item));
                if (itemInfo) {
                    totalAmount += itemInfo.price * cartItem[item];
                }
            }
        }
        return totalAmount;
    }, [cartItem, food_list]);

    const applyPromoCode = (rawCode) => {
        const normalized = String(rawCode || "").trim().toUpperCase();
        if (!normalized) {
            return { success: false, message: "Enter a promo code first" };
        }
        const promo = PROMO_CODES[normalized];
        if (!promo) {
            return { success: false, message: "Invalid promo code. Try TOMATO20 or FREEDEL" };
        }
        setPromoCode(normalized);
        return { success: true, message: `Applied ${normalized}: ${promo.label}` };
    };

    const removePromoCode = () => {
        setPromoCode("");
    };

    const getOrderTotals = useCallback(() => {
        const subtotal = getTotalCartAmount();
        if (subtotal === 0) {
            return { subtotal: 0, discount: 0, deliveryFee: 0, total: 0 };
        }

        const promo = PROMO_CODES[promoCode];
        let discount = 0;
        let deliveryFee = DELIVERY_FEE;

        if (promo?.type === "percent") {
            discount = Math.min(Math.round((subtotal * promo.value) / 100), promo.maxDiscount);
        } else if (promo?.type === "free_delivery") {
            deliveryFee = 0;
        }

        return {
            subtotal,
            discount,
            deliveryFee,
            total: Math.max(0, subtotal - discount + deliveryFee),
        };
    }, [getTotalCartAmount, promoCode]);

    const fetchFoodList = useCallback(async () => {
        try {
            const res = await axios.get(url + "/api/food/list");
            if (res.data && res.data.data) {
                setFoodList(res.data.data);
            }
        } catch (error) {
            console.error("Error fetching food list:", error);
        }
    }, [url]);

    const loadCartData = useCallback(async (tokenToUse) => {
        try {
            const currentToken = tokenToUse || token;
            if (currentToken) {
                const response = await axios.get(url + "/api/cart/get", { headers: { token: currentToken } });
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
    }, [token, url]);

    useEffect(() => {
        let cancelled = false;
        async function loadData() {
            try {
                const res = await axios.get(url + "/api/food/list");
                if (!cancelled && res.data && res.data.data) {
                    setFoodList(res.data.data);
                }
            } catch (error) {
                console.error("Error fetching food list:", error);
            }

            const savedToken = localStorage.getItem("token");
            if (savedToken && savedToken !== "undefined" && savedToken !== "null") {
                try {
                    const response = await axios.get(url + "/api/cart/get", { headers: { token: savedToken } });
                    if (!cancelled && response.data && response.data.cartData) {
                        setCartItem(response.data.cartData);
                    }
                } catch (error) {
                    if (!cancelled && error.response?.status === 401) {
                        localStorage.removeItem("token");
                        setToken("");
                        setCartItem({});
                    }
                    console.error("Error loading cart data:", error);
                }
            }

            if (!cancelled) {
                setIsDataLoaded(true);
            }
        }
        loadData();
        return () => {
            cancelled = true;
        };
    }, [url]);

    const contextValue = {
        food_list,
        cartItem,
        setCartItem,
        addToCart,
        removeFromCart,
        cartItems: cartItem,
        setCartItems: setCartItem,
        getTotalCartAmount,
        getOrderTotals,
        url,
        token,
        setToken,
        fetchFoodList,
        fetchFoodData: fetchFoodList,
        loadCartData,
        isDataLoaded,
        searchQuery,
        setSearchQuery,
        promoCode,
        applyPromoCode,
        removePromoCode,
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
