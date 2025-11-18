const getWeatherBtn = document.getElementById("getWeatherBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const apiKey = config.API_KEY

getWeatherBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();

    if (!city) {
        weatherResult.innerHTML = "Lütfen bir şehir giriniz";
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if (data.cod === 200) {
            weatherResult.innerHTML = `
                <h1>Şehir: ${data.name}</h1>
                <p>Hava Sıcaklığı: ${data.main.temp}°C</p>
                <p>Hava: ${data.weather[0].description}</p>
            `;
        } else {
            weatherResult.innerHTML = "Şehir bulunamadı";
        }

    } catch (error) {
        weatherResult.textContent = "Hata Oluştu";
        console.error(error);
    }
});
