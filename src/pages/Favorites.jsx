// pages/Favourites.jsx
import React, { useContext } from "react";
import { RestaurantContext } from "../context/RestaurantContext";

const Favourites = () => {
  const {
    favourites,
    visited,
    addToVisited,
    removeFromFavourites,
  } = useContext(RestaurantContext);

  return (
    <div className="favourites-page">
      <h1>⭐ Favourite Restaurants</h1>
      {favourites.length === 0 ? (
        <h3>No favourite restaurants yet ⭐</h3>
      ) : (
        favourites.map((restaurant, index) => (
          <div key={index} className="card">
            <h3>{restaurant.name}</h3>
            <p>📍 {restaurant.address}</p>
            <div className="btn-group">
              <button
                className="visit-btn"
                onClick={() => addToVisited(restaurant)}
              >
                📍 Mark as Visited
              </button>
              <button
                className="delete-btn"
                onClick={() => removeFromFavourites(restaurant)}
              >
                ❌ Remove
              </button>
            </div>
          </div>
        ))
      )}

      
    </div>
  );
};

export default Favourites;
