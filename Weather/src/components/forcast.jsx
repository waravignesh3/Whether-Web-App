function Forecast({ forecast }) {
    return (
        <div className="forecast">
            <h2>5 Day Forecast</h2>
<br /><br />
            <div className="forecast-grid">
                {forecast.list.slice(0, 5).map((item, index) => (
                    <div key={index} className="forecast-card">
                        <p>{item.main.temp} °C</p>
                        <img
                            src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Forecast