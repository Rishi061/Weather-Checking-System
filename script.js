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

        // --- I have placed your API key here ---
        const apiKey = 'b6a8674975934c41b5e135031252808'; 

        /**
         * Fetches weather data from the weatherapi.com API for a given city.
         * @param {string} city - The name of the city to get weather for.
         */
        const getWeatherData = async (city) => {
            // --- DEBUGGING LINE: Check what the apiKey variable holds ---
            console.log('Using API Key:', apiKey);

            if (!apiKey || apiKey === 'YOUR_API_KEY') {
                displayMessage('API Key Missing', 'Please add your API key in the script.', true);
                return;
            }
            // --- This URL now points to weatherapi.com ---
            const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;
            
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

            // --- Updated data paths to match the new API response ---
            cityName.textContent = data.location.name;
            weatherDescription.textContent = data.current.condition.text;
            temperature.textContent = `${Math.round(data.current.temp_c)}°C`;
            windSpeed.textContent = `${data.current.wind_kph} km/h`;
            humidity.textContent = `${data.current.humidity}%`;
            visibility.textContent = `${data.current.vis_km} km`;
            
            updateWeatherIcon(data.current.condition.code);
            updateBackground(data.current.is_day);
        };

        /**
         * Updates the weather icon based on the weather condition code from the new API.
         * @param {number} code - The weather condition code from the API.
         */
        const updateWeatherIcon = (code) => {
            let iconClass = 'fa-question-circle'; // Default icon
            // Mapping weatherapi.com condition codes to Font Awesome icons
            if (code === 1000) iconClass = 'fa-sun'; // Sunny / Clear
            else if (code === 1003) iconClass = 'fa-cloud-sun'; // Partly cloudy
            else if (code === 1006 || code === 1009) iconClass = 'fa-cloud'; // Cloudy / Overcast
            else if ([1063, 1180, 1183, 1186, 1189, 1192, 1195].includes(code)) iconClass = 'fa-cloud-rain'; // Rain
            else if ([1273, 1276].includes(code)) iconClass = 'fa-cloud-showers-heavy'; // Heavy rain / Thunder
            else if (code === 1087) iconClass = 'fa-bolt'; // Thundery outbreaks
            else if ([1066, 1210, 1213, 1216, 1219, 1222, 1225].includes(code)) iconClass = 'fa-snowflake'; // Snow
            else if ([1030, 1135, 1147].includes(code)) iconClass = 'fa-smog'; // Mist / Fog
            
            weatherIcon.className = `fas ${iconClass}`;
        };

        /**
         * Updates the background gradient based on whether it's day or night.
         * @param {number} is_day - 1 for day, 0 for night from the API.
         */
        const updateBackground = (is_day) => {
            document.body.className = ''; // Reset classes
            const hour = new Date().getHours();
            
            if (is_day === 1) { // It's daytime
                if (hour >= 5 && hour < 12) document.body.classList.add('morning');
                else document.body.classList.add('day');
            } else { // It's nighttime
                if (hour >= 17 && hour < 20) document.body.classList.add('evening');
                else document.body.classList.add('night');
            }
        };

        /**
         * Displays a message to the user (e.g., welcome, error).
         * @param {string} title - The main title of the message.
         * @param {string} text - The descriptive text of the message.
         * @param {boolean} isError - Toggles error styling.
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

        // Set an initial background
        updateBackground(1); 
