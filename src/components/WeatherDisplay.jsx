function WeatherDisplay({ weather }) {
  return (
    <div className="weather-card">
      <p>{weather.name}</p>
      <p>{weather.main.temp}°C</p>
      <p>{weather.weather[0].main}</p>
      <p>{weather.weather[0].description}</p>
    </div>
  );
}

export default WeatherDisplay;
