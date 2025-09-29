export type CitySuggestion = {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  admin1?: string;
};

export type ForecastResponse = {
  latitude: number;
  longitude: number;
  timezone: string;
  current_weather?: {
    temperature: number;
    windspeed: number;
    weathercode: number;
    time: string;
  };
  hourly?: {
    time: string[];
    temperature_2m: number[];
    relativehumidity_2m?: number[];
    weathercode?: number[];
  };
  daily?: any;
};