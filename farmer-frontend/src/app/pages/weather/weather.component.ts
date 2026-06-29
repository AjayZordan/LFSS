// src/app/pages/weather/weather.component.ts
import { Component } from '@angular/core';
import { WeatherService } from '../../services/weather.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, TranslateModule],
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent {
  city = '';
  weatherData: any;
  weatherIconUrl = '';
  weatherVideoUrl = 'assets/default.mp4';
  weatherDescriptionKey = '';

  constructor(
    private weatherService: WeatherService,
    private translate: TranslateService
  ) {}

  ngOnInit() {
    console.log('WeatherComponent loaded');
  }

  fetchWeather() {
    if (!this.city.trim()) return;

    this.weatherService.getWeather(this.city).subscribe(
      data => {
        this.weatherData = data;
        this.weatherDescriptionKey = 'WEATHER_DESC.' + data.weather[0].description.toLowerCase();

        const iconCode = data.weather[0].icon;
        this.weatherIconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        this.setBackground(data.weather[0].main.toLowerCase());

        // ✅ Translate weather description
        const rawDesc = data.weather[0].description.toLowerCase();
        const key = `WEATHER_DESC.${rawDesc.replace(/\s/g, '_')}`;
        this.weatherData.weather[0].description = this.translate.instant(key);
      },
      () => alert('City not found!')
    );
  }

  getCurrentLocationWeather() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        position => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const lang = this.translate.currentLang || 'en';
          this.weatherService.getWeatherByCoords(lat, lon, lang).subscribe(
            data => {
              this.weatherData = data;
              this.weatherDescriptionKey = 'WEATHER_DESC.' + data.weather[0].description.toLowerCase();

              const iconCode = data.weather[0].icon;
              this.weatherIconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
              this.setBackground(data.weather[0].main.toLowerCase());

              // ✅ Translate weather description
              const rawDesc = data.weather[0].description.toLowerCase();
              const key = `WEATHER_DESC.${rawDesc.replace(/\s/g, '_')}`;
              this.weatherData.weather[0].description = this.translate.instant(key);
            },
            () => alert('Failed to fetch weather for current location!')
          );
        },
        () => {
          alert('Geolocation not allowed or failed.');
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  }

  getWeatherIcon() {
    return this.weatherIconUrl;
  }

  getWeatherVideo(): string {
    return this.weatherVideoUrl;
  }

  setBackground(condition: string) {
    switch (condition) {
      case 'clear':
        this.weatherVideoUrl = 'assets/sunny.mp4';
        break;
      case 'clouds':
        this.weatherVideoUrl = 'assets/cloudy.mp4';
        break;
      case 'rain':
      case 'drizzle':
        this.weatherVideoUrl = 'assets/rainy.mp4';
        break;
      case 'thunderstorm':
        this.weatherVideoUrl = 'assets/storm.mp4';
        break;
      case 'snow':
        this.weatherVideoUrl = 'assets/snowy.mp4';
        break;
      default:
        this.weatherVideoUrl = 'assets/default.mp4';
    }
  }
}
