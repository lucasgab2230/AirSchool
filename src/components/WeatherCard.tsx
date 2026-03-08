"use client";

import type { WeatherData } from "@/types/airQuality";

interface WeatherCardProps {
  weather: WeatherData;
}

export function WeatherCard({ weather }: WeatherCardProps) {
  const getTemperatureColor = (temp: number): string => {
    if (temp < 10) return "text-blue-600";
    if (temp < 20) return "text-teal-600";
    if (temp < 30) return "text-orange-500";
    return "text-red-600";
  };

  const getWeatherIcon = (temp: number): string => {
    if (temp < 15) return "❄️";
    if (temp < 25) return "⛅";
    return "☀️";
  };

  const getTemperatureBg = (temp: number): string => {
    if (temp < 10) return "from-blue-100 to-blue-50";
    if (temp < 20) return "from-teal-100 to-teal-50";
    if (temp < 30) return "from-orange-100 to-orange-50";
    return "from-red-100 to-red-50";
  };

  return (
    <div className={`rounded-2xl bg-gradient-to-br ${getTemperatureBg(weather.temp)} p-6 shadow-lg border border-gray-200`}>
      <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span>🌤️</span> Condições Climáticas
      </h3>

      <div className="bg-white rounded-2xl p-6 shadow-sm mb-4 text-center">
        <span className="text-6xl">{getWeatherIcon(weather.temp)}</span>
        <p className={`text-5xl font-bold mt-3 ${getTemperatureColor(weather.temp)}`}>
          {weather.temp.toFixed(1)}°C
        </p>
        <p className="text-gray-500 mt-1">Temperatura Atual</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-xl p-4 shadow-sm text-center">
          <span className="text-3xl">🌡️</span>
          <p className="text-2xl font-bold mt-2 text-gray-700">
            {weather.feels_like.toFixed(1)}°C
          </p>
          <p className="text-xs text-gray-500 mt-1">Sensação Térmica</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm text-center">
          <span className="text-3xl">💧</span>
          <p className="text-2xl font-bold mt-2 text-blue-600">{weather.humidity}%</p>
          <p className="text-xs text-gray-500 mt-1">Umidade</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm text-center">
          <span className="text-3xl">💨</span>
          <p className="text-2xl font-bold mt-2 text-gray-700">{weather.wind_speed.toFixed(1)} m/s</p>
          <p className="text-xs text-gray-500 mt-1">Vento</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm text-center">
          <span className="text-3xl">📊</span>
          <p className="text-2xl font-bold mt-2 text-gray-700">{weather.pressure.toFixed(0)} hPa</p>
          <p className="text-xs text-gray-500 mt-1">Pressão</p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-yellow-50 rounded-xl border-2 border-yellow-200">
        <p className="text-sm text-yellow-800 flex items-start gap-2">
          <span className="text-xl">⚠️</span>
          <span>
            <strong>Atenção:</strong> Em dias frios e secos, as doenças respiratórias são mais comuns. 
            Mantenha-se aquecido e hidratado!
          </span>
        </p>
      </div>
    </div>
  );
}
