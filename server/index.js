const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Fail fast if the API key is missing
if (!process.env.API_KEY) {
  console.error("FATAL ERROR: API_KEY is not defined in .env");
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/weather", async (req, res) => {
  const { city } = req.query;

  // 1. Input Validation
  if (!city || city.trim() === "") {
    return res.status(400).json({ error: "City query parameter is required." });
  }

  try {
    // 2. URL Encoding for safe strings
    const encodedCity = encodeURIComponent(city.trim());
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${process.env.API_KEY}&q=${encodedCity}&days=3`
    );

    if (!response.ok) {
      console.error(`Weather API Error: ${response.status} ${response.statusText}`);
      return res
        .status(response.status)
        .json({ error: "Failed to fetch weather data from provider." });
    }

    const data = await response.json();
    res.json(data);
  } catch (e) {
    console.error("Internal Server Error:", e);
    res.status(500).json({ error: "An unexpected error occurred." });
  }
});

app.get("/api/search", async (req, res) => {
  const { query } = req.query;

  if (!query || query.trim() === "") {
    return res.json([]);
  }

  try {
    const encodedQuery = encodeURIComponent(query.trim());

    const response = await fetch(
      `https://api.weatherapi.com/v1/search.json?key=${process.env.API_KEY}&q=${encodedQuery}`
    );

    if (!response.ok) {
      console.error(
        `Search API Error: ${response.status} ${response.statusText}`
      );

      return res
        .status(response.status)
        .json({ error: "Failed to fetch search suggestions." });
    }

    const data = await response.json();

    res.json(data);
  } catch (error) {
    console.error("Search API Error:", error);

    res
      .status(500)
      .json({ error: "An unexpected error occurred." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});