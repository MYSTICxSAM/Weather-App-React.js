import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import {useState} from 'react';
export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Jammu",
        feelslike: 31.2,
        humidity: 79,
        temp: 27.69,
        tempMax: 27.69,
        tempMin: 27.69,
        weather: "overcast clouds"
    });

    let updateInfo = (newInfo) =>{
        setWeatherInfo(newInfo);
    }
    return(
        <div>
        <SearchBox updateInfo={updateInfo} />
        <InfoBox info={weatherInfo} />
        </div>
    );
}