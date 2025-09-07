import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
export default function InfoBox({info}){
    const INIT_URL = "https://images.pexels.com/photos/46160/field-clouds-sky-earth-46160.jpeg";
    const HOT_URL = "https://images.pexels.com/photos/33709589/pexels-photo-33709589.jpeg";
    const RAIN_URL = "https://images.pexels.com/photos/110874/pexels-photo-110874.jpeg";
    const COLD_URL = "https://images.pexels.com/photos/2682122/pexels-photo-2682122.jpeg";
    return(
        <div className="InfoBox">
        <h1>Weather Information - {info.weather}</h1>
        <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
        <CardMedia
            sx={{ height: 140 }}
            image={info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : info.temp < 20 ? COLD_URL : INIT_URL}
            title="green iguana"/>
        <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component="span">
          <p>Temperature = {info.temp}°C</p>
          <p>Humidity = {info.humidity}%</p>
          <p>Min Temperature = {info.tempMin}°C</p>
          <p>Max Temperature = {info.tempMax}°C</p>
          <p>The weather can be described as {info.weather} and feels like = {info.feelslike}°C</p>
        </Typography>
        </CardContent>
      
        </Card>
        </div>
    </div>
    );
}