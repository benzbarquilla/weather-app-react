import React, { useState } from "react";
import weatherIcon from "./assets/weather-app.png";
import toast, { Toaster } from "react-hot-toast";
import { CiSearch } from "react-icons/ci";

import { HiLocationMarker } from "react-icons/hi";
import { LiaTemperatureLowSolid } from "react-icons/lia";
import { BsFillCloudsFill } from "react-icons/bs";
import { BsFillCloudSunFill } from "react-icons/bs";

const api = {
  key: `f9de95d718c326dc1eeba3dd39597584`,
  base: `https://api.openweathermap.org/data/2.5/`,
};

function App() {
  // Search State
  const [search, setSearch] = useState("");

  // Store weather object
  const [weather, setWeather] = useState(null);

  // Search Button / Weather object
  const handleSearch = async () => {
    // Prevent empty search
    if (!search) {
      toast.error("Please enter a location");
      return;
    }
    try {
      // Fetch data
      const response = await fetch(
        `${api.base}weather?q=${search}&units=metric&APPID=${api.key}`,
      );
      // Store sa object
      const result = await response.json();
      // Checks location
      if (result.cod === "404") {
        toast.error("Location not found");
        return;
      }
      // Set
      setWeather(result);
    } catch {
      toast.error("Error fetching weather");
    }
  };

  // Function to handle search
  function handleSearchChange(e) {
    setSearch(e.target.value);
  }

  return (
    <div className="mainContainer">
      <Toaster position="bottom-right" reverseOrder={false} />
      {/* Weather Icon */}
      <div className="imgContainer">
        <img src={weatherIcon} alt="" />
      </div>
      {/* Header */}
      <div className="header">
        <p>Weather App</p>
      </div>
      {/* Input */}
      <div className="searchInput">
        <input
          type="text"
          name=""
          id=""
          placeholder="Enter location..."
          onChange={handleSearchChange}
        />
        <button onClick={handleSearch}>
          <CiSearch size={30} />
        </button>
      </div>

      <div className="dataContainer">
        {/* Only show if weather exists / Conditional Rendering*/}
        {weather && (
          <>
            <p>
              <HiLocationMarker />
              {weather.name}
            </p>
            <p>
              <LiaTemperatureLowSolid />
              {weather.main.temp}°C
            </p>
            <p>
              <BsFillCloudsFill />
              {weather.weather[0].main}
            </p>
            <p>
              <BsFillCloudSunFill />
              {weather.weather[0].description}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
