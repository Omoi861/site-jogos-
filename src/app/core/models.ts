export interface Game {
  id: string;
  name: string;
  coverImage: string;
  explorationProgress: number;
  missionsCompleted: number;
  totalMissions: number;
  itemsCollected: number;
  totalItems: number;
}

export interface Mission {
  id: string;
  gameId: string;
  name: string;
  description: string;
  location: string;
  reward: string;
  status: 'not_started' | 'in_progress' | 'completed';
  type: 'main' | 'side' | 'collectible';
}

export interface RareItem {
  id: string;
  gameId: string;
  name: string;
  description: string;
  location: string;
  difficulty: 'easy' | 'medium' | 'hard';
  imageUrl: string;
  collected: boolean;
  category: string;
}

export interface MapPoint {
  id: string;
  gameId: string;
  lat: number;
  lng: number;
  title: string;
  description: string;
  type: string;
  icon: string;
}
