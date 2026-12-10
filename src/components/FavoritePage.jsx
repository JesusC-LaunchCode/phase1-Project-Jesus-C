import { Link } from 'react-router';
import RestaurantDisplay from './RestaurantDisplay';

const FavoritePage = ({ favorites, addFavoriteRestaurant }) => {
    return (
        <main>
            <div className="content-page">
                <h1>Favorites</h1>

                <div className='restaurant-card-container'>
                    {favorites.map((restaurant) => (
                        <RestaurantDisplay key={restaurant.id} restaurant={restaurant} favorites={favorites} addFavoriteRestaurant={addFavoriteRestaurant}/>
                    ))}
                </div>
           </div>

        </main>
    );
};

export default FavoritePage;