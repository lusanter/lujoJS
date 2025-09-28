import { Component } from '@angular/core';
import { HeroComponent } from "../../hero-component/hero-component";
import { CollectionsComponent } from "../../collections-component/collections-component";
import { FooterComponent } from "../../footer-component/footer-component";
import { AboutComponent } from "../../about-component/about-component";
import { ContactComponent } from "../../contact-component/contact-component";

@Component({
  selector: 'app-main-component',
  imports: [HeroComponent, CollectionsComponent, FooterComponent, AboutComponent, ContactComponent],
  templateUrl: './main-component.html',
  styleUrl: './main-component.css'
})
export class MainComponent {

}
