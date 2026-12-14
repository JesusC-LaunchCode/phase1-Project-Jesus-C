import { restaurants } from "./restaurants";
import RestaurantDisplay from "./RestaurantDisplay";
import { useState } from "react";
import { ClimbingBoxLoader } from "react-spinners";

const HomePage = ({ addFavoriteRestaurant, favorites = [] }) => {
  const [restaurant, setRestaurants] = useState(restaurants);
  const [loading, setLoading] = useState(false);

  const randomRestaurant = () => {
    setLoading(true);

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * restaurants.length);
      setRestaurants(restaurants[randomIndex]);
      setLoading(false);
    }, 3000);
  };

  return (
    <main>
      <section className="home-introduction">
        <h1>Welcome! Wanna hang out?</h1>
        <h2>Let us choose a restaurant for you!</h2>
      </section>

      <div className="random-restaurant-container">
        <form className="search-bar" onSubmit={(e) => e.preventDefault()}>
          <input
            className="search-bar-input"
            type="text"
            value={restaurant.name}
            onChange={(e) =>
              setRestaurants({ ...restaurant, name: e.target.value })
            }
            placeholder="Let us choose your next restaurant..."
          />
          {/*Using npmjs with a loading animation*/}
          {loading ? (
            
            <ClimbingBoxLoader size={10} color={"#faa340"} loading={loading} />
          ) : (
            <button
              className="random-restaurant-button"
              onClick={randomRestaurant}
            >
              Pick for me!
            </button>
          )}
        </form>
      </div>

      <h3 style={{ textAlign: "center" }}>
        Or choose from our list of restaurants that won't disapoint!
      </h3>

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
