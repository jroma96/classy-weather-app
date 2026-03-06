import { useState } from "react";
import "./App.css";
import useWeather from "./useWeather";

interface dayPropsType {
  time: string;
  code: number;
  max: number;
  min: number;
  index: number;
}

interface weather {
  time: string[];
  weathercode: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
}

interface weatherPropsType {
  location: string;
  weather: weather;
}

function formatDay(dateStr: string) {
  return new Intl.DateTimeFormat("en", {
    weekday: "short",
  }).format(new Date(dateStr));
}

function getWeatherIcon(wmoCode: number) {
  const icons = new Map([
    [[0], "☀️"],
    [[1], "🌤"],
    [[2], "⛅️"],
    [[3], "☁️"],
    [[45, 48], "🌫"],
    [[51, 56, 61, 66, 80], "🌦"],
    [[53, 55, 63, 65, 57, 67, 81, 82], "🌧"],
    [[71, 73, 75, 77, 85, 86], "🌨"],
    [[95], "🌩"],
    [[96, 99], "⛈"],
  ]);
  const arr = [...icons.keys()].find((key) => key.includes(wmoCode));
  if (!arr) return "NOT FOUND";
  return icons.get(arr);
}

function Day({ time, code, max, min, index }: dayPropsType) {
  return (
    <li className="day" key={index}>
      <span>{getWeatherIcon(code)}</span>
      <p>{formatDay(time)}</p>
      <p>
        {Math.floor(min)}&deg; &mdash;{Math.ceil(max)}&deg;
      </p>
    </li>
  );
}

function Weather({ location, weather }: weatherPropsType) {
  const { time, weathercode, temperature_2m_max, temperature_2m_min } = weather;
  return (
    <div>
      <h2>Weather in {location}</h2>
      <ul className="weather">
        {time.map((date, i) => (
          <Day
            index={i}
            time={date}
            code={weathercode[i]}
            max={temperature_2m_max[i]}
            min={temperature_2m_min[i]}
          />
        ))}
      </ul>
    </div>
  );
}

function App() {
  const [location, setLocation] = useState("");
  const [isLoading, displayLocation, weather, fetchWeather] = useWeather();

  return (
    <>
      <div className="app">
        <h1>Weather App</h1>
        <div>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            type="text"
            placeholder="Search from location..."
          />
        </div>
        <button onClick={() => fetchWeather(location)}>Get Weather</button>
        {isLoading && <p className="loader">Loading...</p>}
        {weather?.time && (
          <Weather weather={weather} location={displayLocation} />
        )}
      </div>
    </>
  );
}

export default App;
