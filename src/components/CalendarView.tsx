'use client';

import { useMemo, useState } from 'react';
import { PlantSprite } from '@/components/sprites/PlantSprite';
import { PixelCheck, PixelDrop } from '@/components/sprites/PixelIcons';
import {
  formatDateKey,
  formatDatePtBr,
  formatMonthYearPtBr,
  getPlantWateringDatesInMonth,
  getTodayDateKey,
  getWateringStatus,
} from '@/lib/watering';
import type { UserPlant } from '@/types/plant';

interface CalendarViewProps {
  plants: UserPlant[];
  justWateredId: string | null;
  onWater: (id: string) => void;
  onSelectPlant: (id: string) => void;
  onOpenAdd: () => void;
}

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function CalendarView({
  plants,
  justWateredId,
  onWater,
  onSelectPlant,
  onOpenAdd,
}: CalendarViewProps) {
  const todayKey = getTodayDateKey();
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [selectedDay, setSelectedDay] = useState(todayKey);

  const dueTodayPlants = useMemo(() => {
    return plants
      .map((plant) => ({
        plant,
        status: getWateringStatus(plant, todayKey),
      }))
      .filter(
        ({ status }) =>
          status.status === 'overdue' || status.status === 'due_today'
      )
      .sort((a, b) => a.status.daysUntil - b.status.daysUntil);
  }, [plants, todayKey]);

  const monthScheduleMap = useMemo(() => {
    const map = new Map<string, UserPlant[]>();
    for (const plant of plants) {
      const dates = getPlantWateringDatesInMonth(
        plant,
        viewYear,
        viewMonth,
        todayKey
      );
      for (const dateKey of dates) {
        const list = map.get(dateKey) ?? [];
        list.push(plant);
        map.set(dateKey, list);
      }
    }
    return map;
  }, [plants, viewYear, viewMonth, todayKey]);

  const calendarCells = useMemo(() => {
    const firstDayWeekday = new Date(viewYear, viewMonth, 1, 12, 0, 0).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0, 12, 0, 0).getDate();
    const cells: Array<{ dateKey: string; dayNumber: number } | null> = [];

    for (let i = 0; i < firstDayWeekday; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= totalDays; day += 1) {
      const key = formatDateKey(new Date(viewYear, viewMonth, day, 12, 0, 0));
      cells.push({ dateKey: key, dayNumber: day });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    const current = new Date();
    setViewYear(current.getFullYear());
    setViewMonth(current.getMonth());
    setSelectedDay(getTodayDateKey());
  };

  const selectedDayPlants = monthScheduleMap.get(selectedDay) ?? [];

  if (plants.length === 0) {
    return (
      <div className="pixel-card px-6 py-10 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-md border-2 border-[#3B312B] bg-[#E3F2FC]">
          <PixelDrop size={28} />
        </div>
        <h2 className="font-pixel text-base text-[#3B312B]">
          Calendário de regas
        </h2>
        <p className="mt-2 text-sm text-[#6F6158]">
          Adicione suas plantinhas primeiro para ver aqui os dias certinhos de
          regar cada uma!
        </p>
        <button
          type="button"
          onClick={onOpenAdd}
          className="pixel-btn pixel-btn-primary mt-5 px-4 py-2.5 text-sm"
        >
          <span className="font-pixel text-xs">+ Nova Planta</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Para regar hoje */}
      <section className="pixel-card p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <PixelDrop size={20} />
            <h2 className="font-pixel text-sm text-[#3B312B]">
              Para regar hoje
            </h2>
          </div>
          {dueTodayPlants.length > 0 && (
            <span className="rounded-sm border border-[#3B312B] bg-[#E3F2FC] px-2 py-0.5 text-xs font-extrabold text-[#28638E]">
              {dueTodayPlants.length}
            </span>
          )}
        </div>

        {dueTodayPlants.length === 0 ? (
          <div className="flex items-center gap-3 rounded-md border-2 border-[#4F8A5B]/40 bg-[#E4F2E5] px-3.5 py-3">
            <PixelCheck size={20} className="shrink-0 text-[#2F6840]" />
            <p className="text-sm font-bold text-[#2F6840]">
              Tudo em dia por aqui! Nenhuma plantinha com sede hoje.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {dueTodayPlants.map(({ plant, status }) => (
              <div
                key={plant.id}
                className="flex items-center justify-between gap-2.5 rounded-md border-2 border-[#3B312B]/70 bg-[#FBF7EF] p-2.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectPlant(plant.id)}
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                >
                  <PlantSprite
                    config={plant.sprite}
                    size={46}
                    mood={justWateredId === plant.id ? 'watered' : 'thirsty'}
                    animate={false}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-[#3B312B]">
                      {plant.nickname || plant.commonName}
                    </p>
                    <p
                      className={`text-xs font-bold ${
                        status.status === 'overdue'
                          ? 'text-[#B44626]'
                          : 'text-[#28638E]'
                      }`}
                    >
                      {status.label}
                      {plant.location ? ` • ${plant.location}` : ''}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onWater(plant.id)}
                  className="pixel-btn pixel-btn-water shrink-0 px-3 py-2 text-xs"
                >
                  <PixelDrop size={14} />
                  <span className="font-pixel text-xs">Reguei!</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Calendário mensal */}
      <section className="pixel-card p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={goPrevMonth}
            className="pixel-btn h-9 w-9 text-sm"
            aria-label="Mês anterior"
          >
            ‹
          </button>

          <div className="flex items-center gap-2">
            <h2 className="font-pixel text-sm text-[#3B312B]">
              {formatMonthYearPtBr(viewYear, viewMonth)}
            </h2>
            {(viewYear !== now.getFullYear() || viewMonth !== now.getMonth()) && (
              <button
                type="button"
                onClick={goToday}
                className="rounded-sm border border-[#3B312B] bg-[#F3EBDC] px-2 py-0.5 text-[11px] font-extrabold text-[#3B312B]"
              >
                Hoje
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={goNextMonth}
            className="pixel-btn h-9 w-9 text-sm"
            aria-label="Próximo mês"
          >
            ›
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="py-1 text-[11px] font-extrabold uppercase text-[#6F6158]"
            >
              {day}
            </div>
          ))}

          {calendarCells.map((cell, idx) => {
            if (!cell) {
              return <div key={`empty-${idx}`} className="h-12" />;
            }

            const dueList = monthScheduleMap.get(cell.dateKey) ?? [];
            const isToday = cell.dateKey === todayKey;
            const isSelected = cell.dateKey === selectedDay;

            return (
              <button
                key={cell.dateKey}
                type="button"
                onClick={() => setSelectedDay(cell.dateKey)}
                className={`relative flex h-12 flex-col items-center justify-between rounded-md border-2 p-1 transition ${
                  isSelected
                    ? 'border-[#3B312B] bg-[#E4F2E5] shadow-[2px_2px_0_#3B312B]'
                    : isToday
                    ? 'border-[#4B9CD3] bg-[#E3F2FC]'
                    : 'border-[#3B312B]/15 bg-[#FFFDF9] hover:border-[#3B312B]/50'
                }`}
              >
                <span
                  className={`text-xs font-extrabold leading-none ${
                    isToday ? 'text-[#28638E]' : 'text-[#3B312B]'
                  }`}
                >
                  {cell.dayNumber}
                </span>

                {dueList.length > 0 ? (
                  <div className="flex items-center gap-0.5">
                    <PixelDrop size={12} />
                    {dueList.length > 1 && (
                      <span className="text-[10px] font-extrabold text-[#28638E]">
                        {dueList.length}
                      </span>
                    )}
                  </div>
                ) : (
                  <span className="h-3" />
                )}
              </button>
            );
          })}
        </div>

        {/* Lista do dia selecionado */}
        <div className="mt-4 border-t-2 border-[#3B312B]/15 pt-3">
          <p className="font-pixel mb-2 text-xs text-[#6F6158]">
            Dia selecionado: {formatDatePtBr(selectedDay, todayKey)}
          </p>

          {selectedDayPlants.length === 0 ? (
            <p className="text-sm text-[#6F6158]">
              Nenhuma rega prevista para este dia.
            </p>
          ) : (
            <div className="space-y-2">
              {selectedDayPlants.map((plant) => (
                <button
                  key={plant.id}
                  type="button"
                  onClick={() => onSelectPlant(plant.id)}
                  className="flex w-full items-center justify-between gap-2 rounded-md border-2 border-[#3B312B]/25 bg-[#FBF7EF] px-3 py-2 text-left hover:border-[#3B312B]"
                >
                  <div className="flex items-center gap-2.5">
                    <PlantSprite
                      config={plant.sprite}
                      size={36}
                      animate={false}
                    />
                    <div>
                      <p className="text-sm font-extrabold text-[#3B312B]">
                        {plant.nickname || plant.commonName}
                      </p>
                      <p className="text-xs text-[#6F6158]">
                        {plant.wateringIntervalDays === 1
                          ? 'Regar todo dia'
                          : `A cada ${plant.wateringIntervalDays} dias`}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-[#4F8A5B]">
                    Abrir →
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
