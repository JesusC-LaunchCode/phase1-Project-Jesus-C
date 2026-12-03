import RestaurantCard from "./RestaurantCard.jsx";
import { restaurants } from "./restaurants.js";

const RestaurantDisplay = ({ restaurant }) => {

        const getImageURL = () => {
            const domain = "drive.google.com";
            const path = "/thumbnail?id=";
        return "https://" + domain + path + restaurant.imageId + "&sz=w200";
    };


    return (
        <RestaurantCard>
            <img className="restaurant-images" src={getImageURL()} alt={`Image of ${restaurant.name}`}/>
            <h2>{restaurant.name}</h2>
            <p>{restaurant.description}</p>
        </RestaurantCard>
    );
};

export default RestaurantDisplay;