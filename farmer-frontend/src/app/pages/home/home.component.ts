import { Component, AfterViewInit, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HomeMenuComponent } from "../../components/home-menu/home-menu.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TranslateModule, HomeMenuComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit {
  @ViewChildren('section') sections!: QueryList<ElementRef<HTMLElement>>;

  // ✅ Inject TranslateService to avoid NullInjectorError
  constructor(private translate: TranslateService) {}

  ngAfterViewInit() {
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            obs.unobserve(entry.target);
          }
        });
      }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
      });

      this.sections.forEach(sec => observer.observe(sec.nativeElement));
    }
  }
}
