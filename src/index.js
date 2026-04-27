const API_KEY = '8UH2YCLZ2M8DDER567X4HLJCN';
const Base_API = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';

const input = document.querySelector("input");
const card = document.querySelector("#weather-card");
async function get_weather(location){
    try {
        response = await fetch(`${Base_API}${location}?unitGroup=metric&key=${API_KEY}`);
        result = await response.json();
        return result;
    }
    catch(err) {
        alert(err)
    }
}

// response = get_weather("China").then(
//     (data) =>{
//         load_ui(data);
//     }
    
// )


function load_ui(data){
    const res = data.days;
    console.log(res)
    card.innerHTML = `
     <h1 class="city">${data.address}</h1>

            <div class="main-details">
                <div class="temp">${res[0].temp} °C</div>
                <div class="condition-detail">
                    <div class="cond-logo">☁️</div>
                    ${res[0].conditions}
                </div>
            </div>

            <div class="details">
                <div class="item">
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-droplets-icon lucide-droplets"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>
                        Humidity
                    </span>
                    <p>${res[0].humidity}</p>
                </div>

                <div class="item">
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-wind-icon lucide-wind"><path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/></svg>
                        Wind
                    </span>
                    <p>${res[0].windspeed} km/h</p>
                </div>

                <div class="item">
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun-icon lucide-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
                        UV Index
                    </span>
                    <p>${res[0].uvindex}</p>
                </div>
            </div>
    `
}

