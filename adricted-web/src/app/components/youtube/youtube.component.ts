import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { YOUTUBE_CONFIG } from './youtube.config';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface ChannelInfo {
  subscriberCount: string;
  videoCount: string;
  viewCount: string;
  title: string;
  description: string;
  thumbnails: {
    default: { url: string };
    medium: { url: string };
    high: { url: string };
  };
}

interface Video {
  id: string;
  title: string;
  description: string;
  thumbnails: {
    medium: { url: string };
    high: { url: string };
  };
  publishedAt: string;
  viewCount: string;
  embedUrl: SafeResourceUrl;
}

@Component({
  selector: 'app-youtube',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './youtube.component.html'
})
export class YoutubeComponent implements OnInit {
  channelInfo: ChannelInfo | null = null;
  videos: Video[] = [];
  shorts: Video[] = [];
  loading = true;
  error = false;

  // Configuración de la API de YouTube
  private readonly API_KEY = YOUTUBE_CONFIG.API_KEY;
  private readonly CHANNEL_ID = YOUTUBE_CONFIG.CHANNEL_ID;
  private readonly CHANNEL_USERNAME = '@' + YOUTUBE_CONFIG.CHANNEL_USERNAME;

  constructor(private http: HttpClient, private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.loadAllVideos();
  }

  loadChannelInfo() {
    // URL para obtener información del canal
    const url = `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&forUsername=${this.CHANNEL_USERNAME}&key=${this.API_KEY}`;
    
    this.http.get(url).subscribe({
      next: (response: any) => {
        if (response.items && response.items.length > 0) {
          const channel = response.items[0];
          this.channelInfo = {
            subscriberCount: this.formatNumber(channel.statistics.subscriberCount),
            videoCount: this.formatNumber(channel.statistics.videoCount),
            viewCount: this.formatNumber(channel.statistics.viewCount),
            title: channel.snippet.title,
            description: channel.snippet.description,
            thumbnails: channel.snippet.thumbnails
          };
        }
      },
      error: (error) => {
        console.error('Error loading channel info:', error);
        this.error = true;
        this.loading = false;
      }
    });
  }

  loadAllVideos() {
    // URL para obtener todos los videos del canal (sin filtros de duración)
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${this.CHANNEL_ID}&maxResults=12&order=date&type=video&key=${this.API_KEY}`;
    
    this.http.get(url).subscribe({
      next: (response: any) => {
        if (response.items && response.items.length > 0) {
          // Separar videos y shorts basándose en el título o descripción
          const allVideos = response.items.map((item: any) => ({
            id: item.id.videoId,
            title: item.snippet.title,
            description: item.snippet.description,
            thumbnails: item.snippet.thumbnails,
            publishedAt: this.formatDate(item.snippet.publishedAt),
            viewCount: '0',
            embedUrl: this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${item.id.videoId}`)
          }));

          // Separar videos regulares y shorts
          this.videos = allVideos.filter((video: Video) => {
            const isShort = this.isShort(video.title, video.description);
            return !isShort;
          }).slice(0, 6);

          this.shorts = allVideos.filter((video: Video) => {
            const isShort = this.isShort(video.title, video.description);
            return isShort;
          }).slice(0, 6);
        } else {
          this.error = true;
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading videos:', error);
        this.error = true;
        this.loading = false;
      }
    });
  }

  isShort(title: string, description: string): boolean {
    // Si el título empieza con "ADRICTED", es un video regular
    if (title.toLowerCase().startsWith('adricted')) {
      return false;
    }
    
    // Todo lo demás es short
    return true;
  }

  formatNumber(num: string): string {
    const number = parseInt(num);
    if (number >= 1000000) {
      return (number / 1000000).toFixed(1) + 'M';
    } else if (number >= 1000) {
      return (number / 1000).toFixed(1) + 'K';
    }
    return number.toString();
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }


} 