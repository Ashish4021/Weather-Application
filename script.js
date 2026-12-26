const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const weatherCondition = document.getElementById("condition");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");

const API_KEY = "a0a59c7a7fabb7cc77dc8312104eccf1";

searchBtn.addEventListener("click", async function(){
    let city = cityInput.value.trim();
    if(city === ""){
        console.log("Your Input Field is empty!");
        return;
    }

    try{
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);
        const data = await response.json();

        if(!response.ok){
            throw new Error(data.message);
        }
        
        cityName.textContent = data.name;
        temperature.textContent = `${data.main.temp}°C`;

        weatherCondition.textContent = data.weather[0].main;

        feelsLike.textContent = `Feels Like: ${data.main.feels_like}°C`;

        humidity.textContent = `${data.main.humidity}%`;

        windSpeed.textContent = `${data.wind.speed} m/s`;


    }catch(error){
        console.log("Error: ", error.message);
    }

});
