import { Routes } from '@angular/router';

import { HomeComponent }      from './pages/home/home.component';


/*--------------------------------------------------------------
  If Weather & CropInfo were generated with  --standalone
  we can lazy‑load them with loadComponent (tree‑shake friendly)
  -------------------------------------------------------------*/
export const routes: Routes = [
  /* ──────────────  Public pages  ────────────── */
  { path: '',component: HomeComponent, pathMatch: 'full' },

  { path: 'weather',
    loadComponent: () =>
      import('./pages/weather/weather.component')
        .then(m => m.WeatherComponent)
  },

  { path: 'crop-info',
    loadComponent: () =>
      import('./pages/crop-info/crop-info.component')
        .then(m => m.CropInfoComponent)
  },


];
