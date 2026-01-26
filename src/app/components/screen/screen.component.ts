import { Component, inject, OnDestroy, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { DonationsStoreService } from '../../../services/donations-store.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-screen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './screen.component.html',
  styles: [`
    @keyframes toastIn {
      from {
        opacity: 0;
        transform: scale(0.95);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    .animate-slide-up {
      animation: toastIn 0.3s ease-out;
    }
  `]
})
export class ScreenComponent implements OnDestroy {
  private readonly store = inject(DonationsStoreService);

  readonly qrImageUrl = this.store.qrImageUrl;
  readonly total = this.store.total;

  readonly showAnnouncement = signal(false);
  readonly toastText = signal('');

  private sub: Subscription | null = null;
  private hideTimeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.sub = this.store.onNewAnnouncement.subscribe((a) => {
      if (this.hideTimeoutId) clearTimeout(this.hideTimeoutId);
      this.toastText.set(a.text);
      this.showAnnouncement.set(true);
      this.hideTimeoutId = setTimeout(() => {
        this.showAnnouncement.set(false);
        this.toastText.set('');
        this.hideTimeoutId = null;
      }, 2000);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    if (this.hideTimeoutId) clearTimeout(this.hideTimeoutId);
  }
}
