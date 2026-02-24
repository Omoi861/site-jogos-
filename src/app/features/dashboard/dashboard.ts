import { ChangeDetectionStrategy, Component, inject, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { GameService } from '../../core/game.service';
import { animate, stagger } from 'motion';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="p-6 space-y-8 animate-in">
      <!-- Header -->
      <header class="flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold tracking-tight font-serif italic">GameRoute</h1>
          <p class="text-white/50 text-sm">Bem-vindo de volta, fora da lei.</p>
        </div>
        <div class="w-12 h-12 rounded-full bg-game-accent/20 flex items-center justify-center border border-game-accent/30">
          <mat-icon class="text-game-accent">person</mat-icon>
        </div>
      </header>

      <!-- Active Game Selector -->
      <section class="space-y-4">
        <h2 class="text-xs font-semibold uppercase tracking-widest text-white/40">Jogo Atual</h2>
        <div class="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          @for (game of gameService.allGames(); track game.id) {
            <button 
              (click)="gameService.activeGameId.set(game.id)"
              [class.border-game-accent]="gameService.activeGameId() === game.id"
              [class.opacity-50]="gameService.activeGameId() !== game.id"
              class="flex-none w-64 bg-game-card rounded-2xl p-4 border border-game-border transition-all duration-300 text-left"
            >
              <div class="flex gap-4">
                <img [src]="game.coverImage" class="w-16 h-24 rounded-lg object-cover shadow-lg" alt="">
                <div class="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <h3 class="font-bold leading-tight">{{ game.name }}</h3>
                    <p class="text-[10px] text-white/40 uppercase mt-1">{{ game.explorationProgress }}% Explorado</p>
                  </div>
                  <div class="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                    <div class="bg-game-accent h-full" [style.width.%]="game.explorationProgress"></div>
                  </div>
                </div>
              </div>
            </button>
          }
        </div>
      </section>

      <!-- Stats Grid -->
      <section class="grid grid-cols-2 gap-4">
        <div class="bg-game-card p-5 rounded-2xl border border-game-border flex flex-col justify-between h-32">
          <mat-icon class="text-game-accent">assignment</mat-icon>
          <div>
            <span class="text-2xl font-bold">{{ activeGameMissions().completed }}/{{ activeGameMissions().total }}</span>
            <p class="text-[10px] text-white/40 uppercase tracking-wider">Missões</p>
          </div>
        </div>
        <div class="bg-game-card p-5 rounded-2xl border border-game-border flex flex-col justify-between h-32">
          <mat-icon class="text-game-accent">auto_awesome</mat-icon>
          <div>
            <span class="text-2xl font-bold">{{ activeGameItems().collected }}/{{ activeGameItems().total }}</span>
            <p class="text-[10px] text-white/40 uppercase tracking-wider">Itens Raros</p>
          </div>
        </div>
      </section>

      <!-- Quick Actions -->
      <section class="space-y-4">
        <h2 class="text-xs font-semibold uppercase tracking-widest text-white/40">Acesso Rápido</h2>
        <div class="grid grid-cols-1 gap-3">
          <button class="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-4 rounded-xl border border-white/5 transition-colors group">
            <div class="w-10 h-10 rounded-lg bg-game-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <mat-icon class="text-game-accent">explore</mat-icon>
            </div>
            <div class="flex-1 text-left">
              <h4 class="font-medium">Continuar Exploração</h4>
              <p class="text-xs text-white/40">Último local: Valentine</p>
            </div>
            <mat-icon class="text-white/20">chevron_right</mat-icon>
          </button>
          <button class="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-4 rounded-xl border border-white/5 transition-colors group">
            <div class="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <mat-icon class="text-blue-500">map</mat-icon>
            </div>
            <div class="flex-1 text-left">
              <h4 class="font-medium">Abrir Mapa Interativo</h4>
              <p class="text-xs text-white/40">Ver pontos de interesse próximos</p>
            </div>
            <mat-icon class="text-white/20">chevron_right</mat-icon>
          </button>
        </div>
      </section>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Dashboard implements AfterViewInit {
  gameService = inject(GameService);

  activeGameMissions = () => {
    const gameId = this.gameService.activeGameId();
    const missions = this.gameService.allMissions().filter(m => m.gameId === gameId);
    return {
      completed: missions.filter(m => m.status === 'completed').length,
      total: missions.length || 100 // Fallback for demo
    };
  };

  activeGameItems = () => {
    const gameId = this.gameService.activeGameId();
    const items = this.gameService.allItems().filter(m => m.gameId === gameId);
    return {
      collected: items.filter(m => m.collected).length,
      total: items.length || 50 // Fallback for demo
    };
  };

  ngAfterViewInit() {
    animate(
      ".animate-in > *",
      { opacity: [0, 1], y: [20, 0] },
      { delay: stagger(0.05), duration: 0.5, ease: "easeOut" }
    );
  }
}
