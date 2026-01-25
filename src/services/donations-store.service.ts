import { Injectable, computed, signal } from '@angular/core';
import { Subject } from 'rxjs';
import { Donation, LastAnnouncement } from '../types/donation.types';

const STORAGE_KEYS = {
  BASE_AMOUNT: 'donations_baseAmount',
  QR_IMAGE_URL: 'donations_qrImageUrl',
  DONATIONS: 'donations_list',
  LAST_ANNOUNCEMENT: 'donations_lastAnnouncement',
} as const;

const CHANNEL_NAME = 'donations_channel';

@Injectable({
  providedIn: 'root'
})
export class DonationsStoreService {
  // State signals
  private readonly _baseAmount = signal<number>(0);
  private readonly _qrImageUrl = signal<string>('');
  private readonly _donations = signal<Donation[]>([]);
  private readonly _lastAnnouncement = signal<LastAnnouncement | null>(null);

  // Public readonly signals
  readonly baseAmount = this._baseAmount.asReadonly();
  readonly qrImageUrl = this._qrImageUrl.asReadonly();
  readonly donations = this._donations.asReadonly();
  readonly lastAnnouncement = this._lastAnnouncement.asReadonly();

  // Computed signals
  readonly total = computed(() => {
    const base = this._baseAmount();
    const donationsSum = this._donations()
      .filter(d => d.amount !== undefined && d.amount > 0)
      .reduce((sum, d) => sum + (d.amount ?? 0), 0);
    return base + donationsSum;
  });

  private broadcastChannel: BroadcastChannel | null = null;

  /** Emitido solo al agregar un bono con mensaje o al recibir DONATION_ADDED por broadcast. Nunca al hidratar/cargar. */
  private readonly newAnnouncement$ = new Subject<LastAnnouncement>();
  readonly onNewAnnouncement = this.newAnnouncement$.asObservable();

  constructor() {
    this.initializeBroadcastChannel();
    this.hydrateFromStorage();
    this.setupStorageListener();
  }

  private initializeBroadcastChannel(): void {
    if (typeof BroadcastChannel !== 'undefined') {
      this.broadcastChannel = new BroadcastChannel(CHANNEL_NAME);
      this.broadcastChannel.onmessage = (event) => {
        this.handleBroadcastMessage(event.data);
      };
    }
  }

  private setupStorageListener(): void {
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (event) => {
        if (event.key && Object.values(STORAGE_KEYS).includes(event.key as typeof STORAGE_KEYS[keyof typeof STORAGE_KEYS])) {
          this.hydrateFromStorage();
        }
      });
    }
  }

  private handleBroadcastMessage(data: { type: string; payload?: { donation?: unknown; announcement?: LastAnnouncement } }): void {
    switch (data.type) {
      case 'DONATION_ADDED':
        this.hydrateFromStorage();
        if (data.payload?.announcement) {
          this._lastAnnouncement.set(data.payload.announcement);
          this.newAnnouncement$.next(data.payload.announcement);
        }
        break;
      case 'DONATION_DELETED':
      case 'DONATIONS_CLEARED':
      case 'BASE_AMOUNT_CHANGED':
      case 'QR_IMAGE_URL_CHANGED':
      case 'EVENT_RESET':
        this.hydrateFromStorage();
        break;
    }
  }

  private broadcast(type: string, payload?: unknown): void {
    if (this.broadcastChannel) {
      this.broadcastChannel.postMessage({ type, payload });
    }
  }

  private persist(): void {
    if (typeof localStorage === 'undefined') return;

    try {
      localStorage.setItem(STORAGE_KEYS.BASE_AMOUNT, JSON.stringify(this._baseAmount()));
      localStorage.setItem(STORAGE_KEYS.QR_IMAGE_URL, JSON.stringify(this._qrImageUrl()));
      localStorage.setItem(STORAGE_KEYS.DONATIONS, JSON.stringify(this._donations()));
    } catch (error) {
      console.error('Error persisting to localStorage:', error);
    }
  }

  private hydrateFromStorage(): void {
    if (typeof localStorage === 'undefined') return;

    try {
      const baseAmountStr = localStorage.getItem(STORAGE_KEYS.BASE_AMOUNT);
      if (baseAmountStr !== null) {
        const value = JSON.parse(baseAmountStr);
        if (typeof value === 'number' && value >= 0) {
          this._baseAmount.set(value);
        }
      }

      const qrImageUrlStr = localStorage.getItem(STORAGE_KEYS.QR_IMAGE_URL);
      if (qrImageUrlStr !== null) {
        const value = JSON.parse(qrImageUrlStr);
        if (typeof value === 'string') {
          this._qrImageUrl.set(value);
        }
      }

      const donationsStr = localStorage.getItem(STORAGE_KEYS.DONATIONS);
      if (donationsStr !== null) {
        const value = JSON.parse(donationsStr);
        if (Array.isArray(value)) {
          // Backward compat: older entries used "showAmount".
          const normalized = value.map((d: any) => ({
            ...d,
            showMessage: typeof d?.showMessage === 'boolean' ? d.showMessage : (typeof d?.showAmount === 'boolean' ? d.showAmount : true),
          }));
          this._donations.set(normalized);
        }
      }

      // No hidratar lastAnnouncement: solo se muestra al agregar un bono nuevo (vía broadcast), no al cargar.
    } catch (error) {
      console.error('Error hydrating from localStorage:', error);
    }
  }

  setBaseAmount(amount: number): void {
    if (amount < 0) {
      throw new Error('Base amount cannot be negative');
    }
    this._baseAmount.set(amount);
    this.persist();
    this.broadcast('BASE_AMOUNT_CHANGED', { amount });
  }

  setQrImageUrl(url: string): void {
    this._qrImageUrl.set(url);
    this.persist();
    this.broadcast('QR_IMAGE_URL_CHANGED', { url });
  }

  addDonation(name: string, amount: number | undefined, showMessage: boolean): void {
    if (amount !== undefined && amount <= 0) {
      throw new Error('Amount must be positive if provided');
    }

    const displayName = name.trim();

    const donation: Donation = {
      id: crypto.randomUUID(),
      name: displayName,
      amount: amount !== undefined && amount > 0 ? amount : undefined,
      showMessage,
      createdAt: new Date().toISOString(),
    };

    this._donations.update(donations => [...donations, donation]);

    let announcement: LastAnnouncement | undefined;
    if (showMessage) {
      const amountPart = amount !== undefined && amount > 0
        ? ` - $${amount.toLocaleString('es-AR')}`
        : '';
      const namePart = displayName ? ` ${displayName}` : '';
      const announcementText = `Muchas gracias${namePart}${amountPart}`;

      announcement = {
        donationId: donation.id,
        text: announcementText,
        createdAt: new Date().toISOString(),
      };
      this._lastAnnouncement.set(announcement);
    } else {
      this._lastAnnouncement.set(null);
    }
    this.persist();
    this.broadcast('DONATION_ADDED', { donation, announcement });
  }

  deleteDonation(id: string): void {
    this._donations.update(donations => donations.filter(d => d.id !== id));
    this.persist();
    this.broadcast('DONATION_DELETED', { id });
  }

  clearAll(): void {
    this._donations.set([]);
    this.persist();
    this.broadcast('DONATIONS_CLEARED');
  }

  resetEvent(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(STORAGE_KEYS.BASE_AMOUNT);
      localStorage.removeItem(STORAGE_KEYS.QR_IMAGE_URL);
      localStorage.removeItem(STORAGE_KEYS.DONATIONS);
    }

    this._baseAmount.set(0);
    this._qrImageUrl.set('');
    this._donations.set([]);
    this._lastAnnouncement.set(null);
    this.broadcast('EVENT_RESET');
  }
}
