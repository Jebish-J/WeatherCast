export const getWeatherData = async (cityName) => {
    const response = await fetch(
        `https://weathercast-2yzq.onrender.com/api/weather?city=${encodeURIComponent(cityName)}`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error("City Not Found");
    }

    return data;
};