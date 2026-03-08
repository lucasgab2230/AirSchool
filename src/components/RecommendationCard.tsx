"use client";

import type { HealthRecommendation } from "@/types/airQuality";

interface RecommendationCardProps {
  recommendation: HealthRecommendation;
  cityName?: string;
  temperature?: number;
}

export function RecommendationCard({ recommendation, cityName, temperature }: RecommendationCardProps) {
  const { icon, title, description, recommendation: text, canGoOutside, atRiskGroups, color, bgColor } = recommendation;

  return (
    <div className={`${bgColor} rounded-3xl p-8 shadow-xl border-2 transition-all duration-300 relative overflow-hidden`}>
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
        <span className="text-9xl">{canGoOutside ? "✅" : "🚫"}</span>
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-6xl">{icon}</span>
          <div>
            <h2 className={`text-3xl font-bold ${color}`}>{title}</h2>
            {cityName && (
              <p className="text-gray-600 flex items-center gap-2 mt-1">
                <span>📍</span> {cityName}, Paraná
              </p>
            )}
          </div>
        </div>

        {temperature !== undefined && (
          <div className="mb-6 inline-flex items-center gap-3 px-4 py-2 bg-white/50 rounded-full">
            <span className="text-3xl">🌡️</span>
            <span className="text-2xl font-bold text-gray-700">{temperature.toFixed(1)}°C</span>
          </div>
        )}

        <p className="text-gray-700 mb-6 text-lg leading-relaxed">{description}</p>

        <div className={`rounded-2xl p-6 ${canGoOutside ? "bg-green-100/80 border-2 border-green-300" : "bg-red-100/80 border-2 border-red-300"}`}>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">{canGoOutside ? "✅" : "🚫"}</span>
            <h3 className={`font-bold text-xl ${canGoOutside ? "text-green-800" : "text-red-800"}`}>
              {canGoOutside ? "PODE SAIR" : "NÃO SAIAM DE CASA!"}
            </h3>
          </div>
          <p className={`text-lg leading-relaxed ${canGoOutside ? "text-green-700" : "text-red-700"}`}>{text}</p>
        </div>

        <div className="mt-6 rounded-2xl p-6 bg-blue-50/80 border-2 border-blue-200">
          <h3 className="font-bold text-blue-800 mb-3 flex items-center gap-2 text-lg">
            <span className="text-2xl">👥</span> Grupos de Risco
          </h3>
          <p className="text-blue-700 leading-relaxed">{atRiskGroups}</p>
        </div>
      </div>
    </div>
  );
}
