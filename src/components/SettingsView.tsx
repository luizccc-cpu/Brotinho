'use client';

import { useEffect, useRef, useState } from 'react';
import {
  PixelBell,
  PixelCamera,
  PixelCheck,
  PixelDownload,
  PixelUpload,
} from '@/components/sprites/PixelIcons';
import {
  REMINDER_HOUR_OPTIONS,
  checkAndNotifyDuePlants,
  getNotificationPermission,
  isNotificationSupported,
  loadNotificationSettings,
  registerNotificationWorker,
  saveNotificationSettings,
  sendTestNotification,
  type NotificationSettings,
} from '@/lib/notifications';
import { downloadBackupFile, parseBackupJson } from '@/lib/storage';
import type { UserPlant } from '@/types/plant';

interface SettingsViewProps {
  plants: UserPlant[];
  onImport: (incoming: UserPlant[], mode: 'merge' | 'replace') => number;
}

export function SettingsView({ plants, onImport }: SettingsViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [aiEnabled, setAiEnabled] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'ok' | 'error';
    text: string;
  } | null>(null);
  const [pendingRestore, setPendingRestore] = useState<UserPlant[] | null>(null);
  const [notifSupported, setNotifSupported] = useState(true);
  const [notifPermission, setNotifPermission] = useState<
    NotificationPermission | 'unsupported'
  >('default');
  const [notifSettings, setNotifSettings] = useState<NotificationSettings>({
    enabled: false,
    reminderHour: 9,
  });
  const [notifMessage, setNotifMessage] = useState<{
    type: 'ok' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    const supported = isNotificationSupported();
    setNotifSupported(supported);
    setNotifPermission(getNotificationPermission());
    setNotifSettings(loadNotificationSettings());
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/status')
      .then((res) => res.json())
      .then((data: { aiEnabled?: boolean }) => {
        if (active) setAiEnabled(Boolean(data?.aiEnabled));
      })
      .catch(() => {
        if (active) setAiEnabled(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleExport = () => {
    downloadBackupFile(plants);
    setFeedback({
      type: 'ok',
      text: `Cópia salva com ${plants.length} ${
        plants.length === 1 ? 'plantinha' : 'plantinhas'
      }! Você pode guardar ou mandar pelo WhatsApp.`,
    });
  };

  const handleChooseBackupFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setFeedback(null);
    const text = await file.text();
    const parsed = parseBackupJson(text);

    if (!parsed.ok) {
      setFeedback({ type: 'error', text: parsed.error });
      return;
    }

    if (parsed.plants.length === 0) {
      setFeedback({
        type: 'error',
        text: 'Essa cópia está vazia (não tem nenhuma planta salva).',
      });
      return;
    }

    if (plants.length === 0) {
      const added = onImport(parsed.plants, 'replace');
      setFeedback({
        type: 'ok',
        text: `Pronto! Restauramos ${added} ${
          added === 1 ? 'plantinha' : 'plantinhas'
        } na sua estante.`,
      });
      return;
    }

    setPendingRestore(parsed.plants);
  };

  const handleConfirmRestore = (mode: 'merge' | 'replace') => {
    if (!pendingRestore) return;
    const count = onImport(pendingRestore, mode);
    setPendingRestore(null);
    setFeedback({
      type: 'ok',
      text:
        mode === 'replace'
          ? `Estante restaurada com ${count} ${
              count === 1 ? 'plantinha' : 'plantinhas'
            }.`
          : count > 0
          ? `Adicionamos ${count} ${
              count === 1 ? 'plantinha nova' : 'plantinhas novas'
            } da cópia.`
          : 'Todas as plantinhas desse arquivo já estavam na sua estante.',
    });
  };

  const handleToggleNotifications = async () => {
    setNotifMessage(null);

    if (notifSettings.enabled) {
      const next: NotificationSettings = {
        ...notifSettings,
        enabled: false,
      };
      saveNotificationSettings(next);
      setNotifSettings(next);
      setNotifMessage({
        type: 'ok',
        text: 'Lembretes desativados.',
      });
      return;
    }

    if (!isNotificationSupported()) {
      setNotifSupported(false);
      setNotifPermission('unsupported');
      return;
    }

    try {
      const permission = await window.Notification.requestPermission();
      setNotifPermission(permission);

      if (permission !== 'granted') {
        const next: NotificationSettings = {
          ...notifSettings,
          enabled: false,
        };
        saveNotificationSettings(next);
        setNotifSettings(next);
        setNotifMessage({
          type: 'error',
          text:
            permission === 'denied'
              ? 'As notificações estão bloqueadas no navegador. Libere a permissão nas configurações do site para ativar.'
              : 'Você precisa permitir notificações para receber os lembretes de rega.',
        });
        return;
      }

      await registerNotificationWorker();
      const next: NotificationSettings = {
        ...notifSettings,
        enabled: true,
      };
      saveNotificationSettings(next);
      setNotifSettings(next);
      setNotifMessage({
        type: 'ok',
        text: 'Pronto! Lembretes ativados para os dias de rega.',
      });
      void checkAndNotifyDuePlants(plants);
    } catch {
      setNotifMessage({
        type: 'error',
        text: 'Não foi possível ativar as notificações neste navegador.',
      });
    }
  };

  const handleChangeReminderHour = (hour: number) => {
    const next: NotificationSettings = {
      ...notifSettings,
      reminderHour: hour,
    };
    saveNotificationSettings(next);
    setNotifSettings(next);
  };

  const handleTestNotification = async () => {
    setNotifMessage(null);
    const ok = await sendTestNotification();
    if (ok) {
      setNotifMessage({
        type: 'ok',
        text: 'Notificação de teste enviada! Veja na barra do aparelho.',
      });
    } else {
      setNotifMessage({
        type: 'error',
        text: 'Não conseguimos mostrar o aviso. Confira se as notificações do navegador estão permitidas.',
      });
    }
  };

  const notifActive = notifSettings.enabled && notifPermission === 'granted';

  return (
    <div className="space-y-4 pb-4">
      {/* Lembretes de rega (desativado por padrão) */}
      <section className="pixel-card p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <PixelBell size={18} className="text-[#4B9CD3]" />
            <h2 className="font-pixel text-sm text-[#3B312B]">
              Lembretes de rega
            </h2>
          </div>

          <span
            className={`rounded-sm border px-2 py-0.5 text-xs font-extrabold ${
              !notifSupported
                ? 'border-[#D9912B] bg-[#FDF1DA] text-[#8A5612]'
                : notifPermission === 'denied'
                ? 'border-[#C96A4B] bg-[#FBE9E2] text-[#9E4125]'
                : notifActive
                ? 'border-[#4F8A5B] bg-[#E4F2E5] text-[#2F6840]'
                : 'border-[#3B312B]/30 bg-[#F3EBDC] text-[#6F6158]'
            }`}
          >
            {!notifSupported
              ? 'Indisponível'
              : notifPermission === 'denied'
              ? 'Bloqueado'
              : notifActive
              ? 'Ativado'
              : 'Desativado'}
          </span>
        </div>

        <p className="mt-1.5 text-sm leading-relaxed text-[#6F6158]">
          Receba um aviso nos dias em que alguma plantinha estiver precisando de
          água.
        </p>

        {!notifSupported ? (
          <div className="mt-3 rounded-md border-2 border-[#D9912B] bg-[#FDF1DA] p-3 text-xs font-bold leading-relaxed text-[#8A5612]">
            Neste navegador as notificações não estão disponíveis. No iPhone,
            instale o Brotinho na Tela de Início primeiro (veja o passo a passo
            abaixo) e abra pelo ícone instalado para liberar os avisos.
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            <button
              type="button"
              onClick={handleToggleNotifications}
              className={`pixel-btn w-full py-3 text-sm ${
                notifActive ? '' : 'pixel-btn-water'
              }`}
            >
              <PixelBell size={16} />
              <span className="font-pixel text-xs">
                {notifActive ? 'Desativar lembretes' : 'Ativar lembretes'}
              </span>
            </button>

            {notifActive && (
              <div className="space-y-3 rounded-md border-2 border-[#3B312B]/25 bg-[#FBF7EF] p-3">
                <div>
                  <p className="mb-1.5 text-xs font-extrabold text-[#3B312B]">
                    Avisar a partir das:
                  </p>
                  <div className="grid grid-cols-5 gap-1.5">
                    {REMINDER_HOUR_OPTIONS.map((hour) => {
                      const selected = notifSettings.reminderHour === hour;
                      const label = `${String(hour).padStart(2, '0')}:00`;
                      return (
                        <button
                          key={hour}
                          type="button"
                          onClick={() => handleChangeReminderHour(hour)}
                          className={`rounded-md border-2 py-1.5 text-xs font-extrabold transition ${
                            selected
                              ? 'border-[#3B312B] bg-[#E3F2FC] text-[#28638E] shadow-[2px_2px_0_#3B312B]'
                              : 'border-[#3B312B]/25 bg-[#FFFDF9] text-[#3B312B]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleTestNotification}
                  className="pixel-btn w-full py-2 text-xs"
                >
                  Testar notificação agora
                </button>

                <p className="text-[11px] leading-relaxed text-[#6F6158]">
                  Como seus dados ficam salvos só neste aparelho (sem nuvem), o
                  lembrete aparece nos dias de rega a partir do horário
                  escolhido quando o app é aberto ou fica em segundo plano.
                </p>
              </div>
            )}
          </div>
        )}

        {notifMessage && (
          <div
            className={`mt-3 flex items-start gap-2 rounded-md border-2 p-3 text-xs font-bold ${
              notifMessage.type === 'ok'
                ? 'border-[#4F8A5B] bg-[#E4F2E5] text-[#2F6840]'
                : 'border-[#C96A4B] bg-[#FBE9E2] text-[#9E4125]'
            }`}
          >
            {notifMessage.type === 'ok' && (
              <PixelCheck size={16} className="mt-0.5 shrink-0" />
            )}
            <span>{notifMessage.text}</span>
          </div>
        )}
      </section>

      {/* Backup local */}
      <section className="pixel-card p-4">
        <h2 className="font-pixel text-sm text-[#3B312B]">
          Cópia de segurança
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#6F6158]">
          Suas plantinhas ficam salvas só neste aparelho. Salve uma cópia de vez
          em quando para guardar ou passar para outro celular.
        </p>

        <div className="mt-4 space-y-2.5">
          <button
            type="button"
            onClick={handleExport}
            disabled={plants.length === 0}
            className="pixel-btn pixel-btn-primary w-full py-3 text-sm"
          >
            <PixelDownload size={18} />
            <span className="font-pixel text-xs">
              Salvar cópia das plantas ({plants.length})
            </span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleChooseBackupFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="pixel-btn w-full py-3 text-sm"
          >
            <PixelUpload size={18} />
            <span className="font-pixel text-xs">Restaurar cópia</span>
          </button>
        </div>

        {pendingRestore && (
          <div className="mt-3 rounded-md border-2 border-[#3B312B] bg-[#FDF1DA] p-3">
            <p className="text-sm font-extrabold text-[#3B312B]">
              Encontramos {pendingRestore.length}{' '}
              {pendingRestore.length === 1 ? 'planta' : 'plantas'} no arquivo.
              Como deseja restaurar?
            </p>
            <div className="mt-2.5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleConfirmRestore('merge')}
                className="pixel-btn pixel-btn-primary py-2 text-xs"
              >
                Adicionar às minhas plantas atuais
              </button>
              <button
                type="button"
                onClick={() => handleConfirmRestore('replace')}
                className="pixel-btn pixel-btn-terracotta py-2 text-xs"
              >
                Substituir tudo pela cópia
              </button>
              <button
                type="button"
                onClick={() => setPendingRestore(null)}
                className="pixel-btn py-2 text-xs"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {feedback && (
          <div
            className={`mt-3 flex items-start gap-2 rounded-md border-2 p-3 text-xs font-bold ${
              feedback.type === 'ok'
                ? 'border-[#4F8A5B] bg-[#E4F2E5] text-[#2F6840]'
                : 'border-[#C96A4B] bg-[#FBE9E2] text-[#9E4125]'
            }`}
          >
            {feedback.type === 'ok' && (
              <PixelCheck size={16} className="mt-0.5 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}
      </section>

      {/* Status da câmera IA */}
      <section className="pixel-card p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <PixelCamera size={18} className="text-[#4F8A5B]" />
            <h2 className="font-pixel text-sm text-[#3B312B]">
              Identificação por foto
            </h2>
          </div>

          <span
            className={`rounded-sm border px-2 py-0.5 text-xs font-extrabold ${
              aiEnabled
                ? 'border-[#4F8A5B] bg-[#E4F2E5] text-[#2F6840]'
                : 'border-[#D9912B] bg-[#FDF1DA] text-[#8A5612]'
            }`}
          >
            {aiEnabled === null
              ? 'Verificando...'
              : aiEnabled
              ? 'Ativa'
              : 'Modo catálogo'}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#6F6158]">
          {aiEnabled === null
            ? 'Verificando se a identificação por foto está ativa...'
            : aiEnabled
            ? 'Tudo pronto! Você pode tirar foto de qualquer planta e o app reconhece na hora sem precisar configurar nada.'
            : 'Neste momento o servidor está sem a chave gratuita do Gemini configurada, então você pode usar o catálogo pronto com 30 plantas brasileiras (e ativar a câmera no arquivo .env.local ou na Vercel).'}
        </p>
      </section>

      {/* Dica para colocar na tela inicial do celular */}
      <section className="pixel-card p-4">
        <h2 className="font-pixel text-sm text-[#3B312B]">
          Usar como aplicativo no celular
        </h2>
        <div className="mt-2 space-y-2 text-sm text-[#3B312B]">
          <p>
            <strong>No Android (Chrome):</strong> toque nos 3 pontinhos lá no
            alto, arraste para baixo e toque em <em>&ldquo;Instalar&rdquo;</em>.
          </p>
          <p>
            <strong>No iPhone (Safari):</strong> toque no ícone de compartilhar,
            depois na seta para baixo em <em>&ldquo;Mais opções&rdquo;</em> e
            então em <em>&ldquo;Adicionar à Tela de Início&rdquo;</em>.
          </p>
        </div>
      </section>
    </div>
  );
}
