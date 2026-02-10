// Store sa .env ang API key
const API_KEY = `f9de95d718c326dc1eeba3dd39597584`;
const BASE_URL = `https://api.openweathermap.org/data/2.5/`;

// API function call
export async function fetchWeather(city) {
  //city is a functin parameter
  //Prevents empty search
  if (!city.trim()) throw new Error("Please enter a location");

  //Fetch data from API
  const response = await fetch(
    `${BASE_URL}weather?q=${city}&units=metric&APPID=${API_KEY}`,
  );

  //Fetched data convet to json object / Parse JSON
  const data = await response.json();

  //Check data/City if existing, cod is status code, check if api doesnt return a success throw an error / Check HTTP status
  if (data.cod !== 200) throw new Error("City not found");

  return data;
}
