export interface AirQualityData {
  aqi: number;
  pm2_5: number;
  pm10: number;
  o3: number;
  no2: number;
  so2: number;
  co: number;
  nh3: number;
}

export interface WeatherData {
  temp: number;
  feels_like: number;
  humidity: number;
  pressure: number;
  wind_speed: number;
  wind_deg: number;
  temp_min: number;
  temp_max: number;
}

export interface LocationData {
  city: string;
  state: string;
  country: string;
  lat: number;
  lon: number;
}

export interface AirPollutionResponse {
  coord: [number, number];
  list: Array<{
    dt: number;
    main: {
      aqi: number;
    };
  components: {
    co: number;
    no2: number;
    o3: number;
    so2: number;
    pm2_5: number;
    pm10: number;
    nh3: number;
  };
  }>;
}

export interface WeatherResponse {
  coord: {
    lon: number;
    lat: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  wind: {
    speed: number;
    deg: number;
  };
  name: string;
}

export interface HealthRecommendation {
  level: "bom" | "moderado" | "ruim" | "muito-ruim" | "perigoso";
  color: string;
  bgColor: string;
  icon: string;
  title: string;
  description: string;
  recommendation: string;
  canGoOutside: boolean;
  atRiskGroups: string;
}

export interface CityAirQuality {
  location: LocationData;
  airQuality: AirQualityData;
  weather: WeatherData;
  recommendation: HealthRecommendation;
  updatedAt: string;
}

export interface ForecastDay {
  date: string;
  dayName: string;
  airQuality: AirQualityData;
  weather: WeatherData;
  recommendation: HealthRecommendation;
}

export interface Paranacity {
  name: string;
  lat: number;
  lon: number;
}
