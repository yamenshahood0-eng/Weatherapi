const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const temperature = document.getElementById("temperature");
const windSpeed = document.getElementById("windSpeed");
const humidity = document.getElementById("humidity");
const cityNam = document.getElementById("cityName");
const forecastContainer = document.getElementById("forecastContainer");
function er() {
    cityNam.textContent = 'لا يوجد اتصال بالانترنت';
    temperature.textContent = "--";
    windSpeed.textContent = "--"
    humidity.textContent = "--";

}

async function getCity(result) {
    try {
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${result}&count=1&language=ar`);
        if (!res.ok) throw new Error(res.status);
        const City = await res.json();
        console.log(City);
        if (!City.results) {
            cityNam.textContent = " المدينة غير موجودة";
            temperature.textContent = "--";
            windSpeed.textContent = "--"
            humidity.textContent = "--";
            cityInput.value = "";
            return 0;
        }
        let latitude = City.results[0].latitude;
        let longitude = City.results[0].longitude;
        let Name = City.results[0].name;
        let test = [latitude, longitude];
        geth(latitude, longitude, Name);
        console.log(test);

    } catch (err) {
        er();
        console.error('لا يوجد اتصال بالانترنت', err.message);
    }
}
async function geth(latitude, longitude, name) {
    try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`);
        if (!res.ok) throw new Error(res.status);
        const H = await res.json();
        console.log(H);
        temperature.textContent = H.current.temperature_2m + "°C";
        windSpeed.textContent = H.current.wind_speed_10m + "km/h"
        humidity.textContent = H.current.relative_humidity_2m + "%";
        cityNam.textContent = name;
        cityInput.value = "";
        forecastContainer.textContent = "";
        for (let i = 0; i < H.daily.time.length; i++) {
            let date = new Date(H.daily.time[i]);
            const span = document.createElement("span");
            const Big = document.createElement("span");
            const small = document.createElement("span");
            const div = document.createElement("div");
            span.textContent = `${date.toLocaleDateString("ar", { weekday: "long" })}`;
            Big.textContent = ` العظمى ${H.daily.temperature_2m_max[i]} `;
            small.textContent = `الصغرى ${H.daily.temperature_2m_min[i]} `;
            div.appendChild(span);
            div.appendChild(Big);
            div.appendChild(small);
            forecastContainer.appendChild(div);
        }

    } catch (err) {
        er();
        console.error('لا يوجد اتصال بالانترنت', err.message);
    }
}

searchBtn.addEventListener("click", () => {
    if (cityInput.value.trim() === "") {
        cityNam.textContent = "اسم المدينة";
        temperature.textContent = "--°C";
        windSpeed.textContent = "km/h"
        humidity.textContent = "%";
        cityInput.placeholder = "الحقل فارغ";
    }
    else {
        cityInput.placeholder = "أدخل اسم المدينة";
        let result = cityInput.value.trim();
        getCity(result);

    }
});
