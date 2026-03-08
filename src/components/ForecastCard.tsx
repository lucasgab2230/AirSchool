"use client";

import type { ForecastDay } from "@/types/airQuality";

interface ForecastCardProps {
  forecasts: ForecastDay[];
}

export function ForecastCard({ forecasts }: ForecastCardProps) {
  const getAQIColor = (aqi: number): string => {
    if (aqi <= 20) return "bg-green-100 text-green-800 border-green-300";
    if (aqi <= 40) return "bg-green-100 text-green-800 border-green-300";
    if (aqi <= 60) return "bg-yellow-100 text-yellow-800 border-yellow-300";
    if (aqi <= 80) return "bg-orange-100 text-orange-800 border-orange-300";
    if (aqi <= 100) return "bg-red-100 text-red-800 border-red-300";
    return "bg-purple-100 text-purple-800 border-purple-300";
  };

  const getAQIIcon = (aqi: number): string => {
    if (aqi <= 40) return "✅";
    if (aqi <= 60) return "⚠️";
    if (aqi <= 80) return "🔶";
    if (aqi <= 100) return "🚫";
    return "☠️";
  };

  const getAQILabel = (aqi: number): string => {
    if (aqi <= 40) return "Bom";
    if (aqi <= 60) return "Moderado";
    if (aqi <= 80) return "Ruim";
    if (aqi <= 100) return "Muito Ruim";
    return "Perigoso";
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg border border-gray-200">
      <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span>📅</span> Previsão para os Próximos Dias
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {forecasts.map((forecast, index) => (
          <div
            key={index}
            className={`rounded-2xl p-5 border-2 transition-all hover:scale-105 hover:shadow-md ${getAQIColor(forecast.airQuality.aqi)}`}
          >
            <div className="text-center">
              <p className="text-4xl mb-2">{getAQIIcon(forecast.airQuality.aqi)}</p>
              <p className="font-bold text-lg">{forecast.dayName}</p>
              <p className="text-sm opacity-75 mb-3">
                {new Date(forecast.date + "T12:00:00").toLocaleDateString("pt-BR", {
                  day: "2-digit",
                  month: "2-digit",
                })}
              </p>
              <div className="bg-white/50 rounded-lg py-2 px-3">
                <p className="text-2xl font-bold">{forecast.airQuality.aqi}</p>
                <p className="text-xs font-medium">{getAQILabel(forecast.airQuality.aqi)}</p>
              </div>
              <div className="mt-3 pt-3 border-t border-current border-opacity-30">
                <p className="text-xs font-medium flex items-center justify-center gap-1">
                  {forecast.recommendation.canGoOutside ? (
                    <>
                      <span>✅</span> Pode sair
                    </>
                  ) : (
                    <>
                      <span>🚫</span> Evite sair
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {forecasts.some(f => f.airQuality.aqi > 60) && (
        <div className="mt-6 p-5 bg-orange-50 rounded-2xl border-2 border-orange-200">
          <p className="text-orange-800 flex items-start gap-3">
            <span className="text-3xl">⚠️</span>
            <span>
              <strong className="text-lg">Atenção:</strong> Nos próximos dias a qualidade do ar pode não estar boa. 
              Monitore as condições e evite sair quando o índice estiver acima de 60.
            </span>
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-2 justify-center">
        <span className="px-3 py-1.5 bg-green-100 text-green-800 rounded-full text-xs font-medium border border-green-300">
          ✅ 0-40: Bom
        </span>
        <span className="px-3 py-1.5 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium border border-yellow-300">
          ⚠️ 41-60: Moderado
        </span>
        <span className="px-3 py-1.5 bg-orange-100 text-orange-800 rounded-full text-xs font-medium border border-orange-300">
          🔶 61-80: Ruim
        </span>
        <span className="px-3 py-1.5 bg-red-100 text-red-800 rounded-full text-xs font-medium border border-red-300">
          🚫 81-100: Muito Ruim
        </span>
        <span className="px-3 py-1.5 bg-purple-100 text-purple-800 rounded-full text-xs font-medium border border-purple-300">
          ☠️ 100+: Perigoso
        </span>
      </div>
    </div>
  );
}
