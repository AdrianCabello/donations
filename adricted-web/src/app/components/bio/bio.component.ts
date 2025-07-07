import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bio.component.html'
})
export class BioComponent {
  showFullText = false;

  toggleText() {
    this.showFullText = !this.showFullText;
  }
}
