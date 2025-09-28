import { NgClass } from '@angular/common';
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-nav-component',
  imports: [NgClass],
  templateUrl: './nav-component.html',
  styleUrl: './nav-component.css'
})
export class NavbarComponent {
  menuOpen = false;
  isScrolled = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  onNavClick(event: Event, targetId: string) {
    event.preventDefault(); // 🚫 detiene el salto ANTES de que ocurra
    this.menuOpen = false;

    const target = document.getElementById(targetId);
    if (target) {
      const navHeight = (document.querySelector('.navbar') as HTMLElement).offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

      // ✅ desplazamiento suave
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 100;
  }
}