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
    console.log(result);
  } catch (error) {
    console.log("Error fetching weather:", error);
    setError("Error fetching weather");
  }
};
