const API_KEY = '8UH2YCLZ2M8DDER567X4HLJCN';
const Base_API = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';

async function get_weather(location){
    try {
        response = await fetch(`${Base_API}${location}?key=${API_KEY}`);
        return response.json();
    }
    catch(err) {
        alert(err)
    }

}

