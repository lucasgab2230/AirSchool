import { NextResponse } from "next/server";
import type { ForecastDay } from "@/types/airQuality";
import { getHealthRecommendationFromAQI, PARANA_CITIES } from "@/lib/airQualityUtils";

interface OpenMeteoAirQualityResponse {
  latitude: number;
  longitude: number;
  hourly: {
    time: string[];
    pm2_5: number[];
    pm10: number[];
    ozone: number[];
    nitrogen_dioxide: number[];
    sulphur_dioxide: number[];
    carbon_monoxide: number[];
    ammonia: number[];
    european_aqi: number[];
  };
}

async function fetchForecastFromOpenMeteo(lat: string, lon: string): Promise<ForecastDay[]> {
  const airQualityUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&hourly=pm2_5,pm10,ozone,nitrogen_dioxide,sulphur_dioxide,carbon_monoxide,ammonia,european_aqi&timezone=America/Sao_Paulo&forecast_days=5`;

  const airQualityRes = await fetch(airQualityUrl, { next: { revalidate: 1800 } });

  if (!airQualityRes.ok) {
    throw new Error(`Erro ao buscar previsão Open-Meteo: ${airQualityRes.status}`);
  }

  const data: OpenMeteoAirQualityResponse = await airQualityRes.json();

  const dailyForecasts: Map<string, { date: string; aqi: number; components: { pm2_5: number; pm10: number; o3: number; no2: number; so2: number; co: number; nh3: number } }> = new Map();

  data.hourly.time.forEach((time, index) => {
    const date = new Date(time);
    const dateKey = date.toISOString().split("T")[0];
    const hour = date.getHours();

    if (hour >= 12 && hour <= 14 && !dailyForecasts.has(dateKey)) {
      dailyForecasts.set(dateKey, {
        date: dateKey,
        aqi: data.hourly.european_aqi[index] || 1,
        components: {
          pm2_5: data.hourly.pm2_5[index] || 0,
          pm10: data.hourly.pm10[index] || 0,
          o3: data.hourly.ozone[index] || 0,
          no2: data.hourly.nitrogen_dioxide[index] || 0,
          so2: data.hourly.sulphur_dioxide[index] || 0,
          co: data.hourly.carbon_monoxide[index] || 0,
          nh3: data.hourly.ammonia[index] || 0,
        },
      });
    }
  });

  const forecasts: ForecastDay[] = Array.from(dailyForecasts.values())
    .slice(0, 5)
    .map((item) => {
      const date = new Date(item.date + "T12:00:00");
      const dayNames = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

      return {
        date: item.date,
        dayName: dayNames[date.getDay()],
        airQuality: {
          aqi: item.aqi,
          pm2_5: item.components.pm2_5,
          pm10: item.components.pm10,
          o3: item.components.o3,
          no2: item.components.no2,
          so2: item.components.so2,
          co: item.components.co,
          nh3: item.components.nh3,
        },
        weather: {
          temp: 0,
          feels_like: 0,
          humidity: 0,
          pressure: 0,
          wind_speed: 0,
          wind_deg: 0,
          temp_min: 0,
          temp_max: 0,
        },
        recommendation: getHealthRecommendationFromAQI(item.aqi),
      };
    });

  return forecasts;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  let lat = searchParams.get("lat");
  let lon = searchParams.get("lon");
  const cityName = searchParams.get("city") || "Guarapuava";

  if (!lat || !lon) {
    const cityData = PARANA_CITIES.find(
      (c) => c.name.toLowerCase() === cityName.toLowerCase()
    );
    if (!cityData) {
      return NextResponse.json(
        { error: `Cidade "${cityName}" não encontrada. Cidades disponíveis: ${PARANA_CITIES.map(c => c.name).join(", ")}` },
        { status: 400 }
      );
    }
    lat = cityData.lat.toString();
    lon = cityData.lon.toString();
  }

  try {
    const forecasts = await fetchForecastFromOpenMeteo(lat, lon);
    console.log(`✅ Previsão obtida via Open-Meteo (API Gratuita) para ${cityName}`);
    return NextResponse.json(forecasts);
  } catch (error) {
    console.error("❌ Erro ao buscar previsão:", error);
    return NextResponse.json(
      { error: "Erro ao buscar previsão de qualidade do ar" },
      { status: 500 }
    );
  }
}
