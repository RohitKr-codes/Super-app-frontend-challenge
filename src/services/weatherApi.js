import axios from "axios";

// Replace this after getting your free OpenWeatherMap key
const API_KEY = "YOUR_API_KEY";

export const fetchWeatherByCity = async (city) => {
  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          appid: API_KEY,
          units: "metric",
        },
        timeout: 10000,
      }
    );

    return response.data;
  } catch (error) {
    console.error("Weather fetch by city failed:", error);
    return getMockWeather(city);
  }
};

export const fetchWeatherByCoords = async (lat, lon) => {
  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          lat,
          lon,
          appid: API_KEY,
          units: "metric",
        },
        timeout: 10000,
      }
    );

    return response.data;
  } catch (error) {
    console.error("Weather fetch by coordinates failed:", error);
    return getMockWeather("Your Location");
  }
};

export const getMockWeather = (city = "Mumbai") => ({
  name: city,
  sys: {
    country: "IN",
  },
  main: {
    temp: 32,
    feels_like: 36,
    humidity: 78,
    pressure: 1008,
  },
  weather: [
    {
      main: "Clear",
      description: "clear sky",
    },
  ],
  wind: {
    speed: 4.2,
  },
});