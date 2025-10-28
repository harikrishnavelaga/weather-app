import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try {
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=b7904a28f6b0c25276bd1d2722f7382d&units=metric`
      );
      const data = await response.json();

      if (data.cod === "404") {
        setError("❌ City not found! Try again.");
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("⚠️ Error fetching weather data.");
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <h1>🌦 Weather Now</h1>

      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          padding: "10px",
          width: "200px",
          borderRadius: "8px",
          border: "1px solid gray",
          marginRight: "10px",
        }}
      />
      <button
        onClick={fetchWeather}
        style={{
          padding: "10px 15px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#007bff",
          color: "white",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      {error && <p style={{ color: "red", marginTop: "20px" }}>{error}</p>}

      {weather && (
        <div
          style={{
            marginTop: "30px",
            background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
            display: "inline-block",
            padding: "20px 40px",
            borderRadius: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            color: "white",
          }}
        >
          <h2>{weather.name}</h2>
          <h3>{Math.round(weather.main.temp)}°C</h3>
          <p style={{ textTransform: "capitalize" }}>
            {weather.weather[0].description}
          </p>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />
        </div>
      )}
    </div>
  );
}

export default App;
