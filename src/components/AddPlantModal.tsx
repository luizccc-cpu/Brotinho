'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SpriteCustomizer } from '@/components/SpriteCustomizer';
import { PlantSprite } from '@/components/sprites/PlantSprite';
import {
  PixelBook,
  PixelCamera,
  PixelCheck,
  PixelDrop,
  PixelImage,
} from '@/components/sprites/PixelIcons';
import { BRAZILIAN_PLANTS } from '@/data/brazilianPlants';
import { normalizeText } from '@/lib/storage';
import { addDays, getTodayDateKey } from '@/lib/watering';
import type {
  IdentifyResponse,
  PlantCare,
  PlantSymptom,
  PlantTemplate,
  SpriteConfig,
  UserPlant,
} from '@/types/plant';

interface AddPlantModalProps {
  onClose: () => void;
  onSave: (draft: Omit<UserPlant, 'id' | 'createdAt'>) => void;
}

interface DraftPlant {
  commonName: string;
  scientificName: string;
  description: string;
  wateringIntervalDays: number;
  care: PlantCare;
  symptoms: PlantSymptom[];
  sprite: SpriteConfig;
  source: 'camera' | 'catalog';
}

type WaterOption = 'today' | 'yesterday' | 'three_days' | 'due_now';

async function compressImageToBase64(
  file: File
): Promise<{ base64: string; mimeType: string }> {
  const imageUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      const timer = setTimeout(() => {
        reject(new Error('Tempo limite ao ler imagem'));
      }, 10000);
      el.onload = () => {
        clearTimeout(timer);
        resolve(el);
      };
      el.onerror = () => {
        clearTimeout(timer);
        reject(new Error('Falha ao abrir imagem'));
      };
      el.src = imageUrl;
    });

    const maxSide = 640;
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Não foi possível preparar a imagem');
    }
    ctx.drawImage(img, 0, 0, width, height);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
    const base64 = dataUrl.split(',')[1] ?? '';
    return { base64, mimeType: 'image/jpeg' };
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

export function AddPlantModal({ onClose, onSave }: AddPlantModalProps) {
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const [catalogSearch, setCatalogSearch] = useState('');
  const [identifying, setIdentifying] = useState(false);
  const [photoMessage, setPhotoMessage] = useState<string | null>(null);
  const [draft, setDraft] = useState<DraftPlant | null>(null);

  const [nickname, setNickname] = useState('');
  const [location, setLocation] = useState('');
  const [waterOption, setWaterOption] = useState<WaterOption>('today');
  const [showSpriteEdit, setShowSpriteEdit] = useState(false);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort('unmount');
    };
  }, []);

  const filteredCatalog = useMemo(() => {
    const q = normalizeText(catalogSearch);
    if (!q) return BRAZILIAN_PLANTS;
    return BRAZILIAN_PLANTS.filter((item) => {
      const hay = normalizeText(
        `${item.commonName} ${item.scientificName} ${item.aliases.join(' ')}`
      );
      return hay.includes(q);
    });
  }, [catalogSearch]);

  const handleSelectCatalog = (template: PlantTemplate) => {
    setPhotoMessage(null);
    setDraft({
      commonName: template.commonName,
      scientificName: template.scientificName,
      description: template.description,
      wateringIntervalDays: template.wateringIntervalDays,
      care: template.care,
      symptoms: template.symptoms,
      sprite: { ...template.sprite },
      source: 'catalog',
    });
    setNickname('');
    setLocation('');
    setWaterOption('today');
    setShowSpriteEdit(false);
  };

  const handleCancelIdentify = () => {
    abortControllerRef.current?.abort('manual');
    abortControllerRef.current = null;
    setIdentifying(false);
  };

  const handlePhotoChosen = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    abortControllerRef.current?.abort('manual');
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = setTimeout(() => {
      controller.abort('timeout');
    }, 25000);

    setPhotoMessage(null);
    setIdentifying(true);

    try {
      const { base64, mimeType } = await compressImageToBase64(file);
      const res = await fetch('/api/identify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64, mimeType }),
        signal: controller.signal,
      });

      const data = (await res.json().catch(() => null)) as
        | (IdentifyResponse & { message?: string; error?: string })
        | null;

      if (!res.ok || !data) {
        setPhotoMessage(
          data?.message ||
            'Não conseguimos identificar pela foto agora. Escolha sua plantinha no catálogo pronto abaixo!'
        );
        return;
      }

      if (!data.isPlant) {
        setPhotoMessage(
          data.notPlantReason ||
            'Não parece ser uma plantinha nessa foto. Tente tirar outra bem pertinho das folhas!'
        );
        return;
      }

      setDraft({
        commonName: data.commonName,
        scientificName: data.scientificName,
        description: data.description,
        wateringIntervalDays: data.wateringIntervalDays,
        care: data.care,
        symptoms: data.symptoms,
        sprite: data.sprite,
        source: 'camera',
      });
      setNickname('');
      setLocation('');
      setWaterOption('today');
      setShowSpriteEdit(false);
    } catch {
      const reason = controller.signal.reason;
      if (reason === 'manual' || reason === 'unmount') {
        return;
      }
      if (reason === 'timeout') {
        setPhotoMessage(
          'A análise demorou demais para responder. Tente outra foto ou escolha sua planta no catálogo pronto abaixo!'
        );
      } else {
        setPhotoMessage(
          'Sem conexão para enviar a foto agora. Você pode escolher sua planta no catálogo pronto abaixo!'
        );
      }
    } finally {
      clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      setIdentifying(false);
    }
  };

  const handleConfirmSave = () => {
    if (!draft) return;
    const todayKey = getTodayDateKey();

    let lastWateredAt = todayKey;
    if (waterOption === 'yesterday') {
      lastWateredAt = addDays(todayKey, -1);
    } else if (waterOption === 'three_days') {
      lastWateredAt = addDays(todayKey, -3);
    } else if (waterOption === 'due_now') {
      lastWateredAt = addDays(todayKey, -draft.wateringIntervalDays);
    }

    onSave({
      commonName: draft.commonName,
      scientificName: draft.scientificName,
      nickname: nickname.trim() || undefined,
      location: location.trim() || undefined,
      description: draft.description,
      wateringIntervalDays: draft.wateringIntervalDays,
      lastWateredAt,
      care: draft.care,
      symptoms: draft.symptoms,
      sprite: draft.sprite,
      source: draft.source,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#3B312B]/55 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Adicionar nova planta"
    >
      <div className="pixel-card flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-b-none sm:rounded-md">
        {/* Cabeçalho do modal */}
        <div className="flex items-center justify-between border-b-2 border-[#3B312B] bg-[#F3EBDC] px-4 py-3">
          <h2 className="font-pixel text-sm text-[#3B312B]">
            {draft ? 'Quase pronto!' : 'Nova Plantinha'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn px-2.5 py-1 text-xs"
          >
            Fechar
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {!draft ? (
            <div className="space-y-4">
              {/* Identificação por foto */}
              <div className="rounded-md border-2 border-[#3B312B] bg-[#E4F2E5] p-3.5 text-center">
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handlePhotoChosen}
                  className="hidden"
                />
                <input
                  ref={galleryInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChosen}
                  className="hidden"
                />

                {identifying ? (
                  <div className="py-4">
                    <PlantSprite
                      config={{
                        type: 'leafy',
                        leafColor: 'verde',
                        flowerColor: 'nenhuma',
                        potColor: 'terracota',
                      }}
                      size={72}
                      mood="watered"
                    />
                    <p className="font-pixel mt-2 text-xs text-[#2F6840]">
                      Olhando sua plantinha...
                    </p>
                    <p className="mt-1 text-xs text-[#3B312B]/80">
                      Só um segundinho!
                    </p>
                    <button
                      type="button"
                      onClick={handleCancelIdentify}
                      className="pixel-btn mt-3 px-3 py-1.5 text-xs"
                    >
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => cameraInputRef.current?.click()}
                      className="pixel-btn pixel-btn-primary w-full py-3.5 text-base"
                    >
                      <PixelCamera size={20} />
                      <span className="font-pixel text-xs sm:text-sm">
                        Tirar foto agora
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => galleryInputRef.current?.click()}
                      className="pixel-btn w-full py-3 text-sm"
                    >
                      <PixelImage size={18} />
                      <span className="font-pixel text-xs">
                        Escolher da galeria
                      </span>
                    </button>

                    <p className="pt-0.5 text-xs font-semibold text-[#2F6840]">
                      A foto é usada só para reconhecer a planta e gerar seu
                      bonequinho 8-bit.
                    </p>
                  </div>
                )}

                {photoMessage && (
                  <div className="mt-3 rounded-md border-2 border-[#C96A4B] bg-[#FFFDF9] p-2.5 text-left text-xs font-bold text-[#9E4125]">
                    {photoMessage}
                  </div>
                )}
              </div>

              {/* Catálogo pronto */}
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <PixelBook size={18} className="text-[#4F8A5B]" />
                  <h3 className="font-pixel text-xs text-[#3B312B]">
                    Ou escolher no catálogo pronto
                  </h3>
                </div>

                <input
                  type="search"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder="Digite o nome (ex: Jiboia, Espada, Cacto...)"
                  className="pixel-input mb-3"
                />

                {filteredCatalog.length === 0 ? (
                  <p className="py-6 text-center text-sm text-[#6F6158]">
                    Nenhuma planta com esse nome no catálogo pronto. Tente outro
                    nome ou tire uma foto acima!
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {filteredCatalog.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectCatalog(item)}
                        className="flex items-center gap-2 rounded-md border-2 border-[#3B312B]/25 bg-[#FFFDF9] p-2 text-left transition hover:border-[#3B312B] hover:bg-[#FBF7EF]"
                      >
                        <PlantSprite
                          config={item.sprite}
                          size={40}
                          animate={false}
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-extrabold text-[#3B312B]">
                            {item.commonName}
                          </p>
                          <p className="text-[11px] text-[#6F6158]">
                            Regar ~{item.wateringIntervalDays}d
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Passo 2: Revisar e Salvar */
            <div className="space-y-4">
              <div className="flex flex-col items-center rounded-md border-2 border-[#3B312B]/30 bg-[#FBF7EF] p-4 text-center">
                <PlantSprite config={draft.sprite} size={96} mood="happy" />
                <h3 className="font-pixel mt-2 text-base text-[#3B312B]">
                  {draft.commonName}
                </h3>
                {draft.scientificName && (
                  <p className="text-xs italic text-[#6F6158]">
                    {draft.scientificName}
                  </p>
                )}
                <p className="mt-2 text-xs leading-relaxed text-[#3B312B]">
                  {draft.description}
                </p>

                <button
                  type="button"
                  onClick={() => setShowSpriteEdit((s) => !s)}
                  className="mt-2.5 text-xs font-extrabold text-[#4F8A5B] underline underline-offset-2"
                >
                  {showSpriteEdit
                    ? 'Fechar personalização'
                    : 'Trocar sprite ou cor do vasinho'}
                </button>
              </div>

              {showSpriteEdit && (
                <div className="rounded-md border-2 border-[#3B312B]/30 bg-[#FBF7EF] p-3">
                  <SpriteCustomizer
                    value={draft.sprite}
                    onChange={(nextSprite) =>
                      setDraft({ ...draft, sprite: nextSprite })
                    }
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#3B312B]">
                  Apelido (opcional)
                </label>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder={`Ex: ${draft.commonName} da Sala`}
                  className="pixel-input"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold text-[#3B312B]">
                  Onde ela fica (opcional)
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ex: Varanda, Cozinha, Janela..."
                  className="pixel-input"
                />
              </div>

              <div>
                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-[#3B312B]">
                  <PixelDrop size={14} />
                  <span>Última vez que foi regada:</span>
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'today', label: 'Hoje' },
                      { id: 'yesterday', label: 'Ontem' },
                      { id: 'three_days', label: 'Há 3 dias' },
                      { id: 'due_now', label: 'Precisa regar hoje' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setWaterOption(opt.id)}
                      className={`rounded-md border-2 px-3 py-2 text-xs font-extrabold transition ${
                        waterOption === opt.id
                          ? 'border-[#3B312B] bg-[#E3F2FC] text-[#28638E] shadow-[2px_2px_0_#3B312B]'
                          : 'border-[#3B312B]/25 bg-[#FFFDF9] text-[#3B312B]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDraft(null)}
                  className="pixel-btn px-3 py-3 text-xs"
                >
                  ← Escolher outra
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSave}
                  className="pixel-btn pixel-btn-primary flex-1 py-3 text-sm"
                >
                  <PixelCheck size={16} />
                  <span className="font-pixel text-xs">Salvar na estante</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
