import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { GameService } from '../../core/game.service';
import { Mission } from '../../core/models';

@Component({
  selector: 'app-missions',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="p-6 space-y-6">
      <header>
        <h1 class="text-3xl font-bold font-serif italic">Missões</h1>
        <p class="text-white/50 text-sm">Acompanhe seu destino.</p>
      </header>

      <!-- Filter Tabs -->
      <div class="flex gap-2 bg-game-card p-1 rounded-xl border border-game-border">
        @for (filter of filters; track filter.id) {
          <button 
            (click)="activeFilter.set(filter.id)"
            [class.bg-game-accent]="activeFilter() === filter.id"
            [class.text-game-bg]="activeFilter() === filter.id"
            class="flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
          >
            {{ filter.label }}
          </button>
        }
      </div>

      <!-- Mission List -->
      <div class="space-y-4">
        @for (mission of filteredMissions(); track mission.id) {
          <div class="bg-game-card border border-game-border rounded-2xl p-4 space-y-3">
            <div class="flex justify-between items-start">
              <div class="flex gap-3">
                <div class="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                  <mat-icon [class.text-game-accent]="mission.status === 'completed'" class="text-white/20">
                    {{ mission.status === 'completed' ? 'check_circle' : 'radio_button_unchecked' }}
                  </mat-icon>
                </div>
                <div>
                  <h3 class="font-bold leading-tight">{{ mission.name }}</h3>
                  <p class="text-[10px] text-white/40 uppercase tracking-widest">{{ mission.type }} • {{ mission.location }}</p>
                </div>
              </div>
              <span class="text-[10px] px-2 py-1 rounded bg-white/5 text-white/60 uppercase font-bold">
                {{ mission.status === 'completed' ? 'Concluída' : mission.status === 'in_progress' ? 'Em Progresso' : 'Não Iniciada' }}
              </span>
            </div>
            
            <p class="text-xs text-white/60 leading-relaxed">{{ mission.description }}</p>
            
            <div class="flex justify-between items-center pt-2 border-t border-white/5">
              <div class="flex items-center gap-1 text-game-accent">
                <mat-icon class="text-sm">payments</mat-icon>
                <span class="text-[10px] font-bold uppercase">{{ mission.reward }}</span>
              </div>
              <button 
                (click)="toggleStatus(mission)"
                class="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-game-accent transition-colors"
              >
                {{ mission.status === 'completed' ? 'Reabrir' : 'Marcar Concluída' }}
              </button>
            </div>
          </div>
        } @empty {
          <div class="py-20 text-center space-y-4">
            <mat-icon class="text-6xl text-white/10">assignment_late</mat-icon>
            <p class="text-white/40">Nenhuma missão encontrada para este filtro.</p>
          </div>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Missions {
  gameService = inject(GameService);
  activeFilter = signal<'all' | 'main' | 'completed'>('all');

  filters = [
    { id: 'all', label: 'Todas' },
    { id: 'main', label: 'Principais' },
    { id: 'completed', label: 'Concluídas' }
  ] as const;

  filteredMissions = computed(() => {
    const gameId = this.gameService.activeGameId();
    const missions = this.gameService.allMissions().filter(m => m.gameId === gameId);
    const filter = this.activeFilter();

    if (filter === 'all') return missions;
    if (filter === 'completed') return missions.filter(m => m.status === 'completed');
    return missions.filter(m => m.type === filter);
  });

  toggleStatus(mission: Mission) {
    const newStatus = mission.status === 'completed' ? 'in_progress' : 'completed';
    this.gameService.updateMissionStatus(mission.id, newStatus);
  }
}
