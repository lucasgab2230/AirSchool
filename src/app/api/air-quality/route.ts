import { NextResponse } from "next/server";
import type { CityAirQuality } from "@/types/airQuality";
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

interface OpenMeteoWeatherResponse {
  latitude: number;
  longitude: number;
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    pressure_msl: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
  };
}

async function fetchFromOpenMeteo(lat: string, lon: string, city: string): Promise<CityAirQuality> {
  const airQualityUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&hourly=pm2_5,pm10,ozone,nitrogen_dioxide,sulphur_dioxide,carbon_monoxide,ammonia,european_aqi&timezone=America/Sao_Paulo&forecast_days=1`;
  
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,wind_speed_10m,wind_direction_10m&timezone=America/Sao_Paulo`;

  const [airQualityRes, weatherRes] = await Promise.all([
    fetch(airQualityUrl, { next: { revalidate: 1800 } }),
    fetch(weatherUrl, { next: { revalidate: 1800 } }),
  ]);

  if (!airQualityRes.ok) {
    throw new Error(`Erro ao buscar dados de qualidade do ar Open-Meteo: ${airQualityRes.status}`);
  }

  if (!weatherRes.ok) {
    throw new Error(`Erro ao buscar dados meteorológicos Open-Meteo: ${weatherRes.status}`);
  }

  const airQualityData: OpenMeteoAirQualityResponse = await airQualityRes.json();
  const weatherData: OpenMeteoWeatherResponse = await weatherRes.json();

  const currentIndex = 0;
  const pm2_5 = airQualityData.hourly.pm2_5[currentIndex] || 0;
  const pm10 = airQualityData.hourly.pm10[currentIndex] || 0;
  const o3 = airQualityData.hourly.ozone[currentIndex] || 0;
  const no2 = airQualityData.hourly.nitrogen_dioxide[currentIndex] || 0;
  const so2 = airQualityData.hourly.sulphur_dioxide[currentIndex] || 0;
  const co = airQualityData.hourly.carbon_monoxide[currentIndex] || 0;
  const nh3 = airQualityData.hourly.ammonia[currentIndex] || 0;
  const european_aqi = airQualityData.hourly.european_aqi[currentIndex] || 1;

  const cityAirQuality: CityAirQuality = {
    location: {
      city: city,
      state: "Paraná",
      country: "Brasil",
      lat: parseFloat(lat),
      lon: parseFloat(lon),
    },
    airQuality: {
      aqi: european_aqi,
      pm2_5: pm2_5,
      pm10: pm10,
      o3: o3,
      no2: no2,
      so2: so2,
      co: co,
      nh3: nh3,
    },
    weather: {
      temp: weatherData.current.temperature_2m,
      feels_like: weatherData.current.apparent_temperature,
      humidity: weatherData.current.relative_humidity_2m,
      pressure: weatherData.current.pressure_msl,
      wind_speed: weatherData.current.wind_speed_10m,
      wind_deg: weatherData.current.wind_direction_10m,
      temp_min: weatherData.current.temperature_2m,
      temp_max: weatherData.current.temperature_2m,
    },
    recommendation: getHealthRecommendationFromAQI(european_aqi),
    updatedAt: new Date().toISOString(),
  };

  return cityAirQuality;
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
    const cityAirQuality = await fetchFromOpenMeteo(lat, lon, cityName);
    console.log(`✅ Dados obtidos via Open-Meteo (API Gratuita) para ${cityName}`);
    return NextResponse.json(cityAirQuality);
  } catch (error) {
    console.error("❌ Erro ao buscar dados:", error);
    return NextResponse.json(
      { error: "Erro ao buscar dados de qualidade do ar" },
      { status: 500 }
    );
  }
}
