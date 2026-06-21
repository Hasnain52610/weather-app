const API_KEY = "9e5ac95d685ff44a5e3f4e0b9a6e4b87";


async function searchWeather(){

    let city = document.getElementById("city").value;


    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;


    try{

        let response = await fetch(url);

        let data = await response.json();


        if(data.cod !== 200){
            alert("City not found");
            return;
        }


        document.getElementById("cityName").innerHTML =
        data.name;


        document.getElementById("temperature").innerHTML =
        Math.round(data.main.temp) + "°C";


        document.getElementById("weather").innerHTML =
        data.weather[0].description;


        document.getElementById("humidity").innerHTML =
        data.main.humidity;


        document.getElementById("wind").innerHTML =
        data.wind.speed;


        document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;


    }

    catch(error){

        alert("Error loading weather");

    }

}