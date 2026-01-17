import axios from "axios";

const WEATHER_API_KEY = "b54533c0fd7eef52a1fee9995d885bdd";
const WEATHER_API_BASE = "https://api.openweathermap.org/data/2.5";

export const weatherService = {
  // Get current weather by coordinates
  getCurrentWeather: async (lat, lon) => {
    try {
      const response = await axios.get(
        `${WEATHER_API_BASE}/weather`,
        {
          params: {
            lat,
            lon,
            appid: WEATHER_API_KEY,
            units: "metric"
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching weather:", error);
      throw error;
    }
  },

  // Get 5-day forecast
  getForecast: async (lat, lon) => {
    try {
      const response = await axios.get(
        `${WEATHER_API_BASE}/forecast`,
        {
          params: {
            lat,
            lon,
            appid: WEATHER_API_KEY,
            units: "metric"
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching forecast:", error);
      throw error;
    }
  },

  // Get weather alerts
  getWeatherAlerts: async (lat, lon) => {
    try {
      const response = await axios.get(
        `${WEATHER_API_BASE}/weather`,
        {
          params: {
            lat,
            lon,
            appid: WEATHER_API_KEY,
            units: "metric"
          }
        }
      );
      
      // Check for severe weather conditions
      const alerts = [];
      const data = response.data;
      
      if (data.rain && data.rain["1h"] > 10) {
        alerts.push({
          type: "HEAVY_RAIN",
          message: `Heavy rainfall detected: ${data.rain["1h"]}mm`,
          severity: "high"
        });
      }
      
      if (data.wind.speed > 15) {
        alerts.push({
          type: "STRONG_WIND",
          message: `Strong wind alert: ${data.wind.speed} m/s`,
          severity: "medium"
        });
      }
      
      if (data.main.temp < 0) {
        alerts.push({
          type: "FROST",
          message: `Frost warning: Temperature ${data.main.temp}°C`,
          severity: "high"
        });
      }
      
      return alerts;
    } catch (error) {
      console.error("Error fetching weather alerts:", error);
      throw error;
    }
  }
};
