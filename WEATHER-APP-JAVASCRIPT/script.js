const apiKey = "8d5030073d2197ab6df8afcdaca3e4a9";   
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if(city !== ""){
        getWeather(city);
    }
});

function getWeather(city){

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {

        if(data.cod !== 200){
            alert("City not found ❌");
            return;
        }

        cityName.innerText = data.name;
        temperature.innerText = Math.round(data.main.temp) + "°C";
        description.innerText = data.weather[0].description;
        humidity.innerText = data.main.humidity + "%";
        wind.innerText = data.wind.speed + " km/h";

        // 🔥 Custom icon set
        setCustomIcon(data.weather[0].main);

    })
    .catch(error => {
        alert("Something went wrong!");
        console.log(error);
    });
}

function setCustomIcon(weatherMain){

    if(weatherMain === "Clear"){
        weatherIcon.src = "..assets/clear.jpg";
    }
    else if(weatherMain === "Clouds"){
        weatherIcon.src = "..assets/clouds.jpg";
    }
    else if(weatherMain === "Rain"){
        weatherIcon.src = "..assets/rain.jpg";
    }
    else if(weatherMain === "Thunderstorm"){
        weatherIcon.src = "..assets/thunder.jpg";
    }
    else if(weatherMain === "Snow"){
        weatherIcon.src = "..assets/snow.jpg";
    }
    else{
        weatherIcon.src = "..assets/mist.jpg";
    }
}