"use client";

import type { AirQualityData } from "@/types/airQuality";

interface AirQualityDetailsProps {
  airQuality: AirQualityData;
}

const pollutantInfo = {
  pm2_5: { name: "PM2.5", description: "Material Particulado Fino", unit: "μg/m³" },
  pm10: { name: "PM10", description: "Material Particulado", unit: "μg/m³" },
  o3: { name: "O₃", description: "Ozônio", unit: "μg/m³" },
  no2: { name: "NO₂", description: "Dióxido de Nitrogênio", unit: "μg/m³" },
  so2: { name: "SO₂", description: "Dióxido de Enxofre", unit: "μg/m³" },
  co: { name: "CO", description: "Monóxido de Carbono", unit: "μg/m³" },
};

export function AirQualityDetails({ airQuality }: AirQualityDetailsProps) {
  const pollutants = [
    { key: "pm2_5" as const, value: airQuality.pm2_5 },
    { key: "pm10" as const, value: airQuality.pm10 },
    { key: "o3" as const, value: airQuality.o3 },
    { key: "no2" as const, value: airQuality.no2 },
    { key: "so2" as const, value: airQuality.so2 },
    { key: "co" as const, value: airQuality.co },
  ];

  const getPollutantColor = (key: keyof typeof pollutantInfo, value: number): string => {
    const thresholds: Record<string, number[]> = {
      pm2_5: [12, 35, 55, 150],
      pm10: [50, 100, 150, 250],
      o3: [100, 130, 160, 200],
      no2: [40, 70, 150, 200],
      so2: [20, 80, 250, 350],
      co: [4400, 9400, 12400, 15400],
    };

    const limits = thresholds[key] || [50, 100, 150, 200];

    if (value < limits[0]) return "bg-green-100 border-green-300";
    if (value < limits[1]) return "bg-yellow-100 border-yellow-300";
    if (value < limits[2]) return "bg-orange-100 border-orange-300";
    if (value < limits[3]) return "bg-red-100 border-red-300";
    return "bg-purple-100 border-purple-300";
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg border border-gray-200">
      <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span>🔬</span> Detalhes dos Poluentes
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {pollutants.map(({ key, value }) => {
          const info = pollutantInfo[key];
          return (
            <div
              key={key}
              className={`rounded-xl p-4 border-2 ${getPollutantColor(key, value)} transition-all hover:scale-105 hover:shadow-md`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-xl font-bold text-gray-800">{info.name}</p>
                  <p className="text-xs text-gray-600">{info.description}</p>
                </div>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold text-gray-900">{value.toFixed(1)}</span>
                <span className="text-sm text-gray-600 ml-1">{info.unit}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-5 bg-blue-50 rounded-xl border-2 border-blue-200">
        <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2 text-lg">
          <span>📊</span> Índice de Qualidade do Ar (AQI)
        </h4>
        <p className="text-blue-700 text-sm mb-3">
          O AQI é calculado com base nos poluentes medidos. Valores menores indicam melhor qualidade do ar.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1.5 bg-green-100 text-green-800 rounded-full text-xs font-medium border border-green-300">0-40: Bom</span>
          <span className="px-3 py-1.5 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium border border-yellow-300">41-60: Moderado</span>
          <span className="px-3 py-1.5 bg-orange-100 text-orange-800 rounded-full text-xs font-medium border border-orange-300">61-80: Ruim</span>
          <span className="px-3 py-1.5 bg-red-100 text-red-800 rounded-full text-xs font-medium border border-red-300">81-100: Muito Ruim</span>
          <span className="px-3 py-1.5 bg-purple-100 text-purple-800 rounded-full text-xs font-medium border border-purple-300">100+: Perigoso</span>
        </div>
      </div>
    </div>
  );
}
