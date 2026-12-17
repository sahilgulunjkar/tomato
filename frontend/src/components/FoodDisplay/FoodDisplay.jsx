import './FoodDisplay.css'
import { StoreContext } from '../../Context/storeContext'
import { useContext } from 'react'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({ category }) => {
    const { food_list, searchQuery, setSearchQuery } = useContext(StoreContext)
    const normalizedQuery = (searchQuery || '').trim().toLowerCase()

    const filteredFoods = (food_list || []).filter((item) => {
        const matchesCategory = category === "All" || category === item.category
        if (!matchesCategory) return false
        if (!normalizedQuery) return true
        return (
            item.name?.toLowerCase().includes(normalizedQuery) ||
            item.description?.toLowerCase().includes(normalizedQuery) ||
            item.category?.toLowerCase().includes(normalizedQuery)
        )
    })

    return (
        <div className='food-display' id='food-display'>
            <div className="food-display-header">
                <h2>Here are some fresh & tasty options...</h2>
                {normalizedQuery ? (
                    <button type="button" className="food-search-reset" onClick={() => setSearchQuery("")}>
                        Clear search ({filteredFoods.length})
                    </button>
                ) : null}
            </div>

            {filteredFoods.length === 0 ? (
                <p className="food-display-empty">No dishes found matching your search.</p>
            ) : (
                <div className="food-display-list">
                    {filteredFoods.map((item) => (
                        <FoodItem
                            key={item._id}
                            id={item._id}
                            name={item.name}
                            description={item.description}
                            image={item.image}
                            price={item.price}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default FoodDisplay