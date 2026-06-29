// src/app/app.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavComponent } from './components/nav/nav.component';   // ⬅ adjust if your folder differs

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,   // ✅ RouterOutlet is a *directive* we import from @angular/router
    NavComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
