const apiKey = "6e1373964f47037b8512d4ccea121a82";

async function getWeather() {
  let city = document.getElementById("city").value;

  /* current weather */

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  let response = await fetch(url);

  let data = await response.json();

  document.getElementById("cityName").innerText = data.name;

  document.getElementById("temp").innerText = data.main.temp + "°C";

  document.getElementById("condition").innerText = data.weather[0].main;

  document.getElementById("humidity").innerText = data.main.humidity + "%";

  document.getElementById("wind").innerText = data.wind.speed + " m/s";

  /* sunrise sunset */

  let sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();

  let sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();

  document.getElementById("sunrise").innerText = sunrise;

  document.getElementById("sunset").innerText = sunset;

  /* AQI */

  let lat = data.coord.lat;

  let lon = data.coord.lon;

  let aqiUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;

  let aqiRes = await fetch(aqiUrl);

  let aqiData = await aqiRes.json();

  let aqiValue = aqiData.list[0].main.aqi;

  let aqiText = ["Good", "Fair", "Moderate", "Poor", "Very Poor"];

  document.getElementById("aqi").innerText = aqiText[aqiValue - 1];

  /* day night background */

  let icon = data.weather[0].icon;

  document.body.classList.remove("day", "night");

  if (icon.includes("d")) {
    document.body.classList.add("day");
  } else {
    document.body.classList.add("night");
  }

  /* 5 day forecast */

  let forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

  let forecastRes = await fetch(forecastUrl);

  let forecastData = await forecastRes.json();

  let forecastHTML = "";

  for (let i = 0; i < forecastData.list.length; i += 8) {
    let item = forecastData.list[i];

    let date = new Date(item.dt_txt);

    let day = date.toLocaleDateString("en-US", { weekday: "short" });

    let temp = item.main.temp;

    let icon = item.weather[0].icon;

    forecastHTML += `

<div class="forecast-day">

<p>${day}</p>

<img src="https://openweathermap.org/img/wn/${icon}.png">

<p>${temp}°C</p>

</div>

`;
  }

  document.getElementById("forecast").innerHTML = forecastHTML;
}

/* theme toggle */

function toggleMode() {
  let body = document.body;
console.log(document.body);

  let icon = document.getElementById("themeIcon");

  if (body.classList.contains("dark")) {
    body.classList.remove("dark");

    body.classList.add("light");

    icon.innerText = "🌙";
  } else {
    body.classList.remove("light");

    body.classList.add("dark");

    icon.innerText = "☀️";
  }
}
