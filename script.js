const form = document.getElementById("form-weather");
const display = document.getElementById("display-weather");
const toggle = document.getElementById("toggle-btn");
let isMetric = true;

async function getWeather(location) {
  const unit = isMetric ? "metric" : "us";
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=AE44WTCCGNLFBLVP7WKNKNK2X&contentType=json`
    );
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("There was an error fetching data:", error);
  }
}

function processData(data) {
  return {
    location: data.resolvedAddress,
    temperature: data.days[0].temp,
    date: data.days[0].datetime,
    feelsLike: data.days[0].feelslike,
    icon: data.days[0].icon,
    conditions: data.days[0].conditions,
  };
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const location = document.getElementById("location").value;
  const data_location = await getWeather(location);

  if (data_location && data_location.days) {
    const weather = processData(data_location);
    displayWeather(weather);
  } else {
    display.textContent = "Location was not found";
  }
});

toggle.addEventListener("click", () => {
  isMetric = !isMetric;

  toggle.textContent = isMetric ? "Switch to °F" : "Switch to °C";
});

function displayWeather(weather) {
  display.innerHTML = `
      <h2>${weather.location}</h2>
      <p>${weather.date}</p>
      <p>${weather.conditions}</p>
      <p>🌡️ ${weather.temperature}° ${isMetric ? "C" : "F"}</p>
      <p>Feels like: ${weather.feelsLike}°</p>
      <img src="${weather.icon}.png" alt="${weather.conditions}">
    `;
}
