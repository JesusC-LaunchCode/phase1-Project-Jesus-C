import { restaurants } from "./restaurants";
import RestaurantDisplay from "./RestaurantDisplay";
import { useState } from "react";
import { ClimbingBoxLoader } from "react-spinners";

const HomePage = ({ addFavoriteRestaurant, favorites = [] }) => {
  const [restaurant, setRestaurants] = useState(restaurants);
  const [loading, setLoading] = useState(false);

  const randomRestaurant = () => {
    setLoading(true)

    setTimeout(() => {
    const randomIndex = Math.floor(Math.random() * restaurants.length);
    setRestaurants(restaurants[randomIndex]);
    setLoading(false)
  },3000);
};

  return (
    
    <main>
      <h1 style={{ textAlign: 'center' }}>Wanna hang out?</h1>
      <h2 style={{ textAlign: 'center' }}>Let us choose a restaurant for you!</h2>

      <div className="random-restaurant-container">
        <form className="search-bar" onSubmit={(e) => e.preventDefault()}>
          <input className="search-bar-input"
            type="text"
            value={restaurant.name}
            onChange={(e) =>
              setRestaurants({ ...restaurant, name: e.target.value })
            }
            placeholder="Let us choose your next restaurant..."
            />
            {
              loading ?
            <ClimbingBoxLoader size={20} color={"#eea95a"} loading={loading} />

              : 
   
          <button
          className="random-restaurant-button"
          onClick={randomRestaurant}
          >
            Pick for me!
          </button>
          }
        </form>
      </div>

      <h3 style={{ textAlign: 'center' }}>Or choose from our list of restaurants!</h3>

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
