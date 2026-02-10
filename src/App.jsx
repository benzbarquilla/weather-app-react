import React, { useState } from "react";
import weatherIcon from "./assets/weather-app.png";

const api = {
  key: `f9de95d718c326dc1eeba3dd39597584`,
  base: `https://api.openweathermap.org/data/2.5/`,
};

function App() {
  // Search State
  const [search, setSearch] = useState("");

  // Error state
  const [error, setError] = useState(null);

  // Store weather object
  const [weather, setWeather] = useState(null);

  // Search Button / Weather object
  const handleSearch = async () => {
    // Prevent empty search
    if (!search) {
      setError("Please enter a Location");
      setWeather(null);
      return;
    }
    try {
      setError(null); // Error handler

      // Fetch data
      const response = await fetch(
        `${api.base}weather?q=${search}&units=metric&APPID=${api.key}`,
      );

      // Store sa object
      const result = await response.json();

      // Checks location
      if (result.cod === "404") {
        setError("City Not Found");
        setWeather(null);
        return;
      }

      // Set
      setWeather(result);
    } catch (error) {
      console.log("Error fetching weather:", error);
      setError("Error fetching weather");
    }
  };

  // Function to handle search
  function handleSearchChange(e) {
    setSearch(e.target.value);
  }

  return (
    <div>
      <div className="img-container">
        <img src={weatherIcon} alt="" />
      </div>
      <header>
        {/* Header */}
        <h1>Weather App</h1>

        {/* Search Box */}
        <input
          type="text"
          name=""
          id=""
          placeholder="Enter location..."
          onChange={handleSearchChange}
        />
        <button onClick={handleSearch}>
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
      </header>

      <div className="data">
        {/* ERROR MESSAGE */}
        {error && (
          <div className="alert alert-danger alert-top fade show">
            <strong>{error}</strong>
            <button
              type="button"
              className="btn-close"
              onClick={() => setError(null)}
            ></button>
          </div>
        )}

        {/* Only show if weather exists / Conditional Rendering*/}
        {weather && (
          <>
            <p>{weather.name}</p>
            <p>{weather.main.temp}°C</p>
            <p>{weather.weather[0].main}</p>
            <p>{weather.weather[0].description}</p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
