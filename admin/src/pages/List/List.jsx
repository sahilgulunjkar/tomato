import { useCallback, useEffect, useState } from 'react'
import './List.css'
import axios from 'axios'
import { toast } from 'react-toastify'

const List = ({ url, token, onUnauthorized }) => {
    const [list, setList] = useState([]);

    const fetchList = useCallback(async () => {
        try {
            const response = await axios.get(`${url}/api/food/list`);
            if (response.data.success) {
                setList(response.data.data);
            } else {
                toast.error("Error fetching food list");
            }
        } catch (error) {
            console.error(error);
            toast.error("Error connecting to server");
        }
    }, [url]);

    const removeFood = async (foodId) => {
        try {
            const response = await axios.delete(`${url}/api/food/remove`, {
                data: { id: foodId },
                headers: { token }
            });

            if (response.data.success) {
                toast.success(response.data.message);
                await fetchList();
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error(error);
            if (error.response?.status === 401 || error.response?.status === 403) {
                toast.error("Admin session expired. Please sign in again.");
                if (onUnauthorized) onUnauthorized();
                return;
            }
            toast.error("Failed to remove food item");
        }
    };

    useEffect(() => {
        let cancelled = false;
        axios.get(`${url}/api/food/list`)
            .then((response) => {
                if (cancelled) return;
                if (response.data.success) {
                    setList(response.data.data);
                } else {
                    toast.error("Error fetching food list");
                }
            })
            .catch((error) => {
                if (cancelled) return;
                console.error(error);
                toast.error("Error connecting to server");
            });
        return () => {
            cancelled = true;
        };
    }, [url]);

    return (
        <div className='list add flex-col'>
            <p>All Foods List</p>
            <div className="list-table">
                <div className="list-table-format title">
                    <b>Image</b>
                    <b>Name</b>
                    <b>Category</b>
                    <b>Price</b>
                    <b>Action</b>
                </div>
                {list.map((item, index) => {
                    return (
                        <div key={index} className='list-table-format'>
                            <img src={item.image?.startsWith('http') ? item.image : `${url}/images/${item.image}`} alt={item.name} />
                            <p>{item.name}</p>
                            <p>{item.category}</p>
                            <p>₹{item.price}</p>
                            <p onClick={() => removeFood(item._id)} className='cursor'>X</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default List