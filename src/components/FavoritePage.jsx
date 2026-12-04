import { Link } from 'react-router';
import RestaurantDisplay from './RestaurantDisplay';

const FavoritePage = ({ favorites }) => {
    return (
        <main>
            <div className="content-page">
                <h1>Favorites</h1>

                <div className='restaurant-card-container'>
                    {favorites.map((restaurant) => (
                        <RestaurantDisplay key={restaurant.id} restaurant={restaurant}/>
                    ))}
                </div>
           </div>

        </main>
    );
};

export default FavoritePage;