import { NextResponse } from 'next/server';
import { sanitizeSpriteConfig } from '@/lib/storage';
import type { IdentifyResponse, PlantSymptom } from '@/types/plant';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
]);

const MAX_BASE64_LENGTH = 6_000_000; // ~4.5 MB em base64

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

    const model = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const geminiRes = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              { text: IDENTIFY_PROMPT },
              {
                inlineData: {
                  mimeType,
                  data: imageBase64,
                },
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2,
        },
      }),
    });

    if (!geminiRes.ok) {
      const status = geminiRes.status;
      if (status === 429) {
        return NextResponse.json(
          {
            error: 'QUOTA_EXCEEDED',
            message:
              'Muitas fotos enviadas em sequência agora. Aguarde um minutinho ou escolha pelo nome no catálogo!',
          },
          { status: 429 }
        );
      }
      return NextResponse.json(
        {
          error: 'UPSTREAM_ERROR',
          message:
            'O serviço de identificação não conseguiu responder agora. Você pode tentar de novo ou usar o catálogo pronto.',
        },
        { status: 502 }
      );
    }

    const data = (await geminiRes.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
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
