import { Component, signal } from '@angular/core';
import { DonationsStoreService } from '../../../services/donations-store.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Donation } from '../../../types/donation.types';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen relative overflow-hidden bg-brand-bg text-brand-text p-4 md:p-8">
      <!-- Background glow -->
      <div class="pointer-events-none absolute inset-0 opacity-60">
        <div class="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl bg-brand-neon/20"></div>
        <div class="absolute -bottom-56 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full blur-3xl bg-brand-neon/10"></div>
      </div>

      <div class="relative max-w-6xl mx-auto">
        <!-- Header -->
        <div class="mb-8">
          <p class="text-sm md:text-base tracking-[0.25em] uppercase text-brand-neon/80 mb-3">
            Panel • Bonos • Sorteo
          </p>
          <h1 class="text-3xl md:text-5xl font-extrabold leading-tight drop-shadow-[0_12px_30px_rgba(0,0,0,0.65)]">
            Panel de Bonos
          </h1>
          <p class="text-brand-muted mt-2">
            Gestión del QR, monto inicial y registro de compras de bonos.
          </p>
        </div>

        <!-- Configuración del QR -->
        <section class="bg-brand-panel/90 border border-brand-line rounded-2xl shadow-poster p-6 mb-6">
          <div class="flex items-center justify-between gap-4 mb-4">
            <h2 class="text-xl font-semibold text-brand-text">Configuración del QR</h2>
            @if (store.qrImageUrl()) {
              <button
                type="button"
                (click)="clearQr()"
                class="px-4 py-2 bg-white/10 text-brand-text rounded-xl hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-brand-neon/30 transition-colors"
              >
                Quitar QR
              </button>
            }
          </div>
          <div class="space-y-4">
            <div>
              <label for="qrFile" class="block text-sm font-medium text-brand-muted mb-2">
                Subir QR (PNG/JPG/WebP)
              </label>
              <input
                id="qrFile"
                type="file"
                accept="image/*"
                (change)="onQrFileChange($event)"
                class="block w-full text-sm text-brand-muted file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-brand-neon file:text-black hover:file:bg-brand-neon2"
              />
            </div>
            @if (store.qrImageUrl(); as url) {
              <div class="mt-4">
                <p class="text-sm font-medium text-brand-muted mb-2">Vista Previa:</p>
                <div class="bg-white rounded-xl p-3 inline-block">
                  <img 
                    [src]="url" 
                    alt="QR Preview" 
                    class="w-48 h-48 object-contain"
                    (error)="onQrImageError($event)"
                  />
                  @if (qrImageError()) {
                    <p class="text-red-300 text-sm mt-2">Error al cargar imagen</p>
                  }
                </div>
              </div>
            }
          </div>
        </section>

        <!-- Monto Inicial -->
        <section class="bg-brand-panel/90 border border-brand-line rounded-2xl shadow-poster p-6 mb-6">
          <h2 class="text-xl font-semibold text-brand-text mb-4">Monto Inicial</h2>
          <div class="space-y-4">
            <div>
              <label for="baseAmount" class="block text-sm font-medium text-brand-muted mb-2">
                Monto Inicial (en pesos)
              </label>
              <input
                id="baseAmount"
                type="number"
                [value]="store.baseAmount()"
                (input)="onBaseAmountChange($event)"
                min="0"
                step="1"
                class="w-full px-4 py-2 bg-brand-panel2/70 border border-white/10 rounded-xl text-brand-text placeholder:text-brand-muted/60 focus:outline-none focus:ring-2 focus:ring-brand-neon/40 focus:border-brand-neon/40"
              />
            </div>
          </div>
        </section>

        <!-- Formulario de Nuevo Bono -->
        <section class="bg-brand-panel/90 border border-brand-line rounded-2xl shadow-poster p-6 mb-6">
          <h2 class="text-xl font-semibold text-brand-text mb-4">Registrar Compra de Bono</h2>
          <form (ngSubmit)="onSubmit()" class="space-y-4">
            <div>
              <label for="donorName" class="block text-sm font-medium text-brand-muted mb-2">
                Nombre (opcional)
              </label>
              <input
                id="donorName"
                type="text"
                [(ngModel)]="formName"
                name="donorName"
                placeholder="Ej: Juan Pérez (o dejalo vacío)"
                class="w-full px-4 py-2 bg-brand-panel2/70 border border-white/10 rounded-xl text-brand-text placeholder:text-brand-muted/60 focus:outline-none focus:ring-2 focus:ring-brand-neon/40 focus:border-brand-neon/40"
              />
            </div>
            <div>
              <label for="donorAmount" class="block text-sm font-medium text-brand-muted mb-2">
                Monto del bono (opcional)
              </label>
              <input
                id="donorAmount"
                type="number"
                [(ngModel)]="formAmount"
                name="donorAmount"
                min="1"
                step="1"
                placeholder="Ej: 5000"
                [disabled]="!formAddAmount"
                class="w-full px-4 py-2 bg-brand-panel2/70 border border-white/10 rounded-xl text-brand-text placeholder:text-brand-muted/60 focus:outline-none focus:ring-2 focus:ring-brand-neon/40 focus:border-brand-neon/40 disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label class="flex items-center gap-3 text-sm font-medium text-brand-muted">
                <input
                  type="checkbox"
                  [(ngModel)]="formShowMessage"
                  name="showMessage"
                  class="w-4 h-4 accent-brand-neon border-white/20 rounded focus:ring-brand-neon/40"
                />
                Mostrar mensaje en pantalla
              </label>
              <label class="flex items-center gap-3 text-sm font-medium text-brand-muted">
                <input
                  type="checkbox"
                  [(ngModel)]="formAddAmount"
                  name="addAmount"
                  (change)="onAddAmountToggle()"
                  class="w-4 h-4 accent-brand-neon border-white/20 rounded focus:ring-brand-neon/40"
                />
                Agregar un monto
              </label>
            </div>
            <button
              type="submit"
              class="w-full bg-brand-neon text-black px-6 py-3 rounded-xl font-extrabold hover:bg-brand-neon2 focus:outline-none focus:ring-2 focus:ring-brand-neon/50 focus:ring-offset-0 disabled:bg-white/10 disabled:text-brand-muted disabled:cursor-not-allowed transition-colors shadow-glow"
            >
              Agregar Bono
            </button>
          </form>
        </section>

        <!-- Lista de Bonos -->
        <section class="bg-brand-panel/90 border border-brand-line rounded-2xl shadow-poster p-6 mb-6">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-xl font-semibold text-brand-text">
              Bonos Registrados ({{ store.donations().length }})
            </h2>
            @if (store.donations().length > 0) {
              <button
                (click)="clearAll()"
                class="px-4 py-2 bg-red-600/80 text-white rounded-xl hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400/50 transition-colors"
              >
                Limpiar Todas
              </button>
            }
          </div>
          @if (store.donations().length === 0) {
            <p class="text-brand-muted text-center py-8">No hay bonos registrados</p>
          } @else {
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-white/10">
                <thead class="bg-brand-panel2/60">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wider">
                      Nombre
                    </th>
                    <th class="px-6 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wider">
                      Monto
                    </th>
                    <th class="px-6 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wider">
                      Mostrar Mensaje
                    </th>
                    <th class="px-6 py-3 text-left text-xs font-semibold text-brand-muted uppercase tracking-wider">
                      Fecha
                    </th>
                    <th class="px-6 py-3 text-right text-xs font-semibold text-brand-muted uppercase tracking-wider">
                      Acción
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-white/10">
                  @for (donation of store.donations(); track donation.id) {
                    <tr class="hover:bg-white/5">
                      <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-brand-text">
                        {{ donation.name || '-' }}
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">
                        {{ donation.amount ? '$' + (donation.amount | number: '1.0-0') : '-' }}
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">
                        {{ donation.showMessage ? 'Sí' : 'No' }}
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-sm text-brand-muted">
                        {{ donation.createdAt | date: 'short' }}
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          (click)="deleteDonation(donation.id)"
                          class="text-red-300 hover:text-red-200 focus:outline-none focus:ring-2 focus:ring-red-400/40 rounded-lg px-2 py-1"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        </section>

        <!-- Resetear Evento -->
        <section class="bg-red-950/30 border border-red-900/40 rounded-2xl shadow-poster p-6">
          <h2 class="text-xl font-semibold text-red-200 mb-4">Zona de Peligro</h2>
          <p class="text-sm text-red-200/80 mb-4">
            Esta acción eliminará todos los bonos, el monto inicial, la configuración del QR y limpiará el localStorage.
          </p>
          <button
            (click)="resetEvent()"
            class="px-6 py-3 bg-red-600 text-white rounded-xl font-extrabold hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-400/50 transition-colors"
          >
            Resetear Evento
          </button>
        </section>
      </div>
    </div>
  `
})
export class AdminComponent {
  formName = '';
  formAmount: number | undefined = undefined;
  formShowMessage = true;
  formAddAmount = true;
  readonly qrImageError = signal(false);

  constructor(readonly store: DonationsStoreService) {}

  onQrImageError(event: Event): void {
    this.qrImageError.set(true);
  }

  onQrFileChange(event: Event): void {
    this.qrImageError.set(false);
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    // Reset input so selecting the same file again triggers change.
    input.value = '';

    if (!file.type.startsWith('image/')) {
      alert('El archivo debe ser una imagen.');
      return;
    }

    // Soft limit to avoid localStorage issues.
    const maxBytes = 1_500_000; // ~1.5MB
    if (file.size > maxBytes) {
      alert('La imagen es muy pesada. Intentá con una imagen menor a 1.5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      alert('No se pudo leer el archivo.');
    };
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string') {
        this.store.setQrImageUrl(result);
      } else {
        alert('Formato de archivo no soportado.');
      }
    };
    reader.readAsDataURL(file);
  }

  clearQr(): void {
    this.qrImageError.set(false);
    this.store.setQrImageUrl('');
  }

  onBaseAmountChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    const value = parseFloat(target.value);
    if (!isNaN(value) && value >= 0) {
      try {
        this.store.setBaseAmount(value);
      } catch (error) {
        console.error('Error setting base amount:', error);
        alert('Error al configurar el monto inicial');
      }
    }
  }

  onSubmit(): void {
    const amount = this.formAddAmount && this.formAmount !== undefined && this.formAmount > 0
      ? this.formAmount
      : undefined;

    try {
      this.store.addDonation(this.formName, amount, this.formShowMessage);
      // Reset form
      this.formName = '';
      this.formAmount = undefined;
    } catch (error) {
      console.error('Error adding donation:', error);
      alert('Error al agregar la donación: ' + (error instanceof Error ? error.message : 'Error desconocido'));
    }
  }

  onAddAmountToggle(): void {
    if (!this.formAddAmount) {
      this.formAmount = undefined;
    }
  }

  deleteDonation(id: string): void {
    if (confirm('¿Estás seguro de eliminar esta donación?')) {
      try {
        this.store.deleteDonation(id);
      } catch (error) {
        console.error('Error deleting donation:', error);
        alert('Error al eliminar la donación');
      }
    }
  }

  clearAll(): void {
    if (confirm('¿Estás seguro de eliminar todas las donaciones?')) {
      try {
        this.store.clearAll();
      } catch (error) {
        console.error('Error clearing donations:', error);
        alert('Error al limpiar las donaciones');
      }
    }
  }

  resetEvent(): void {
    if (confirm('¿Estás completamente seguro de resetear todo el evento? Esta acción no se puede deshacer.')) {
      try {
        this.store.resetEvent();
        alert('Evento reseteado exitosamente');
      } catch (error) {
        console.error('Error resetting event:', error);
        alert('Error al resetear el evento');
      }
    }
  }
}
