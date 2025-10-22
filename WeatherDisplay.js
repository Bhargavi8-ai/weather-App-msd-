import React, { useContext, useState } from "react";
import WeatherContext from "./WeatherContext";

function WeatherDisplay() {
  const { weather, fetchWeather } = useContext(WeatherContext);
  const [searchCity, setSearchCity] = useState("");

  if (!weather) return <p>Loading weather data...</p>;

  const fahrenheit = Math.round((weather.temperature * 9) / 5 + 32);
  const updatedAt = new Date().toLocaleTimeString();

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(searchCity); // Call fetchWeather with the searched city
    setSearchCity(""); // Clear input after search
  };

  return (
    <div>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          placeholder="Enter city name..."
        />
        <button type="submit">Search Weather</button>
      </form>

      <h2>Current: {weather.city}</h2>
      <h3>
        {weather.temperature}°C ({fahrenheit}°F)
      </h3>
      <p>Last updated: {updatedAt}</p>
    </div>
  );
}

export default WeatherDisplay;