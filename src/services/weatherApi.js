// Store sa .env ang API key
const BASE_URL = `https://api.openweathermap.org/data/2.5/`;
const API_KEY = import.meta.env.VITE_WEATHER_KEY;

// API function call
export async function fetchWeather(city) {
  //Fetch data from API
  const response = await fetch(
    `${BASE_URL}weather?q=${city}&units=metric&APPID=${API_KEY}`,
  );

  if (!response.ok) {
    throw new Error("Weather request failed");
  }

  //Fetched data convet to json object / Parse JSON
  const data = await response.json();
  return data;
}
