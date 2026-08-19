import { useEffect, useState } from "react";
import "./App.css";
import { getWeatherData } from "./api";
import Searchbar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";
import { parse } from "date-fns";
import { OrbitProgress } from "react-loading-indicators";

// Decide background based on local time
const getGradientClass = (hour) => {
  if (hour >= 6 && hour < 9) {
    return "bg-sunrise";
  }

  if (hour >= 9 && hour < 17) {
    return "bg-day";
  }

  if (hour >= 17 && hour < 20) {
    return "bg-sunset";
  }

  return "bg-night";
};

function App() {
  const [city, setCity] = useState("Nagercoil");
  
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Get city's local hour
  const hour = weatherData?.location?.localtime
    ? parse(
        weatherData.location.localtime,
        "yyyy-MM-dd HH:mm",
        new Date(),
      ).getHours()
    : new Date().getHours();

  // Get background class
  const gradientClass = getGradientClass(hour);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getWeatherData(city);

        const { mintemp_c, maxtemp_c } = data.forecast.forecastday[0].day;

        setWeatherData({
          current: {
            ...data.current,
            mintemp_c,
            maxtemp_c,
          },

          // Get hourly forecast
          hourly: data.forecast.forecastday[0].hour,

          // Get remaining days
          weekly: data.forecast.forecastday.slice(1),

          // Location information
          location: data.location,
        });
      } catch (e) {
        setError(e.message);
        setWeatherData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  return (
    <div className={`app ${gradientClass}`}>
      <div className="container">
        {/* Search */}
        <Searchbar onSearch={setCity} />

        {/* Loading */}
        {loading && <div className="loading-container"> <OrbitProgress  color="#ffffff" size="large" text="Loading..." textColor="#ffffff" /></div>}

        {/* Error */}
        {error && <div className="error-message">❌ {error}</div>}

        {/* Weather */}
        {weatherData && (
          <>
            <CurrentWeather
              data={weatherData.current}
              location={weatherData.location}
            />

            <HourlyForecast data={weatherData.hourly} />

            <WeeklyForecast data={weatherData.weekly} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
