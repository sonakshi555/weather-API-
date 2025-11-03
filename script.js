//get data from weather API 
//process the data and display it on the webpage
//handling from submit
//dom manipulation


const apiKey = 'your_visual_crossing_api_key';
const baseUrl = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';

/**
 * Fetches raw weather data from the Viaul Crossing API for a given location.
 * @param {string} location - The city name or ZIP code.
 */

// getting the data from the API
async function getWeatherData(location){
    try {
        const url = `${baseUrl}${location}?unitGroup=metric&include=days%2Ccurrent&key=${apiKey}&contentType=json`;
        const response = await fetch(url);
        if(!response.ok){
            throw new Error(`Network response was not ok => location not found ${response.status}`);
        }

        const data = await response.json();
        console.log("Raw weather data is : ",data);
        return data;
    } catch (err) {
        console.error("Error fetching weather data is :" , err)
        return null;
    }
}

// processing the data from the API

/**
 * @param {object} rawData
 * @return {object|null} 
 */

function getProcessedData(rawData){
    if(!rawData || !rawData.currentConditions){
        return null;
    }

    const current = rawData.currentConditions;
    
    return {
        city : rawData.resolvedAddress || rawData.address,
        temperature : `${Math.round(current.temp)} °C`,
        description : current.conditions,
        humidity : `${current.humidity}%`,
        iconCode : current.icon
    }
}

//form handling

const form = document.getElementById('weather-form')
const input = document.getElementById('input-location')
const loading = document.getElementById('loading')
const weatherInfo = document.getElementById('weather-info')

const cityName = document.getElementById('city-name')
const temperature = document.getElementById('temperature')
const description = document.getElementById('description')
const weatherIcon = document.getElementById('weather-icon')
const humidity = document.getElementById('humidity')

form.addEventListener('submit',handleFormSubmit)

async function handleFormSubmit(e){
    e.preventDefault();
    const location = input.value.trim();
    if(!location) return;

    showLoading();
    hideWeatherInfo();

    const rawData = await getWeatherData(location);

    hideLoading();

    if(rawData){
        const processedData = getProcessedData(rawData);
        console.log("processed data is : ",processedData);

        if(processedData){
            displayWeatherInfo(processedData);
        } else{
            alert("Could not process weather data. Please try again")
        }
    } else{
        alert("Could not able to fetch weather data. Please try again")
    }

    input.value = '';
}

/**
 * @param {object} data
 */

function displayWeatherInfo(data){
    cityName.textContent = data.city;
    temperature.textContent = `Temperature ${data.temperature}`;
    const desc = data.description.charAt(0).toUpperCase() + data.description.slice(1);
    description.textContent = `Conditions : ${desc}`;
    humidity.textContent = `Humidity : ${data.humidity}`;
    weatherIcon.src = getIconPath(data.iconCode);
    weatherIcon.alt = data.description;

    weatherInfo.classList.remove('hidden');

}

function getIconPath(iconCode){
    const iconMap = {
        'clear-day': 'sun.svg',
        'clear-night': 'moon.svg',
        'rain': 'rain.svg',
        'snow': 'snow.svg',
        'cloudy': 'cloud.svg',
        'partly-cloudy-day': 'cloud-sun.svg',
        'partly-cloudy-night': 'cloud-moon.svg',
        // Add more mappings as needed
    };
    
    const iconFile = iconMap[iconCode] || 'default-weather.svg'; // Use a default if missing
    return `./images/${iconFile}`;
}

function showLoading(){
    loading.classList.remove('hidden');
}

function hideLoading(){
    loading.classList.add('hidden');
}

function hideWeatherInfo(){
    weatherInfo.classList.add('hidden');
}

weatherInfo.classList.add('hidden');
loading.classList.add('hidden');

