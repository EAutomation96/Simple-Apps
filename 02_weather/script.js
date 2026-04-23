document.addEventListener("DOMContentLoaded",() => {
    const userInput = document.querySelector("input");
    const getWeatherBtn = document.querySelector("button");
    const weatherInfo = document.querySelector("#weather-info");
    const cityName = document.querySelector("#city-name");
    const temperatue = document.querySelector("#temperature");
    const description = document.querySelector("#description");
    const errorMessage = document.querySelector("#error-message");
    const API_KEY = "75fb37f5b887a8afc26a3b137cf5d3c7";

    async function fetchweather(city){
        const url = `http://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

        try{
            const response = await fetch(url);
            if (!response.ok) throw new Error("City not found");

            const response_json = await response.json();
            return response_json;
            }
        catch(e){
                throw e;
        }
    }

    function displayweather(data){
        cityName.textContent = data.name;
        temperatue.textContent = data.main.temp + " C";
        description.textContent = data.weather[0].description;

        errorMessage.classList.add("hidden");
        weatherInfo.classList.remove("hidden");
        userInput.value = "";
    }

    function displayError(){
        weatherInfo.classList.add("hidden");
        errorMessage.classList.remove("hidden");
    }

    async function buttonClicked() {
      const text = userInput.value.trim();
      if (!text) return

      try {
        const weatherData = await fetchweather(text);
        displayweather(weatherData);
      } catch (e) {
        console.log(e);
        displayError();
      }
      
    }

    getWeatherBtn.addEventListener("click", buttonClicked);
})