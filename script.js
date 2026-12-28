const weatherForm = document.querySelector("#weather-form");
const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-button");
const statusMessage = document.querySelector("#status");
const weatherCard = document.querySelector("#weather-card");

const weatherCodes = {
  0: ["Clear sky", "☀️"],
  1: ["Mainly clear", "🌤️"],
  2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁️"],
  45: ["Fog", "🌫️"],
  48: ["Depositing rime fog", "🌫️"],
  51: ["Light drizzle", "🌦️"],
  53: ["Moderate drizzle", "🌦️"],
  55: ["Dense drizzle", "🌧️"],
  61: ["Slight rain", "🌧️"],
  63: ["Moderate rain", "🌧️"],
  65: ["Heavy rain", "🌧️"],
  71: ["Slight snow", "🌨️"],
  73: ["Moderate snow", "🌨️"],
  75: ["Heavy snow", "❄️"],
  80: ["Rain showers", "🌦️"],
  81: ["Moderate rain showers", "🌧️"],
  82: ["Violent rain showers", "⛈️"],
  95: ["Thunderstorm", "⛈️"],
  96: ["Thunderstorm with hail", "⛈️"],
  99: ["Thunderstorm with heavy hail", "⛈️"]
};

function setStatus(message, type = "") {
  statusMessage.textContent = message;
  statusMessage.className = `status ${type}`;
}

function displayWeather(city, country, weather) {
  const current = weather.current;
  const [description, icon] = weatherCodes[current.weather_code] || ["Weather unavailable", "🌡️"];

  document.querySelector("#place-name").textContent = country ? `${city}, ${country}` : city;
  document.querySelector("#weather-description").textContent = description;
  document.querySelector("#weather-icon").textContent = icon;
  document.querySelector("#temperature").textContent = `${Math.round(current.temperature_2m)}°`;
  document.querySelector("#feels-like").textContent = `Feels like ${Math.round(current.apparent_temperature)}°C`;
  document.querySelector("#humidity").textContent = `${current.relative_humidity_2m}%`;
  document.querySelector("#wind").textContent = `${Math.round(current.wind_speed_10m)} km/h`;
  document.querySelector("#range").textContent = `${Math.round(current.temperature_2m)}°C`;
  document.querySelector("#updated-at").textContent = `Weather data time: ${current.time.replace("T", " ")} (local time)`;
  weatherCard.hidden = false;
}

async function getWeather(city) {
  const locationUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const locationResponse = await fetch(locationUrl);

  if (!locationResponse.ok) {
    throw new Error("Unable to search for this city right now. Please try again.");
  }

  const locationData = await locationResponse.json();
  if (!locationData.results || locationData.results.length === 0) {
    throw new Error(`We couldn't find "${city}". Check the spelling and try another city.`);
  }

  const location = locationData.results[0];
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;
  const weatherResponse = await fetch(weatherUrl);

  if (!weatherResponse.ok) {
    throw new Error("Weather data is temporarily unavailable. Please try again.");
  }

  const weatherData = await weatherResponse.json();
  if (!weatherData.current) {
    throw new Error("The weather service returned incomplete data. Please try again.");
  }

  displayWeather(location.name, location.country, weatherData);
}

weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();

  if (!city) {
    weatherCard.hidden = true;
    setStatus("Please enter a city name before searching.", "error");
    cityInput.focus();
    return;
  }

  searchButton.disabled = true;
  searchButton.textContent = "Loading...";
  weatherCard.hidden = true;
  setStatus(`Fetching live weather for ${city}...`, "loading");

  try {
    await getWeather(city);
    setStatus(`Weather loaded successfully for ${city}.`);
  } catch (error) {
    setStatus(error.message || "Something went wrong. Please try again.", "error");
  } finally {
    searchButton.disabled = false;
    searchButton.innerHTML = 'Search <span aria-hidden="true">→</span>';
  }
});
