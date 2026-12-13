import RestaurantCard from "./RestaurantCard.jsx";
import { useNavigate } from "react-router";

const RestaurantDisplay = ({
  restaurant,
  addFavoriteRestaurant,
  favorites = [],
}) => {
  const navigate = useNavigate();

  const isFavoriteRestaurant = Boolean(
    favorites.find((favorite) => favorite.id === restaurant.id),
  );

  const getImageURL = () => {
    const domain = "drive.google.com/thumbnail?id=";
    return "https://" + domain + restaurant.imageId;
  };

  const handleClick = () => {
    if (addFavoriteRestaurant) {
      addFavoriteRestaurant(restaurant);
    }
  };

  return (
    <RestaurantCard>
      <img
        className="restaurant-images"
        src={getImageURL()}
        alt={`Image of ${restaurant.name}`}
      />
      <h4 className="image-title">{restaurant.name}</h4>
      <div className="image-description">
        <h5>{restaurant.description}</h5>
        <h5>{restaurant.location}</h5>
      </div>
      <h5>
        <a
          href={restaurant.website}
          target="_blank"
          className="image-description"
        >
          Visit Website
        </a>
      </h5>
      <div className="like-button">
        {addFavoriteRestaurant && (
          <button onClick={handleClick} className="heart-button">
            {isFavoriteRestaurant ? "❤️" : "♡"}
          </button>
        )}
      </div>
      <div className="calendar-event">
        <button type="button" onClick={() => navigate("/google-calendar")}>
          Add to Google Calendar
        </button>
      </div>
    </RestaurantCard>
  );
};

export default RestaurantDisplay;
