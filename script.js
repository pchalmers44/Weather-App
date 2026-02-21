const apiKey = "b8c8593072d5706865abfaebc0d21d1b";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=imperial&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

// Fetch weather data and update UI
// Fetch weather data and update UI
async function checkWeather(city) {
    // Check if city input is empty
    if (!city.trim()) {
        alert("Please enter a city name");
        return;
    }
    
    try {
        console.log("Fetching weather for:", city);
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        console.log("API Response Status:", response.status);
        
        if (!response.ok) {
            const errorData = await response.json();
            console.error("API Error:", errorData);
            alert("Error: " + (errorData.message || "Could not fetch weather data"));
            return;
        }
        
        const data = await response.json();
        console.log("Weather Data:", data);
        
        // Update temperature
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°F";
        
        // Update city name
        document.querySelector(".city").innerHTML = data.name;
        
        // Update humidity
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        
        // Update wind speed
        document.querySelector(".wind").innerHTML = data.wind.speed + " mph";
        
        // Update weather icon based on weather condition
        const weatherIcon = document.querySelector(".weather-icon");
        const weatherMain = data.weather[0].main.toLowerCase();
        
        if (weatherMain.includes("cloud")) {
            weatherIcon.src = "images/clouds.png";
        } else if (weatherMain.includes("rain")) {
            weatherIcon.src = "images/rain.png";
        } else if (weatherMain.includes("drizzle")) {
            weatherIcon.src = "images/drizzle.png";
        } else if (weatherMain.includes("snow")) {
            weatherIcon.src = "images/snow.png";
        } else if (weatherMain.includes("clear") || weatherMain.includes("sunny")) {
            weatherIcon.src = "images/clear.png";
        } else if (weatherMain.includes("mist") || weatherMain.includes("smoke") || weatherMain.includes("haze") || weatherMain.includes("dust") || weatherMain.includes("fog")) {
            weatherIcon.src = "images/mist.png";
        }
        
        // Add animation to weather icon
        weatherIcon.style.transition = "all 0.3s ease-in-out";
        weatherIcon.style.transform = "scale(1)";
        
        // Make weather div visible
        document.querySelector(".weather").style.display = "block";
        
    } catch (error) {
        console.error("Error fetching weather data:", error);
        alert("Error: " + error.message + "\n\nCheck the browser console (F12) for more details.");
    }
}

// Event listeners
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

// Allow Enter key to search
searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});

// Load default city on page load
window.addEventListener("load", () => {
    checkWeather("Boston");
});
