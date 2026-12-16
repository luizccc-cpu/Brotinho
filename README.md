# Brotinho 🌱

Um web app minimalista e fofo em **8-bit** (100% em Português do Brasil) para identificar plantas por foto, salvar na sua estante local, consultar cuidados + sinais de alerta e acompanhar as regas em um calendário simples.

## O que o Brotinho faz
- **Identificação por foto (opcional com Gemini gratuito):** Tire uma foto da planta para descobrir o nome popular, cuidados básicos, frequência de rega, sinais de alerta e o sprite 8-bit que combina com ela. A foto real é descartada logo após a análise.
- **Catálogo pronto com 30 plantas brasileiras:** Funciona 100% mesmo sem internet ou sem chave de API (Jiboia, Espada-de-São-Jorge, Costela-de-Adão, Zamioculca, Samambaia, Lírio-da-Paz, Orquídea, Suculenta, Cactos, Temperos e muito mais).
- **16 sprites 8-bit modulares:** Biblioteca própria em pixel art com cores de folhas, flores e vasinhos personalizáveis (com animação de gotinha quando está com sede e brilhinho ao regar).
- **Calendário de regas dinâmico:** Calcula os próximos dias de rega com base na **última vez que você regou** e traz uma lista "Para regar hoje" com botão **Reguei!** (e **Desfazer**).
- **Dados 100% locais + Cópia de segurança:** Tudo fica salvo no navegador do celular, com botões para baixar/restaurar um arquivinho `.json` leve (fácil de mandar pelo WhatsApp ao trocar de celular).

---

## Como rodar localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
   *(No Windows PowerShell com política restrita, use `npm.cmd install`.)*

2. *(Opcional — para ativar a identificação por foto)* Crie sua chave gratuita do Google Gemini:
   - Acesse [Google AI Studio](https://aistudio.google.com/apikey) e faça login com sua conta Google.
   - Clique em **Create API key** e copie a chave.
   - Crie um arquivo `.env.local` na raiz do projeto (baseado no `.env.example`):
     ```env
     GEMINI_API_KEY=sua_chave_aqui
     GEMINI_MODEL=gemini-3.5-flash-lite
     ```

3. Rode o app em desenvolvimento:
   ```bash
   npm run dev
   ```
   Abra `http://localhost:3000` no navegador.

---

## Como publicar de graça na Vercel (para sua mãe usar sem configurar nada)

1. Suba esta pasta para um repositório no GitHub.
2. Crie uma conta gratuita na [Vercel](https://vercel.com), clique em **Add New Project** e escolha o repositório.
3. Antes de finalizar, abra **Environment Variables** e adicione:
   - `GEMINI_API_KEY` = sua chave gratuita do Google AI Studio.
4. Clique em **Deploy**.
5. Pronto! Envie o link gerado pela Vercel para sua mãe no WhatsApp. No celular dela:
   - **Android (Chrome):** menu `⋮` → **Adicionar à tela inicial**.
   - **iPhone (Safari):** botão **Compartilhar** → **Adicionar à Tela de Início**.
