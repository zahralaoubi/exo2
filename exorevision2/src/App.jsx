import React, { useState, useEffect } from 'react';
import './App.css';

const API_KEY = '409460f3b3aff1f74c9b289ccfc58115';

function App() {
  const [city, setCity] = useState('');
  const [query, setQuery] = useState('');
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (query === '') return;

    const fetchWeather = async () => {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric&lang=fr`
        );
        const data = await res.json();

        if (data.cod === 200) {
          setWeather({
            temperature: data.main.temp,
            description: data.weather[0].description,
            icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
          });
        } else {
          setWeather(null);
          alert("Ville non trouvée !");
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchWeather();
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setQuery(city.trim());
  };

  return (
    <div className="App">
      <h1>Météo</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Entrez une ville"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Rechercher</button>
      </form>

      {weather && (
        <div className="weather">
          <h2>{query}</h2>
          <p>Température : {weather.temperature}°C</p>
          <p>Description : {weather.description}</p>
          <img src={weather.icon} alt="Icône météo" />
        </div>
      )}
    </div>
  );
}

export default App;
