import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { GameService } from '../../core/game.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="p-6 space-y-8">
      <!-- Profile Header -->
      <div class="flex flex-col items-center text-center space-y-4">
        <div class="relative">
          <div class="w-24 h-24 rounded-full bg-game-accent/20 border-2 border-game-accent p-1">
            <img src="https://picsum.photos/seed/avatar/200/200" class="w-full h-full rounded-full object-cover" alt="">
          </div>
          <div class="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-game-accent flex items-center justify-center border-4 border-game-bg">
            <mat-icon class="text-game-bg text-sm">edit</mat-icon>
          </div>
        </div>
        <div>
          <h2 class="text-2xl font-bold">Arthur Morgan</h2>
          <p class="text-white/40 text-sm">Membro da Gangue Van der Linde</p>
        </div>
      </div>

      <!-- Stats Summary -->
      <div class="grid grid-cols-3 gap-2">
        <div class="bg-game-card p-3 rounded-xl border border-game-border text-center">
          <span class="block text-lg font-bold">12</span>
          <span class="text-[8px] uppercase text-white/40 tracking-widest">Jogos</span>
        </div>
        <div class="bg-game-card p-3 rounded-xl border border-game-border text-center">
          <span class="block text-lg font-bold">156</span>
          <span class="text-[8px] uppercase text-white/40 tracking-widest">Missões</span>
        </div>
        <div class="bg-game-card p-3 rounded-xl border border-game-border text-center">
          <span class="block text-lg font-bold">84</span>
          <span class="text-[8px] uppercase text-white/40 tracking-widest">Itens</span>
        </div>
      </div>

      <!-- Settings List -->
      <div class="space-y-2">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-white/40 px-2">Configurações</h3>
        <div class="bg-game-card border border-game-border rounded-2xl overflow-hidden">
          <button class="w-full flex items-center gap-4 p-4 hover:bg-white/5 transition-colors border-b border-white/5">
            <mat-icon class="text-white/40">cloud_upload</mat-icon>
            <span class="flex-1 text-left font-medium">Sincronização em Nuvem</span>
            <span class="text-[10px] text-emerald-500 font-bold uppercase">Ativo</span>
          </button>
          <button class="w-full flex items-center gap-4 p-4 hover:bg-white/5 transition-colors border-b border-white/5">
            <mat-icon class="text-white/40">download</mat-icon>
            <span class="flex-1 text-left font-medium">Mapas Offline</span>
            <mat-icon class="text-white/20">chevron_right</mat-icon>
          </button>
          <button class="w-full flex items-center gap-4 p-4 hover:bg-white/5 transition-colors border-b border-white/5">
            <mat-icon class="text-white/40">notifications</mat-icon>
            <span class="flex-1 text-left font-medium">Notificações</span>
            <mat-icon class="text-white/20">chevron_right</mat-icon>
          </button>
          <button class="w-full flex items-center gap-4 p-4 hover:bg-white/5 transition-colors">
            <mat-icon class="text-white/40">security</mat-icon>
            <span class="flex-1 text-left font-medium">Privacidade</span>
            <mat-icon class="text-white/20">chevron_right</mat-icon>
          </button>
        </div>
      </div>

      <!-- Logout -->
      <button class="w-full py-4 rounded-2xl border border-rose-500/20 text-rose-500 font-bold uppercase tracking-widest text-xs hover:bg-rose-500/5 transition-colors">
        Sair da Conta
      </button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Profile {
  gameService = inject(GameService);
}
