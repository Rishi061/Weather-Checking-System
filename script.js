const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherDisplay = document.getElementById('weatherDisplay');
const message = document.getElementById('message');

const cityName = document.getElementById('cityName');
const weatherDescription = document.getElementById('weatherDescription');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const windSpeed = document.getElementById('windSpeed');
const humidity = document.getElementById('humidity');
const visibility = document.getElementById('visibility');



const apiKey = 'YOUR_API_KEY'; 


/**
 * Fetches weather data from the OpenWeatherMap API for a given city.
 * @param {string} city - The name of the city to get weather for.
 */
const getWeatherData = async (city) => {
    if (!apiKey || apiKey === 'YOUR_API_KEY') {
        displayMessage('API Key Missing', 'Please add your OpenWeatherMap API key in script.js', true);
        return;
    }
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('City not found. Please try again.');
        }
        const data = await response.json();
        updateWeatherUI(data);
    } catch (error) {
        displayMessage('Error', error.message, true);
    }
};

/**
 * Updates the UI with the fetched weather data.
 * @param {object} data - The weather data object from the API.
 */
const updateWeatherUI = (data) => {
    message.classList.add('hidden');
    weatherDisplay.classList.remove('hidden');
    weatherDisplay.classList.add('fade-in');

    cityName.textContent = data.name;
    weatherDescription.textContent = data.weather[0].description;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    windSpeed.textContent = `${data.wind.speed} km/h`;
    humidity.textContent = `${data.main.humidity}%`;
    visibility.textContent = `${data.visibility / 1000} km`;
    
    updateWeatherIcon(data.weather[0].id);
    updateBackground(data.weather[0].icon);
};

/**
 * Updates the weather icon based on the weather condition ID.
 * @param {number} weatherId - The weather condition ID from the API.
 */
const updateWeatherIcon = (weatherId) => {
    let iconClass = 'fa-question-circle'; // Default icon
    if (weatherId >= 200 && weatherId < 300) iconClass = 'fa-bolt'; // Thunderstorm
    else if (weatherId >= 300 && weatherId < 400) iconClass = 'fa-cloud-rain'; // Drizzle
    else if (weatherId >= 500 && weatherId < 600) iconClass = 'fa-cloud-showers-heavy'; // Rain
    else if (weatherId >= 600 && weatherId < 700) iconClass = 'fa-snowflake'; // Snow
    else if (weatherId >= 700 && weatherId < 800) iconClass = 'fa-smog'; // Atmosphere
    else if (weatherId === 800) iconClass = 'fa-sun'; // Clear
    else if (weatherId > 800) iconClass = 'fa-cloud'; // Clouds
    
    weatherIcon.className = `fas ${iconClass}`;
};

/**
 * Updates the background gradient based on the time of day.
 * @param {string} iconCode - The weather icon code from the API (e.g., '01d' or '01n').
 */
const updateBackground = (iconCode) => {
    const isDay = iconCode.endsWith('d');
    document.body.className = ''; // Reset classes
    
    const hour = new Date().getHours();

    if (isDay) {
        if (hour >= 5 && hour < 12) document.body.classList.add('morning');
        else document.body.classList.add('day');
    } else {
         if (hour >= 17 && hour < 20) document.body.classList.add('evening');
         else document.body.classList.add('night');
    }
};

/**
 * Displays a message to the user (e.g., welcome, error).
  @param {string} title - The main title of the message.
  @param {string} text - The descriptive text of the message.
  @param {boolean} isError - Toggles error styling.
 */
const displayMessage = (title, text, isError = false) => {
    weatherDisplay.classList.add('hidden');
    message.classList.remove('hidden');
    const messageTitle = message.querySelector('.message-title');
    const messageText = message.querySelector('.message-text');
    
    messageTitle.textContent = title;
    messageText.textContent = text;
    messageTitle.style.color = isError ? '#ff8a8a' : 'white';
};

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    }
});

cityInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        searchBtn.click();
    }
});


updateBackground('01d'); 
