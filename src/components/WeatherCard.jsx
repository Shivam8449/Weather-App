import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ data }) => {
  const getDayOfWeek = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className="weather-card">
      <div className="card-day">{getDayOfWeek(data.dt)}</div>
      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}.png`}
        alt={data.weather[0].description}
        className="card-icon"
      />
      <div className="card-temps">
        <span className="card-temp-high">{Math.round(data.main.temp_max)}°</span>
        <span className="card-temp-low">{Math.round(data.main.temp_min)}°</span>
      </div>
      <div className="card-desc">{data.weather[0].description}</div>
    </div>
  );
};

export default WeatherCard;