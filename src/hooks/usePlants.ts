'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { loadPlants, savePlants } from '@/lib/storage';
import { getTodayDateKey } from '@/lib/watering';
import type { UserPlant } from '@/types/plant';

export interface WateringUndoState {
  plantId: string;
  plantName: string;
  previousLastWateredAt: string;
}

export function usePlants() {
  const [plants, setPlants] = useState<UserPlant[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [lastUndo, setLastUndo] = useState<WateringUndoState | null>(null);
  const [justWateredId, setJustWateredId] = useState<string | null>(null);
  const undoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sparkleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setPlants(loadPlants());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      savePlants(plants);
    }
  }, [plants, hydrated]);

  useEffect(() => {
    return () => {
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
      if (sparkleTimerRef.current) clearTimeout(sparkleTimerRef.current);
    };
  }, []);

  const addPlant = useCallback(
    (
      draft: Omit<UserPlant, 'id' | 'createdAt'>
    ): UserPlant => {
      const created: UserPlant = {
        ...draft,
        id:
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `planta_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
      };
      setPlants((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const updatePlant = useCallback(
    (id: string, patch: Partial<UserPlant>) => {
      setPlants((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
      );
    },
    []
  );

  const deletePlant = useCallback((id: string) => {
    setPlants((prev) => prev.filter((p) => p.id !== id));
    setLastUndo((prev) => (prev?.plantId === id ? null : prev));
  }, []);

  const waterPlant = useCallback(
    (id: string) => {
      const target = plants.find((p) => p.id === id);
      if (!target) return;

      const todayKey = getTodayDateKey();
      const displayName = target.nickname || target.commonName;

      setLastUndo({
        plantId: id,
        plantName: displayName,
        previousLastWateredAt: target.lastWateredAt,
      });

      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
      undoTimerRef.current = setTimeout(() => {
        setLastUndo(null);
      }, 9000);

      setJustWateredId(id);
      if (sparkleTimerRef.current) clearTimeout(sparkleTimerRef.current);
      sparkleTimerRef.current = setTimeout(() => {
        setJustWateredId((current) => (current === id ? null : current));
      }, 2600);

      setPlants((prev) =>
        prev.map((p) => (p.id === id ? { ...p, lastWateredAt: todayKey } : p))
      );
    },
    [plants]
  );

  const undoWatering = useCallback(
    (plantId?: string) => {
      if (!lastUndo) return;
      if (plantId && lastUndo.plantId !== plantId) return;

      const targetId = lastUndo.plantId;
      const prevDate = lastUndo.previousLastWateredAt;

      setPlants((prev) =>
        prev.map((p) =>
          p.id === targetId ? { ...p, lastWateredAt: prevDate } : p
        )
      );
      setJustWateredId((active) => (active === targetId ? null : active));
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
      setLastUndo(null);
    },
    [lastUndo]
  );

  const dismissUndo = useCallback(() => {
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    setLastUndo(null);
  }, []);

  const importPlants = useCallback(
    (incoming: UserPlant[], mode: 'merge' | 'replace'): number => {
      if (mode === 'replace') {
        setPlants(incoming);
        setLastUndo(null);
        return incoming.length;
      }

      const existingIds = new Set(plants.map((p) => p.id));
      const toAdd: UserPlant[] = [];
      for (const item of incoming) {
        if (!existingIds.has(item.id)) {
          existingIds.add(item.id);
          toAdd.push(item);
        }
      }
      if (toAdd.length > 0) {
        setPlants((prev) => [...toAdd, ...prev]);
      }
      return toAdd.length;
    },
    [plants]
  );

  return {
    plants,
    hydrated,
    lastUndo,
    justWateredId,
    addPlant,
    updatePlant,
    deletePlant,
    waterPlant,
    undoWatering,
    dismissUndo,
    importPlants,
  };
}
