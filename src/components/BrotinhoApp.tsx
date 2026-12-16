'use client';

import { useEffect, useState } from 'react';
import { AddPlantModal } from '@/components/AddPlantModal';
import { CalendarView } from '@/components/CalendarView';
import { PlantDetailView } from '@/components/PlantDetailView';
import { PlantShelfView } from '@/components/PlantShelfView';
import { SettingsView } from '@/components/SettingsView';
import {
  PixelCalendar,
  PixelGear,
  PixelLeaf,
  PixelPlus,
  PixelUndo,
} from '@/components/sprites/PixelIcons';
import { PlantSprite } from '@/components/sprites/PlantSprite';
import { usePlants } from '@/hooks/usePlants';
import {
  checkAndNotifyDuePlants,
  loadNotificationSettings,
  registerNotificationWorker,
} from '@/lib/notifications';
import { getTodayDateKey, getWateringStatus } from '@/lib/watering';

type Tab = 'shelf' | 'calendar' | 'settings';

export function BrotinhoApp() {
  const {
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
  } = usePlants();

  const [activeTab, setActiveTab] = useState<Tab>('shelf');
  const [selectedPlantId, setSelectedPlantId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    if (!hydrated) return;
    const settings = loadNotificationSettings();
    if (!settings.enabled) return;

    void registerNotificationWorker();
    void checkAndNotifyDuePlants(plants);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void checkAndNotifyDuePlants(plants);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const intervalId = window.setInterval(() => {
      void checkAndNotifyDuePlants(plants);
    }, 15 * 60 * 1000);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.clearInterval(intervalId);
    };
  }, [hydrated, plants]);

  const selectedPlant = selectedPlantId
    ? plants.find((p) => p.id === selectedPlantId) ?? null
    : null;

  const todayKey = getTodayDateKey();
  const dueCount = plants.filter((p) => {
    const status = getWateringStatus(p, todayKey).status;
    return status === 'overdue' || status === 'due_today';
  }).length;

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col pb-24">
      {/* Cabeçalho aconchegante */}
      <header className="sticky top-0 z-20 border-b-2 border-[#3B312B] bg-[#FBF7EF]/95 px-4 py-3 backdrop-blur-xs">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedPlantId(null);
              setActiveTab('shelf');
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <PlantSprite
              config={{
                type: 'leafy',
                leafColor: 'verde',
                flowerColor: 'nenhuma',
                potColor: 'terracota',
              }}
              size={34}
              animate={false}
            />
            <div>
              <h1 className="font-pixel text-base leading-none text-[#3B312B]">
                Brotinho
              </h1>
              <p className="mt-0.5 text-[11px] font-bold text-[#6F6158]">
                {plants.length === 0
                  ? 'Seu cantinho verde'
                  : plants.length === 1
                  ? '1 plantinha na estante'
                  : `${plants.length} plantinhas na estante`}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="pixel-btn pixel-btn-primary px-3 py-2 text-xs"
          >
            <PixelPlus size={14} />
            <span className="font-pixel text-[11px]">Nova Planta</span>
          </button>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="flex-1 px-4 pt-4">
        {!hydrated ? (
          <div className="pixel-card p-8 text-center">
            <p className="font-pixel text-xs text-[#6F6158]">
              Arrumando os vasinhos...
            </p>
          </div>
        ) : selectedPlant ? (
          <PlantDetailView
            plant={selectedPlant}
            justWatered={justWateredId === selectedPlant.id}
            canUndoThisPlant={lastUndo?.plantId === selectedPlant.id}
            onBack={() => setSelectedPlantId(null)}
            onWater={waterPlant}
            onUndoWater={undoWatering}
            onUpdate={updatePlant}
            onDelete={(id) => {
              deletePlant(id);
              setSelectedPlantId(null);
            }}
          />
        ) : activeTab === 'shelf' ? (
          <PlantShelfView
            plants={plants}
            justWateredId={justWateredId}
            onSelectPlant={(id) => setSelectedPlantId(id)}
            onOpenAdd={() => setShowAddModal(true)}
            onGoToCalendar={() => setActiveTab('calendar')}
          />
        ) : activeTab === 'calendar' ? (
          <CalendarView
            plants={plants}
            justWateredId={justWateredId}
            onWater={waterPlant}
            onSelectPlant={(id) => setSelectedPlantId(id)}
            onOpenAdd={() => setShowAddModal(true)}
          />
        ) : (
          <SettingsView plants={plants} onImport={importPlants} />
        )}
      </main>

      {/* Banner flutuante de desfazer rega */}
      {lastUndo && !selectedPlant && (
        <div className="fixed inset-x-0 bottom-20 z-30 mx-auto max-w-md px-4">
          <div className="pixel-card flex items-center justify-between gap-2 bg-[#E3F2FC] px-3.5 py-2.5">
            <p className="truncate text-xs font-extrabold text-[#28638E]">
              Rega registrada: {lastUndo.plantName}
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => undoWatering()}
                className="pixel-btn px-2.5 py-1 text-xs"
              >
                <PixelUndo size={13} />
                <span>Desfazer</span>
              </button>
              <button
                type="button"
                onClick={dismissUndo}
                className="text-xs font-bold text-[#6F6158]"
                aria-label="Fechar aviso"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Barra inferior fixa */}
      <nav
        aria-label="Navegação principal"
        className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t-2 border-[#3B312B] bg-[#FFFDF9] px-2 py-2"
      >
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedPlantId(null);
              setActiveTab('shelf');
            }}
            className={`flex flex-col items-center justify-center gap-1 rounded-md border-2 py-1.5 transition ${
              activeTab === 'shelf' && !selectedPlant
                ? 'border-[#3B312B] bg-[#E4F2E5] text-[#2F6840] shadow-[2px_2px_0_#3B312B]'
                : 'border-transparent text-[#6F6158] hover:bg-[#FBF7EF]'
            }`}
          >
            <PixelLeaf size={20} />
            <span className="font-pixel text-[10px]">Minhas Plantas</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedPlantId(null);
              setActiveTab('calendar');
            }}
            className={`relative flex flex-col items-center justify-center gap-1 rounded-md border-2 py-1.5 transition ${
              activeTab === 'calendar' && !selectedPlant
                ? 'border-[#3B312B] bg-[#E3F2FC] text-[#28638E] shadow-[2px_2px_0_#3B312B]'
                : 'border-transparent text-[#6F6158] hover:bg-[#FBF7EF]'
            }`}
          >
            <div className="relative">
              <PixelCalendar size={20} />
              {dueCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-sm border border-[#3B312B] bg-[#C96A4B] px-1 text-[10px] font-extrabold text-[#FFFDF9]">
                  {dueCount}
                </span>
              )}
            </div>
            <span className="font-pixel text-[10px]">Calendário</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedPlantId(null);
              setActiveTab('settings');
            }}
            className={`flex flex-col items-center justify-center gap-1 rounded-md border-2 py-1.5 transition ${
              activeTab === 'settings' && !selectedPlant
                ? 'border-[#3B312B] bg-[#F3EBDC] text-[#3B312B] shadow-[2px_2px_0_#3B312B]'
                : 'border-transparent text-[#6F6158] hover:bg-[#FBF7EF]'
            }`}
          >
            <PixelGear size={20} />
            <span className="font-pixel text-[10px]">Ajustes</span>
          </button>
        </div>
      </nav>

      {showAddModal && (
        <AddPlantModal
          onClose={() => setShowAddModal(false)}
          onSave={(draft) => {
            const created = addPlant(draft);
            setShowAddModal(false);
            setSelectedPlantId(created.id);
            setActiveTab('shelf');
          }}
        />
      )}
    </div>
  );
}
