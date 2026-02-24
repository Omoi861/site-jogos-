import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { GameService } from '../../core/game.service';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="p-6 space-y-6">
      <header>
        <h1 class="text-3xl font-bold font-serif italic">Itens Raros</h1>
        <p class="text-white/50 text-sm">Colecionáveis e tesouros lendários.</p>
      </header>

      <!-- Category Filter -->
      <div class="flex gap-2 overflow-x-auto no-scrollbar">
        @for (cat of categories; track cat) {
          <button 
            (click)="activeCategory.set(cat)"
            [class.bg-game-accent]="activeCategory() === cat"
            [class.text-game-bg]="activeCategory() === cat"
            [class.bg-game-card]="activeCategory() !== cat"
            class="flex-none px-4 py-2 rounded-full border border-game-border text-xs font-medium transition-all"
          >
            {{ cat }}
          </button>
        }
      </div>

      <!-- Items Grid -->
      <div class="grid grid-cols-1 gap-4">
        @for (item of filteredItems(); track item.id) {
          <div class="bg-game-card border border-game-border rounded-2xl overflow-hidden flex">
            <div class="w-32 h-32 relative">
              <img [src]="item.imageUrl" class="w-full h-full object-cover" alt="">
              @if (item.collected) {
                <div class="absolute inset-0 bg-game-accent/40 flex items-center justify-center backdrop-blur-[2px]">
                  <mat-icon class="text-white scale-150">check_circle</mat-icon>
                </div>
              }
            </div>
            <div class="flex-1 p-4 flex flex-col justify-between">
              <div>
                <div class="flex justify-between items-start">
                  <h3 class="font-bold leading-tight">{{ item.name }}</h3>
                  <span [class]="getDifficultyClass(item.difficulty)" class="text-[8px] px-1.5 py-0.5 rounded uppercase font-bold">
                    {{ item.difficulty }}
                  </span>
                </div>
                <p class="text-[10px] text-white/40 uppercase tracking-widest mt-1">{{ item.category }}</p>
                <p class="text-[11px] text-white/60 line-clamp-2 mt-2">{{ item.description }}</p>
              </div>
              
              <div class="flex justify-between items-center mt-2">
                <div class="flex items-center gap-1 text-white/40">
                  <mat-icon class="text-xs">location_on</mat-icon>
                  <span class="text-[10px]">{{ item.location }}</span>
                </div>
                <button 
                  (click)="gameService.toggleItemCollected(item.id)"
                  class="text-[10px] font-bold uppercase tracking-widest text-game-accent"
                >
                  {{ item.collected ? 'Remover' : 'Coletar' }}
                </button>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Items {
  gameService = inject(GameService);
  activeCategory = signal<string>('Tudo');

  categories = ['Tudo', 'Armas Raras', 'Equipamento', 'Tesouros', 'Colecionáveis'];

  filteredItems = computed(() => {
    const gameId = this.gameService.activeGameId();
    const items = this.gameService.allItems().filter(m => m.gameId === gameId);
    const cat = this.activeCategory();

    if (cat === 'Tudo') return items;
    return items.filter(i => i.category === cat);
  });

  getDifficultyClass(diff: string) {
    if (diff === 'easy') return 'bg-emerald-500/20 text-emerald-500';
    if (diff === 'medium') return 'bg-amber-500/20 text-amber-500';
    return 'bg-rose-500/20 text-rose-500';
  }
}
