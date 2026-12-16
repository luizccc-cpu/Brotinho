'use client';

import { useState } from 'react';
import { SpriteCustomizer } from '@/components/SpriteCustomizer';
import { PlantSprite } from '@/components/sprites/PlantSprite';
import {
  PixelAlert,
  PixelCheck,
  PixelDrop,
  PixelEdit,
  PixelMist,
  PixelPaw,
  PixelSun,
  PixelTrash,
  PixelUndo,
} from '@/components/sprites/PixelIcons';
import {
  formatDatePtBr,
  getSafeInterval,
  getTodayDateKey,
  getWateringStatus,
} from '@/lib/watering';
import type { UserPlant } from '@/types/plant';

interface PlantDetailViewProps {
  plant: UserPlant;
  justWatered: boolean;
  canUndoThisPlant: boolean;
  onBack: () => void;
  onWater: (id: string) => void;
  onUndoWater: (id: string) => void;
  onUpdate: (id: string, patch: Partial<UserPlant>) => void;
  onDelete: (id: string) => void;
}

export function PlantDetailView({
  plant,
  justWatered,
  canUndoThisPlant,
  onBack,
  onWater,
  onUndoWater,
  onUpdate,
  onDelete,
}: PlantDetailViewProps) {
  const [editingInfo, setEditingInfo] = useState(false);
  const [nickname, setNickname] = useState(plant.nickname ?? '');
  const [location, setLocation] = useState(plant.location ?? '');
  const [customizingSprite, setCustomizingSprite] = useState(false);
  const [openSymptomIdx, setOpenSymptomIdx] = useState<number | null>(0);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [notes, setNotes] = useState(plant.notes ?? '');

  const todayKey = getTodayDateKey();
  const watering = getWateringStatus(plant, todayKey);
  const isThirsty =
    watering.status === 'overdue' || watering.status === 'due_today';
  const mood = justWatered ? 'watered' : isThirsty ? 'thirsty' : 'happy';

  const handleSaveIdentity = () => {
    onUpdate(plant.id, {
      nickname: nickname.trim() || undefined,
      location: location.trim() || undefined,
    });
    setEditingInfo(false);
  };

  const handleIntervalChange = (delta: number) => {
    const next = getSafeInterval(plant.wateringIntervalDays + delta);
    onUpdate(plant.id, { wateringIntervalDays: next });
  };

  return (
    <div className="space-y-4 pb-6">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="pixel-btn px-3 py-2 text-sm"
        >
          <span>← Voltar</span>
        </button>

        {!confirmDelete ? (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="pixel-btn px-3 py-2 text-xs text-[#9E4125]"
            aria-label="Excluir planta"
          >
            <PixelTrash size={15} />
            <span>Remover</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onDelete(plant.id)}
              className="pixel-btn pixel-btn-terracotta px-3 py-2 text-xs"
            >
              Confirmar exclusão
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="pixel-btn px-2.5 py-2 text-xs"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>

      {/* Cartão Principal */}
      <section className="pixel-card p-4">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-32 w-32 items-center justify-center rounded-md border-2 border-[#3B312B] bg-[#FBF7EF]">
            <PlantSprite config={plant.sprite} size={108} mood={mood} />
          </div>

          <button
            type="button"
            onClick={() => setCustomizingSprite((prev) => !prev)}
            className="mt-2.5 text-xs font-extrabold text-[#4F8A5B] underline underline-offset-2"
          >
            {customizingSprite ? 'Fechar edição do vasinho' : 'Personalizar vasinho e sprite'}
          </button>

          {customizingSprite && (
            <div className="mt-3 w-full rounded-md border-2 border-[#3B312B]/30 bg-[#FBF7EF] p-3 text-left">
              <SpriteCustomizer
                value={plant.sprite}
                onChange={(nextSprite) =>
                  onUpdate(plant.id, { sprite: nextSprite })
                }
              />
            </div>
          )}

          <div className="mt-3 w-full">
            <h2 className="font-pixel text-xl text-[#3B312B]">
              {plant.nickname || plant.commonName}
            </h2>
            {plant.nickname && (
              <p className="mt-0.5 text-sm font-bold text-[#4F8A5B]">
                {plant.commonName}
              </p>
            )}
            {plant.scientificName && (
              <p className="text-xs italic text-[#6F6158]">
                {plant.scientificName}
              </p>
            )}
            {plant.location && !editingInfo && (
              <p className="mt-1 inline-block rounded-sm border border-[#3B312B]/25 bg-[#F3EBDC] px-2.5 py-0.5 text-xs font-bold text-[#3B312B]">
                Cantinho: {plant.location}
              </p>
            )}
          </div>

          {!editingInfo ? (
            <button
              type="button"
              onClick={() => setEditingInfo(true)}
              className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#6F6158] hover:text-[#3B312B]"
            >
              <PixelEdit size={13} />
              <span>Editar apelido ou cantinho</span>
            </button>
          ) : (
            <div className="mt-3 w-full space-y-2 rounded-md border-2 border-[#3B312B]/30 bg-[#FBF7EF] p-3 text-left">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#3B312B]">
                  Apelido carinhoso (opcional)
                </label>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder={`Ex: ${plant.commonName} da Vó`}
                  className="pixel-input"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#3B312B]">
                  Onde ela fica (opcional)
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ex: Janela da sala, Varanda..."
                  className="pixel-input"
                />
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleSaveIdentity}
                  className="pixel-btn pixel-btn-primary flex-1 py-2 text-sm"
                >
                  Salvar
                </button>
                <button
                  type="button"
                  onClick={() => setEditingInfo(false)}
                  className="pixel-btn px-3 py-2 text-sm"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bloco de Rega */}
        <div className="mt-4 rounded-md border-2 border-[#3B312B] bg-[#FBF7EF] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-[#6F6158]">
                Última rega:{' '}
                <span className="text-[#3B312B]">
                  {formatDatePtBr(plant.lastWateredAt, todayKey)}
                </span>
              </p>
              <p className="text-sm font-extrabold text-[#3B312B]">
                Próxima rega:{' '}
                <span
                  className={
                    watering.status === 'overdue'
                      ? 'text-[#B44626]'
                      : watering.status === 'due_today'
                      ? 'text-[#28638E]'
                      : 'text-[#3A7548]'
                  }
                >
                  {formatDatePtBr(watering.nextDateKey, todayKey)} (
                  {watering.label})
                </span>
              </p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onWater(plant.id)}
              className="pixel-btn pixel-btn-water flex-1 py-3 text-base"
            >
              {justWatered ? <PixelCheck size={18} /> : <PixelDrop size={18} />}
              <span className="font-pixel text-sm">
                {justWatered ? 'Regada hoje!' : 'Reguei hoje!'}
              </span>
            </button>

            {canUndoThisPlant && (
              <button
                type="button"
                onClick={() => onUndoWater(plant.id)}
                className="pixel-btn px-3 py-3 text-xs"
              >
                <PixelUndo size={15} />
                <span>Desfazer</span>
              </button>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-[#3B312B]/15 pt-3">
            <span className="text-xs font-bold text-[#6F6158]">
              Frequência de rega:
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleIntervalChange(-1)}
                className="pixel-btn h-8 w-8 text-base"
                aria-label="Diminuir dias entre regas"
              >
                -
              </button>
              <span className="min-w-[82px] text-center text-sm font-extrabold text-[#3B312B]">
                {plant.wateringIntervalDays === 1
                  ? 'Todo dia'
                  : `A cada ${plant.wateringIntervalDays} dias`}
              </span>
              <button
                type="button"
                onClick={() => handleIntervalChange(1)}
                className="pixel-btn h-8 w-8 text-base"
                aria-label="Aumentar dias entre regas"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Resumo de Cuidados 2x2 */}
      <section className="grid grid-cols-2 gap-3">
        <div className="pixel-card-soft p-3">
          <div className="mb-1 flex items-center gap-1.5">
            <PixelSun size={18} />
            <span className="font-pixel text-xs text-[#3B312B]">Luz</span>
          </div>
          <p className="text-sm leading-snug text-[#3B312B]">
            {plant.care.light}
          </p>
        </div>

        <div className="pixel-card-soft p-3">
          <div className="mb-1 flex items-center gap-1.5">
            <PixelDrop size={18} />
            <span className="font-pixel text-xs text-[#3B312B]">Água</span>
          </div>
          <p className="text-sm leading-snug text-[#3B312B]">
            {plant.care.waterSummary}
          </p>
        </div>

        <div className="pixel-card-soft p-3">
          <div className="mb-1 flex items-center gap-1.5">
            <PixelMist size={18} />
            <span className="font-pixel text-xs text-[#3B312B]">Umidade</span>
          </div>
          <p className="text-sm leading-snug text-[#3B312B]">
            {plant.care.humidity}
          </p>
        </div>

        <div
          className={`pixel-card-soft p-3 ${
            plant.care.petSafe ? 'bg-[#E4F2E5]' : 'bg-[#FDF1DA]'
          }`}
        >
          <div className="mb-1 flex items-center gap-1.5">
            <PixelPaw size={18} safe={plant.care.petSafe} />
            <span className="font-pixel text-xs text-[#3B312B]">
              {plant.care.petSafe ? 'Segura p/ pets' : 'Atenção c/ pets'}
            </span>
          </div>
          <p className="text-sm leading-snug text-[#3B312B]">
            {plant.care.petNote}
          </p>
        </div>
      </section>

      {/* Sobre ela */}
      <section className="pixel-card p-4">
        <h3 className="font-pixel mb-1.5 text-sm text-[#3B312B]">Sobre ela</h3>
        <p className="text-sm leading-relaxed text-[#3B312B]">
          {plant.description}
        </p>
      </section>

      {/* Sinais de alerta */}
      <section className="pixel-card p-4">
        <div className="mb-3 flex items-center gap-2">
          <PixelAlert size={20} />
          <h3 className="font-pixel text-sm text-[#3B312B]">
            Sinais de alerta — O que fazer?
          </h3>
        </div>

        {plant.symptoms.length === 0 ? (
          <p className="text-sm text-[#6F6158]">
            Observe sempre se a terra está seca antes de regar e se as folhas
            têm boa claridade.
          </p>
        ) : (
          <div className="space-y-2.5">
            {plant.symptoms.map((symptom, idx) => {
              const isOpen = openSymptomIdx === idx;
              return (
                <div
                  key={`${symptom.sign}-${idx}`}
                  className="rounded-md border-2 border-[#3B312B]/70 bg-[#FBF7EF] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSymptomIdx(isOpen ? null : idx)
                    }
                    className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left font-extrabold text-sm text-[#3B312B] hover:bg-[#F3EBDC]"
                  >
                    <span>{symptom.sign}</span>
                    <span className="font-pixel text-xs text-[#6F6158]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="space-y-1.5 border-t border-[#3B312B]/20 bg-[#FFFDF9] px-3 py-2.5 text-sm">
                      <p className="text-[#6F6158]">
                        <strong className="text-[#3B312B]">Por que acontece: </strong>
                        {symptom.likelyCause}
                      </p>
                      <p className="text-[#2F6840]">
                        <strong className="text-[#3B312B]">O que fazer: </strong>
                        {symptom.action}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Anotações pessoais */}
      <section className="pixel-card p-4">
        <label
          htmlFor="plant-notes"
          className="font-pixel mb-2 block text-sm text-[#3B312B]"
        >
          Minhas anotações
        </label>
        <textarea
          id="plant-notes"
          rows={3}
          value={notes}
          onChange={(e) => {
            const value = e.target.value;
            setNotes(value);
            onUpdate(plant.id, { notes: value || undefined });
          }}
          placeholder="Ex: Troquei de vaso em março, adubo todo dia 1..."
          className="pixel-input resize-none"
        />
      </section>
    </div>
  );
}
