import { Link } from 'react-router';
import { restaurants } from './restaurants';
import RestaurantDisplay from './RestaurantDisplay';

const HomePage = ({ addFavoriteRestaurant, favorites=[] }) => {
    return (
        <main>
            <h1>Welcome!</h1>
            <div className="restaurant-card-container">
                {restaurants.map((restaurant) => (
                    <RestaurantDisplay key={restaurant.id} restaurant={restaurant} addFavoriteRestaurant={addFavoriteRestaurant} favorites={favorites}/>

                ))}
            </div>

        </main>
    );
};

export default HomePage;