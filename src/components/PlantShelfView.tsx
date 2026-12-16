'use client';

import { useState } from 'react';
import { PlantSprite } from '@/components/sprites/PlantSprite';
import { PixelDrop, PixelPlus } from '@/components/sprites/PixelIcons';
import { normalizeText } from '@/lib/storage';
import { getTodayDateKey, getWateringStatus } from '@/lib/watering';
import type { UserPlant } from '@/types/plant';

interface PlantShelfViewProps {
  plants: UserPlant[];
  justWateredId: string | null;
  onSelectPlant: (id: string) => void;
  onOpenAdd: () => void;
  onGoToCalendar: () => void;
}

export function PlantShelfView({
  plants,
  justWateredId,
  onSelectPlant,
  onOpenAdd,
  onGoToCalendar,
}: PlantShelfViewProps) {
  const [search, setSearch] = useState('');
  const todayKey = getTodayDateKey();

  const dueCount = plants.filter((p) => {
    const status = getWateringStatus(p, todayKey).status;
    return status === 'overdue' || status === 'due_today';
  }).length;

  const query = normalizeText(search);
  const filteredPlants = query
    ? plants.filter((p) => {
        const haystack = normalizeText(
          `${p.nickname ?? ''} ${p.commonName} ${p.location ?? ''}`
        );
        return haystack.includes(query);
      })
    : plants;

  if (plants.length === 0) {
    return (
      <div className="pixel-card flex flex-col items-center px-6 py-10 text-center">
        <PlantSprite
          config={{
            type: 'leafy',
            leafColor: 'verde',
            flowerColor: 'nenhuma',
            potColor: 'terracota',
          }}
          size={112}
        />
        <h2 className="font-pixel mt-4 text-lg text-[#3B312B]">
          Sua estante está vazia
        </h2>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6F6158]">
          Tire uma foto da sua plantinha ou escolha no catálogo pronto para
          guardar os cuidados e lembrar dos dias de regar.
        </p>
        <button
          type="button"
          onClick={onOpenAdd}
          className="pixel-btn pixel-btn-primary mt-6 px-5 py-3 text-base"
        >
          <PixelPlus size={18} />
          <span className="font-pixel text-sm">Adicionar minha 1ª planta</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {dueCount > 0 && (
        <button
          type="button"
          onClick={onGoToCalendar}
          className="pixel-card flex w-full items-center justify-between gap-3 bg-[#E3F2FC] px-4 py-3 text-left transition hover:bg-[#D5ECFA]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-[#3B312B] bg-[#FFFDF9]">
              <PixelDrop size={22} />
            </div>
            <div>
              <p className="font-pixel text-xs text-[#2B648E]">
                {dueCount === 1
                  ? '1 plantinha com sede hoje'
                  : `${dueCount} plantinhas com sede hoje`}
              </p>
              <p className="text-xs font-semibold text-[#3B312B]/80">
                Toque aqui para regar rapidinho
              </p>
            </div>
          </div>
          <span className="font-pixel text-xs text-[#2B648E]">Ver →</span>
        </button>
      )}

      {plants.length >= 6 && (
        <div>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar planta por nome ou cantinho..."
            className="pixel-input"
            aria-label="Buscar planta"
          />
        </div>
      )}

      {filteredPlants.length === 0 ? (
        <div className="pixel-card px-4 py-8 text-center">
          <p className="text-sm font-semibold text-[#6F6158]">
            Nenhuma plantinha encontrada com &ldquo;{search}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5">
          {filteredPlants.map((plant) => {
            const watering = getWateringStatus(plant, todayKey);
            const isThirsty =
              watering.status === 'overdue' || watering.status === 'due_today';
            const mood =
              justWateredId === plant.id
                ? 'watered'
                : isThirsty
                ? 'thirsty'
                : 'happy';

            const badgeClasses =
              watering.status === 'overdue'
                ? 'bg-[#FBE9E2] text-[#9E4125] border-[#C96A4B]'
                : watering.status === 'due_today'
                ? 'bg-[#E3F2FC] text-[#28638E] border-[#4B9CD3]'
                : 'bg-[#E4F2E5] text-[#2F6840] border-[#4F8A5B]';

            return (
              <button
                key={plant.id}
                type="button"
                onClick={() => onSelectPlant(plant.id)}
                className="pixel-card group flex flex-col items-center p-3 text-center transition hover:-translate-y-0.5 active:translate-y-0.5"
              >
                <div className="flex h-24 w-full items-center justify-center rounded-md border border-[#3B312B]/15 bg-[#FBF7EF]">
                  <PlantSprite config={plant.sprite} size={78} mood={mood} />
                </div>

                <div className="mt-2.5 w-full">
                  <h3 className="truncate text-sm font-extrabold text-[#3B312B]">
                    {plant.nickname || plant.commonName}
                  </h3>
                  {plant.nickname ? (
                    <p className="truncate text-xs text-[#6F6158]">
                      {plant.commonName}
                    </p>
                  ) : plant.location ? (
                    <p className="truncate text-xs text-[#6F6158]">
                      {plant.location}
                    </p>
                  ) : (
                    <p className="truncate text-xs text-[#6F6158]/80">
                      Toque para ver cuidados
                    </p>
                  )}
                </div>

                <div
                  className={`mt-2.5 inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-[11px] font-extrabold ${badgeClasses}`}
                >
                  {isThirsty && <PixelDrop size={12} />}
                  <span>{watering.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
