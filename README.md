# Brotinho 🌱

Um web app minimalista e fofo em **8-bit** (100% em Português do Brasil) para identificar plantas por foto, salvar na sua estante local, consultar cuidados + sinais de alerta e acompanhar as regas em um calendário simples.

## Visual do app

<table>
  <tr>
    <td align="center">
      <img src="docs/screenshots/estante.png" alt="Estante Minhas Plantas" width="210" />
      <br />
      <strong>Minhas Plantas</strong>
    </td>
    <td align="center">
      <img src="docs/screenshots/ficha.png" alt="Ficha de cuidados da planta" width="210" />
      <br />
      <strong>Ficha &amp; Cuidados</strong>
    </td>
    <td align="center">
      <img src="docs/screenshots/calendario.png" alt="Calendário de regas" width="210" />
      <br />
      <strong>Calendário de Regas</strong>
    </td>
    <td align="center">
      <img src="docs/screenshots/nova-planta.png" alt="Adicionar nova planta" width="210" />
      <br />
      <strong>Nova Planta</strong>
    </td>
  </tr>
</table>

## O que o Brotinho faz
- **Identificação por foto (opcional com Gemini gratuito):** Tire uma foto da planta para descobrir o nome popular, cuidados básicos, frequência de rega, sinais de alerta e o sprite 8-bit que combina com ela. A foto real é descartada logo após a análise.
- **Catálogo pronto com 30 plantas brasileiras:** Funciona 100% mesmo sem internet ou sem chave de API (Jiboia, Espada-de-São-Jorge, Costela-de-Adão, Zamioculca, Samambaia, Lírio-da-Paz, Orquídea, Suculenta, Cactos, Temperos e muito mais).
- **16 sprites 8-bit modulares:** Biblioteca própria em pixel art com cores de folhas, flores e vasinhos personalizáveis (com animação de gotinha quando está com sede e brilhinho ao regar).
- **Calendário de regas dinâmico:** Calcula os próximos dias de rega com base na **última vez que você regou** e traz uma lista "Para regar hoje" com botão **Reguei!** (e **Desfazer**).
- **Dados 100% locais + Cópia de segurança:** Tudo fica salvo no navegador do celular, com botões para baixar/restaurar um arquivinho `.json` leve (fácil de mandar pelo WhatsApp ao trocar de celular).
