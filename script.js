// city search 
const cityInput = document.getElementById("city");

cityInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        event.preventDefault();

        const city = cityInput.value.toLowerCase().trim();

        if(city === "kansas city"){

            window.location.href = "kc.html";
        }

        else if(city === "new york"){

            window.location.href = "index.html";
        }

        else{

            alert("City page not found.");
        }
    }
});

// weqather change 
function changeWeather(day, icon, temp, desc){

    document.getElementById("date").textContent = day;

    document.getElementById("weather-icon").textContent = icon;

    document.getElementById("temperature").textContent = temp;

    document.getElementById("description").textContent = desc;

    const lightRain = document.getElementById("light-rain");

    const heavyRain = document.getElementById("heavy-rain");

    const lightning = document.getElementById("lightning");

    const sun = document.getElementById("sun");

    const root = document.documentElement;

    //Thunderstorms

if(desc.includes("Thunder")){

    lightning.style.display = "block";

    heavyRain.style.display = "block";

    lightRain.style.display = "none";

    sun.style.display = "none";

    root.style.setProperty("--bg-overlay", "rgba(2, 6, 23, 0.85)");

    root.style.setProperty("--accent-blue", "#93C5FD");
}

//Heavy rain

else if(desc.includes("Heavy Rain")){

    heavyRain.style.display = "block";

    lightning.style.display = "none";

    lightRain.style.display = "none";

    sun.style.display = "none";

    root.style.setProperty("--bg-overlay", "rgba(2, 6, 23, 0.61)");

    root.style.setProperty("--accent-blue", "#93C5FD");
}

//Light rain

else if(desc.includes("Light Rain")){

    lightRain.style.display = "block";

    heavyRain.style.display = "none";

    lightning.style.display = "none";

    sun.style.display = "none";

    root.style.setProperty("--bg-overlay", " rgba(15, 23, 42, 0.22)");

    root.style.setProperty("--accent-blue", "#60A5FA");
}

//Sunny
else if(desc.includes("Sunny")){

    sun.style.display = "block";

    lightRain.style.display = "none";

    heavyRain.style.display = "none";

    lightning.style.display = "none";

    root.style.setProperty("--bg-overlay", " rgba(15, 23, 42, 0.27)");

    
}

//Cloudy default 

else{

    sun.style.display = "none";

    lightRain.style.display = "none";

    heavyRain.style.display = "none";

    lightning.style.display = "none";

    root.style.setProperty("--bg-overlay", " rgba(15, 23, 42, 0.31)");
}
}





