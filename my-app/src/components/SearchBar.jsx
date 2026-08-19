import { useEffect, useRef, useState } from "react";
import "./Search.css";

const Searchbar = ({ onSearch }) => {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const skipSuggestion = useRef(false)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (city) {
      onSearch(city);
      setCity("");
    }
  };

 useEffect(() => {

  if (skipSuggestion.current) {
        skipSuggestion.current = false;
        setSuggestions([]);
        return;
    }

    if (city.length < 2) {
        setSuggestions([]);
        return;
    }

    const timer = setTimeout(() => {
        fetch(
            `http://localhost:5000/api/search?query=${encodeURIComponent(city)}`
        )
            .then((response) => response.json())
            .then((data) => {
                setSuggestions(data);
            })
            .catch(() => {
                setSuggestions([]);
            });
    }, 200);

    return () => clearTimeout(timer);

}, [city]);

  return (
    <form onSubmit={handleSubmit}>
      <span className="search-icon"> 🔍 </span>
      <input
        type="text"
        className="search-input"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Search for a city..."
        required
      />

      {suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map((place) => (
            <div
              className="suggestion-item"
              key={place.id}
              onClick={() => {
                skipSuggestion.current = true;
                setCity(place.name);
                onSearch(place.name);
                setSuggestions([]);
              }}
            >
              <strong>{place.name}</strong>
              <span>
                {place.region}, {place.country}
              </span>
            </div>
          ))}
        </div>
      )}
    </form>
  );
};

export default Searchbar;
