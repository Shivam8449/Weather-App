import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import Loading from './components/Loading';
import Error from './components/Error';
import './App.css';

const API_KEY = 'Your API KEY'; // Replace with your OpenWeather API key
const CURRENT_WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

function App() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [locationPermission, setLocationPermission] = useState('prompt');

  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch current weather by coordinates
      const currentResponse = await fetch(
        `${CURRENT_WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      
      if (!currentResponse.ok) {
        throw new Error('Weather data not available');
      }
      
      const currentData = await currentResponse.json();
      
      // Fetch forecast by coordinates
      const forecastResponse = await fetch(
        `${FORECAST_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      
      if (!forecastResponse.ok) {
        throw new Error('Forecast data not available');
      }
      
      const forecastData = await forecastResponse.json();
      
      setCurrentWeather(currentData);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
      setCurrentWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch current weather by city name
      const currentResponse = await fetch(
        `${CURRENT_WEATHER_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      
      if (!currentResponse.ok) {
        throw new Error('City not found');
      }
      
      const currentData = await currentResponse.json();
      
      // Fetch forecast by city name
      const forecastResponse = await fetch(
        `${FORECAST_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      
      if (!forecastResponse.ok) {
        throw new Error('Forecast data not available');
      }
      
      const forecastData = await forecastResponse.json();
      
      setCurrentWeather(currentData);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
      setCurrentWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLocationPermission('granted');
        await fetchWeatherByCoords(latitude, longitude);
      },
      (error) => {
        setLoading(false);
        setLocationPermission('denied');
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setError('Location access denied. Please enable location permissions or search by city name.');
            break;
          case error.POSITION_UNAVAILABLE:
            setError('Location information unavailable. Please search by city name.');
            break;
          case error.TIMEOUT:
            setError('Location request timed out. Please try again or search by city name.');
            break;
          default:
            setError('An unknown error occurred while getting location.');
            break;
        }
      },
      {
        timeout: 10000,
        enableHighAccuracy: true
      }
    );
  };

  useEffect(() => {
    // Try to get user's location on app load
    getCurrentLocation();
  }, []);

  const handleSearch = (city) => {
    fetchWeatherByCity(city);
  };

  const handleUseCurrentLocation = () => {
    getCurrentLocation();
  };

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>Weather App</h1>
          <p>Get current weather and 5-day forecast</p>
        </header>
        
        <SearchBar 
          onSearch={handleSearch} 
          onUseCurrentLocation={handleUseCurrentLocation}
          locationPermission={locationPermission}
        />
        
        {loading && <Loading />}
        
        {error && (
  <Error 
    message={error} 
    onRetry={locationPermission === 'denied' ? null : getCurrentLocation}
  />
)}
        
        {!loading && !error && currentWeather && (
          <>
            <CurrentWeather data={currentWeather} />
            <Forecast data={forecast} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;