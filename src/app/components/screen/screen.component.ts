import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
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
export class ScreenComponent implements OnInit, OnDestroy {
  private readonly store = inject(DonationsStoreService);

  readonly qrImageUrl = this.store.qrImageUrl;
  readonly total = this.store.total;

  readonly showAnnouncement = signal(false);
  readonly toastText = signal('');
  readonly isScrolled = signal(false);

  private sub: Subscription | null = null;
  private hideTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private scrollListener?: () => void;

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

  ngOnInit(): void {
    this.scrollListener = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      this.isScrolled.set(scrollY > 50);
    };
    window.addEventListener('scroll', this.scrollListener);
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    if (this.hideTimeoutId) clearTimeout(this.hideTimeoutId);
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }
}
