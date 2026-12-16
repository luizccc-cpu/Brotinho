import { formatDateKey, getWateringStatus } from '@/lib/watering';
import type { UserPlant } from '@/types/plant';

const NOTIFICATION_STORAGE_KEY = 'brotinho_notifications_v1';

export const REMINDER_HOUR_OPTIONS = [8, 9, 12, 18, 20] as const;

export interface NotificationSettings {
  enabled: boolean;
  reminderHour: number;
  lastNotifiedDate?: string;
}

const DEFAULT_SETTINGS: NotificationSettings = {
  enabled: false,
  reminderHour: 9,
};

export function isNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function getNotificationPermission(): NotificationPermission | 'unsupported' {
  if (!isNotificationSupported()) return 'unsupported';
  return window.Notification.permission;
}

export function loadNotificationSettings(): NotificationSettings {
  if (typeof window === 'undefined') return { ...DEFAULT_SETTINGS };
  try {
    const raw = window.localStorage.getItem(NOTIFICATION_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<NotificationSettings>;
    const reminderHour =
      typeof parsed.reminderHour === 'number' &&
      REMINDER_HOUR_OPTIONS.includes(
        parsed.reminderHour as (typeof REMINDER_HOUR_OPTIONS)[number]
      )
        ? parsed.reminderHour
        : DEFAULT_SETTINGS.reminderHour;

    return {
      enabled: Boolean(parsed.enabled),
      reminderHour,
      lastNotifiedDate:
        typeof parsed.lastNotifiedDate === 'string'
          ? parsed.lastNotifiedDate
          : undefined,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveNotificationSettings(settings: NotificationSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      NOTIFICATION_STORAGE_KEY,
      JSON.stringify(settings)
    );
  } catch {
    // Ignora falha de cota do navegador
  }
}

export async function registerNotificationWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return null;
  }
  try {
    return await navigator.serviceWorker.register('/sw.js', { scope: '/' });
  } catch {
    return null;
  }
}

export async function showLocalNotification(
  title: string,
  body: string,
  tag = 'brotinho-rega'
): Promise<boolean> {
  if (!isNotificationSupported() || window.Notification.permission !== 'granted') {
    return false;
  }

  try {
    if ('serviceWorker' in navigator) {
      await registerNotificationWorker();
      const registration = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 2000)),
      ]);
      if (registration && 'showNotification' in registration) {
        await registration.showNotification(title, {
          body,
          icon: '/icon.svg',
          badge: '/icon.svg',
          tag,
          data: { url: '/' },
        });
        return true;
      }
    }

    new window.Notification(title, {
      body,
      icon: '/icon.svg',
      tag,
    });
    return true;
  } catch {
    return false;
  }
}

export function buildDuePlantsNotificationBody(duePlants: UserPlant[]): string {
  if (duePlants.length === 0) return '';
  const names = duePlants.map((p) => p.nickname || p.commonName);

  if (names.length === 1) {
    return `Sua ${names[0]} está precisando de água hoje.`;
  }
  if (names.length === 2) {
    return `${names[0]} e ${names[1]} estão precisando de água hoje.`;
  }

  const remaining = names.length - 2;
  return `${names[0]}, ${names[1]} e mais ${remaining} ${
    remaining === 1 ? 'plantinha precisa' : 'plantinhas precisam'
  } de água hoje.`;
}

export async function checkAndNotifyDuePlants(
  plants: UserPlant[],
  now = new Date()
): Promise<boolean> {
  if (!isNotificationSupported() || window.Notification.permission !== 'granted') {
    return false;
  }

  const settings = loadNotificationSettings();
  if (!settings.enabled) return false;

  const todayKey = formatDateKey(now);
  if (settings.lastNotifiedDate === todayKey) return false;
  if (now.getHours() < settings.reminderHour) return false;

  const duePlants = plants.filter((plant) => {
    const status = getWateringStatus(plant, todayKey).status;
    return status === 'due_today' || status === 'overdue';
  });

  if (duePlants.length === 0) return false;

  const body = buildDuePlantsNotificationBody(duePlants);
  const title =
    duePlants.length === 1
      ? 'Hora de regar sua plantinha 💧'
      : `${duePlants.length} plantinhas com sede hoje 💧`;

  const sent = await showLocalNotification(title, body, `brotinho-${todayKey}`);
  if (sent) {
    saveNotificationSettings({
      ...settings,
      lastNotifiedDate: todayKey,
    });
  }
  return sent;
}

export async function sendTestNotification(): Promise<boolean> {
  return showLocalNotification(
    'Brotinho 🌱',
    'Tudo certo! É assim que vamos te avisar nos dias de regar.',
    'brotinho-teste'
  );
}
