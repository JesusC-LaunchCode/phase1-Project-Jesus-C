import { Routes, Route, Navigate } from "react-router";
import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";
import HomePage from "./components/HomePage.jsx";
import FavoritePage from "./components/FavoritePage.jsx";
import ContactPage from "./components/ContactPage.jsx";
import CalenderEvent from "./components/CalenderEvent.jsx";

function App() {

  const [favorites, setFavorites] = useState([]);
  const addFavoriteRestaurant = (restaurant) => {
    setFavorites((removeFavorite) =>
      removeFavorite.filter((favorite) => favorite.id !== restaurant.id),
    );

    if (!favorites.find((favorite) => favorite.id === restaurant.id)) {
      setFavorites([...favorites, restaurant]);
    }
  };

  return (
    <div>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              addFavoriteRestaurant={addFavoriteRestaurant}
              favorites={favorites}
            />
          }
        />
        <Route
          path="/favorite"
          element={
            <FavoritePage
              favorites={favorites}
              addFavoriteRestaurant={addFavoriteRestaurant}
            />
          }
        />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/google-calendar" element={<CalenderEvent />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
