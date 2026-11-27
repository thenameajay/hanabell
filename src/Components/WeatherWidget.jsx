import React, { useState, useEffect } from 'react';

// WeatherWidget component displays current weather information for a specified city.
// It includes a placeholder for actual API integration.
const WeatherWidget = () => {
    // State to store weather data (temperature, description, icon, city).
    const [weather, setWeather] = useState(null);
    // State to manage loading status during data fetching.
    const [loading, setLoading] = useState(true);
    // State to store any error messages during data fetching.
    const [error, setError] = useState(null);
    // State to store the city for which weather is displayed, defaulting to 'Jaipur'.
    const [city, setCity] = useState('Jaipur');

    // In a real application, you would uncomment and use the following fetchWeather function
    // to get data from a weather API (e.g., OpenWeatherMap).
    // You would need to replace 'YOUR_OPENWEATHERMAP_API_KEY' with your actual API key.
    /*
    const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';
    const fetchWeather = async (cityName) => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
        );
        if (!response.ok) {
          // If response is not OK (e.g., 404 for city not found), throw an error.
          throw new Error('City not found or API error');
        }
        const data = await response.json();
        // Update weather state with fetched data.
        setWeather({
          temp: data.main.temp,
          description: data.weather[0].description,
          icon: data.weather[0].icon,
          city: data.name,
        });
        setError(null); // Clear any previous errors.
      } catch (err) {
        setError(err.message); // Set the error message.
        setWeather(null); // Clear weather data on error.
      } finally {
        setLoading(false); // Set loading to false regardless of success or failure.
      }
    };
    */

    // useEffect hook to simulate fetching weather data when the 'city' state changes.
    useEffect(() => {
        setLoading(true); // Set loading to true when starting to fetch.
        // Simulate an API call with a setTimeout.
        setTimeout(() => {
            if (city.toLowerCase() === 'jaipur') {
                // Provide placeholder weather data for 'Jaipur'.
                setWeather({
                    temp: 30,
                    description: 'scattered clouds',
                    icon: '03d', // Example OpenWeatherMap icon code.
                    city: 'Jaipur',
                });
                setError(null); // Clear any errors.
            } else {
                setWeather(null); // Clear weather data for unknown cities.
                setError('City not found. Try Jaipur!'); // Set a specific error message.
            }
            setLoading(false); // Set loading to false after the simulated fetch.
        }, 1000); // Simulate a 1-second delay.

        // To use the real API, uncomment the line below and ensure `fetchWeather` is defined.
        // if (city) fetchWeather(city);
    }, [city]); // Dependency array: re-run effect when 'city' changes.

    // handleCityChange updates the city state when the user presses 'Enter' in the input field.
    const handleCityChange = (e) => {
        if (e.key === 'Enter') {
            setCity(e.target.value);
        }
    };

    return (
        <div>
            {/* Input field for users to enter a city */}
            <input
                type="text"
                placeholder="Enter city"
                onKeyDown={handleCityChange} // Listen for 'Enter' key press
                style={{ marginBottom: '10px' }}
            />
            {/* Display loading message while data is being fetched */}
            {loading && <p>Loading weather...</p>}
            {/* Display error message if there was an issue fetching data */}
            {error && <p style={{ color: '#ff6b6b' }}>Error: {error}</p>}
            {/* Display weather data if available */}
            {weather && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <h4 style={{ margin: '5px 0' }}>{weather.city}</h4> {/* City name */}
                    {/* Weather icon (uses OpenWeatherMap's icon URL structure) */}
                    <img
                        src={`http://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                        alt={weather.description}
                        style={{ width: '60px', height: '60px' }}
                    />
                    <p style={{ margin: '0' }}>{weather.temp}°C</p> {/* Temperature */}
                    <p style={{ textTransform: 'capitalize', margin: '5px 0' }}>{weather.description}</p> {/* Description */}
                </div>
            )}
        </div>
    );
};

export default WeatherWidget;
