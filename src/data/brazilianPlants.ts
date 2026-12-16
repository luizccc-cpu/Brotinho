import type { PlantTemplate } from '@/types/plant';

export const BRAZILIAN_PLANTS: PlantTemplate[] = [
  {
    id: 'jiboia',
    commonName: 'Jiboia',
    scientificName: 'Epipremnum aureum',
    aliases: ['pothos', 'hera do diabo', 'jiboia verde', 'jiboia variegada'],
    description:
      'Trepadeira super resistente e queridinha dentro de casa. Fica linda caindo de prateleiras ou vasos suspensos e avisa fácil quando precisa de água.',
    wateringIntervalDays: 5,
    care: {
      light: 'Meia-sombra ou luz indireta bem clarinha.',
      waterSummary: 'Regue quando o topo da terra estiver seco ao toque.',
      humidity: 'Gosta de umidade normal; aprecia borrifadas no calor.',
      petSafe: false,
      petNote: 'Tóxica se mastigada por cães e gatos. Prefira deixar no alto.',
    },
    symptoms: [
      {
        sign: 'Folhas ficando amarelas',
        likelyCause: 'Excesso de água ou pratinho acumulando água parada.',
        action: 'Espere a terra secar bem antes da próxima rega e esvazie o pratinho.',
      },
      {
        sign: 'Folhas murchas e enroladinhas',
        likelyCause: 'Sede ou terra muito seca há vários dias.',
        action: 'Faça uma rega caprichada até escorrer pelos furos e ela se recupera rápido.',
      },
      {
        sign: 'Pontas das folhas secas e marrons',
        likelyCause: 'Ar muito seco, vento forte ou sol direto queimando a folha.',
        action: 'Afaste de sol forte ou ar-condicionado e borrife água leve nos dias secos.',
      },
      {
        sign: 'Perdeu as manchinhas claras',
        likelyCause: 'Falta de claridade no cantinho onde está.',
        action: 'Mude para mais perto de uma janela iluminada (sem sol forte da tarde).',
      },
    ],
    sprite: {
      type: 'trailing',
      leafColor: 'variegada',
      flowerColor: 'nenhuma',
      potColor: 'terracota',
    },
  },
  {
    id: 'espada-de-sao-jorge',
    commonName: 'Espada-de-São-Jorge',
    scientificName: 'Dracaena trifasciata',
    aliases: ['sansevieria', 'lingua de sogra', 'espada de santa barbara'],
    description:
      'Quase indestrutível! Aguenta cantinhos com pouca luz e até alguns esquecimentos na rega. O maior perigo para ela é água demais.',
    wateringIntervalDays: 12,
    care: {
      light: 'Vai bem na meia-sombra, luz indireta ou até sol suave.',
      waterSummary: 'Pouca água: só regue quando a terra estiver totalmente seca.',
      humidity: 'Prefere ambiente mais seco; não precisa borrifar.',
      petSafe: false,
      petNote: 'Levemente tóxica para cães e gatos se ingerida.',
    },
    symptoms: [
      {
        sign: 'Folhas moles ou meladas na base',
        likelyCause: 'Água em excesso apodrecendo a raiz.',
        action: 'Pare de regar na hora, corte as folhas moles e troque por terra mais sequinha.',
      },
      {
        sign: 'Folhas amarelando devagar',
        likelyCause: 'Rega frequente demais ou vaso sem furo de drenagem.',
        action: 'Espaçe mais as regas (12 a 15 dias) e confira se a água consegue escorrer.',
      },
      {
        sign: 'Folhas enrugadas e curvadas',
        likelyCause: 'Falta de água prolongada.',
        action: 'Regue com moderação sem encharcar e observe nos próximos dias.',
      },
      {
        sign: 'Manchas secas esbranquiçadas',
        likelyCause: 'Sol forte direto batendo na folha.',
        action: 'Puxe o vaso um pouco para dentro onde receba claridade filtrada.',
      },
    ],
    sprite: {
      type: 'snake',
      leafColor: 'variegada',
      flowerColor: 'nenhuma',
      potColor: 'creme',
    },
  },
  {
    id: 'costela-de-adao',
    commonName: 'Costela-de-Adão',
    scientificName: 'Monstera deliciosa',
    aliases: ['monstera', 'costela de adao'],
    description:
      'Famosa pelas folhas grandes e recortadas que dão um ar tropical na sala. Gosta de espaço, claridade suave e limpeza nas folhas.',
    wateringIntervalDays: 7,
    care: {
      light: 'Bastante claridade indireta (perto de janela sem sol forte).',
      waterSummary: 'Regue quando os 3 cm de cima da terra estiverem secos.',
      humidity: 'Gosta de umidade média a alta.',
      petSafe: false,
      petNote: 'Tóxica para cães e gatos se morderem as folhas.',
    },
    symptoms: [
      {
        sign: 'Folhas novas saindo sem recortes',
        likelyCause: 'Pouca luz ou planta ainda muito jovem.',
        action: 'Leve para um local mais iluminado com luz indireta abundante.',
      },
      {
        sign: 'Folhas de baixo amarelando',
        likelyCause: 'Excesso de água ou terra compactada demais.',
        action: 'Enfie o dedo na terra antes de regar; só molhe quando estiver quase seca.',
      },
      {
        sign: 'Bordas secas e escuras',
        likelyCause: 'Ar seco ou falta de água regular.',
        action: 'Mantenha a rega constante e limpe a poeira das folhas com pano úmido.',
      },
      {
        sign: 'Gotinhas nas pontas de manhã',
        likelyCause: 'Gutação — ela soltou o excesso de água naturalmente.',
        action: 'Normal! Só reduza um pouquinho o volume de água na próxima rega.',
      },
    ],
    sprite: {
      type: 'monstera',
      leafColor: 'verde',
      flowerColor: 'nenhuma',
      potColor: 'terracota',
    },
  },
  {
    id: 'zamioculca',
    commonName: 'Zamioculca',
    scientificName: 'Zamioculcas zamiifolia',
    aliases: ['zz', 'planta da fortuna'],
    description:
      'Tem folhas brilhantes que parecem enceradas e guarda água nas raízes em formato de batatinha. Excelente para salas com pouca luz.',
    wateringIntervalDays: 14,
    care: {
      light: 'Meia-sombra ou sombra bem iluminada; nunca sol direto.',
      waterSummary: 'Regue bem pouco, apenas quando a terra secar por completo.',
      humidity: 'Adapta-se bem a ambientes internos comuns.',
      petSafe: false,
      petNote: 'Tóxica para pets e crianças se mastigada.',
    },
    symptoms: [
      {
        sign: 'Hastes amarelas e caindo',
        likelyCause: 'Excesso de água — é o erro mais comum com ela.',
        action: 'Suspenda a rega por 2 semanas e verifique se a terra não está encharcada.',
      },
      {
        sign: 'Folhas perdendo o brilho e enrugando',
        likelyCause: 'Terra seca há muito tempo ou excesso de pó.',
        action: 'Dê uma rega moderada e passe um paninho macio úmido nas folhas.',
      },
      {
        sign: 'Manchas amareladas secas',
        likelyCause: 'Queimadura por sol direto da janela.',
        action: 'Afaste da luz direta do sol.',
      },
      {
        sign: 'Planta sem brotos novos há meses',
        likelyCause: 'Pouquíssima luz ou falta de adubo leve na primavera.',
        action: 'Deixe em local um pouco mais claro e use adubo suave a cada 3 meses.',
      },
    ],
    sprite: {
      type: 'zz',
      leafColor: 'verde_escuro',
      flowerColor: 'nenhuma',
      potColor: 'creme',
    },
  },
  {
    id: 'samambaia',
    commonName: 'Samambaia-Americana',
    scientificName: 'Nephrolepis exaltata',
    aliases: ['samambaia', 'chorona', 'samambaia de metro'],
    description:
      'Clássica das varandas e salas brasileiras! Adora sombra fresquinha, umidade e terra sempre levemente úmida (mas sem virar lama).',
    wateringIntervalDays: 3,
    care: {
      light: 'Meia-sombra sem vento forte e sem sol direto.',
      waterSummary: 'Mantenha a terra sempre levemente úmida, sem encharcar.',
      humidity: 'Ama umidade! Borrife água nas folhas em dias quentes.',
      petSafe: true,
      petNote: 'Segura para cães e gatos!',
    },
    symptoms: [
      {
        sign: 'Folhinhas secando e caindo muito',
        likelyCause: 'Ar seco, vento forte ou terra que secou demais.',
        action: 'Borrife água 3x por semana, tire do vento e não deixe a terra esturricar.',
      },
      {
        sign: 'Ramos amarelando da base para fora',
        likelyCause: 'Encharcamento constante ou vaso pequeno demais.',
        action: 'Deixe drenar bem a água e corte os ramos secos na base com tesoura limpa.',
      },
      {
        sign: 'Folhas pálidas sem viço',
        likelyCause: 'Sol demais ou falta de adubo rico em nitrogênio.',
        action: 'Proteja do sol direto e adube levemente a cada mês na primavera/verão.',
      },
      {
        sign: 'Pontas queimadas',
        likelyCause: 'Excesso de adubo ou ar muito seco.',
        action: 'Dê uma pausa no adubo e aumente a umidade ao redor do vaso.',
      },
    ],
    sprite: {
      type: 'fern',
      leafColor: 'verde',
      flowerColor: 'nenhuma',
      potColor: 'terracota',
    },
  },
  {
    id: 'lirio-da-paz',
    commonName: 'Lírio-da-Paz',
    scientificName: 'Spathiphyllum wallisii',
    aliases: ['lirio da paz', 'bandeira branca'],
    description:
      'Elegante e expressivo: quando está com sede, suas folhas abaixam na hora pedindo água — e levantam em poucas horas depois de regar!',
    wateringIntervalDays: 4,
    care: {
      light: 'Meia-sombra iluminada; sem sol direto.',
      waterSummary: 'Regue quando o topo da terra começar a secar.',
      humidity: 'Gosta de ambiente úmido e folhas limpas.',
      petSafe: false,
      petNote: 'Tóxico se mordido por cães e gatos.',
    },
    symptoms: [
      {
        sign: 'Folhas todas caídas e murchas',
        likelyCause: 'Sede! Ele é bem dramático quando precisa de água.',
        action: 'Regue bem (pode até colocar o vaso numa bacia com água por 15 min) e escorra.',
      },
      {
        sign: 'Flor branca ficando verde',
        likelyCause: 'Ciclo natural da flor ou excesso de adubo/pouca luz.',
        action: 'Normal no fim da floração; quando secar, corte a haste perto da base.',
      },
      {
        sign: 'Pontas das folhas marrons',
        likelyCause: 'Ar seco ou água com muito cloro/sais.',
        action: 'Use água descansada de um dia para o outro e borrife nas folhas.',
      },
      {
        sign: 'Folhas amarelando perto da terra',
        likelyCause: 'Excesso de água ou folhas antigas renovando.',
        action: 'Cheque a terra antes de regar e retire as folhas já amareladas.',
      },
    ],
    sprite: {
      type: 'broadleaf',
      leafColor: 'verde_escuro',
      flowerColor: 'branca',
      potColor: 'creme',
    },
  },
  {
    id: 'orquidea-phalaenopsis',
    commonName: 'Orquídea Phalaenopsis',
    scientificName: 'Phalaenopsis spp.',
    aliases: ['orquidea', 'orquidea borboleta'],
    description:
      'A orquídea mais popular do Brasil. Não usa terra comum — vive em casca de pinus ou carvão para as raízes respirarem bem.',
    wateringIntervalDays: 7,
    care: {
      light: 'Muita claridade sem sol direto (janela com cortina leve é ideal).',
      waterSummary: 'Regue quando as raízes ficarem prateadas/acinzentadas.',
      humidity: 'Gosta de umidade no ar, sem água parada no miolo.',
      petSafe: true,
      petNote: 'Segura para cães e gatos!',
    },
    symptoms: [
      {
        sign: 'Folhas murchas e enrugadas',
        likelyCause: 'Falta de água ou raízes podres sem conseguir puxar água.',
        action: 'Olhe as raízes: se estiverem secas e cinzas, molhe; se moles e escuras, corte-as.',
      },
      {
        sign: 'Folhas amarelando de cima para baixo',
        likelyCause: 'Água acumulada no centro (miolo) da planta.',
        action: 'Seque o miolo com papel macio e nunca molhe as folhas por cima.',
      },
      {
        sign: 'Botões caindo antes de abrir',
        likelyCause: 'Mudança brusca de lugar, vento frio ou falta de água.',
        action: 'Deixe o vaso num cantinho fixo, longe de correntes de ar.',
      },
      {
        sign: 'Flores murcharam após meses',
        likelyCause: 'Fim natural da floração! Ela vai descansar para florir de novo.',
        action: 'Corte a haste seca ou acima do 3º nó e continue cuidando normalmente.',
      },
    ],
    sprite: {
      type: 'orchid',
      leafColor: 'verde',
      flowerColor: 'rosa',
      potColor: 'creme',
    },
  },
  {
    id: 'suculenta-roseta',
    commonName: 'Rosa-de-Pedra (Suculenta)',
    scientificName: 'Echeveria elegans',
    aliases: ['suculenta', 'echeveria', 'rosa de pedra'],
    description:
      'Compacta e encantadora, guarda água nas folhas gordinhas. Ama sol suave da manhã e pouquíssima água.',
    wateringIntervalDays: 10,
    care: {
      light: 'Bastante sol suave (manhã ou fim de tarde) e ar fresco.',
      waterSummary: 'Só regue quando a terra estiver seca até o fundo, sem molhar as folhas.',
      humidity: 'Prefere tempo seco e ventilado.',
      petSafe: true,
      petNote: 'A maioria das Echeverias é segura para pets.',
    },
    symptoms: [
      {
        sign: 'Folhas de baixo moles e transparentes',
        likelyCause: 'Excesso de água! Está encharcando por dentro.',
        action: 'Pare de regar imediatamente, tire folhas podres e deixe secar bem.',
      },
      {
        sign: 'Planta esticando muito para cima',
        likelyCause: 'Falta de sol — ela está procurando luz.',
        action: 'Mude aos poucos para um local com mais sol direto suave.',
      },
      {
        sign: 'Folhas enrugadas e murchinhas',
        likelyCause: 'Hora de regar — ela usou a reserva das folhas.',
        action: 'Regue direto na terra até sair pelo furo e deixe escorrer tudo.',
      },
      {
        sign: 'Pontinhos brancos algodoados',
        likelyCause: 'Cochonilha (praga comum em suculentas).',
        action: 'Limpe com cotonete umedecido em álcool 70% e afaste de outras plantas.',
      },
    ],
    sprite: {
      type: 'succulent',
      leafColor: 'azulada',
      flowerColor: 'nenhuma',
      potColor: 'terracota',
    },
  },
  {
    id: 'cacto-mandacaru',
    commonName: 'Cacto Mandacaru',
    scientificName: 'Cereus jamacaru',
    aliases: ['cacto', 'mandacaru', 'cacto alto'],
    description:
      'Ícone brasileiro super forte! Precisa de bastante luz/sol e regas bem espaçadas para crescer saudável e firme.',
    wateringIntervalDays: 15,
    care: {
      light: 'Sol direto ou lugar muito iluminado (mínimo 4h de sol).',
      waterSummary: 'Regue só quando o substrato estiver 100% seco.',
      humidity: 'Gosta de clima seco; nunca deixe água no pratinho.',
      petSafe: true,
      petNote: 'Não é tóxico, mas atenção com os espinhos perto de pets curiosos.',
    },
    symptoms: [
      {
        sign: 'Base ficando mole ou escura',
        likelyCause: 'Apodrecimento por água demais ou terra que segura umidade.',
        action: 'Suspenda a rega e verifique se precisa replantar em terra arenosa.',
      },
      {
        sign: 'Topo afinando e ficando claro',
        likelyCause: 'Falta de sol direto.',
        action: 'Aproxime gradualmente de uma janela bem ensolarada ou varanda.',
      },
      {
        sign: 'Corpo murcho e meio enrugado',
        likelyCause: 'Sede em época de muito calor.',
        action: 'Faça uma rega moderada e deixe o excesso escorrer.',
      },
      {
        sign: 'Manchas marrons secas e duras',
        likelyCause: 'Cicatriz de sol forte repentino ou envelhecimento natural.',
        action: 'Se estiver firme e seca, não piora; evite sol forte súbito sem adaptação.',
      },
    ],
    sprite: {
      type: 'cactus_tall',
      leafColor: 'verde',
      flowerColor: 'nenhuma',
      potColor: 'terracota',
    },
  },
  {
    id: 'cacto-bola',
    commonName: 'Cacto Bola',
    scientificName: 'Mammillaria spp.',
    aliases: ['cacto redondo', 'cacto almofada', 'mammillaria'],
    description:
      'Pequenino e redondinho, costuma dar uma coroa de florzinhas coloridas quando pega bastante sol e descanso no inverno.',
    wateringIntervalDays: 14,
    care: {
      light: 'Sol direto suave (janela ensolarada ou varanda).',
      waterSummary: 'Pouca água: regue a cada 2 semanas no calor e ainda menos no frio.',
      humidity: 'Ambiente seco e arejado.',
      petSafe: true,
      petNote: 'Sem toxinas, apenas cuidado com os espinhos.',
    },
    symptoms: [
      {
        sign: 'Ficando mole e mudando de cor',
        likelyCause: 'Excesso de água na raiz.',
        action: 'Pare de molhar e deixe em local bem ventilado.',
      },
      {
        sign: 'Crescendo comprido em vez de redondinho',
        likelyCause: 'Pouca luz solar.',
        action: 'Coloque onde pegue mais horas de sol por dia.',
      },
      {
        sign: 'Sem flores na primavera/verão',
        likelyCause: 'Falta de sol ou regas demais no inverno.',
        action: 'Reduza as regas no inverno e garanta sol direto da manhã.',
      },
      {
        sign: 'Teia ou bolinhas brancas nos espinhos',
        likelyCause: 'Cochonilha escondida entre os espinhos.',
        action: 'Remova com escovinha macia ou cotonete com água e sabão neutro.',
      },
    ],
    sprite: {
      type: 'cactus_round',
      leafColor: 'verde',
      flowerColor: 'amarela',
      potColor: 'terracota',
    },
  },
  {
    id: 'babosa',
    commonName: 'Babosa (Aloe Vera)',
    scientificName: 'Aloe vera',
    aliases: ['aloe', 'aloe vera', 'babosa'],
    description:
      'Planta medicinal famosa pelas folhas grossas cheias de gel. Adora sol suave e terra que seca rápido.',
    wateringIntervalDays: 12,
    care: {
      light: 'Sol da manhã ou muita claridade direta.',
      waterSummary: 'Regue somente quando a terra estiver seca.',
      humidity: 'Clima seco a normal.',
      petSafe: false,
      petNote: 'A casca e a seiva amarela podem irritar cães e gatos.',
    },
    symptoms: [
      {
        sign: 'Folhas murchas e finas',
        likelyCause: 'Falta de água — usou o gel das folhas.',
        action: 'Regue bem uma vez e aguarde as folhas voltarem a ficar gordinhas.',
      },
      {
        sign: 'Folhas moles, caídas e amareladas',
        likelyCause: 'Excesso de água ou terra pesada demais.',
        action: 'Pare de regar e misture areia grossa na terra para drenar melhor.',
      },
      {
        sign: 'Folhas ficando avermelhadas/marrons',
        likelyCause: 'Sol forte demais de repente.',
        action: 'Mude para sol apenas da manhã ou meia-sombra bem clara.',
      },
      {
        sign: 'Pontas secando',
        likelyCause: 'Calor intenso ou falta de espaço para as raízes.',
        action: 'Veja se as raízes saem pelo fundo e considere um vaso maior.',
      },
    ],
    sprite: {
      type: 'aloe',
      leafColor: 'azulada',
      flowerColor: 'nenhuma',
      potColor: 'terracota',
    },
  },
  {
    id: 'violeta-africana',
    commonName: 'Violeta-Africana',
    scientificName: 'Saintpaulia ionantha',
    aliases: ['violeta', 'violeta africana'],
    description:
      'Pequena e cheia de charme, com folhas aveludadas e flores delicadas o ano quase todo. Segredo de ouro: regar por baixo ou direto na terra, nunca nas folhas!',
    wateringIntervalDays: 4,
    care: {
      light: 'Muita claridade sem sol direto (janela iluminada).',
      waterSummary: 'Regue só a terra ou deixe absorver pelo pratinho por 15 minutos.',
      humidity: 'Umidade moderada, sem borrifar nas folhas.',
      petSafe: true,
      petNote: '100% segura para cães e gatos!',
    },
    symptoms: [
      {
        sign: 'Manchas claras ou queimadas nas folhas',
        likelyCause: 'Gota de água nas folhas + claridade ou água gelada.',
        action: 'Molhe apenas a terra usando água em temperatura ambiente.',
      },
      {
        sign: 'Folhas moles e centro apodrecendo',
        likelyCause: 'Água parada no miolo ou terra encharcada.',
        action: 'Retire folhas estragadas e regue menos, escorrendo sempre o pratinho.',
      },
      {
        sign: 'Parou de dar flores',
        likelyCause: 'Pouca luz ou falta de adubo para flores.',
        action: 'Aproxime da janela sem sol direto e use adubo suave para floração.',
      },
      {
        sign: 'Folhas levantadas para o alto',
        likelyCause: 'Falta de luz.',
        action: 'Mude para um lugar mais clarinho.',
      },
    ],
    sprite: {
      type: 'flowering',
      leafColor: 'verde_escuro',
      flowerColor: 'roxa',
      potColor: 'creme',
    },
  },
  {
    id: 'flor-da-fortuna',
    commonName: 'Flor-da-Fortuna (Calanchoê)',
    scientificName: 'Kalanchoe blossfeldiana',
    aliases: ['kalanchoe', 'calanchoe', 'flor da fortuna'],
    description:
      'Parente das suculentas, cheia de cachos de flores coloridas. Muito fácil de cuidar e ama claridade!',
    wateringIntervalDays: 7,
    care: {
      light: 'Bastante luz e sol suave da manhã.',
      waterSummary: 'Regue quando a terra secar por cima, sem encharcar.',
      humidity: 'Ambiente arejado e normal.',
      petSafe: false,
      petNote: 'Tóxica se ingerida por cães e gatos.',
    },
    symptoms: [
      {
        sign: 'Folhas moles e caídas',
        likelyCause: 'Excesso de água.',
        action: 'Espere secar bem e garanta furos livres no fundo do vaso.',
      },
      {
        sign: 'Flores secaram',
        likelyCause: 'Fim do ciclo da florada.',
        action: 'Corte as hastes secas perto das folhas para estimular novos brotos.',
      },
      {
        sign: 'Folhas com pó branco (parece farinha)',
        likelyCause: 'Fungo por falta de ventilação ou umidade nas folhas.',
        action: 'Deixe em local arejado e remova folhas muito afetadas.',
      },
      {
        sign: 'Ramos compridos e sem flor',
        likelyCause: 'Pouco sol no dia a dia.',
        action: 'Dê algumas horas de sol suave da manhã.',
      },
    ],
    sprite: {
      type: 'flowering',
      leafColor: 'verde',
      flowerColor: 'vermelha',
      potColor: 'rosa',
    },
  },
  {
    id: 'anturio',
    commonName: 'Antúrio',
    scientificName: 'Anthurium andraeanum',
    aliases: ['anturio', 'flor de cera'],
    description:
      'Clássico com folhas brilhantes em coração e flores vermelhas, rosas ou brancas que duram semanas.',
    wateringIntervalDays: 5,
    care: {
      light: 'Claridade indireta boa (sem sol direto nas folhas).',
      waterSummary: 'Regue quando a superfície da terra estiver quase seca.',
      humidity: 'Adora umidade moderada a alta.',
      petSafe: false,
      petNote: 'Tóxico para cães e gatos se mastigado.',
    },
    symptoms: [
      {
        sign: 'Pontas das folhas secas e marrons',
        likelyCause: 'Ar seco ou pouca água.',
        action: 'Mantenha a rega regular e coloque pedrinhas com água abaixo do pratinho.',
      },
      {
        sign: 'Folhas amarelando rápido',
        likelyCause: 'Água em excesso ou sol direto.',
        action: 'Diminua a frequência de rega e afaste de janela com sol forte.',
      },
      {
        sign: 'Flores ficando verdes ou pequenas',
        likelyCause: 'Pouca luz ou flor já antiga.',
        action: 'Mude para local mais claro (indireto) e corte flores velhas.',
      },
      {
        sign: 'Manchas pretas molhadas',
        likelyCause: 'Fungo por excesso de água e pouca ventilação.',
        action: 'Corte a folha afetada, reduza a rega e melhore a circulação de ar.',
      },
    ],
    sprite: {
      type: 'broadleaf',
      leafColor: 'verde_escuro',
      flowerColor: 'vermelha',
      potColor: 'terracota',
    },
  },
  {
    id: 'manjericao',
    commonName: 'Manjericão',
    scientificName: 'Ocimum basilicum',
    aliases: ['manjericao', 'alfavaca'],
    description:
      'Tempero cheiroso que adora sol e água frequente! Dica: sempre corte as pontinhas das flores para ele continuar dando muitas folhas.',
    wateringIntervalDays: 2,
    care: {
      light: 'Sol direto (pelo menos 4 horas por dia).',
      waterSummary: 'Terra levemente úmida todos os dias quentes, sem encharcar.',
      humidity: 'Normal, em local bem ventilado.',
      petSafe: true,
      petNote: 'Seguro para cães e gatos!',
    },
    symptoms: [
      {
        sign: 'Planta toda murcha e caída',
        likelyCause: 'Sede! Ele bebe bastante água no calor.',
        action: 'Regue logo de manhã ou no fim da tarde e ele levanta rapidinho.',
      },
      {
        sign: 'Folhas amarelando embaixo',
        likelyCause: 'Vaso muito pequeno, falta de nutrientes ou excesso de água.',
        action: 'Veja se a terra drena bem e considere mudar para um vaso maior.',
      },
      {
        sign: 'Dando muitas florzinhas no topo',
        likelyCause: 'Ciclo normal — mas faz as folhas ficarem pequenas.',
        action: 'Belisque ou corte os cachinhos de flor para ele voltar a encher de folhas.',
      },
      {
        sign: 'Folhas furadinhas ou enroladas',
        likelyCause: 'Pulgões ou lagartinhas atraídas pelo cheiro.',
        action: 'Lave suavemente com água e sabão neutro diluído no fim da tarde.',
      },
    ],
    sprite: {
      type: 'herb',
      leafColor: 'verde',
      flowerColor: 'nenhuma',
      potColor: 'terracota',
    },
  },
  {
    id: 'alecrim',
    commonName: 'Alecrim',
    scientificName: 'Salvia rosmarinus',
    aliases: ['alecrim', 'rosemary'],
    description:
      'Tempero perfumado mediterrâneo: ama sol pleno e vento, e detesta terra encharcada.',
    wateringIntervalDays: 5,
    care: {
      light: 'Sol direto por várias horas por dia.',
      waterSummary: 'Regue apenas quando a terra secar por cima.',
      humidity: 'Prefere clima mais seco e ventilado.',
      petSafe: true,
      petNote: 'Seguro para cães e gatos em pequenas quantidades.',
    },
    symptoms: [
      {
        sign: 'Ramos secando de baixo para cima',
        likelyCause: 'Raiz sufocada por excesso de água ou vaso pequeno.',
        action: 'Espere secar entre regas e use terra bem soltinha.',
      },
      {
        sign: 'Folhas murchas e moles',
        likelyCause: 'Sede ou água demais apodrecendo a raiz.',
        action: 'Toque a terra: se seca, regue; se molhada, deixe drenar ao sol.',
      },
      {
        sign: 'Pó branco nas pontinhas',
        likelyCause: 'Umidade alta e pouco vento.',
        action: 'Coloque em lugar mais aberto com sol e brisa.',
      },
      {
        sign: 'Crescendo fraco e caído',
        likelyCause: 'Falta de sol direto.',
        action: 'Leve para janela ensolarada ou varanda.',
      },
    ],
    sprite: {
      type: 'herb',
      leafColor: 'azulada',
      flowerColor: 'nenhuma',
      potColor: 'creme',
    },
  },
  {
    id: 'hortela',
    commonName: 'Hortelã',
    scientificName: 'Mentha spicata',
    aliases: ['hortela', 'menta'],
    description:
      'Refrescante e vigorosa! Cresce rápido quando tem terra úmida, sol suave e podas frequentes para colher.',
    wateringIntervalDays: 2,
    care: {
      light: 'Sol da manhã ou meia-sombra bem clara.',
      waterSummary: 'Gosta de terra úmida com frequência, principalmente no calor.',
      humidity: 'Gosta de umidade moderada.',
      petSafe: true,
      petNote: 'Segura em pequena quantidade, mas evite exageros se o pet comer muito.',
    },
    symptoms: [
      {
        sign: 'Ramos caídos e folhas tristes',
        likelyCause: 'Falta de água ou sol forte da tarde.',
        action: 'Regue bem e proteja do sol muito quente do meio-dia.',
      },
      {
        sign: 'Pontinhos cor de ferrugem atrás da folha',
        likelyCause: 'Fungo chamado ferrugem por folhas molhadas à noite.',
        action: 'Regue só pela manhã direto na terra e retire folhas manchadas.',
      },
      {
        sign: 'Ramos compridos sem muitas folhas',
        likelyCause: 'Falta de poda ou pouca luz.',
        action: 'Pode a metade dos ramos para ela brotar cheia de novo!',
      },
      {
        sign: 'Folhas amarelas na base',
        likelyCause: 'Raízes apertadas no vaso (ela cresce muito rápido).',
        action: 'Transplante para um vaso um pouco mais largo.',
      },
    ],
    sprite: {
      type: 'herb',
      leafColor: 'verde',
      flowerColor: 'nenhuma',
      potColor: 'verde',
    },
  },
  {
    id: 'palmeira-rafis',
    commonName: 'Palmeira-Ráfis',
    scientificName: 'Rhapis excelsa',
    aliases: ['palmeira rafis', 'palmeira dama', 'rafis'],
    description:
      'Palmeira elegante e super adaptável para dentro de casa. Traz frescor para salas e varandas cobertas.',
    wateringIntervalDays: 6,
    care: {
      light: 'Meia-sombra ou luz indireta.',
      waterSummary: 'Regue quando os primeiros centímetros da terra estiverem secos.',
      humidity: 'Aprecia borrifadas leves em dias secos.',
      petSafe: true,
      petNote: 'Segura para cães e gatos!',
    },
    symptoms: [
      {
        sign: 'Pontas das folhas secas',
        likelyCause: 'Ar seco, ar-condicionado ou falta de água.',
        action: 'Afaste do ar-condicionado, borrife água e apare só a pontinha seca.',
      },
      {
        sign: 'Folhas inteiras amarelando',
        likelyCause: 'Excesso de água ou sol direto forte.',
        action: 'Espaçe mais as regas e confira se não há água parada no prato.',
      },
      {
        sign: 'Manchas amareladas ou teinhas finas',
        likelyCause: 'Ácaros em ambiente muito seco.',
        action: 'Lave as folhas com água corrente suave ou pano úmido.',
      },
      {
        sign: 'Folhas pálidas',
        likelyCause: 'Falta de adubação leve ou excesso de sol.',
        action: 'Adube a cada 2-3 meses na primavera/verão.',
      },
    ],
    sprite: {
      type: 'palm',
      leafColor: 'verde_escuro',
      flowerColor: 'nenhuma',
      potColor: 'terracota',
    },
  },
  {
    id: 'ficus-lyrata',
    commonName: 'Ficus Lyrata (Figueira-Lira)',
    scientificName: 'Ficus lyrata',
    aliases: ['ficus', 'ficus lyrata', 'figueira lira'],
    description:
      'Famosa pelas folhas enormes em formato de violino. Gosta de rotina fixa, boa luz indireta e não curte ficar mudando de lugar.',
    wateringIntervalDays: 7,
    care: {
      light: 'Muita luz indireta ou sol suave da manhã.',
      waterSummary: 'Regue quando os 3-4 cm de cima da terra secarem.',
      humidity: 'Umidade moderada; limpe as folhas grandes da poeira.',
      petSafe: false,
      petNote: 'A seiva leitosa é irritante para cães e gatos.',
    },
    symptoms: [
      {
        sign: 'Folhas caindo de repente',
        likelyCause: 'Mudança de lugar, corrente de ar frio ou estresse de rega.',
        action: 'Escolha um lugar fixo bem claro e evite ficar movendo o vaso.',
      },
      {
        sign: 'Manchas marrons grandes nas folhas de baixo',
        likelyCause: 'Excesso de água na raiz.',
        action: 'Deixe a terra secar bem antes de regar de novo e cheque a drenagem.',
      },
      {
        sign: 'Pontinhos avermelhados nas folhas novas',
        likelyCause: 'Edema por rega irregular (muito seca, depois muita água).',
        action: 'Mantenha regas regulares e costumam sumir quando a folha cresce.',
      },
      {
        sign: 'Bordas secas e crocantes',
        likelyCause: 'Sede ou ar seco demais.',
        action: 'Não deixe passar muito tempo seca e limpe as folhas com pano úmido.',
      },
    ],
    sprite: {
      type: 'broadleaf',
      leafColor: 'verde',
      flowerColor: 'nenhuma',
      potColor: 'creme',
    },
  },
  {
    id: 'pacova',
    commonName: 'Pacová (Babosa-de-Pau)',
    scientificName: 'Philodendron martianum',
    aliases: ['pacova', 'filodendro pacova'],
    description:
      'Nativa brasileira de folhas bem grossas e brilhantes. Guarda água nos caules gordinhos e é muito fácil de manter.',
    wateringIntervalDays: 7,
    care: {
      light: 'Meia-sombra ou luz indireta clarinha.',
      waterSummary: 'Regue quando a terra secar por cima; não encharque.',
      humidity: 'Gosta de umidade normal a alta.',
      petSafe: false,
      petNote: 'Tóxica se mastigada por pets.',
    },
    symptoms: [
      {
        sign: 'Caules moles e folhas amarelas',
        likelyCause: 'Água demais acumulada nos caules e raízes.',
        action: 'Pare de regar até secar bem e tire o excesso do pratinho.',
      },
      {
        sign: 'Manchas secas amareladas no meio da folha',
        likelyCause: 'Sol direto queimando a folha.',
        action: 'Mova para local sem sol forte direto.',
      },
      {
        sign: 'Folhas caídas para os lados',
        likelyCause: 'Sede ou vaso pequeno.',
        action: 'Confira a umidade da terra e regue se estiver seca.',
      },
      {
        sign: 'Folhas sem brilho',
        likelyCause: 'Poeira acumulada.',
        action: 'Passe um paninho macio úmido delicadamente.',
      },
    ],
    sprite: {
      type: 'broadleaf',
      leafColor: 'verde',
      flowerColor: 'nenhuma',
      potColor: 'terracota',
    },
  },
  {
    id: 'maranta',
    commonName: 'Maranta (Calathea / Rezadeira)',
    scientificName: 'Calathea makoyana',
    aliases: ['maranta', 'calathea', 'planta rezadeira', 'maranta pavão'],
    description:
      'Chamada de rezadeira porque levanta suas folhas estampadas à noite! Gosta de umidade e água descansada.',
    wateringIntervalDays: 4,
    care: {
      light: 'Sombra bem clara ou meia-sombra (nunca sol direto).',
      waterSummary: 'Mantenha a terra levemente úmida, sem encharcar.',
      humidity: 'Ama umidade! Ótima para perto de outras plantas.',
      petSafe: true,
      petNote: '100% segura para cães e gatos!',
    },
    symptoms: [
      {
        sign: 'Folhas enrolando como canudinhos',
        likelyCause: 'Sede, ar muito seco ou calor excessivo.',
        action: 'Regue e borrife água ao redor; ela desenrola quando hidratada.',
      },
      {
        sign: 'Bordas secas e queimadas',
        likelyCause: 'Ar seco ou excesso de cloro na água.',
        action: 'Deixe a água descansar 24h num regador antes de usar.',
      },
      {
        sign: 'Desenhos das folhas perdendo a cor',
        likelyCause: 'Claridade forte demais.',
        action: 'Coloque em um cantinho mais sombreado.',
      },
      {
        sign: 'Folhas de baixo amarelas',
        likelyCause: 'Excesso de água na base.',
        action: 'Dê uma leve pausa até a superfície da terra secar.',
      },
    ],
    sprite: {
      type: 'broadleaf',
      leafColor: 'variegada',
      flowerColor: 'nenhuma',
      potColor: 'verde',
    },
  },
  {
    id: 'rosa-do-deserto',
    commonName: 'Rosa-do-Deserto',
    scientificName: 'Adenium obesum',
    aliases: ['rosa do deserto', 'adenium'],
    description:
      'Escultural com seu tronco gordinho (caudex) e flores lindas! Precisa de sol pleno e solo super bem drenado.',
    wateringIntervalDays: 8,
    care: {
      light: 'Sol direto pelo menos 4 a 6 horas por dia.',
      waterSummary: 'Regue só quando o substrato secar totalmente.',
      humidity: 'Prefere clima quente e seco.',
      petSafe: false,
      petNote: 'Sua seiva é tóxica para cães e gatos.',
    },
    symptoms: [
      {
        sign: 'Tronco (caudex) mole ao apertar',
        likelyCause: 'Pode ser sede forte OU podridão por água demais.',
        action: 'Se a terra está seca há dias, regue; se molhada, verifique se há parte escura mole.',
      },
      {
        sign: 'Folhas amarelando e caindo no frio',
        likelyCause: 'Dormência natural do inverno ou mudança de lugar.',
        action: 'Normal no frio! Reduza bem as regas até esquentar.',
      },
      {
        sign: 'Não dá flores',
        likelyCause: 'Pouco sol direto.',
        action: 'Coloque no ponto mais ensolarado da casa.',
      },
      {
        sign: 'Botões caindo',
        likelyCause: 'Falta de água durante a floração ou vento frio.',
        action: 'Mantenha regas regulares só quando secar, sem encharcar.',
      },
    ],
    sprite: {
      type: 'bonsai',
      leafColor: 'verde',
      flowerColor: 'rosa',
      potColor: 'terracota',
    },
  },
  {
    id: 'planta-jade',
    commonName: 'Planta-Jade (Árvore-da-Amizade)',
    scientificName: 'Crassula ovata',
    aliases: ['planta jade', 'jade', 'arvore da amizade'],
    description:
      'Suculenta que parece uma mini árvore! Folhas carnudas e brilhantes que simbolizam boa sorte e duram décadas.',
    wateringIntervalDays: 10,
    care: {
      light: 'Sol da manhã ou muita luz direta filtrada.',
      waterSummary: 'Regue quando a terra estiver completamente seca.',
      humidity: 'Ambiente seco e arejado.',
      petSafe: false,
      petNote: 'Tóxica se ingerida por cães e gatos.',
    },
    symptoms: [
      {
        sign: 'Folhas moles, enrugadas e meio murchas',
        likelyCause: 'Falta de água se a terra estiver seca; excesso se molhada.',
        action: 'Toque a terra antes de decidir! Na dúvida, espere secar.',
      },
      {
        sign: 'Folhas caindo verdes e inteiras',
        likelyCause: 'Excesso de água ou falta de luz.',
        action: 'Diminua as regas e aproxime de uma janela iluminada.',
      },
      {
        sign: 'Bordas das folhas avermelhadas',
        likelyCause: 'Bastante sol — na verdade é saudável e bonito!',
        action: 'Se não houver queimadura marrom, não precisa mudar nada.',
      },
      {
        sign: 'Pontinhos brancos nas folhas',
        likelyCause: 'Sais minerais da água ou cochonilha.',
        action: 'Se sair fácil com pano úmido, são minerais; se algodoado, limpe com álcool 70%.',
      },
    ],
    sprite: {
      type: 'bonsai',
      leafColor: 'verde',
      flowerColor: 'nenhuma',
      potColor: 'creme',
    },
  },
  {
    id: 'dinheiro-em-penca',
    commonName: 'Dinheiro-em-Penca (Tostão)',
    scientificName: 'Callisia repens',
    aliases: ['dinheiro em penca', 'tostao', 'callisia'],
    description:
      'Forma uma almofadinha fofa e cascata de microfolhas verdes ou roxinhas. Cresce rápido e enche o vaso!',
    wateringIntervalDays: 3,
    care: {
      light: 'Meia-sombra bem clarinha ou sol suave da manhã.',
      waterSummary: 'Regue com regularidade direto na terra (evite molhar o miolo fechado).',
      humidity: 'Gosta de umidade moderada.',
      petSafe: true,
      petNote: 'Geralmente segura para pets.',
    },
    symptoms: [
      {
        sign: 'Ramos secos perto da terra',
        likelyCause: 'Falta de água ou sombra excessiva.',
        action: 'Regue um pouco mais perto da terra e leve para local mais claro.',
      },
      {
        sign: 'Centro apodrecendo e escuro',
        likelyCause: 'Água acumulada no meio das folhas muito fechadas.',
        action: 'Regue pela borda do vaso ou pelo pratinho por 10 minutos.',
      },
      {
        sign: 'Ramos compridos e pelados',
        likelyCause: 'Falta de claridade.',
        action: 'Pode as pontas compridas e deixe onde pegue mais luz.',
      },
      {
        sign: 'Folhas queimadas e pálidas',
        likelyCause: 'Sol forte da tarde.',
        action: 'Proteja do sol das 11h às 15h.',
      },
    ],
    sprite: {
      type: 'trailing',
      leafColor: 'verde',
      flowerColor: 'nenhuma',
      potColor: 'terracota',
    },
  },
  {
    id: 'colar-de-perolas',
    commonName: 'Colar-de-Pérolas',
    scientificName: 'Curio rowleyanus',
    aliases: ['colar de perolas', 'senecio'],
    description:
      'Suculenta pendente única, cheia de bolinhas verdes que parecem contas de colar. Linda em vasos suspensos!',
    wateringIntervalDays: 10,
    care: {
      light: 'Bastante luz indireta e sol bem suave no topo do vaso.',
      waterSummary: 'Só regue quando as bolinhas ficarem levemente foscas/murchas.',
      humidity: 'Ambiente seco e ventilado.',
      petSafe: false,
      petNote: 'Tóxica se mastigada por cães e gatos.',
    },
    symptoms: [
      {
        sign: 'Bolinhas moles e explodindo/meladas',
        likelyCause: 'Água em excesso!',
        action: 'Pare de regar na hora e retire os fios escurecidos.',
      },
      {
        sign: 'Bolinhas murchas e com formato de gotinha',
        likelyCause: 'Está pedindo água — sinal clássico de sede!',
        action: 'Regue bem até escorrer e espere secar totalmente antes da próxima.',
      },
      {
        sign: 'Topo do vaso ficando careca',
        likelyCause: 'Falta de luz batendo na terra do vaso.',
        action: 'Abaixe um pouco o vaso para pegar claridade por cima também.',
      },
      {
        sign: 'Ramos secos perto da raiz',
        likelyCause: 'Calor muito seco ou fio quebrado.',
        action: 'Enrole um fio saudável sobre a terra úmida para criar novas raízes.',
      },
    ],
    sprite: {
      type: 'trailing',
      leafColor: 'verde',
      flowerColor: 'nenhuma',
      potColor: 'azul',
    },
  },
  {
    id: 'begonia',
    commonName: 'Begônia Rex / Ornamental',
    scientificName: 'Begonia rex',
    aliases: ['begonia', 'begonia rex', 'asa de anjo'],
    description:
      'Folhas lindíssimas em tons de roxo, prata e verde que parecem pintadas à mão. Gosta de cantinho fresco sem sol direto.',
    wateringIntervalDays: 4,
    care: {
      light: 'Luz indireta boa, sem sol batendo direto.',
      waterSummary: 'Regue só a terra quando o topo secar; evite molhar as folhas.',
      humidity: 'Aprecia umidade no ar sem molhar a folhagem.',
      petSafe: false,
      petNote: 'Raízes e folhas são tóxicas para pets se ingeridas.',
    },
    symptoms: [
      {
        sign: 'Folhas caindo e caules moles',
        likelyCause: 'Excesso de água na terra.',
        action: 'Deixe secar um pouco mais entre regas e evite pratinho com água.',
      },
      {
        sign: 'Manchas secas e crocantes nas bordas',
        likelyCause: 'Ar muito seco ou vento.',
        action: 'Mantenha longe de janelas com vento forte e use bandeja com pedras úmidas.',
      },
      {
        sign: 'Manchas brancas parecendo pó',
        likelyCause: 'Fungo oídio por folhas molhadas e pouco ar.',
        action: 'Nunca borrife diretamente nas folhas e melhore a ventilação.',
      },
      {
        sign: 'Perdendo a cor roxa/prateada',
        likelyCause: 'Falta de claridade.',
        action: 'Mude para um lugar um pouquinho mais iluminado (sem sol direto).',
      },
    ],
    sprite: {
      type: 'flowering',
      leafColor: 'roxa',
      flowerColor: 'rosa',
      potColor: 'creme',
    },
  },
  {
    id: 'lavanda',
    commonName: 'Lavanda (Alfazema)',
    scientificName: 'Lavandula angustifolia',
    aliases: ['lavanda', 'alfazema'],
    description:
      'Perfumada e relaxante, ama muito sol e ar livre. Em apartamento, precisa ficar na janela mais ensolarada.',
    wateringIntervalDays: 5,
    care: {
      light: 'Sol pleno direto (mínimo 5-6 horas por dia).',
      waterSummary: 'Regue quando a terra secar por cima, sem encharcar.',
      humidity: 'Prefere clima mais seco e ventilado.',
      petSafe: false,
      petNote: 'Pode causar leve mal-estar se ingerida em quantidade por pets.',
    },
    symptoms: [
      {
        sign: 'Ramos caídos e folhas acinzentadas murchas',
        likelyCause: 'Pode ser sede OU excesso de água em local abafado.',
        action: 'Confira a terra com o dedo: se seca, regue; se úmida, dê mais sol e ar.',
      },
      {
        sign: 'Folhas ficando pretas na base',
        likelyCause: 'Terra segurando umidade demais.',
        action: 'Reduza as regas e garanta drenagem livre.',
      },
      {
        sign: 'Crescendo torta e sem flores',
        likelyCause: 'Pouco sol direto.',
        action: 'Coloque no lugar mais ensolarado possível.',
      },
      {
        sign: 'Secando de baixo para cima',
        likelyCause: 'Vaso muito pequeno ou sede prolongada.',
        action: 'Troque para um vaso mais fundo com terra leve.',
      },
    ],
    sprite: {
      type: 'orchid',
      leafColor: 'azulada',
      flowerColor: 'roxa',
      potColor: 'creme',
    },
  },
  {
    id: 'bambu-da-sorte',
    commonName: 'Bambu-da-Sorte',
    scientificName: 'Dracaena sanderiana',
    aliases: ['bambu da sorte', 'lucky bamboo'],
    description:
      'Super prático e zen! Pode viver tanto na terra quanto num vasinho com água e pedrinhas.',
    wateringIntervalDays: 6,
    care: {
      light: 'Meia-sombra ou claridade suave sem sol direto.',
      waterSummary: 'Se na terra, regue ao secar em cima; se na água, troque a água toda semana.',
      humidity: 'Umidade normal de casa.',
      petSafe: false,
      petNote: 'Tóxico para cães e gatos se mordido.',
    },
    symptoms: [
      {
        sign: 'Caule ficando amarelo',
        likelyCause: 'Sol direto, água com muito cloro ou apodrecimento.',
        action: 'Use água filtrada/descansada e corte fora a parte já amarela.',
      },
      {
        sign: 'Pontas das folhas secas',
        likelyCause: 'Ar muito seco ou excesso de cloro na água.',
        action: 'Troque para água filtrada e afaste do vento forte.',
      },
      {
        sign: 'Água do vaso ficando verde ou com cheiro',
        likelyCause: 'Algas por excesso de luz no vidro ou demora para trocar.',
        action: 'Lave as pedrinhas e o vaso e coloque água limpa toda semana.',
      },
      {
        sign: 'Folhas pálidas e finas',
        likelyCause: 'Sombra escura demais.',
        action: 'Leve para um local com mais claridade indireta.',
      },
    ],
    sprite: {
      type: 'zz',
      leafColor: 'verde',
      flowerColor: 'nenhuma',
      potColor: 'azul',
    },
  },
  {
    id: 'pata-de-elefante',
    commonName: 'Pata-de-Elefante',
    scientificName: 'Beaucarnea recurvata',
    aliases: ['pata de elefante', 'nolina'],
    description:
      'Muito resistente e escultural: guarda bastante água no tronco largo e tem cabeleira de folhas finas e longas.',
    wateringIntervalDays: 12,
    care: {
      light: 'Bastante luz ou sol suave da manhã.',
      waterSummary: 'Pouca água: espere a terra secar bem antes de regar.',
      humidity: 'Prefere clima mais seco a normal.',
      petSafe: true,
      petNote: 'Segura para cães e gatos (só costumam brincar com as folhas!).',
    },
    symptoms: [
      {
        sign: 'Tronco amolecendo na base',
        likelyCause: 'Excesso de água apodrecendo as raízes.',
        action: 'Suspenda totalmente as regas e cheque se o vaso drena bem.',
      },
      {
        sign: 'Pontinhas das folhas secas',
        likelyCause: 'Muito comum pelo ar seco ou toque constante nas pontas.',
        action: 'Apare apenas a pontinha seca com tesoura sem cortar a parte verde.',
      },
      {
        sign: 'Folhas amarelando por dentro',
        likelyCause: 'Renovação natural das folhas de baixo ou água em excesso.',
        action: 'Se forem só as de baixo, puxe suavemente; senão, espaçe as regas.',
      },
      {
        sign: 'Crescimento muito lento',
        likelyCause: 'Normal da espécie! Ela cresce bem devagar.',
        action: 'Tenha paciência e garanta bastante claridade.',
      },
    ],
    sprite: {
      type: 'palm',
      leafColor: 'verde',
      flowerColor: 'nenhuma',
      potColor: 'terracota',
    },
  },
  {
    id: 'hera-inglesa',
    commonName: 'Hera-Inglesa',
    scientificName: 'Hedera helix',
    aliases: ['hera', 'hera inglesa'],
    description:
      'Trepadeira clássica de folhas recortadas em estrelinha. Fica linda em prateleiras altas e locais fresquinhos.',
    wateringIntervalDays: 5,
    care: {
      light: 'Meia-sombra bem iluminada e fresca.',
      waterSummary: 'Regue quando o topo da terra estiver seco.',
      humidity: 'Gosta de umidade e borrifadas leves no calor.',
      petSafe: false,
      petNote: 'Tóxica para cães e gatos se ingerida.',
    },
    symptoms: [
      {
        sign: 'Folhas ficando secas e quebradiças',
        likelyCause: 'Calor excessivo ou falta de água.',
        action: 'Leve para lugar mais fresco e borrife água leve nas folhas.',
      },
      {
        sign: 'Teinhas finas e folhas pontilhadas',
        likelyCause: 'Ácaro vermelho (ama ambiente quente e seco).',
        action: 'Dê um banho suave nas folhas embaixo da torneira e aumente a umidade.',
      },
      {
        sign: 'Folhas amarelas e caindo',
        likelyCause: 'Terra encharcada ou escura demais.',
        action: 'Regue menos e deixe perto de janela clara sem sol forte.',
      },
      {
        sign: 'Ramos ficando compridos sem folhas',
        likelyCause: 'Pouca luz.',
        action: 'Pode as pontas e aproxime de uma janela iluminada.',
      },
    ],
    sprite: {
      type: 'trailing',
      leafColor: 'verde_escuro',
      flowerColor: 'nenhuma',
      potColor: 'verde',
    },
  },
];
