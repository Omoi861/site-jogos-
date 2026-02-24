import { Injectable, signal, computed } from '@angular/core';
import { Game, Mission, RareItem } from './models';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private games = signal<Game[]>([
    {
      id: 'rdr2',
      name: 'Red Dead Redemption 2',
      coverImage: 'https://picsum.photos/seed/rdr2/400/600',
      explorationProgress: 65,
      missionsCompleted: 42,
      totalMissions: 107,
      itemsCollected: 15,
      totalItems: 144
    },
    {
      id: 'minecraft',
      name: 'Minecraft',
      coverImage: 'https://picsum.photos/seed/mc/400/600',
      explorationProgress: 30,
      missionsCompleted: 5,
      totalMissions: 20,
      itemsCollected: 8,
      totalItems: 50
    }
  ]);

  private missions = signal<Mission[]>([
    {
      id: 'm1',
      gameId: 'rdr2',
      name: 'Sociedade Educada, Estilo Valentine',
      description: 'Leve as meninas para Valentine e aprenda sobre a cidade.',
      location: 'Valentine',
      reward: '$15.00',
      status: 'completed',
      type: 'main'
    },
    {
      id: 'm2',
      gameId: 'rdr2',
      name: 'Ovelhas e Bodes',
      description: 'Ajude John Marston a roubar ovelhas.',
      location: 'Valentine',
      reward: '$50.00',
      status: 'in_progress',
      type: 'main'
    },
    {
      id: 'm3',
      gameId: 'minecraft',
      name: 'Libertar o Fim',
      description: 'Derrote o Ender Dragon.',
      location: 'The End',
      reward: 'Ovo de Dragão',
      status: 'not_started',
      type: 'main'
    }
  ]);

  private items = signal<RareItem[]>([
    {
      id: 'i1',
      gameId: 'rdr2',
      name: 'Revólver de Otis Miller',
      description: 'Um revólver banhado a ouro escondido em uma caverna.',
      location: 'Cholla Springs',
      difficulty: 'hard',
      imageUrl: 'https://picsum.photos/seed/gun/200/200',
      collected: false,
      category: 'Armas Raras'
    },
    {
      id: 'i2',
      gameId: 'minecraft',
      name: 'Elytra',
      description: 'Asas que permitem planar pelo mundo.',
      location: 'End City',
      difficulty: 'hard',
      imageUrl: 'https://picsum.photos/seed/wings/200/200',
      collected: true,
      category: 'Equipamento'
    }
  ]);

  activeGameId = signal<string>('rdr2');

  activeGame = computed(() => this.games().find(g => g.id === this.activeGameId()));
  
  allGames = this.games.asReadonly();
  allMissions = this.missions.asReadonly();
  allItems = this.items.asReadonly();

  toggleItemCollected(itemId: string) {
    this.items.update(items => items.map(item => 
      item.id === itemId ? { ...item, collected: !item.collected } : item
    ));
  }

  updateMissionStatus(missionId: string, status: Mission['status']) {
    this.missions.update(missions => missions.map(m => 
      m.id === missionId ? { ...m, status } : m
    ));
  }
}
