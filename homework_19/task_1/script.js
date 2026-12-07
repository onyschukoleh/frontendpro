const API_KEY = "88f0778f0fb090398b75b4e87294d02f";

const CITY = "Vinnytsia";

const weatherContainer = document.getElementById("weather");

const refreshBtn = document.getElementById("refreshBtn");

async function loadWeather() {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric&lang=ua`,
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Помилка API");
    }

    weatherContainer.innerHTML = `
            <p><strong>Температура:</strong> ${data.main.temp} °C</p>

            <p><strong>Відчувається як:</strong> ${data.main.feels_like} °C</p>

            <p><strong>Вологість:</strong> ${data.main.humidity}%</p>

            <p><strong>Тиск:</strong> ${data.main.pressure} hPa</p>

            <p><strong>Вітер:</strong> ${data.wind.speed} м/с</p>

            <p><strong>Погода:</strong> ${data.weather[0].description}</p>
        `;
  } catch (error) {
    weatherContainer.innerHTML = `
            <p>Помилка:</p>
            <p>${error.message}</p>
        `;

    console.error(error);
  }
}

refreshBtn.addEventListener("click", loadWeather);

loadWeather();
