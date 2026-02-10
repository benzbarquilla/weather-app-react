import React, { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
// Icon
import weatherIcon from "./assets/weather-app.png";
// API
import { fetchWeather } from "./services/weatherApi.js";
// Components
import SearchBar from "./components/SearchBar.jsx";
import WeatherDisplay from "./components/WeatherDisplay.jsx";

function App() {
  // Search State
  const [search, setSearch] = useState("");

  // Store weather object
  const [weather, setWeather] = useState(null);

  // Function to handle search
  function handleSearchChange(e) {
    setSearch(e.target.value);
  }

  const handleSearch = async () => {
    try {
      const result = await fetchWeather(search); //Call fetchWeather with current search value
      setWeather(result); //If success i save ang data
    } catch (err) {
      //if error
      toast.error(err.message);
      setWeather(null);
    }
  };

  return (
    <div className="app">
      <div className="img-container">
        <img src={weatherIcon} alt="weather" />
      </div>
      <header>
        <h1>Weather App</h1>
        <SearchBar
          search={search}
          onChange={handleSearchChange}
          onSearch={handleSearch} //onSearch is a prop name lang dli hook
        />
      </header>
      <Toaster
        position="top-center" // where to show toast
        reverseOrder={false} // newest on top
      />
      {weather && <WeatherDisplay weather={weather} />}
    </div>
  );
}

export default App;
