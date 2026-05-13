const apiKey = "987277365723a3e53480b51a58954197";

async function getWeather(){

  const city = document.getElementById("cityInput").value;

  if(city === ""){
    alert("Please enter a city name");
    return;
  }

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try{

    const response = await fetch(url);

    if(!response.ok){
      throw new Error("City not found");
    }

    const data = await response.json();

    document.getElementById("cityName").innerText =
      `${data.name}, ${data.sys.country}`;

    document.getElementById("temperature").innerText =
      `${Math.round(data.main.temp)}°C`;

    document.getElementById("description").innerText =
      data.weather[0].description;

    document.getElementById("humidity").innerText =
      `${data.main.humidity}%`;

    document.getElementById("wind").innerText =
      `${data.wind.speed} km/h`;

    document.getElementById("pressure").innerText =
      `${data.main.pressure} hPa`;

    const iconCode = data.weather[0].icon;

    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  }catch(error){

    alert(error.message);
  }
}
