import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { BioComponent } from './components/bio/bio.component';
import { AboutComponent } from './components/about/about.component';
import { EventsComponent } from './components/events/events.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { PositiveComponent } from './components/positive/positive.component';
import { YoutubeComponent } from './components/youtube/youtube.component';
  
@Component({
  selector: 'app-root',
  imports: [NavbarComponent, BioComponent, AboutComponent, EventsComponent, ContactComponent, FooterComponent, PositiveComponent, YoutubeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'adricted-web';
}
