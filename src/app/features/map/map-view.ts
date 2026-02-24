import { ChangeDetectionStrategy, Component, ElementRef, ViewChild, inject, signal, effect, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { GameService } from '../../core/game.service';
import * as L from 'leaflet';

@Component({
  selector: 'app-map-view',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="relative h-full w-full bg-game-bg">
      <!-- Map Container -->
      <div #mapContainer class="h-full w-full z-0"></div>

      <!-- Map Controls Overlay -->
      <div class="absolute top-6 left-6 right-6 z-10 flex flex-col gap-4 pointer-events-none">
        <div class="flex justify-between items-center pointer-events-auto">
          <div class="bg-game-card/80 backdrop-blur-md border border-game-border rounded-2xl px-4 py-2 flex items-center gap-3 shadow-2xl">
            <mat-icon class="text-game-accent">map</mat-icon>
            <span class="font-bold text-sm">{{ gameService.activeGameId() === 'rdr2' ? 'New Hanover' : 'Overworld' }}</span>
          </div>
          <button class="w-10 h-10 rounded-full bg-game-card/80 backdrop-blur-md border border-game-border flex items-center justify-center shadow-2xl">
            <mat-icon>layers</mat-icon>
          </button>
        </div>

        <!-- Category Filters -->
        <div class="flex gap-2 overflow-x-auto no-scrollbar pointer-events-auto">
          @for (cat of categories; track cat.id) {
            <button 
              (click)="toggleCategory(cat.id)"
              [class.bg-game-accent]="activeCategories().includes(cat.id)"
              [class.text-game-bg]="activeCategories().includes(cat.id)"
              [class.bg-game-card/80]="!activeCategories().includes(cat.id)"
              class="flex-none px-4 py-2 rounded-full border border-game-border text-xs font-medium backdrop-blur-md transition-all"
            >
              {{ cat.label }}
            </button>
          }
        </div>
      </div>

      <!-- POI Detail Card (Conditional) -->
      @if (selectedPoint()) {
        <div class="absolute bottom-24 left-6 right-6 z-20 animate-slide-up">
          <div class="bg-game-card border border-game-border rounded-3xl p-5 shadow-2xl flex gap-4">
            <div class="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center">
              <mat-icon class="text-game-accent scale-150">{{ selectedPoint()?.icon }}</mat-icon>
            </div>
            <div class="flex-1">
              <div class="flex justify-between items-start">
                <h3 class="font-bold text-lg leading-tight">{{ selectedPoint()?.title }}</h3>
                <button (click)="selectedPoint.set(null)" class="text-white/20"><mat-icon>close</mat-icon></button>
              </div>
              <p class="text-xs text-white/50 mt-1">{{ selectedPoint()?.description }}</p>
              <div class="mt-3 flex gap-2">
                <button class="flex-1 bg-game-accent text-game-bg py-2 rounded-xl text-xs font-bold uppercase tracking-wider">Criar Rota</button>
                <button class="px-3 bg-white/10 rounded-xl"><mat-icon class="text-sm">bookmark_border</mat-icon></button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    :host { display: block; height: 100%; }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    .animate-slide-up {
      animation: slideUp 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes slideUp {
      from { transform: translateY(100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MapView implements AfterViewInit {
  @ViewChild('mapContainer') mapContainer!: ElementRef;
  gameService = inject(GameService);
  
  private map?: L.Map;
  selectedPoint = signal<{id: string, title: string, description: string, icon: string} | null>(null);
  activeCategories = signal<string[]>(['all']);

  categories = [
    { id: 'all', label: 'Tudo' },
    { id: 'mission', label: 'Missões' },
    { id: 'item', label: 'Itens Raros' },
    { id: 'shop', label: 'Lojas' },
    { id: 'animal', label: 'Animais Lendários' }
  ];

  constructor() {
    effect(() => {
      this.gameService.activeGameId();
      if (this.map) {
        this.initMap();
      }
    });
  }

  ngAfterViewInit() {
    this.initMap();
  }

  private initMap() {
    if (this.map) {
      this.map.remove();
    }

    // Using a dark themed map for RDR2/Minecraft feel
    this.map = L.map(this.mapContainer.nativeElement, {
      center: [-20, 30],
      zoom: 4,
      zoomControl: false,
      attributionControl: false
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19
    }).addTo(this.map);

    this.addMarkers();
  }

  private addMarkers() {
    const points = this.gameService.activeGameId() === 'rdr2' ? [
      { id: 'p1', lat: -15, lng: 20, title: 'Valentine', description: 'Cidade principal do Capítulo 2.', type: 'shop', icon: 'storefront' },
      { id: 'p2', lat: -25, lng: 45, title: 'Bisonte Lendário', description: 'Animal raro perto do Lago Isabella.', type: 'animal', icon: 'pets' },
      { id: 'p3', lat: -10, lng: 35, title: 'Revólver de Otis Miller', description: 'Arma rara escondida.', type: 'item', icon: 'auto_awesome' }
    ] : [
      { id: 'p4', lat: 0, lng: 0, title: 'Spawn Point', description: 'Onde tudo começou.', type: 'mission', icon: 'flag' },
      { id: 'p5', lat: 10, lng: 15, title: 'Vila de Aldeões', description: 'Ótimo lugar para trocas.', type: 'shop', icon: 'home' }
    ];

    points.forEach(p => {
      const marker = L.marker([p.lat, p.lng], {
        icon: L.divIcon({
          className: 'custom-marker',
          html: `<div class="bg-game-card p-1 rounded-full border border-game-accent shadow-lg"><mat-icon class="text-game-accent" style="font-size: 18px; width: 18px; height: 18px;">${p.icon}</mat-icon></div>`,
          iconSize: [28, 28]
        })
      }).addTo(this.map!);

      marker.on('click', () => {
        this.selectedPoint.set(p);
      });
    });
  }

  toggleCategory(id: string) {
    if (id === 'all') {
      this.activeCategories.set(['all']);
    } else {
      const current = this.activeCategories();
      if (current.includes(id)) {
        this.activeCategories.set(current.filter(c => c !== id));
      } else {
        this.activeCategories.set([...current.filter(c => c !== 'all'), id]);
      }
    }
  }
}
