import { Routes, Route} from "react-router"
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import './App.css'
import { restaurants } from "./components/restaurants.js";
import RestaurantDisplay from "./components/RestaurantDisplay.jsx";

function App() {

  let restaurantJSX = restaurants.map((restaurant) => {
    return <RestaurantDisplay key={restaurant.id} restaurant={restaurant}/>
  });

  return (
    
    <div>
      <Header/>
      <h1>Restaurants</h1>
      <div className="restaurant-card-container">
    
        {restaurantJSX}
      </div>
      <Footer/>

    </div>
   
  );
}

export default App;
