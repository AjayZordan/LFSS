import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { TranslateService } from '@ngx-translate/core'; // ✅

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private apiUrl = `https://api.openweathermap.org/data/2.5/weather`;

  constructor(private http: HttpClient, private translateService: TranslateService) {}

  getWeather(city: string): Observable<any> {
    const lang = this.translateService.currentLang || 'en'; // ✅ Use selected language
    const url = `${this.apiUrl}?q=${city}&appid=${environment.weatherApiKey}&units=metric&lang=${lang}`;
    return this.http.get(url);
  }

  getWeatherByCoords(lat: number, lon: number, lang: string): Observable<any> {
  const url = `${this.apiUrl}?lat=${lat}&lon=${lon}&appid=${environment.weatherApiKey}&units=metric&lang=${lang}`;
  return this.http.get(url);
}

}
