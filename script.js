const apiKey = '73XRTMPG4YRJJTXF25XWUDSNZ';
const apiUrl = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherInfo = document.getElementById('weatherInfo');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    } else {
        displayError('Please enter a city name.');
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

async function fetchWeather(city) {
    try {
        const response = await fetch(`${apiUrl}/${city}?unitGroup=metric&key=${apiKey}&contentType=json`);
        if (!response.ok) {
            throw new Error('City not found');
        }
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        displayError(error.message);
    }
}

function displayWeather(data) {
    const { address, currentConditions } = data;
    const weatherHtml = `
        <div class="weather-card">
            <h2>${address}</h2>
            <p><strong>Temperature:</strong> ${currentConditions.temp}°C</p>
            <p><strong>Feels like:</strong> ${currentConditions.feelslike}°C</p>
            <p><strong>Humidity:</strong> ${currentConditions.humidity}%</p>
            <p><strong>Weather:</strong> ${currentConditions.conditions}</p>
            <p><strong>Wind Speed:</strong> ${currentConditions.windspeed} km/h</p>
        </div>
    `;
    weatherInfo.innerHTML = weatherHtml;
}

function displayError(message) {
    weatherInfo.innerHTML = `<p class="error">${message}</p>`;
}
