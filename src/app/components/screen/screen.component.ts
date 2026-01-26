import { Component, inject, OnDestroy, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { DonationsStoreService } from '../../../services/donations-store.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-screen',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative">
    <!-- Primera pantalla: título, QR, recaudado, logos -->
    <div class="min-h-screen relative overflow-hidden bg-brand-bg text-brand-text flex flex-col items-center justify-center px-4 py-6 md:px-8 md:py-8">
      <div class="pointer-events-none absolute inset-0 opacity-60">
        <div class="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl bg-brand-neon/20"></div>
        <div class="absolute -bottom-56 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full blur-3xl bg-brand-neon/10"></div>
      </div>

      <div class="relative w-full max-w-3xl flex flex-col items-center">
        <h1 class="text-3xl md:text-5xl font-extrabold text-center leading-tight drop-shadow-[0_12px_30px_rgba(0,0,0,0.65)] mb-6">
        Cooperadora Hospital <br> Emilio Ferreira
        </h1>
        
        <div class="mb-6 text-center space-y-4">
          <div class="text-base md:text-lg text-brand-muted flex flex-col gap-2">
            <p class="font-semibold">Colabora con la compra de un bono y participa por sorteos:</p>
          </div>
          
          <div class="my-8">
            <p class="text-sm md:text-base text-brand-muted mb-3">Las compras son por transferencia a:</p>
            <div class="bg-brand-panel/80 border-2 border-brand-neon/50 rounded-2xl px-8 py-6 shadow-[0_0_30px_rgba(57,211,83,0.3)]">
              <p class="text-5xl md:text-7xl font-extrabold text-brand-neon tracking-wider drop-shadow-[0_8px_20px_rgba(57,211,83,0.5)]">
                OBRAS-2026
              </p>
            </div>
          </div>
          
          <p class="text-lg md:text-xl text-brand-neon font-bold">
            Valor: $4.000
          </p>
          
          <div class="mt-6 bg-brand-panel/60 border border-brand-line/80 rounded-xl px-6 py-4">
            <p class="text-sm md:text-base text-brand-text font-semibold">
              Para poder participar manda el comprobante a 
              <a 
                href="https://instagram.com/markamaprod" 
                target="_blank" 
                rel="noopener noreferrer"
                class="text-brand-neon font-extrabold hover:text-brand-neon2 transition-colors underline"
              >
                &#64;markamaprod
              </a>
            </p>
          </div>
        </div>

      <div class="mb-6 text-center">
        <p class="text-xs md:text-sm font-extrabold tracking-[0.25em] uppercase text-brand-neon/70 mb-2 inline-flex items-center gap-3">
          <span class="relative inline-flex h-2.5 w-2.5">
            <span class="absolute inline-flex h-full w-full rounded-full bg-brand-neon opacity-70 animate-ping"></span>
            <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-neon shadow-[0_0_18px_rgba(57,211,83,0.55)]"></span>
          </span>
          Recaudado
        </p>
        <p class="text-4xl md:text-6xl font-extrabold drop-shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
          &#36;{{ total() | number: '1.0-0' }}
        </p>
      </div>

      <div class="mt-6 w-full max-w-3xl">
        <div class="h-px w-full bg-white/10 mb-4"></div>
        <div class="flex flex-wrap justify-center gap-x-8 gap-y-4 opacity-90">
          <div class="flex justify-center basis-1/3 sm:basis-auto">
            <img
              src="assets/logo%20franco%20tipografia@4x.png"
              alt="Logo Franco"
              class="h-8 md:h-10 w-auto object-contain"
            />
          </div>
          <div class="flex justify-center basis-1/3 sm:basis-auto">
            <img
              src="assets/markama%20logo%20@4x.png"
              alt="Markama"
              class="h-8 md:h-10 w-auto object-contain"
            />
          </div>
          <div class="flex justify-center basis-1/3 sm:basis-auto">
            <img
              src="assets/Logo%20hospital.png"
              alt="Logo Hospital"
              class="h-8 md:h-10 w-auto object-contain"
            />
          </div>
        </div>
      </div>

      </div>
    </div>

    <!-- Lista de premios -->
    <div class="min-h-screen relative overflow-hidden bg-brand-bg text-brand-text flex flex-col items-center justify-center px-4 py-8 md:px-8 md:py-12">
      <div class="pointer-events-none absolute inset-0 opacity-60">
        <div class="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl bg-brand-neon/20"></div>
        <div class="absolute -bottom-56 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full blur-3xl bg-brand-neon/10"></div>
      </div>

      <div class="relative w-full max-w-2xl">
        <h2 class="text-xl md:text-2xl font-extrabold tracking-[0.2em] uppercase text-brand-neon/90 text-center mb-6 md:mb-8">
          Lista de premios
        </h2>

        <ul class="space-y-3 md:space-y-4 text-sm md:text-base text-brand-text">
          <li class="flex gap-3 md:gap-4 items-start bg-brand-panel/60 border border-brand-line/80 rounded-xl px-4 py-3 md:px-5 md:py-4">
            <span class="shrink-0 font-bold text-brand-neon">1°</span>
            <span class="min-w-0 break-words">
              Voucher un día con Franco de BENEDECTIS<br>
              <span class="text-brand-muted">+ Gorra, Remera, Taza</span>
            </span>
          </li>
          <li class="flex gap-3 md:gap-4 items-start bg-brand-panel/60 border border-brand-line/80 rounded-xl px-4 py-3 md:px-5 md:py-4">
            <span class="shrink-0 font-bold text-brand-neon">2°</span>
            <span class="min-w-0 break-words">
              HIDROLAVADORA DOWEN PAGIO<br>
              <span class="text-brand-muted">+ Gorra, Remera, Taza</span>
            </span>
          </li>
          <li class="flex gap-3 md:gap-4 items-start bg-brand-panel/60 border border-brand-line/80 rounded-xl px-4 py-3 md:px-5 md:py-4">
            <span class="shrink-0 font-bold text-brand-neon">3°</span>
            <span class="min-w-0 break-words">
              Cuadro hecho en el escenario con Artista en vivo, Daniela Montesano y Hernán Ricaldoni, firmado por Franco<br>
              <span class="text-brand-muted">+ Gorra, Remera, Taza</span>
            </span>
          </li>
          <li class="flex gap-3 md:gap-4 items-start bg-brand-panel/60 border border-brand-line/80 rounded-xl px-4 py-3 md:px-5 md:py-4">
            <span class="shrink-0 font-bold text-brand-neon">4° al 10°</span>
            <span class="min-w-0 break-words">Gorras, Remeras, Tazas</span>
          </li>
        </ul>

        <p class="mt-5 md:mt-6 text-xs md:text-sm text-brand-muted/90 text-center leading-relaxed px-2">
          (Todas las gorras entregadas en los premios son especiales, estarán personalizadas por los artistas Montesano y Ricaldoni)
        </p>
      </div>
    </div>

    <!-- Toast "Muchas gracias" en el centro (2s). Solo cuando llega evento por BroadcastChannel. -->
    @if (showAnnouncement() && toastText()) {
      <div class="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
        <div 
          class="announcement-toast bg-brand-panel/95 text-brand-text border border-brand-neon/40 px-8 py-4 rounded-2xl shadow-poster text-2xl md:text-3xl font-semibold animate-slide-up"
        >
          {{ toastText() }}
        </div>
      </div>
    }
    </div>
  `,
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
