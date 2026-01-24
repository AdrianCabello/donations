import { Component, effect, inject, OnDestroy, signal } from '@angular/core';
import { DonationsStoreService } from '../../../services/donations-store.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-screen',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="min-h-screen relative overflow-hidden bg-brand-bg text-brand-text flex flex-col items-center justify-center px-4 py-6 md:px-8 md:py-8">
      <!-- Background glow -->
      <div class="pointer-events-none absolute inset-0 opacity-60">
        <div class="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl bg-brand-neon/20"></div>
        <div class="absolute -bottom-56 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full blur-3xl bg-brand-neon/10"></div>
      </div>

      <div class="relative w-full max-w-3xl flex flex-col items-center">
        <!-- Título -->
        <p class="text-xs md:text-sm font-extrabold tracking-[0.25em] uppercase text-brand-neon/80 mb-2">
          Evento Solidario
        </p>
        <h1 class="text-3xl md:text-5xl font-extrabold text-center leading-tight drop-shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
        Cooperadora Hospital <br> Emilio Ferreira
        </h1>
        <p class="text-base md:text-lg text-brand-muted text-center mt-3 mb-6">
          Compra tu bono para el sorteo y ayudanos a recaudar.
        </p>

      <!-- QR -->
      <div class="mb-6 bg-brand-panel/90 border border-brand-line rounded-2xl shadow-poster p-4 md:p-5">
        <div class="flex items-center justify-center w-64 h-64 md:w-72 md:h-72 bg-white rounded-xl">
          @if (qrImageUrl(); as url) {
            <img [src]="url" alt="QR para comprar bono" class="w-full h-full object-contain p-2" />
          } @else {
            <p class="text-gray-600 text-center">QR no configurado</p>
          }
        </div>
        <p class="mt-3 text-center text-brand-muted text-sm md:text-base">
          Escaneá para comprar tu bono
        </p>
      </div>

      <!-- Recaudado -->
      <div class="mb-6 text-center">
        <p class="text-xs md:text-sm font-extrabold tracking-[0.25em] uppercase text-brand-neon/70 mb-2 inline-flex items-center gap-3">
          <span class="relative inline-flex h-2.5 w-2.5">
            <span class="absolute inline-flex h-full w-full rounded-full bg-brand-neon opacity-70 animate-ping"></span>
            <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-neon shadow-[0_0_18px_rgba(57,211,83,0.55)]"></span>
          </span>
          Recaudado
        </p>
        <p class="text-4xl md:text-6xl font-extrabold drop-shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
          <span class="coin-number inline-block will-change-transform" [class.animate-coin-flip]="totalFlipActive()">
            &#36;{{ total() | number: '1.0-0' }}
          </span>
        </p>
      </div>

      <!-- Logos (assets) -->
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

      <!-- Última Donación / Toast -->
      @if (showAnnouncement() && lastAnnouncement(); as announcement) {
        <div 
          class="announcement-toast fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-brand-panel/95 text-brand-text border border-brand-neon/40 px-8 py-4 rounded-2xl shadow-poster text-2xl md:text-3xl font-semibold z-50 animate-slide-up"
        >
          {{ announcement.text }}
        </div>
      }
      </div>
    </div>
  `,
    styles: [`
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translate(-50%, 100px);
      }
      to {
        opacity: 1;
        transform: translate(-50%, 0);
      }
    }

    .animate-slide-up {
      animation: slideUp 0.5s ease-out;
    }

    @keyframes coinFlip {
      0% { transform: perspective(900px) rotateX(0deg); }
      45% { transform: perspective(900px) rotateX(180deg) scale(1.03); }
      100% { transform: perspective(900px) rotateX(360deg); }
    }

    .animate-coin-flip {
      animation: coinFlip 700ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    @media (prefers-reduced-motion: reduce) {
      .animate-coin-flip {
        animation: none;
      }
    }
  `]
})
export class ScreenComponent implements OnDestroy {
    private readonly store = inject(DonationsStoreService);

    readonly qrImageUrl = this.store.qrImageUrl;
    readonly total = this.store.total;
    readonly lastAnnouncement = this.store.lastAnnouncement;

    readonly showAnnouncement = signal(false);
  readonly totalFlipActive = signal(false);
  private prevTotal: number | null = null;

    constructor() {
        // Mostrar anuncio cuando cambia (incluye carga inicial) y auto-ocultar.
        effect((onCleanup) => {
            const announcement = this.lastAnnouncement();
            if (!announcement) {
                this.showAnnouncement.set(false);
                return;
            }

            this.showAnnouncement.set(true);
            const id = window.setTimeout(() => {
                this.showAnnouncement.set(false);
      }, 5000);

            onCleanup(() => {
                clearTimeout(id);
            });
        });

    // Animación del total cuando aumenta (como "moneda" girando).
    effect((onCleanup) => {
      const current = this.total();
      if (this.prevTotal === null) {
        this.prevTotal = current;
        return;
      }

      const prev = this.prevTotal;
      this.prevTotal = current;

      if (current <= prev) return;

      this.totalFlipActive.set(false);
      const startId = window.setTimeout(() => {
        this.totalFlipActive.set(true);
      }, 0);
      const stopId = window.setTimeout(() => {
        this.totalFlipActive.set(false);
      }, 750);

      onCleanup(() => {
        clearTimeout(startId);
        clearTimeout(stopId);
      });
    });
    }

    ngOnDestroy(): void {
        // effect cleanup runs automatically
    }
}
