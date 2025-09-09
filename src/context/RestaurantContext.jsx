// context/RestaurantContext.jsx
import React, { createContext, useState } from "react";

export const RestaurantContext = createContext();

export const RestaurantProvider = ({ children }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [visited, setVisited] = useState([]);
  const [favourites, setFavourites] = useState([]);

  // ✅ Add to Visited
  const addToVisited = (restaurant) => {
    setVisited((prev) => {
      if (prev.find((r) => r.name === restaurant.name)) return prev;
      return [...prev, restaurant];
    });
  };

  // ✅ Add to Favourites
  const addToFavourites = (restaurant) => {
    setFavourites((prev) => {
      if (prev.find((r) => r.name === restaurant.name)) return prev;
      return [...prev, restaurant];
    });
  };

  // ✅ Remove from Visited
  const removeFromVisited = (restaurant) => {
    setVisited((prev) => prev.filter((r) => r.name !== restaurant.name));
  };

  // ✅ Remove from Favourites
  const removeFromFavourites = (restaurant) => {
    setFavourites((prev) => prev.filter((r) => r.name !== restaurant.name));
  };

  return (
    <RestaurantContext.Provider
      value={{
        restaurants,
        setRestaurants,
        loading,
        setLoading,
        visited,
        addToVisited,
        removeFromVisited,
        favourites,
        addToFavourites,
        removeFromFavourites,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};
