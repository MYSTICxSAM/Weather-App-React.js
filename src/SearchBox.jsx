import { useState } from 'react';

import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';

export default function SearchBox({updateInfo}){
    let [city, setCity] = useState('');
    let [error, setError] = useState(false);
    let API_URL = "https://api.openweathermap.org/data/2.5/weather";
    let API_KEY = "307727ac339c3251475e848d8eacc300";

    let getWeatherInfo = async () =>{
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        
        let result = {
            city: city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelslike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
    };
    console.log(result);
    return result;
        }catch(err){
            throw err;
        }
        
};
    
    let handleChange = async (event) =>{
        setCity(event.target.value);
    };
    let handleSubmit = async (event) =>{
        try{
            event.preventDefault();
            console.log(city);
            setCity('');
            let newInfo =await getWeatherInfo();
            updateInfo(newInfo);
            setError(false);
        }catch(err){
            setError(true);
        }
        
    };
    return(
        <div className="SearchBox">
            <h3>Weather Forecast</h3>
            <br></br>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required onChange={handleChange} value={city} />
                <br></br>
                <br></br>
                <Button variant="contained" type="submit">
                Search
                </Button>
                {error && <p style={{color: 'red'}}>Not able to find this city!!!!</p>}
            </form>
            <br></br>
                 
            
        </div>
    )
}