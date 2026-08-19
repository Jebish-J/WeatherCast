export const getWeatherData = async (cityName) => {
    const response = await fetch(
        `http://localhost:5000/api/weather?city=${encodeURIComponent(cityName)}`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error("City Not Found");
    }

    return data;
};