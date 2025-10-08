import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroComponent } from "./hero/hero.component";
import { FeatureSectionComponent } from "./feature-section/feature-section.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeroComponent, FeatureSectionComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'feature-section';
}
