import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen brand-vignette flex flex-col items-center justify-center px-4">
      <div class="brand-panel max-w-xl w-full p-8 md:p-10 text-center">
        <h1 class="text-2xl md:text-3xl font-bold text-brand-text mb-2">
          Evento Solidario
        </h1>
        <p class="text-brand-muted mb-6">
          Sistema para gestionar la venta de bonos de sorteo: pantalla para el público
          y panel de administración para cargar bonos y configurar QR.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a routerLink="/screen" class="brand-button">
            Pantalla
          </a>
          <a routerLink="/admin" class="brand-button">
            Administración
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class HomeComponent {}
