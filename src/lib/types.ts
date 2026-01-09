export interface Location {
  id: string;
  name: string;
  lat: number;
  lon: number;
  region: string;
  isFavorite?: boolean;
}

export interface CurrentWeather {
  temp: number;
  conditionCode: number; // Mapping to be defined
  conditionText: string;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  timestamp: string;
}

export interface HourlyForecast {
  time: string;
  temp: number;
  precipChance: number;
  conditionCode: number;
}

export interface DailyForecast {
  date: string;
  maxTemp: number;
  minTemp: number;
  precipChance: number;
  conditionCode: number;
  conditionText: string;
}

export interface CityWeather extends Location {
  weather?: {
    temp: number;
    condition: string;
    theme: string;
    high: number;
    low: number;
    precip: number;
    alertsCount: number;
  };
  error?: boolean;
}

export interface Alert {
  id: string;
  title: string;
  severity: 'warning' | 'watch' | 'advisory';
  description: string;
  effective: string;
  expires: string;
  areaDesc: string;
}
