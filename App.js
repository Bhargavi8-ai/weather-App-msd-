import React, { useEffect, useState } from "react";
import WeatherContext from "./WeatherContext";
import WeatherDisplay from "./WeatherDisplay";

function App() {
  const [weather, setWeather] = useState(null);

  const fetchWeather = async (city = "New York") => {
    // Mocking API fetch - replace with real API call
    const data = {
      city: city,
      temperature: Math.floor(Math.random() * 30) // Random temp for demo
    };
    setWeather(data);
    console.log("Weather data fetched successfully for", city);
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <WeatherContext.Provider value={{ weather, fetchWeather }}>
      <div className="App">
        <h1>Weather Notifier</h1>
        <WeatherDisplay />
      </div>
    </WeatherContext.Provider>
  );
}

export default App;