import { Constitution, Faction, Family, Rarity } from '../types';

// Facções
export const FACTIONS: Faction[] = [
  {
    id: 'righteous',
    name: 'Seita Ortodoxa',
    description: 'Seguem o caminho da justiça e da retidão. Focados em ajudar os fracos.',
    bonus: {
      cultivation: 10,
      combat: 5,
      alchemy: 8,
      forging: 5,
    },
  },
  {
    id: 'demonic',
    name: 'Seita Demoníaca',
    description: 'Buscam poder através de métodos não convencionais. Fortes em combate.',
    bonus: {
      cultivation: 8,
      combat: 15,
      alchemy: 5,
      forging: 5,
    },
  },
  {
    id: 'neutral',
    name: 'Cultivador Solitário',
    description: 'Não se alinham com nenhuma seita. Equilibrados em todas áreas.',
    bonus: {
      cultivation: 7,
      combat: 7,
      alchemy: 7,
      forging: 7,
    },
  },
  {
    id: 'crafting',
    name: 'Guilda dos Artesãos',
    description: 'Especialistas em alquimia e forja. Mestres na criação de itens.',
    bonus: {
      cultivation: 5,
      combat: 3,
      alchemy: 15,
      forging: 15,
    },
  },
];

// Famílias
export const FAMILIES: Family[] = [
  {
    id: 'noble',
    name: 'Família Nobre',
    description: 'Família rica e influente com vastos recursos.',
    advantages: [
      'Começa com 500 moedas de ouro',
      'Acesso a técnicas raras',
      '+20% ganho de experiência',
    ],
    disadvantages: [
      'Alvo de invejosos',
      'Expectativas altas da família',
    ],
    startingResources: {
      gold: 400,
      spiritStones: 30,
    },
  },
  {
    id: 'merchant',
    name: 'Família Mercante',
    description: 'Comerciantes habilidosos com boas conexões.',
    advantages: [
      'Descontos de 20% em lojas',
      'Começa com 300 moedas de ouro',
      'Habilidade de negociação aprimorada',
    ],
    disadvantages: [
      'Menor talento natural para cultivo',
    ],
    startingResources: {
      gold: 200,
      spiritStones: 20,
    },
  },
  {
    id: 'warrior',
    name: 'Família Guerreira',
    description: 'Linhagem de guerreiros poderosos.',
    advantages: [
      '+5 Força inicial',
      '+5 Agilidade inicial',
      'Técnicas de combate avançadas',
    ],
    disadvantages: [
      'Menor afinidade com alquimia',
      'Recursos iniciais limitados',
    ],
    startingResources: {
      gold: 50,
      spiritStones: 15,
    },
  },
  {
    id: 'scholar',
    name: 'Família Erudita',
    description: 'Estudiosos dedicados às artes do cultivo.',
    advantages: [
      '+5 Inteligência inicial',
      '+5 Sabedoria inicial',
      'Velocidade de cultivo aumentada',
    ],
    disadvantages: [
      'Constituição física mais fraca',
      'Menos experiência em combate',
    ],
    startingResources: {
      gold: 100,
      spiritStones: 25,
    },
  },
  {
    id: 'commoner',
    name: 'Plebeu',
    description: 'Origem humilde, mas com grande determinação.',
    advantages: [
      'Sem expectativas, sem pressão',
      'Aprende 30% mais rápido',
      'Maior força de vontade',
    ],
    disadvantages: [
      'Recursos iniciais muito limitados',
      'Sem conexões influentes',
    ],
    startingResources: {
      gold: 0,
      spiritStones: 5,
    },
  },
];

// Constituições Especiais (14 tipos)
export const CONSTITUTIONS: Constitution[] = [
  {
    id: 'ancient_phoenix',
    name: 'Constituição de Fênix Ancestral',
    rarity: Rarity.MITICO,
    description: 'Uma das constituições mais raras. Permite renascer das cinzas.',
    advantages: [
      'Regeneração extremamente rápida',
      'Afinidade com elemento fogo',
      '+100% velocidade de cultivo',
      'Habilidade: Renascimento das Cinzas',
    ],
    disadvantages: [
      'Consumo dobrado de recursos',
      'Chama atenção indesejada',
    ],
    cultivationBonus: 100,
    specialAbility: 'Renascimento das Cinzas: Revive com 50% HP uma vez por dia',
  },
  {
    id: 'divine_dragon',
    name: 'Constituição de Dragão Divino',
    rarity: Rarity.MITICO,
    description: 'Corpo de dragão divino. Força incomparável.',
    advantages: [
      'Força física suprema',
      'Defesa natural extrema',
      '+80% poder de combate',
      'Afinidade com todos elementos',
    ],
    disadvantages: [
      'Cultivo mais lento inicialmente',
      'Difícil de controlar o poder',
    ],
    cultivationBonus: 80,
    specialAbility: 'Transformação Dracônica: Aumenta todos atributos em 50% por 10 min',
  },
  {
    id: 'void_body',
    name: 'Corpo do Vazio',
    rarity: Rarity.LENDARIO,
    description: 'Pode absorver e anular qualquer energia.',
    advantages: [
      'Absorve energia de ataques',
      'Imunidade a venenos',
      '+60% velocidade de cultivo',
    ],
    disadvantages: [
      'Instável em níveis baixos',
      'Difícil de controlar',
    ],
    cultivationBonus: 60,
    specialAbility: 'Absorção do Vazio: Absorve 30% do dano recebido como energia',
  },
  {
    id: 'stellar_body',
    name: 'Corpo Estelar',
    rarity: Rarity.LENDARIO,
    description: 'Corpo formado pela essência das estrelas.',
    advantages: [
      'Afinidade com energia estelar',
      '+50% poder durante a noite',
      'Regeneração de energia aumentada',
    ],
    disadvantages: [
      '-20% poder durante o dia',
    ],
    cultivationBonus: 50,
    specialAbility: 'Poder das Estrelas: Invoca energia estelar para atacar',
  },
  {
    id: 'thunder_bone',
    name: 'Ossos de Trovão',
    rarity: Rarity.EPICO,
    description: 'Ossos imbuídos com poder do trovão.',
    advantages: [
      'Velocidade extrema',
      'Ataques com elemento trovão',
      '+40% agilidade',
    ],
    disadvantages: [
      'Defesa reduzida',
    ],
    cultivationBonus: 40,
    specialAbility: 'Relâmpago Veloz: Movimento instantâneo em curta distância',
  },
  {
    id: 'ice_heart',
    name: 'Coração de Gelo',
    rarity: Rarity.EPICO,
    description: 'Coração gelado que permite controle sobre o gelo.',
    advantages: [
      'Afinidade com elemento gelo',
      'Resistência a ilusões',
      '+35% poder mágico',
    ],
    disadvantages: [
      'Emoções suprimidas',
    ],
    cultivationBonus: 35,
    specialAbility: 'Domínio Glacial: Congela área ao redor',
  },
  {
    id: 'sword_bone',
    name: 'Ossos de Espada',
    rarity: Rarity.EPICO,
    description: 'Ossos afiados como espadas. Mestre natural com lâminas.',
    advantages: [
      '+50% dano com espadas',
      'Compreensão de técnicas de espada',
      'Pode criar lâminas de qi',
    ],
    disadvantages: [
      'Menos efetivo com outras armas',
    ],
    cultivationBonus: 30,
    specialAbility: 'Manifestação de Lâmina: Cria espadas de energia pura',
  },
  {
    id: 'jade_body',
    name: 'Corpo de Jade',
    rarity: Rarity.RARO,
    description: 'Corpo resistente como jade. Excelente defesa.',
    advantages: [
      '+40% defesa',
      'Resistência a venenos',
      'Longevidade aumentada',
    ],
    disadvantages: [
      'Velocidade reduzida',
    ],
    cultivationBonus: 25,
    specialAbility: 'Pele de Jade: Aumenta defesa em 100% por 5 min',
  },
  {
    id: 'wood_spirit',
    name: 'Espírito da Madeira',
    rarity: Rarity.RARO,
    description: 'Conexão profunda com a natureza.',
    advantages: [
      'Regeneração natural',
      'Afinidade com plantas',
      '+30% eficiência em alquimia',
    ],
    disadvantages: [
      'Fraco contra fogo',
    ],
    cultivationBonus: 20,
    specialAbility: 'Benção da Natureza: Cura aliados próximos',
  },
  {
    id: 'fire_veins',
    name: 'Veias de Fogo',
    rarity: Rarity.RARO,
    description: 'Sangue quente como fogo. Poder destrutivo.',
    advantages: [
      'Afinidade com elemento fogo',
      '+35% dano de fogo',
      'Resistência ao frio',
    ],
    disadvantages: [
      'Temperamento explosivo',
    ],
    cultivationBonus: 25,
    specialAbility: 'Explosão Ígnea: Libera chamas devastadoras',
  },
  {
    id: 'yin_body',
    name: 'Corpo Yin Puro',
    rarity: Rarity.INCOMUM,
    description: 'Energia Yin extremamente pura.',
    advantages: [
      '+25% cultivo de técnicas Yin',
      'Afinidade com energia lunar',
      'Aparência preservada',
    ],
    disadvantages: [
      'Fraco contra energia Yang',
    ],
    cultivationBonus: 15,
    specialAbility: 'Domínio Yin: Enfraquece inimigos próximos',
  },
  {
    id: 'yang_body',
    name: 'Corpo Yang Puro',
    rarity: Rarity.INCOMUM,
    description: 'Energia Yang extremamente pura.',
    advantages: [
      '+25% cultivo de técnicas Yang',
      'Afinidade com energia solar',
      'Resistência aumentada',
    ],
    disadvantages: [
      'Fraco contra energia Yin',
    ],
    cultivationBonus: 15,
    specialAbility: 'Explosão Yang: Libera energia Yang devastadora',
  },
  {
    id: 'earth_body',
    name: 'Corpo da Terra',
    rarity: Rarity.INCOMUM,
    description: 'Constituição sólida como a terra.',
    advantages: [
      '+20% defesa',
      '+20% força',
      'Estabilidade aumentada',
    ],
    disadvantages: [
      '-15% agilidade',
    ],
    cultivationBonus: 10,
    specialAbility: 'Armadura de Terra: Cria barreira de pedra',
  },
  {
    id: 'mortal_body',
    name: 'Corpo Mortal Superior',
    rarity: Rarity.COMUM,
    description: 'Corpo mortal bem desenvolvido. Nada especial, mas equilibrado.',
    advantages: [
      'Sem fraquezas elementais',
      'Desenvolvimento equilibrado',
    ],
    disadvantages: [
      'Sem habilidades especiais',
    ],
    cultivationBonus: 5,
    specialAbility: 'Determinação Mortal: Aumenta força de vontade',
  },
];

// Chances de obter cada raridade
export const CONSTITUTION_CHANCES = {
  [Rarity.COMUM]: 0.60,        // 60%
  [Rarity.INCOMUM]: 0.25,       // 25%
  [Rarity.RARO]: 0.10,          // 10%
  [Rarity.EPICO]: 0.04,         // 4%
  [Rarity.LENDARIO]: 0.0095,    // 0.95%
  [Rarity.MITICO]: 0.0005,      // 0.05%
};

// Função para sortear constituição
export const rollConstitution = (): Constitution | null => {
  const roll = Math.random();
  let cumulative = 0;

  for (const [rarity, chance] of Object.entries(CONSTITUTION_CHANCES)) {
    cumulative += chance;
    if (roll <= cumulative) {
      const constitutionsOfRarity = CONSTITUTIONS.filter(c => c.rarity === rarity);
      if (constitutionsOfRarity.length === 0) continue;
      return constitutionsOfRarity[Math.floor(Math.random() * constitutionsOfRarity.length)];
    }
  }

  return null;
};
