import { createSignal, onMount } from "solid-js";

type WeatherSnapshot = {
  location: string;
  temperature: number;
  windSpeed: number;
  windDirection: number;
  observationTime: string;
  condition: string;
};

const weatherDescriptions: Record<number, string> = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail"
};

const describeCode = (code: number) => weatherDescriptions[code] ?? "Mixed conditions";

const WeatherCard = () => {
  const [city, setCity] = createSignal("San Francisco");
  const [status, setStatus] = createSignal<"idle" | "loading" | "success" | "error">("idle");
  const [weather, setWeather] = createSignal<WeatherSnapshot | null>(null);
  const [message, setMessage] = createSignal("");

  const fetchWeather = async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) {
      setMessage("Enter a city to lookup the weather.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const geocodeResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=1`
      );

      if (!geocodeResponse.ok) {
        throw new Error("Unable to resolve the city name.");
      }

      const geocodeData = await geocodeResponse.json();
      const place = geocodeData?.results?.[0];

      if (!place) {
        throw new Error("City not found.");
      }

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current_weather=true&timezone=auto`
      );

      if (!weatherResponse.ok) {
        throw new Error("Weather data unavailable.");
      }

      const weatherData = await weatherResponse.json();
      const current = weatherData?.current_weather;

      if (!current) {
        throw new Error("Weather response incomplete.");
      }

      setWeather({
        location: `${place.name}${place.admin1 ? `, ${place.admin1}` : ""}, ${place.country}`,
        temperature: current.temperature,
        windSpeed: current.windspeed,
        windDirection: current.winddirection,
        observationTime: current.time,
        condition: describeCode(current.weathercode)
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setWeather(null);
      setMessage(err instanceof Error ? err.message : "An unknown error occurred.");
    }
  };

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    fetchWeather(city());
  };

  onMount(() => {
    fetchWeather(city());
  });

  return (
    <article class="card card-weather">
      <div class="card-header">
        <p>Weather</p>
        <span class="label">Open-Meteo</span>
      </div>

      <form class="weather-form" onSubmit={handleSubmit}>
        <input
          class="input"
          placeholder="City name"
          value={city()}
          onInput={(ev) => setCity((ev.target as HTMLInputElement).value)}
        />
        <button class="btn" type="submit" disabled={status() === "loading"}>
          {status() === "loading" ? "Loading…" : "Update"}
        </button>
      </form>

      {status() === "error" && message() ? <p class="message error">{message()}</p> : null}

      {status() === "success" && weather() ? (
        <div class="weather-details">
          <p class="location">{weather()!.location}</p>
          <p class="temperature">{Math.round(weather()!.temperature)}°C</p>
          <p class="condition">{weather()!.condition}</p>
          <div class="weather-meta">
            <span>Wind {Math.round(weather()!.windSpeed)} km/h</span>
            <span>Dir {Math.round(weather()!.windDirection)}°</span>
            <span>Updated {new Date(weather()!.observationTime).toLocaleTimeString()}</span>
          </div>
        </div>
      ) : null}
    </article>
  );
};

export default WeatherCard;
