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
      <h5 className="image-title">
        <span>{restaurant.name}</span>
        <span>{restaurant.rating}⭐</span>
      </h5>
      <div className="image-description">
        <span>{restaurant.description}</span>
        <p>Location: {restaurant.location}</p>
        <p>Hours: {restaurant.hours}</p>
        <p>Phone: {restaurant.phone}</p>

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
        <div className="calendar-event">
          <button type="button" onClick={() => navigate("/google-calendar")}>
            Add to Google Calendar
          </button>
        </div>
      </div>
    </RestaurantCard>
  );
};

export default RestaurantDisplay;
