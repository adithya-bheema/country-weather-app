import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private http = inject(HttpClient);

  private apiKey = '659a2e94897a63beac4925a9eebd0b93';

  getWeather(city: string) {
    const encodedCity = encodeURIComponent(city); 

    return this.http.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&appid=${this.apiKey}&units=metric`
    );
  }
}