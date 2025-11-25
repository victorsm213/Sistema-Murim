// Tipos de Raridade
export enum Rarity {
  COMUM = 'Comum',
  INCOMUM = 'Incomum',
  RARO = 'Raro',
  EPICO = 'Épico',
  LENDARIO = 'Lendário',
  MITICO = 'Mítico'
}

// Constituições Especiais
export interface Constitution {
  id: string;
  name: string;
  rarity: Rarity;
  description: string;
  advantages: string[];
  disadvantages: string[];
  cultivationBonus: number;
  specialAbility: string;
}

// Facções
export interface Faction {
  id: string;
  name: string;
  description: string;
  bonus: {
    cultivation: number;
    combat: number;
    alchemy: number;
    forging: number;
  };
}

// Famílias
export interface Family {
  id: string;
  name: string;
  description: string;
  advantages: string[];
  disadvantages: string[];
  startingResources: {
    gold: number;
    spiritStones: number;
  };
}

// Reinos de Cultivo
export enum CultivationRealm {
  MORTAL = 'Reino Mortal',
  QI_CONDENSATION = 'Condensação de Qi',
  FOUNDATION_ESTABLISHMENT = 'Estabelecimento da Fundação',
  CORE_FORMATION = 'Formação do Núcleo',
  NASCENT_SOUL = 'Alma Nascente',
  SPIRIT_SEVERING = 'Separação Espiritual',
  DAO_SEEKING = 'Busca do Dao',
  IMMORTAL_ASCENSION = 'Ascensão Imortal'
}

// Personagem
export interface Character {
  _id?: string;
  userId: string;
  name: string;
  faction: Faction;
  family: Family;
  constitution: Constitution | null;

  // Estatísticas
  level: number;
  experience: number;
  cultivationRealm: CultivationRealm;
  cultivationProgress: number;

  // Atributos
  strength: number;
  agility: number;
  intelligence: number;
  wisdom: number;
  vitality: number;

  // Recursos
  gold: number;
  spiritStones: number;

  // Habilidades
  alchemy: number;
  forging: number;
  combat: number;

  // Inventário
  inventory: Item[];
  equipment: Equipment;

  // Localização
  currentLocation: string;

  createdAt: Date;
  updatedAt: Date;
}

// Item
export interface Item {
  id: string;
  name: string;
  type: 'potion' | 'material' | 'weapon' | 'armor' | 'accessory' | 'pill' | 'technique';
  rarity: Rarity;
  description: string;
  quantity: number;
  effects?: {
    stat: string;
    value: number;
  }[];
}

// Equipamento
export interface Equipment {
  weapon?: Item;
  armor?: Item;
  helmet?: Item;
  boots?: Item;
  accessory1?: Item;
  accessory2?: Item;
}

// Usuário
export interface User {
  _id?: string;
  email: string;
  username: string;
  password?: string;
  characters: string[];
  createdAt: Date;
}

// Auth Context
export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, username: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

// Game Context
export interface GameContextType {
  character: Character | null;
  setCharacter: (character: Character | null) => void;
  updateCharacter: (updates: Partial<Character>) => Promise<void>;
  cultivate: () => Promise<void>;
  isCultivating: boolean;
}

// Location
export interface Location {
  id: string;
  name: string;
  description: string;
  type: 'city' | 'forest' | 'mountain' | 'cave' | 'sect' | 'dungeon';
  level: number;
  resources: string[];
  enemies?: Enemy[];
}

// Enemy
export interface Enemy {
  id: string;
  name: string;
  level: number;
  health: number;
  attack: number;
  defense: number;
  drops: Item[];
}
