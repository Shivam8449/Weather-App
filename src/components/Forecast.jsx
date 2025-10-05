import React from 'react';
import WeatherCard from './WeatherCard';
import './Forecast.css';

const Forecast = ({ data }) => {
  if (!data || !data.list) return null;

  // Group forecast by day
  const dailyForecasts = data.list.filter((item, index) => index % 8 === 0).slice(0, 5);

  return (
    <div className="forecast">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-list">
        {dailyForecasts.map((item, index) => (
          <WeatherCard key={index} data={item} />
        ))}
      </div>
    </div>
  );
};

export default Forecast;