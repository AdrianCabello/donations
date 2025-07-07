import { Component, OnInit, AfterViewInit, ElementRef, ViewChild, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './events.component.html'
})
export class EventsComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('galleryTrack') galleryTrack!: ElementRef;

  private animationInterval?: number;
  private readonly SLIDE_WIDTH = 17.5; // Ajustado para el nuevo ancho de 16vw + 1.5vw de gap
  private currentPosition = 0;
  private isBrowser = false;

  eventosPasados = [
    { fecha: "8/03/2025", evento: "Roomie Mar del Plata", flyer: "assets/flyers/roomie-8-3-2025.jpeg" },
    { fecha: "31/12/2024", evento: "Markama", flyer: "assets/flyers/markama-31-12-2024.jpeg" },
    { fecha: "27/10/2024", evento: "Pool Party Halloween", flyer: "assets/flyers/poolparty-27-10-2024.jpeg" },
    { fecha: "26/10/2024", evento: "Acid Lemon", flyer: "assets/flyers/acidlemon-26-10-2024.jpeg" },
    { fecha: "26/07/2024", evento: "Roomie Mar del Plata", flyer: "assets/flyers/roomie-26-7-2024.jpeg" },
    { fecha: "21/07/2024", evento: "Amazonia After", flyer: "assets/flyers/amazonia-21-7-2024.jpeg" },
    { fecha: "19/07/2024", evento: "South Club Necochea", flyer: "assets/flyers/south-19-7-2024.jpeg" },
    { fecha: "07/04/2024", evento: "Amazonia After", flyer: "assets/flyers/amazonia-7-4-2024.jpeg" },
    { fecha: "10/02/2024", evento: "Positive Markama", flyer: "assets/flyers/positive-markama-1002.jpeg" },
    { fecha: "01/01/2024", evento: "Positive Markama", flyer: "assets/flyers/positive-markama-0101.jpeg" }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      setTimeout(() => {
        this.startCarousel();
      }, 1000);
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser && this.animationInterval) {
      window.clearInterval(this.animationInterval);
    }
  }

  private startCarousel(): void {
    if (!this.isBrowser || !this.galleryTrack?.nativeElement) return;

    const track = this.galleryTrack.nativeElement;
    const slides = track.querySelectorAll('div');
    const totalSlides = slides.length;

    // Clonar todos los slides al final para crear un loop perfecto
    for (let i = 0; i < totalSlides; i++) {
      const clone = slides[i].cloneNode(true);
      track.appendChild(clone);
    }

    this.updateTrackPosition(0);

    // Auto-scroll cada 3 segundos con bucle infinito
    this.animationInterval = window.setInterval(() => {
      this.currentPosition -= this.SLIDE_WIDTH;
      
      // Si llegamos al final, resetear a la posición inicial sin animación
      if (Math.abs(this.currentPosition) >= totalSlides * this.SLIDE_WIDTH) {
        this.currentPosition = 0;
        this.updateTrackPosition(this.currentPosition, false);
      } else {
        this.updateTrackPosition(this.currentPosition, true);
      }
    }, 3000);
  }

  private updateTrackPosition(position: number, animate: boolean = true): void {
    if (!this.isBrowser || !this.galleryTrack?.nativeElement) return;

    const track = this.galleryTrack.nativeElement;
    track.style.transition = animate ? 'transform 0.5s ease-out' : 'none';
    track.style.transform = `translateX(${position}vw)`;
  }

  onFlyerHover(flyerPath: string): void {
    // Función para efectos hover si se necesita en el futuro
  }
}
