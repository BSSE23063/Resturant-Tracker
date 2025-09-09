// pages/Home.jsx
import React, { useContext, useState } from "react";
import { getRestaurants } from "../utlis/api";
import RestaurantCard from "../components/RestaurantCard";
import { RestaurantContext } from "../context/RestaurantContext";
import "./Home.css";

const Home = () => {
  const { setRestaurants, loading, setLoading } =
    useContext(RestaurantContext);

  const [input, setInput] = useState("");

  async function handleRestaurantsInfo(e) {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    try {
      const result = await getRestaurants(input);
      setRestaurants(result);
    } catch (error) {
      console.error("❌ API failed:", error);
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="home-container">
      <h1 className="home-title">🍴 Restaurants Tracker</h1>

      {/* Search */}
      <form onSubmit={handleRestaurantsInfo} className="search-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a location..."
          className="search-input"
        />
        <button type="submit" className="search-btn">
          {loading ? "Loading..." : "Search"}
        </button>
      </form>

      {/* Results */}
      <div>
        <RestaurantCard />
      </div>
    </div>
  );
};

export default Home;
