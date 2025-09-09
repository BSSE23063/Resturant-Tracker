// pages/Visited.jsx
import React, { useContext } from "react";
import { RestaurantContext } from "../context/RestaurantContext";

const Visited = () => {
  const {
    visited,
    favourites,
    addToFavourites,
    removeFromVisited,
  } = useContext(RestaurantContext);

  return (
    <div className="visited-page">
      <h1>📍 Visited Restaurants</h1>
      {visited.length === 0 ? (
        <h3>No restaurants marked as visited yet 🍽️</h3>
      ) : (
        visited.map((restaurant, index) => (
          <div key={index} className="card">
            <h3>{restaurant.name}</h3>
            <p>📍 {restaurant.address}</p>
            <div className="btn-group">
              <button
                className="fav-btn"
                onClick={() => addToFavourites(restaurant)}
              >
                ⭐ Add to Favourites
              </button>
              <button
                className="delete-btn"
                onClick={() => removeFromVisited(restaurant)}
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

export default Visited;
