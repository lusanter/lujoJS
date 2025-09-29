import { NgClass } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav-component',
  imports: [NgClass, RouterModule],
  templateUrl: './nav-component.html',
  styleUrl: './nav-component.css'
})
export class NavbarComponent {
  menuOpen = false;
  isScrolled = false;

  constructor(private router: Router) {}

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }


  onNavClick(event: Event, targetId: string) {
    event.preventDefault();
    this.menuOpen = false;

    if (this.router.url.includes('/demo')) {
      this.router.navigate(['/home']).then(() => {
        setTimeout(() => {
          const target = document.getElementById(targetId);
          if (target) {
            const navHeight = (document.querySelector('.navbar') as HTMLElement).offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }
        }, 100);
      });
    } else {
      const target = document.getElementById(targetId);
      if (target) {
        const navHeight = (document.querySelector('.navbar') as HTMLElement).offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 100;
  }
}