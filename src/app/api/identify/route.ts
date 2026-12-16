import { NextResponse } from 'next/server';
import { sanitizeSpriteConfig } from '@/lib/storage';
import type { IdentifyResponse, PlantSymptom } from '@/types/plant';

export const maxDuration = 30;

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
]);

const MAX_BASE64_LENGTH = 6_000_000; // ~4.5 MB em base64

const DEFAULT_MODEL_CANDIDATES = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3.8-flash',
  'gemini-flash-latest',
];

const EXCLUDED_MODEL_FRAGMENTS = [
  'tts',
  'image',
  'audio',
  'embedding',
  'live',
  'native-audio',
  'robotics',
  'computer-use',
  'thinking',
];

let cachedWorkingModel: string | null = null;

interface GeminiPart {
  text?: string;
  thought?: boolean;
}

interface GeminiResponsePayload {
  candidates?: Array<{
    content?: { parts?: GeminiPart[] };
  }>;
}

interface GeminiListModelsResponse {
  models?: Array<{
    name?: string;
    supportedGenerationMethods?: string[];
  }>;
}

function buildRequestBody(
  prompt: string,
  mimeType: string,
  imageBase64: string,
  model: string,
  includeThinkingConfig = true
): Record<string, unknown> {
  const generationConfig: Record<string, unknown> = {
    responseMimeType: 'application/json',
    temperature: 0.2,
    maxOutputTokens: 1200,
  };

  if (includeThinkingConfig) {
    if (
      model.startsWith('gemini-3') ||
      model === 'gemini-flash-latest' ||
      model === 'gemini-flash-lite-latest'
    ) {
      generationConfig.thinkingConfig = { thinkingLevel: 'MINIMAL' };
    } else if (model.startsWith('gemini-2.5')) {
      generationConfig.thinkingConfig = { thinkingBudget: 0 };
    }
  }

  return {
    contents: [
      {
        role: 'user',
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType,
              data: imageBase64,
            },
          },
        ],
      },
    ],
    generationConfig,
  };
}

async function callGeminiModel(
  apiKey: string,
  model: string,
  mimeType: string,
  imageBase64: string
): Promise<Response> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  const doPost = (includeThinkingConfig: boolean) =>
    fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(
        buildRequestBody(
          IDENTIFY_PROMPT,
          mimeType,
          imageBase64,
          model,
          includeThinkingConfig
        )
      ),
      signal: AbortSignal.timeout(8000),
    });

  const res = await doPost(true);
  if (res.status === 400) {
    const errText = await res.clone().text().catch(() => '');
    const lowerErr = errText.toLowerCase();
    if (
      lowerErr.includes('thinking') ||
      lowerErr.includes('thinkinglevel') ||
      lowerErr.includes('thinkingbudget')
    ) {
      return doPost(false);
    }
  }
  return res;
}

function parseModelVersionScore(name: string): number[] {
  const matches = name.match(/\d+/g);
  return matches ? matches.map((n) => Number.parseInt(n, 10)) : [0];
}

function compareModelsDesc(a: string, b: string): number {
  const aIsFlash = a.includes('flash') ? 1 : 0;
  const bIsFlash = b.includes('flash') ? 1 : 0;
  if (aIsFlash !== bIsFlash) return bIsFlash - aIsFlash;

  const aIsPreview = a.includes('preview') || a.includes('-exp') ? 1 : 0;
  const bIsPreview = b.includes('preview') || b.includes('-exp') ? 1 : 0;
  if (aIsPreview !== bIsPreview) return aIsPreview - bIsPreview;

  const aIsLite = a.includes('lite') ? 1 : 0;
  const bIsLite = b.includes('lite') ? 1 : 0;
  if (aIsLite !== bIsLite) return bIsLite - aIsLite;

  const aVer = parseModelVersionScore(a);
  const bVer = parseModelVersionScore(b);
  const len = Math.max(aVer.length, bVer.length);
  for (let i = 0; i < len; i += 1) {
    const diff = (bVer[i] ?? 0) - (aVer[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return b.localeCompare(a);
}

async function discoverFlashModels(apiKey: string): Promise<string[]> {
  try {
    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
      method: 'GET',
      headers: {
        'x-goog-api-key': apiKey,
      },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      console.error('[Brotinho/identify] Falha ao listar modelos Gemini:', res.status);
      return [];
    }

    const data = (await res.json()) as GeminiListModelsResponse;
    const candidates = (data.models ?? [])
      .filter((m) => {
        const name = m.name ?? '';
        const methods = m.supportedGenerationMethods ?? [];
        if (!name.startsWith('models/gemini-')) return false;
        if (!methods.includes('generateContent')) return false;
        const lower = name.toLowerCase();
        return !EXCLUDED_MODEL_FRAGMENTS.some((frag) => lower.includes(frag));
      })
      .map((m) => (m.name ?? '').replace(/^models\//, ''))
      .filter(Boolean);

    const flashOnly = candidates.filter((name) => name.toLowerCase().includes('flash'));
    const pool = flashOnly.length > 0 ? flashOnly : candidates;
    return pool.sort(compareModelsDesc);
  } catch (err) {
    console.error('[Brotinho/identify] Erro ao descobrir modelos Gemini:', err);
    return [];
  }
}

function extractGeminiJsonText(data: GeminiResponsePayload): string {
  const parts = data.candidates?.[0]?.content?.parts ?? [];
  const primaryPart = parts.find(
    (part) => part.thought !== true && typeof part.text === 'string' && part.text.trim().length > 0
  );
  if (primaryPart?.text) return primaryPart.text;

  const fallbackPart = parts.find(
    (part) => typeof part.text === 'string' && part.text.trim().length > 0
  );
  return fallbackPart?.text ?? '';
}

const IDENTIFY_PROMPT = `Você é um jardineiro brasileiro gentil e experiente ajudando uma pessoa (inclusive idosos ou iniciantes) a cuidar de plantas em casa no Brasil.
Analise a imagem enviada e responda SOMENTE em JSON válido (sem markdown, sem comentários) seguindo exatamente esta estrutura:

{
  "isPlant": true,
  "notPlantReason": "",
  "commonName": "Nome popular mais usado no Brasil (ex: Jiboia, Espada-de-São-Jorge)",
  "scientificName": "Nome científico",
  "confidence": "alta" | "media" | "baixa",
  "description": "Explicação curta, calorosa e simples em 2 frases sobre a planta.",
  "wateringIntervalDays": 7,
  "care": {
    "light": "Como deixar na luz (ex: Meia-sombra ou luz indireta clarinha)",
    "waterSummary": "Regra prática simples de rega (ex: Regar quando o topo da terra estiver seco)",
    "humidity": "Sobre umidade do ar em linguagem simples",
    "petSafe": false,
    "petNote": "Dica curta dizendo se é segura ou tóxica para cães e gatos"
  },
  "symptoms": [
    {
      "sign": "Sinal visual comum (ex: Folhas amarelando)",
      "likelyCause": "Causa mais provável em palavras fáceis",
      "action": "O que fazer na prática passo a passo"
    }
  ],
  "sprite": {
    "type": "Escolha UM exatamente entre: monstera, snake, trailing, succulent, cactus_tall, cactus_round, fern, orchid, flowering, broadleaf, palm, bonsai, herb, zz, aloe, leafy",
    "leafColor": "Escolha UM exatamente entre: verde, verde_escuro, variegada, roxa, azulada",
    "flowerColor": "Escolha UM exatamente entre: nenhuma, rosa, branca, amarela, vermelha, roxa",
    "potColor": "Escolha UM exatamente entre: terracota, creme, verde, azul, rosa"
  }
}

Regras importantes:
1. Se NÃO houver planta ou flor na foto (ex: pessoa, móvel, animal, objeto), retorne "isPlant": false e preencha "notPlantReason" com uma mensagem gentil em português do Brasil explicando que não parece ser uma planta.
2. Escreva TUDO em português do Brasil simples, acolhedor e sem jargões técnicos difíceis.
3. Forneça entre 3 e 4 itens em "symptoms" cobrindo sinais reais comuns dessa espécie (como folhas amarelando, folhas caindo, pontas secas, murcha).
4. "wateringIntervalDays" deve ser um número inteiro realista entre 1 e 45.
5. Escolha o "sprite.type" que mais lembre o formato visual da planta da foto.`;

function sanitizeIdentifyPayload(raw: Record<string, unknown>): IdentifyResponse {
  const isPlant = Boolean(raw.isPlant);
  if (!isPlant) {
    return {
      isPlant: false,
      notPlantReason:
        typeof raw.notPlantReason === 'string' && raw.notPlantReason.trim()
          ? raw.notPlantReason.trim()
          : 'Não conseguimos enxergar uma plantinha clara nessa foto. Tente tirar mais de perto com boa luz!',
      commonName: '',
      scientificName: '',
      description: '',
      wateringIntervalDays: 7,
      care: {
        light: '',
        waterSummary: '',
        humidity: '',
        petSafe: false,
        petNote: '',
      },
      symptoms: [],
      sprite: sanitizeSpriteConfig(raw.sprite),
    };
  }

  const commonName =
    typeof raw.commonName === 'string' && raw.commonName.trim()
      ? raw.commonName.trim()
      : 'Plantinha Misteriosa';
  const scientificName =
    typeof raw.scientificName === 'string' ? raw.scientificName.trim() : '';
  const confidence =
    typeof raw.confidence === 'string' ? raw.confidence.trim() : 'media';
  const description =
    typeof raw.description === 'string' && raw.description.trim()
      ? raw.description.trim()
      : 'Uma plantinha linda para alegrar o cantinho da sua casa.';

  const intervalNum = Number(raw.wateringIntervalDays);
  const wateringIntervalDays = Number.isFinite(intervalNum)
    ? Math.max(1, Math.min(45, Math.round(intervalNum)))
    : 7;

  const careRaw = (raw.care && typeof raw.care === 'object' ? raw.care : {}) as Record<
    string,
    unknown
  >;
  const care = {
    light:
      typeof careRaw.light === 'string' && careRaw.light.trim()
        ? careRaw.light.trim()
        : 'Luz indireta clarinha, perto de janela sem sol forte.',
    waterSummary:
      typeof careRaw.waterSummary === 'string' && careRaw.waterSummary.trim()
        ? careRaw.waterSummary.trim()
        : `Regue quando a parte de cima da terra secar (cerca de ${wateringIntervalDays} dias).`,
    humidity:
      typeof careRaw.humidity === 'string' && careRaw.humidity.trim()
        ? careRaw.humidity.trim()
        : 'Umidade normal de casa.',
    petSafe: typeof careRaw.petSafe === 'boolean' ? careRaw.petSafe : false,
    petNote:
      typeof careRaw.petNote === 'string' && careRaw.petNote.trim()
        ? careRaw.petNote.trim()
        : 'Na dúvida, deixe fora do alcance de cães e gatos.',
  };

  let symptoms: PlantSymptom[] = Array.isArray(raw.symptoms)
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
        .filter((item): item is PlantSymptom => item !== null)
    : [];

  if (symptoms.length === 0) {
    symptoms = [
      {
        sign: 'Folhas amarelando',
        likelyCause: 'Geralmente é água em excesso ou vaso segurando água no pratinho.',
        action: 'Espere a terra secar antes de regar de novo e escorra bem o pratinho.',
      },
      {
        sign: 'Folhas murchas ou caídas',
        likelyCause: 'Pode ser falta de água ou calor forte demais.',
        action: 'Toque a terra: se estiver seca, faça uma boa rega e proteja do sol forte.',
      },
      {
        sign: 'Pontas das folhas secas',
        likelyCause: 'Ar muito seco ou vento direto.',
        action: 'Afaste de correntes de ar e borrife água leve nos dias mais secos.',
      },
    ];
  }

  return {
    isPlant: true,
    commonName,
    scientificName,
    confidence,
    description,
    wateringIntervalDays,
    care,
    symptoms: symptoms.slice(0, 5),
    sprite: sanitizeSpriteConfig(raw.sprite),
  };
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          error: 'MISSING_API_KEY',
          message:
            'A identificação por foto ainda não foi ativada neste servidor. Você pode escolher sua planta no catálogo pronto logo abaixo!',
        },
        { status: 503 }
      );
    }

    const body = (await request.json().catch(() => null)) as {
      imageBase64?: unknown;
      mimeType?: unknown;
    } | null;

    if (!body || typeof body.imageBase64 !== 'string' || !body.imageBase64.trim()) {
      return NextResponse.json(
        {
          error: 'INVALID_IMAGE',
          message: 'Não recebemos a foto direito. Tente escolher a imagem novamente.',
        },
        { status: 400 }
      );
    }

    const rawMime =
      typeof body.mimeType === 'string' ? body.mimeType.toLowerCase().trim() : 'image/jpeg';
    const mimeType = ALLOWED_MIME_TYPES.has(rawMime) ? rawMime : 'image/jpeg';
    const imageBase64 = body.imageBase64.replace(/^data:[^;]+;base64,/, '').trim();

    if (!imageBase64 || imageBase64.length > MAX_BASE64_LENGTH) {
      return NextResponse.json(
        {
          error: 'IMAGE_TOO_LARGE',
          message: 'A foto ficou muito pesada para enviar. Tente outra foto ou recorte mais perto.',
        },
        { status: 400 }
      );
    }

    const envModel = process.env.GEMINI_MODEL?.trim();
    const initialCandidates = Array.from(
      new Set(
        [cachedWorkingModel, envModel, ...DEFAULT_MODEL_CANDIDATES].filter(
          (m): m is string => Boolean(m)
        )
      )
    );

    let geminiRes: Response | null = null;
    let shouldDiscover = true;
    let sawTimeout = false;
    let sawQuotaExceeded = false;
    let lastModelTried = initialCandidates[0] ?? 'gemini-3.5-flash-lite';
    const attempts: Array<{ model: string; status: number | 'timeout' }> = [];

    const tryCandidate = async (
      model: string
    ): Promise<{ kind: 'ok' | 'retry_next' | 'stop'; res?: Response }> => {
      lastModelTried = model;
      try {
        const res = await callGeminiModel(apiKey, model, mimeType, imageBase64);
        attempts.push({ model, status: res.status });
        if (res.ok) {
          cachedWorkingModel = model;
          return { kind: 'ok', res };
        }
        if (res.status === 429) {
          sawQuotaExceeded = true;
          console.warn(`[Brotinho/identify] Cota excedida (429): ${model}`);
          if (cachedWorkingModel === model) cachedWorkingModel = null;
          return { kind: 'retry_next', res };
        }
        if (res.status === 404 || res.status === 503) {
          console.warn(
            `[Brotinho/identify] Modelo indisponível (${res.status}): ${model}`
          );
          if (cachedWorkingModel === model) cachedWorkingModel = null;
          return { kind: 'retry_next', res };
        }
        return { kind: 'stop', res };
      } catch (err) {
        const isTimeoutOrAbort =
          err instanceof Error &&
          (err.name === 'TimeoutError' || err.name === 'AbortError');
        if (isTimeoutOrAbort) {
          sawTimeout = true;
          attempts.push({ model, status: 'timeout' });
          console.warn(`[Brotinho/identify] Timeout no modelo: ${model}`);
          if (cachedWorkingModel === model) cachedWorkingModel = null;
          return { kind: 'retry_next' };
        }
        throw err;
      }
    };

    for (const model of initialCandidates) {
      const outcome = await tryCandidate(model);
      if (outcome.res) geminiRes = outcome.res;
      if (outcome.kind === 'ok' || outcome.kind === 'stop') {
        shouldDiscover = false;
        break;
      }
    }

    if (shouldDiscover) {
      const discovered = await discoverFlashModels(apiKey);
      const remaining = discovered.filter((m) => !initialCandidates.includes(m));
      for (const model of remaining.slice(0, 3)) {
        const outcome = await tryCandidate(model);
        if (outcome.res) geminiRes = outcome.res;
        if (outcome.kind === 'ok' || outcome.kind === 'stop') {
          break;
        }
      }
    }

    if (!geminiRes || !geminiRes.ok) {
      if (sawQuotaExceeded && (!geminiRes || geminiRes.status === 429 || geminiRes.status === 404)) {
        return NextResponse.json(
          {
            error: 'QUOTA_EXCEEDED',
            message:
              'Muitas fotos enviadas em sequência agora. Aguarde um minutinho ou escolha pelo nome no catálogo!',
            debug: { status: 429, model: lastModelTried, attempts },
          },
          { status: 429 }
        );
      }

      if (sawTimeout && !geminiRes) {
        return NextResponse.json(
          {
            error: 'TIMEOUT',
            message:
              'A análise demorou mais que o esperado. Tente novamente ou escolha sua planta no catálogo pronto!',
            debug: { status: 504, model: lastModelTried, attempts },
          },
          { status: 504 }
        );
      }

      const status = geminiRes ? geminiRes.status : 404;
      const errDetail = geminiRes
        ? await geminiRes.text().catch(() => '')
        : 'Nenhum modelo compatível encontrado';
      console.error(
        `[Brotinho/identify] Erro Gemini (${status}) em ${lastModelTried}:`,
        errDetail.slice(0, 300)
      );

      if (status === 429) {
        return NextResponse.json(
          {
            error: 'QUOTA_EXCEEDED',
            message:
              'Muitas fotos enviadas em sequência agora. Aguarde um minutinho ou escolha pelo nome no catálogo!',
            debug: { status, model: lastModelTried, attempts },
          },
          { status: 429 }
        );
      }

      if (status === 401 || status === 403) {
        return NextResponse.json(
          {
            error: 'INVALID_API_KEY',
            message:
              'A chave da API do Gemini foi recusada ou está sem permissão. Confira a variável GEMINI_API_KEY no servidor.',
            debug: { status, model: lastModelTried, attempts },
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          error: 'UPSTREAM_ERROR',
          message:
            'O serviço de identificação não conseguiu responder agora. Você pode tentar de novo ou usar o catálogo pronto.',
          debug: { status, model: lastModelTried, attempts },
        },
        { status: 502 }
      );
    }

    const data = (await geminiRes.json()) as GeminiResponsePayload;
    const text = extractGeminiJsonText(data);
    const cleaned = text
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```$/i, '')
      .trim();

    if (!cleaned) {
      return NextResponse.json(
        {
          error: 'EMPTY_RESPONSE',
          message: 'Não conseguimos ler a resposta da foto. Tente tirar outra com mais luz.',
        },
        { status: 502 }
      );
    }

    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    const sanitized = sanitizeIdentifyPayload(parsed);

    return NextResponse.json(sanitized);
  } catch {
    return NextResponse.json(
      {
        error: 'INTERNAL_ERROR',
        message:
          'Ops, deu um probleminha ao analisar a foto. Você pode tentar novamente ou escolher no catálogo pronto.',
      },
      { status: 500 }
    );
  }
}
