import { format, parse } from "date-fns";
import "./CurrentWeather.css";


const getWindDecription=(value)=>{
  if (value<10) return 'calm';
  if (value<20) return 'A little breezy';
  if (value<30) return 'Windy'
  return 'Very Windy'
}
const getHumidityDecription=(value)=>{
  if (value<30) return 'Dry';
  if (value<60) return 'Comfortable';
  if (value<80) return 'Humid'
  return 'Sticky'
}
const getUVDecription=(value)=>{
  if (value<3) return 'Low';
  if (value<6) return 'Moderate';
  if (value<8) return 'High'
  if (value<11) return 'Very High'
  return 'Extreme'
}



const getDayAndHHMM = (rawdate) => {
  const date = parse(rawdate, "yyyy-MM-dd HH:mm", new Date());
  return format(date, "EEEE, h:mm a");
};

const CurrentWeather = ({ data, location }) => {
  const { localtime, name } = location;
  const {
    temp_c,
    condition,
    feelslike_c,
    maxtemp_c,
    mintemp_c,
    wind_kph,
    humidity,
    uv,
  } = data;
  return (
    <div className="current-weather">
      <div className="card left-card">
        <div>
          <h2>{name}</h2>
          <h1 className="temp">{Math.round(temp_c)}°</h1>
          <p>
            ↑{Math.round(maxtemp_c)}°/ ↓{Math.round(mintemp_c)}°
          </p>
          <p>Feels like {feelslike_c}°</p>
          <p>{getDayAndHHMM(localtime)}</p>
        </div>
        <div className="condition">
          <img src={condition.icon} alt={condition.text} />
          <h2 className="condition-text">{condition.text}</h2>
        </div>
      </div>
      <div className="card right-card">
        <div className="detail-item">
          <span className="detail-label">💨 Wind</span>
          <span className="detail-value">
            {wind_kph} km/h <br />
            <small>{getWindDecription(wind_kph)}</small>
          </span>
        </div>
        <div className="detail-item">
          <span className="detail-label">💧 Humidity</span>
          <span className="detail-value">
            {humidity} %<br />
            <small>{getHumidityDecription(humidity)}</small>
          </span>
        </div>
        <div className="detail-item">
          <span className="detail-label">🔆 UV Index</span>
          <span className="detail-value">
            {uv} <br />
            <small>{getUVDecription(uv)}</small>
          </span>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
