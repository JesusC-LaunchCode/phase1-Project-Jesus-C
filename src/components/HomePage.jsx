import { Link } from "react-router";
import { restaurants } from "./restaurants";
import RestaurantDisplay from "./RestaurantDisplay";
import { useState } from "react";

const HomePage = ({ addFavoriteRestaurant, favorites = [] }) => {
  const [restaurant, setRestaurants] = useState(restaurants);
  const randomRestaurant = () => {
    const randomIndex = Math.floor(Math.random() * restaurants.length);
    setRestaurants(restaurants[randomIndex]);
  };
  return (
    <main>
      <h1>Welcome!</h1>
      <h2>Let us choose a restaurant for you</h2>
      <div className="random-restaurant-container">
        <p className="random-restaurant-text">
          Random restaurant generator: {restaurant.name}
        </p>

        <button className="random-restaurant-button" onClick={randomRestaurant}>
          Generate Random Restaurant
        </button>
      </div>

      <div className="restaurant-card-container">
        {restaurants.map((restaurant) => (
          <RestaurantDisplay
            key={restaurant.id}
            restaurant={restaurant}
            addFavoriteRestaurant={addFavoriteRestaurant}
            favorites={favorites}
          />
        ))}
      </div>
    </main>
  );
};

export default HomePage;
