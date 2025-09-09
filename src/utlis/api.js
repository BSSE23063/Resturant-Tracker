import axios from "axios";

const GEOAPIFY_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

export async function getRestaurants(location) {
  try {
    // 🔹 Step 1: Convert "DHA Lahore" into lat/lon using geocoding
    const geoRes = await axios.get("https://api.geoapify.com/v1/geocode/search", {
      params: {
        text: location, // user’s input e.g. "DHA Lahore"
        apiKey: GEOAPIFY_API_KEY,
      },
    });

    if (!geoRes.data.features.length) {
      console.error("No coordinates found for area:", location);
      return [];
    }

    const { lat, lon } = geoRes.data.features[0].properties;

    // 🔹 Step 2: Fetch restaurants near that area
    const response = await axios.get("https://api.geoapify.com/v2/places", {
      params: {
        categories: "catering.restaurant",
        filter: `circle:${lon},${lat},3000`, // 3km radius around area
        bias: `proximity:${lon},${lat}`,
        limit: 20,
        apiKey: GEOAPIFY_API_KEY,
      },
    });

    // 🔹 Step 3: Format results
    return response.data.features.map((f) => ({
      name: f.properties.name || "Unknown Restaurant",
      address: f.properties.formatted || "",
      location_link: `https://www.google.com/maps?q=${f.geometry.coordinates[1]},${f.geometry.coordinates[0]}`,
      distance: f.properties.distance || null,
      image_url: null,
      reviews: [],
    }));
  } catch (error) {
    console.error("Geoapify API error:", error);
    return [];
  }
}
