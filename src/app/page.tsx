"use client";

import { useState, useEffect, useCallback } from "react";
import type { CityAirQuality, ForecastDay } from "@/types/airQuality";
import { RecommendationCard } from "@/components/RecommendationCard";
import { AirQualityDetails } from "@/components/AirQualityDetails";
import { WeatherCard } from "@/components/WeatherCard";
import { ForecastCard } from "@/components/ForecastCard";
import { CitySelector } from "@/components/CitySelector";
import { PARANA_CITIES } from "@/lib/airQualityUtils";

const DEFAULT_CITY = { name: "Guarapuava", lat: -25.395, lon: -51.457 };

export default function Home() {
  const [cities] = useState(PARANA_CITIES);
  const [selectedCity, setSelectedCity] = useState(DEFAULT_CITY);
  const [airQualityData, setAirQualityData] = useState<CityAirQuality | null>(
    null,
  );
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (city: typeof selectedCity) => {
    setLoading(true);
    setError(null);

    try {
      const [airQualityRes, forecastRes] = await Promise.all([
        fetch(`/api/air-quality?city=${encodeURIComponent(city.name)}`),
        fetch(
          `/api/air-quality/forecast?city=${encodeURIComponent(city.name)}`,
        ),
      ]);

      if (!airQualityRes.ok) {
        const errorData = await airQualityRes.json();
        throw new Error(errorData.message || "Erro ao buscar dados");
      }

      const airQualityData: CityAirQuality = await airQualityRes.json();
      const forecastData: ForecastDay[] = await forecastRes.json();

      setAirQualityData(airQualityData);
      setForecast(forecastData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar dados");
      console.error("Erro ao buscar dados:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(selectedCity);
  }, [selectedCity, fetchData]);

  const handleCityChange = (city: typeof selectedCity) => {
    setSelectedCity(city);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <header className="bg-gradient-to-r from-blue-600 to-green-500 text-white py-8 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-2">
            <span className="text-5xl">🌬️</span>
            <div>
              <h1 className="text-4xl font-bold">AirSchool</h1>
              <p className="text-blue-100 mt-1">
                Indicador de Qualidade do Ar para Prevenção de Doenças
                Respiratórias
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="px-3 py-1 bg-white/20 rounded-full">
              🏫 Feira de Altas Habilidades/Superdotação
            </span>
            <span className="px-3 py-1 bg-white/20 rounded-full">
              📍 Paraná, Brasil
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <CitySelector
            cities={cities}
            selectedCity={selectedCity.name}
            onCityChange={handleCityChange}
          />
        </div>

        {loading && (
          <div className="flex items-center justify-center min-h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
              <p className="text-gray-600 text-lg">
                Carregando dados de {selectedCity.name}...
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-2xl bg-red-50 border-2 border-red-200 p-6 mb-8">
            <div className="flex items-center gap-3">
              <span className="text-4xl">❌</span>
              <div>
                <h2 className="text-xl font-bold text-red-800">
                  Erro ao carregar dados
                </h2>
                <p className="text-red-600">{error}</p>
              </div>
            </div>
            <button
              onClick={() => fetchData(selectedCity)}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {!loading && !error && airQualityData && (
          <div className="space-y-8">
            <RecommendationCard
              recommendation={airQualityData.recommendation}
              cityName={airQualityData.location.city}
              temperature={airQualityData.weather.temp}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <AirQualityDetails airQuality={airQualityData.airQuality} />
              <WeatherCard weather={airQualityData.weather} />
            </div>

            {forecast.length > 0 && <ForecastCard forecasts={forecast} />}

            <div className="rounded-2xl bg-white p-6 shadow-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span>ℹ️</span> Sobre o AirSchool
              </h3>
              <div className="space-y-3 text-gray-600">
                <p>
                  O <strong>AirSchool</strong> é um projeto educacional
                  desenvolvido para a
                  <strong>
                    {" "}
                    V (5ª) Feira Científica de Altas Habilidades/Superdotação do
                    Núcleo de Altas Habilidades/Superdotação do Paraná -
                    FENAAH/S e outras feiras
                  </strong>
                  , com o objetivo de alertar a comunidade escolar sobre os
                  riscos da poluição do ar.
                </p>
                <p>
                  Durante os meses mais frios do Paraná (maio a setembro), as
                  doenças respiratórias são mais comuns. Este indicador ajuda a
                  tomar decisões sobre atividades ao ar livre.
                </p>
                <p>
                  <strong>Fonte dos dados:</strong> Open-Meteo API (gratuita) -
                  Dados atualizados em tempo real.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-blue-50 to-green-50 p-6 shadow-lg border border-blue-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span>💡</span> Dicas de Saúde
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-3xl">😷</span>
                  <p className="mt-2 font-medium text-gray-700">
                    Use máscara em dias ruins
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-3xl">🚰</span>
                  <p className="mt-2 font-medium text-gray-700">
                    Mantenha-se hidratado
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-3xl">🏠</span>
                  <p className="mt-2 font-medium text-gray-700">
                    Evite atividades ao ar livre quando o AQI estiver alto
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-3xl">🧴</span>
                  <p className="mt-2 font-medium text-gray-700">
                    Use hidratante para pele e lábios
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-3xl">💨</span>
                  <p className="mt-2 font-medium text-gray-700">
                    Ventile a casa quando o ar estiver bom
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-3xl">🩺</span>
                  <p className="mt-2 font-medium text-gray-700">
                    Consulte um médico se apresentar sintomas
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center text-sm text-gray-500 py-4">
              <p>
                Última atualização:{" "}
                {new Date(airQualityData.updatedAt).toLocaleString("pt-BR", {
                  dateStyle: "full",
                  timeStyle: "short",
                })}
              </p>
              <p className="mt-1">
                Projeto Open Source - Feito com ❤️ para a comunidade escolar do
                Paraná
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gray-800 text-white py-8 px-4 mt-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-lg font-semibold mb-2">
            AirSchool - Qualidade do Ar para Escolas
          </p>
          <p className="text-gray-400 text-sm">
            Projeto desenvolvido para a Feira de Altas Habilidades/Superdotação
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Dados fornecidos por Open-Meteo (API Gratuita e Open Source)
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 text-sm"
            >
              Open-Meteo
            </a>
            <span className="text-gray-500">|</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 text-sm"
            >
              GitHub (Open Source)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
