export type SpriteType =
  | 'monstera'
  | 'snake'
  | 'trailing'
  | 'succulent'
  | 'cactus_tall'
  | 'cactus_round'
  | 'fern'
  | 'orchid'
  | 'flowering'
  | 'broadleaf'
  | 'palm'
  | 'bonsai'
  | 'herb'
  | 'zz'
  | 'aloe'
  | 'leafy';

export type LeafColor =
  | 'verde'
  | 'verde_escuro'
  | 'variegada'
  | 'roxa'
  | 'azulada';

export type FlowerColor =
  | 'nenhuma'
  | 'rosa'
  | 'branca'
  | 'amarela'
  | 'vermelha'
  | 'roxa';

export type PotColor = 'terracota' | 'creme' | 'verde' | 'azul' | 'rosa';

export interface SpriteConfig {
  type: SpriteType;
  leafColor: LeafColor;
  flowerColor: FlowerColor;
  potColor: PotColor;
}

export interface PlantSymptom {
  sign: string;
  likelyCause: string;
  action: string;
}

export interface PlantCare {
  light: string;
  waterSummary: string;
  humidity: string;
  petSafe: boolean;
  petNote: string;
}

export interface PlantTemplate {
  id: string;
  commonName: string;
  scientificName: string;
  aliases: string[];
  description: string;
  wateringIntervalDays: number;
  care: PlantCare;
  symptoms: PlantSymptom[];
  sprite: SpriteConfig;
}

export interface UserPlant {
  id: string;
  commonName: string;
  scientificName: string;
  nickname?: string;
  location?: string;
  notes?: string;
  description: string;
  wateringIntervalDays: number;
  lastWateredAt: string; // YYYY-MM-DD (data local)
  care: PlantCare;
  symptoms: PlantSymptom[];
  sprite: SpriteConfig;
  source: 'camera' | 'catalog';
  createdAt: string;
}

export interface IdentifyResponse {
  isPlant: boolean;
  notPlantReason?: string;
  commonName: string;
  scientificName: string;
  confidence?: string;
  description: string;
  wateringIntervalDays: number;
  care: PlantCare;
  symptoms: PlantSymptom[];
  sprite: SpriteConfig;
}

export interface BackupPayload {
  app: 'brotinho';
  version: 1;
  exportedAt: string;
  plants: UserPlant[];
}

export const SPRITE_TYPES: { id: SpriteType; label: string }[] = [
  { id: 'monstera', label: 'Costela' },
  { id: 'snake', label: 'Espada' },
  { id: 'trailing', label: 'Pendente' },
  { id: 'succulent', label: 'Suculenta' },
  { id: 'cactus_tall', label: 'Cacto Alto' },
  { id: 'cactus_round', label: 'Cacto Bola' },
  { id: 'fern', label: 'Samambaia' },
  { id: 'orchid', label: 'Orquídea' },
  { id: 'flowering', label: 'Com Flores' },
  { id: 'broadleaf', label: 'Folha Larga' },
  { id: 'palm', label: 'Palmeira' },
  { id: 'bonsai', label: 'Árvorezinha' },
  { id: 'herb', label: 'Temperos' },
  { id: 'zz', label: 'Zamioculca' },
  { id: 'aloe', label: 'Babosa' },
  { id: 'leafy', label: 'Brotinho' },
];

export const LEAF_COLOR_OPTIONS: { id: LeafColor; label: string; swatch: string }[] = [
  { id: 'verde', label: 'Verde claro', swatch: '#5FA66B' },
  { id: 'verde_escuro', label: 'Verde escuro', swatch: '#2F6840' },
  { id: 'variegada', label: 'Mesclada', swatch: '#8FD18E' },
  { id: 'azulada', label: 'Verde azulado', swatch: '#569D95' },
  { id: 'roxa', label: 'Roxa', swatch: '#8E538D' },
];

export const FLOWER_COLOR_OPTIONS: { id: FlowerColor; label: string; swatch: string }[] = [
  { id: 'nenhuma', label: 'Sem flor', swatch: '#E7DFD1' },
  { id: 'rosa', label: 'Rosa', swatch: '#EE7DA2' },
  { id: 'branca', label: 'Branca', swatch: '#FFFFFF' },
  { id: 'amarela', label: 'Amarela', swatch: '#F2C14E' },
  { id: 'vermelha', label: 'Vermelha', swatch: '#DE5B54' },
  { id: 'roxa', label: 'Roxa', swatch: '#9A6FE0' },
];

export const POT_COLOR_OPTIONS: { id: PotColor; label: string; swatch: string }[] = [
  { id: 'terracota', label: 'Terracota', swatch: '#C96A4B' },
  { id: 'creme', label: 'Creme', swatch: '#E7DCC6' },
  { id: 'verde', label: 'Verde', swatch: '#6DA47B' },
  { id: 'azul', label: 'Azul', swatch: '#6B9FC4' },
  { id: 'rosa', label: 'Rosa', swatch: '#DC8B95' },
];
