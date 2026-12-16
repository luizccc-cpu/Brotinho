import type { UserPlant } from '@/types/plant';

const DATE_KEY_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayDateKey(): string {
  return formatDateKey(new Date());
}

export function isValidDateKey(key: string): boolean {
  if (!DATE_KEY_REGEX.test(key)) return false;
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d, 12, 0, 0);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

export function parseDateKey(key: string): Date {
  if (!isValidDateKey(key)) {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
  }
  const [y, m, d] = key.split('-').map(Number);
  // Meio-dia local evita deslocamentos de horário de verão
  return new Date(y, m - 1, d, 12, 0, 0);
}

export function addDays(dateKey: string, days: number): string {
  const dt = parseDateKey(dateKey);
  dt.setDate(dt.getDate() + days);
  return formatDateKey(dt);
}

export function diffDays(fromKey: string, toKey: string): number {
  const from = parseDateKey(fromKey);
  const to = parseDateKey(toKey);
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((to.getTime() - from.getTime()) / msPerDay);
}

const MONTH_SHORT_PT = [
  'jan.',
  'fev.',
  'mar.',
  'abr.',
  'mai.',
  'jun.',
  'jul.',
  'ago.',
  'set.',
  'out.',
  'nov.',
  'dez.',
];

const MONTH_FULL_PT = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

export function formatMonthYearPtBr(year: number, monthIndex: number): string {
  return `${MONTH_FULL_PT[monthIndex] ?? ''} ${year}`;
}

export function formatDatePtBr(dateKey: string, todayKey = getTodayDateKey()): string {
  const delta = diffDays(todayKey, dateKey);
  if (delta === 0) return 'Hoje';
  if (delta === -1) return 'Ontem';
  if (delta === 1) return 'Amanhã';

  const dt = parseDateKey(dateKey);
  return `${dt.getDate()} de ${MONTH_SHORT_PT[dt.getMonth()]}`;
}

export function getSafeInterval(days: number): number {
  if (!Number.isFinite(days)) return 7;
  return Math.max(1, Math.min(60, Math.round(days)));
}

export function getNextWateringDate(plant: Pick<UserPlant, 'lastWateredAt' | 'wateringIntervalDays'>): string {
  return addDays(plant.lastWateredAt, getSafeInterval(plant.wateringIntervalDays));
}

export interface WateringStatus {
  status: 'overdue' | 'due_today' | 'upcoming';
  daysUntil: number;
  overdueDays: number;
  nextDateKey: string;
  label: string;
}

export function getWateringStatus(
  plant: Pick<UserPlant, 'lastWateredAt' | 'wateringIntervalDays'>,
  todayKey = getTodayDateKey()
): WateringStatus {
  const nextDateKey = getNextWateringDate(plant);
  const daysUntil = diffDays(todayKey, nextDateKey);

  if (daysUntil < 0) {
    const overdueDays = Math.abs(daysUntil);
    return {
      status: 'overdue',
      daysUntil,
      overdueDays,
      nextDateKey,
      label: overdueDays === 1 ? 'Atrasada 1 dia' : `Atrasada ${overdueDays} dias`,
    };
  }

  if (daysUntil === 0) {
    return {
      status: 'due_today',
      daysUntil: 0,
      overdueDays: 0,
      nextDateKey,
      label: 'Regar hoje',
    };
  }

  return {
    status: 'upcoming',
    daysUntil,
    overdueDays: 0,
    nextDateKey,
    label: daysUntil === 1 ? 'Regar amanhã' : `Em ${daysUntil} dias`,
  };
}

export function getPlantWateringDatesInMonth(
  plant: Pick<UserPlant, 'lastWateredAt' | 'wateringIntervalDays'>,
  year: number,
  monthIndex: number,
  todayKey = getTodayDateKey()
): string[] {
  const interval = getSafeInterval(plant.wateringIntervalDays);
  const monthStart = formatDateKey(new Date(year, monthIndex, 1, 12, 0, 0));
  const monthEnd = formatDateKey(new Date(year, monthIndex + 1, 0, 12, 0, 0));

  const nextDate = getNextWateringDate(plant);
  // Se estiver atrasada, a próxima rega sugerida passa a ser hoje e os próximos ciclos seguem a partir daí.
  let cursor = nextDate < todayKey ? todayKey : nextDate;

  const dates: string[] = [];
  let guard = 0;
  while (cursor <= monthEnd && guard < 90) {
    if (cursor >= monthStart) {
      dates.push(cursor);
    }
    cursor = addDays(cursor, interval);
    guard += 1;
  }

  return dates;
}
