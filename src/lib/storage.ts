import type {
  BackupPayload,
  FlowerColor,
  LeafColor,
  PotColor,
  SpriteConfig,
  SpriteType,
  UserPlant,
} from '@/types/plant';
import { getTodayDateKey, isValidDateKey } from '@/lib/watering';

const STORAGE_KEY = 'brotinho_plants_v1';

const VALID_SPRITE_TYPES = new Set<SpriteType>([
  'monstera',
  'snake',
  'trailing',
  'succulent',
  'cactus_tall',
  'cactus_round',
  'fern',
  'orchid',
  'flowering',
  'broadleaf',
  'palm',
  'bonsai',
  'herb',
  'zz',
  'aloe',
  'leafy',
]);

const VALID_LEAF_COLORS = new Set<LeafColor>([
  'verde',
  'verde_escuro',
  'variegada',
  'roxa',
  'azulada',
]);

const VALID_FLOWER_COLORS = new Set<FlowerColor>([
  'nenhuma',
  'rosa',
  'branca',
  'amarela',
  'vermelha',
  'roxa',
]);

const VALID_POT_COLORS = new Set<PotColor>([
  'terracota',
  'creme',
  'verde',
  'azul',
  'rosa',
]);

export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function sanitizeSpriteConfig(input: unknown): SpriteConfig {
  const raw = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  const type = VALID_SPRITE_TYPES.has(raw.type as SpriteType)
    ? (raw.type as SpriteType)
    : 'leafy';
  const leafColor = VALID_LEAF_COLORS.has(raw.leafColor as LeafColor)
    ? (raw.leafColor as LeafColor)
    : 'verde';
  const flowerColor = VALID_FLOWER_COLORS.has(raw.flowerColor as FlowerColor)
    ? (raw.flowerColor as FlowerColor)
    : 'nenhuma';
  const potColor = VALID_POT_COLORS.has(raw.potColor as PotColor)
    ? (raw.potColor as PotColor)
    : 'terracota';
  return { type, leafColor, flowerColor, potColor };
}

export function sanitizeUserPlant(input: unknown): UserPlant | null {
  if (!input || typeof input !== 'object') return null;
  const raw = input as Record<string, unknown>;

  const commonName = typeof raw.commonName === 'string' ? raw.commonName.trim() : '';
  if (!commonName) return null;

  const id =
    typeof raw.id === 'string' && raw.id.trim()
      ? raw.id.trim()
      : `planta_${Math.random().toString(36).slice(2, 10)}`;

  const scientificName =
    typeof raw.scientificName === 'string' ? raw.scientificName.trim() : '';
  const description =
    typeof raw.description === 'string' && raw.description.trim()
      ? raw.description.trim()
      : 'Planta cadastrada no Brotinho.';

  const intervalRaw = Number(raw.wateringIntervalDays);
  const wateringIntervalDays = Number.isFinite(intervalRaw)
    ? Math.max(1, Math.min(60, Math.round(intervalRaw)))
    : 7;

  const lastWateredAt =
    typeof raw.lastWateredAt === 'string' && isValidDateKey(raw.lastWateredAt)
      ? raw.lastWateredAt
      : getTodayDateKey();

  const careRaw = (raw.care && typeof raw.care === 'object' ? raw.care : {}) as Record<
    string,
    unknown
  >;
  const care = {
    light:
      typeof careRaw.light === 'string' && careRaw.light.trim()
        ? careRaw.light.trim()
        : 'Luz indireta e ambiente arejado.',
    waterSummary:
      typeof careRaw.waterSummary === 'string' && careRaw.waterSummary.trim()
        ? careRaw.waterSummary.trim()
        : `Regar quando a camada de cima da terra estiver seca (cerca de ${wateringIntervalDays} dias).`,
    humidity:
      typeof careRaw.humidity === 'string' && careRaw.humidity.trim()
        ? careRaw.humidity.trim()
        : 'Umidade normal de casa.',
    petSafe: typeof careRaw.petSafe === 'boolean' ? careRaw.petSafe : false,
    petNote:
      typeof careRaw.petNote === 'string' && careRaw.petNote.trim()
        ? careRaw.petNote.trim()
        : 'Deixe fora do alcance de cães e gatos por precaução.',
  };

  const symptoms = Array.isArray(raw.symptoms)
    ? raw.symptoms
        .map((item) => {
          if (!item || typeof item !== 'object') return null;
          const s = item as Record<string, unknown>;
          const sign = typeof s.sign === 'string' ? s.sign.trim() : '';
          const likelyCause =
            typeof s.likelyCause === 'string' ? s.likelyCause.trim() : '';
          const action = typeof s.action === 'string' ? s.action.trim() : '';
          if (!sign || !action) return null;
          return {
            sign,
            likelyCause: likelyCause || 'Pode estar ligado à rega ou à luz.',
            action,
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null)
    : [];

  return {
    id,
    commonName,
    scientificName,
    nickname: typeof raw.nickname === 'string' && raw.nickname.trim() ? raw.nickname.trim() : undefined,
    location: typeof raw.location === 'string' && raw.location.trim() ? raw.location.trim() : undefined,
    notes: typeof raw.notes === 'string' && raw.notes.trim() ? raw.notes.trim() : undefined,
    description,
    wateringIntervalDays,
    lastWateredAt,
    care,
    symptoms,
    sprite: sanitizeSpriteConfig(raw.sprite),
    source: raw.source === 'camera' ? 'camera' : 'catalog',
    createdAt:
      typeof raw.createdAt === 'string' && raw.createdAt.trim()
        ? raw.createdAt
        : new Date().toISOString(),
  };
}

export function loadPlants(): UserPlant[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(sanitizeUserPlant)
      .filter((item): item is UserPlant => item !== null);
  } catch {
    return [];
  }
}

export function savePlants(plants: UserPlant[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
  } catch {
    // Ignora falha de cota do navegador para não quebrar a interface
  }
}

export function createBackupJson(plants: UserPlant[]): string {
  const payload: BackupPayload = {
    app: 'brotinho',
    version: 1,
    exportedAt: new Date().toISOString(),
    plants,
  };
  return JSON.stringify(payload, null, 2);
}

export function downloadBackupFile(plants: UserPlant[]): void {
  const json = createBackupJson(plants);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `brotinho-plantas-${getTodayDateKey()}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function parseBackupJson(
  raw: string
): { ok: true; plants: UserPlant[] } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw) as unknown;
    let rawList: unknown[] | null = null;

    if (Array.isArray(parsed)) {
      rawList = parsed;
    } else if (parsed && typeof parsed === 'object') {
      const obj = parsed as Record<string, unknown>;
      if (obj.app && obj.app !== 'brotinho') {
        return {
          ok: false,
          error: 'Esse arquivo não parece ser uma cópia feita pelo Brotinho.',
        };
      }
      if (Array.isArray(obj.plants)) {
        rawList = obj.plants;
      }
    }

    if (!rawList) {
      return {
        ok: false,
        error: 'Não encontramos a lista de plantas dentro desse arquivo.',
      };
    }

    const sanitized = rawList
      .map(sanitizeUserPlant)
      .filter((item): item is UserPlant => item !== null);

    if (sanitized.length === 0 && rawList.length > 0) {
      return {
        ok: false,
        error: 'As plantas desse arquivo estão em um formato inválido.',
      };
    }

    return { ok: true, plants: sanitized };
  } catch {
    return {
      ok: false,
      error: 'Esse arquivo não pôde ser lido. Escolha um arquivo .json salvo pelo Brotinho.',
    };
  }
}
