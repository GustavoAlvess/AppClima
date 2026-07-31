// src/services/api.js

export const getCityCoordinates = async (cityName) => {
    try {
        // Requisição direta sem proxy intermediário
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            cityName,
        )}&count=5&language=pt&format=json`;

        const response = await fetch(url, {
            method: 'GET',
            mode: 'cors',
        });

        if (!response.ok) {
            throw new Error(`Erro status: ${response.status}`);
        }

        const data = await response.json();
        return data.results || [];
    } catch (error) {
        console.error('Erro na requisição de geocodificação:', error);
        throw error;
    }
};

export const getWeatherData = async (latitude, longitude) => {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

        const response = await fetch(url, {
            method: 'GET',
            mode: 'cors',
        });

        if (!response.ok) {
            throw new Error(`Erro status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Erro na requisição do clima:', error);
        throw error;
    }
};
