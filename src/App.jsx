import React, { useState } from "react";
import weatherIcon from "./assets/weather-app.png";
import toast, { Toaster } from "react-hot-toast";
import { CiSearch } from "react-icons/ci";

import { HiLocationMarker } from "react-icons/hi";
import { LiaTemperatureLowSolid } from "react-icons/lia";
import { BsFillCloudsFill } from "react-icons/bs";
import { BsFillCloudSunFill } from "react-icons/bs";
import { fetchWeather } from "./services/weatherApi";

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
      const result = await fetchWeather(search.trim());
      // Checks location
      if (result.cod !== 200) {
        toast.error(result.message);
        return;
      }
      // Set
      setWeather(result);
    } catch {
      toast.error("Error fetching weather");
    }
  };

  function handleKeyPress(e) {
    if (e.key === "Enter") {
      handleSearch();
    }
  }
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
          value={search}
          onKeyDown={handleKeyPress}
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
              {weather.name}, {weather.sys.country}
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
