import { useState, useEffect } from "react"
import axios from "axios"
import "../App.css"
import Forecast from "./forcast"
function Weather() {
    const [city, setCity] = useState("")
    const [suggestions, setSuggestions] = useState([]);
    const [data, setData] = useState(null)
    const [forecast, setForecast] = useState(null)
    const [loading, setLoading] = useState(false)
    const API_KEY = "6fdc87f1d4e85bb281b9567fcad3ab80"
    const fetchSuggestions = async (query) => {
        if (!query) return setSuggestions([]);
        try {
            const res = await axios.get(
                `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`
            );
            setSuggestions(res.data); 
        } catch (error) {
            console.error(error);
            setSuggestions([]);
        }
    };
    const searchWeather = async () => {
        setLoading(true)
        try {
            const weatherURL =
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
            const forecastURL =
                `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
            const weatherRes = await axios.get(weatherURL)
            const forecastRes = await axios.get(forecastURL)
            setData(weatherRes.data)
            setForecast(forecastRes.data)
            setCity("")
        } catch (error) {
            console.error(error)
            alert("City not found")
        }
        setLoading(false)
    }
    const getLocationWeather = () => {
        navigator.geolocation.getCurrentPosition(async (pos) => {
            const lat = pos.coords.latitude
            const lon = pos.coords.longitude
            const weatherURL =
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
            const res = await axios.get(weatherURL)
            setData(res.data)
        })
    }
    useEffect(() => {
        if (!data || !data.weather) return;
        const weather = data.weather[0].main.toLowerCase(); 
        if (weather === "rain") {
            document.body.style.background = "linear-gradient(307deg,rgb(130, 137, 199) 1%, rgba(20, 128, 140, 1) 100%)";
        } else if (weather === "clouds") {
            document.body.style.background = "linear-gradient(307deg,rgba(66, 70, 107, 1) 1%, rgba(20, 48, 140, 1) 100%)";
        } else if (weather === "clear") {
            document.body.style.background = "linear-gradient(90deg,rgba(155, 205, 224, 1) 0%, rgb(23, 151, 194) 100%)";
        } else if (weather === "snow") {
            document.body.style.background = "linear-gradient(90deg,rgba(25, 172, 230, 1) 0%, rgba(31, 181, 159, 1) 78%)";
        } else if (weather === "thunderstorm") {
            document.body.style.background = "linear-gradient(120deg,#232526,#414345)";
        }
        else if (weather === "sunny") {
            document.body.style.background = "linear-gradient(307deg,rgba(224, 215, 155, 1) 1%, rgba(181, 101, 31, 1) 100%)";
        }
        else {
            document.body.style.background = "linear-gradient(120deg,#1e3c72,#2a5298)";
        }
    }, [data]);
    return (
        <div className="container">
            <h1 className="title">Weather App</h1>
            <div className="build">
                <input
                    className="input1"
                    type="text"
                    placeholder="Enter city name"
                    value={city}
                    onChange={(e) => {
                        setCity(e.target.value);
                        fetchSuggestions(e.target.value);
                    }}
                />
                <ul className="suggestions-list">
                    {suggestions.map((item, index) => (
                        <li
                            key={index}
                            onClick={() => {
                                setCity(`${item.name}, ${item.country}`);
                                setSuggestions([]);
                            }}
                        >
                            {item.name}, {item.state ? item.state + ", " : ""}{item.country}
                        </li>
                    ))}
                </ul>
            </div>
            <button onClick={searchWeather}>
                Search <a className="icon">🔍︎</a>
            </button>
            <button onClick={getLocationWeather}>
                My Location <a className="icon">📍</a>
            </button>
            <br />
            {loading && <div className="spinner"></div>}
            {data && !loading && (
                <div className="weather-box">
                    <h2>{data.name}</h2>
                    <img
                        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
                    />
                    <h3>{data.main.temp} °C</h3>
                    <p>{data.weather[0].description}</p>
                </div>
            )}
            <br />
            {forecast && <Forecast forecast={forecast} />}
        </div>
    )
}
export default Weather