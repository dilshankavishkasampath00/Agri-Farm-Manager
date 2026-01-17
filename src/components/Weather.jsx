import React, { useState, useEffect } from "react";
import { weatherService } from "../services/weatherService";
import "../styles/Weather.css";

const Weather = ({ weatherData }) => {
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (weatherData?.coord) {
      fetchForecast();
    }
  }, [weatherData]);

  const fetchForecast = async () => {
    try {
      setLoading(true);
      const forecastData = await weatherService.getForecast(
        weatherData.coord.lat,
        weatherData.coord.lon
      );
      setForecast(forecastData);
    } catch (error) {
      console.error("Error fetching forecast:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!weatherData) return null;

  const temp = Math.round(weatherData.main?.temp || 0);
  const feelsLike = Math.round(weatherData.main?.feels_like || 0);
  const humidity = weatherData.main?.humidity || 0;
  const windSpeed = Math.round(weatherData.wind?.speed || 0);
  const rainfall = weatherData.rain?.["1h"] || 0;
  const description = weatherData.weather?.[0]?.main || "Unknown";
  const icon = weatherData.weather?.[0]?.icon || "";

  return (
    <div className="weather-container">
      <div className="current-weather">
        <h2>🌤️ Current Weather</h2>
        
        <div className="weather-main">
          <div className="temperature-section">
            <div className="main-temp">{temp}°C</div>
            <p className="description">{description}</p>
            <p className="feels-like">Feels like {feelsLike}°C</p>
          </div>

          {icon && (
            <img
              src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
              alt={description}
              className="weather-icon"
            />
          )}
        </div>

        <div className="weather-details">
          <div className="detail-item">
            <span className="label">💧 Humidity</span>
            <span className="value">{humidity}%</span>
          </div>
          <div className="detail-item">
            <span className="label">💨 Wind Speed</span>
            <span className="value">{windSpeed} m/s</span>
          </div>
          <div className="detail-item">
            <span className="label">🌧️ Rainfall</span>
            <span className="value">{rainfall.toFixed(1)} mm</span>
          </div>
          <div className="detail-item">
            <span className="label">🌫️ Visibility</span>
            <span className="value">{(weatherData.visibility / 1000).toFixed(1)} km</span>
          </div>
          <div className="detail-item">
            <span className="label">🔽 Pressure</span>
            <span className="value">{weatherData.main?.pressure} mb</span>
          </div>
          <div className="detail-item">
            <span className="label">☁️ Cloudiness</span>
            <span className="value">{weatherData.clouds?.all || 0}%</span>
          </div>
        </div>
      </div>

      {/* Forecast Section */}
      {forecast && !loading && (
        <div className="forecast-section">
          <h3>📅 5-Day Forecast</h3>
          <div className="forecast-grid">
            {forecast.list?.slice(0, 5).map((item, index) => (
              <div key={index} className="forecast-card">
                <p className="forecast-date">
                  {new Date(item.dt * 1000).toLocaleDateString()}
                </p>
                <p className="forecast-time">
                  {new Date(item.dt * 1000).toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
                {item.weather?.[0]?.icon && (
                  <img
                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                    alt={item.weather[0].main}
                    className="forecast-icon"
                  />
                )}
                <p className="forecast-temp">
                  {Math.round(item.main?.temp || 0)}°C
                </p>
                <p className="forecast-description">{item.weather?.[0]?.main}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {loading && <p className="loading">Loading forecast...</p>}
    </div>
  );
};

export default Weather;
