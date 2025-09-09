// components/RestaurantCard.jsx
import React, { useContext } from "react";
import { RestaurantContext } from "../context/RestaurantContext";
import "./RestaurantCard.css";

const RestaurantCard = () => {
  const { addToVisited, addToFavourites, restaurants } =
    useContext(RestaurantContext);

  return (
    <>
      {restaurants.map((restaurant, index) => (
        <div key={index} className="card">
          <h3>{restaurant.name}</h3>
          <p>📍 {restaurant.address}</p>

          {restaurant.distance && (
            <p>🛣️ {(restaurant.distance / 1000).toFixed(2)} km away</p>
          )}

          <img
            src={`https://source.unsplash.com/400x300/?restaurant,${restaurant.name}`}
            alt={restaurant.name}
            className="card-img"
          />

          <div className="btn-group">
            <button
              className="visited-btn"
              onClick={() => addToVisited(restaurant)}
            >
              📍 Mark as Visited
            </button>
            <button
              className="fav-btn"
              onClick={() => addToFavourites(restaurant)}
            >
              ⭐ Add to Favourites
            </button>
          </div>
        </div>
      ))}
    </>
  );
};

export default RestaurantCard;
