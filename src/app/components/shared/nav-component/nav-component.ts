import { NgClass } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav-component',
  templateUrl: './nav-component.html',
  imports: [NgClass],
  styleUrl: './nav-component.css',
  standalone: true
})
export class NavComponent {
  isScrolled = false;
  menuOpen = false;

  constructor(private router: Router) { }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 10;
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  private smoothScroll(element: HTMLElement) {
    const startPosition = window.scrollY;
    const targetPosition = element.getBoundingClientRect().top + window.scrollY;
    const distance = targetPosition - startPosition;
    const duration = 800;
    let start: number | null = null;

    const animation = (currentTime: number) => {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);
      
      const easeInOutQuad = (t: number) => {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      };
      
      window.scrollTo(0, startPosition + distance * easeInOutQuad(progress));
      
      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };
    
    requestAnimationFrame(animation);
  }

  scrollToSection(sectionId: string, event: Event) {
    event.preventDefault();

    if (window.location.pathname === '/home' || window.location.pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        this.smoothScroll(element);
        if (this.menuOpen) {
          this.toggleMenu();
        }
      }
    } else {
      this.router.navigate(['/home'], { fragment: sectionId });
    }
  }
}
