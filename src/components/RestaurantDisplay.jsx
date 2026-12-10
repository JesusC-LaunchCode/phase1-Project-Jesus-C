import RestaurantCard from "./RestaurantCard.jsx";
import { useNavigate } from "react-router";

const RestaurantDisplay = ({ restaurant, addFavoriteRestaurant, favorites = [] }) => {
    const navigate = useNavigate();

    const isFavoriteRestaurant = Boolean(favorites.find((favorite) => favorite.id === restaurant.id))

        const getImageURL = () => {
            const domain = "drive.google.com";
            const path = "/thumbnail?id=";
        return "https://" + domain + path + restaurant.imageId;
    };

    const handleClick = () => {
        if(addFavoriteRestaurant) {
            addFavoriteRestaurant(restaurant);
        }
      
    };

    return (
        <RestaurantCard>
            <img className="restaurant-images" src={getImageURL()} alt={`Image of ${restaurant.name}`}/>
            <h3 className="image-title">{restaurant.name}</h3>
            <h4 className="image-description">{restaurant.description}</h4>

            <div className="like-button">
           {addFavoriteRestaurant && 
            (<button onClick={handleClick} className="heart-button">
                {isFavoriteRestaurant ? '❤️' : '♡' }</button>
           )}
           </div>
        </RestaurantCard>
    );
};

export default RestaurantDisplay;