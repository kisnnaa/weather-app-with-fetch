# Task 03 – Weather App with Fetch

A responsive weather app that fetches current weather for a city entered by the user.

## Features
- Search for a city by name.
- Uses JavaScript `fetch()` with `async/await`.
- Displays current temperature, feels-like temperature, humidity, wind speed, and weather conditions.
- Shows a loading state while data is being fetched.
- Handles empty input, unknown cities, and API/network errors.
- Responsive layout for mobile and desktop.

## APIs used
This project uses the free Open-Meteo APIs and does not require an API key:
- Geocoding API: converts a city name into latitude and longitude.
- Forecast API: retrieves current weather using those coordinates.

## Project files
- `index.html` – page structure.
- `style.css` – responsive styling.
- `script.js` – fetch requests, async/await, and UI states.

## How to run
1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser. For the best local development experience, use the VS Code Live Server extension and choose **Open with Live Server**.
4. Enter a city name (for example, Mumbai) and press **Search**.

No Node.js installation or API key is required for this browser-based project.

## Author
Kisna Gopal Singh
