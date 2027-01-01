export interface DetailLabels {
  back: string;
  notFound: string;
  notFoundAction: string;
  level: string;
  access: string;
  premium: string;
  free: string;
  rawExp: string;
  vocation: string;
  loot: string;
  setup: string;
  gear: string;
  monsters: string;
  monster: string;
  monsterExp: string;
  health: string;
  charmPoints: string;
  resistances: string;
  requirements: string;
  imbuements: string;
  trinkets: string;
  valuableDrop: string;
  map: string;
  city: string;
  skills: string;
  more: string;
}

// eslint-disable-next-line complexity
export function buildHuntingDetailLabels(isPl: boolean): DetailLabels {
  return {
    back: isPl ? '← Wróć do listy' : '← Back to list',
    notFound: isPl ? 'Nie znaleziono miejsca' : 'Place not found',
    notFoundAction: isPl ? 'Wróć do listy' : 'Back to list',
    level: isPl ? 'Poziom' : 'Level',
    access: isPl ? 'Dostęp' : 'Access',
    premium: isPl ? 'Premium' : 'Premium',
    free: isPl ? 'Darmowy' : 'Free',
    rawExp: 'Raw EXP/h',
    vocation: isPl ? 'Profesja' : 'Vocation',
    loot: 'Loot/h',
    setup: isPl ? 'Czym bić' : 'What to use',
    gear: isPl ? 'Przygotowanie i drop' : 'Preparation and drop',
    monster: isPl ? 'Potwór' : 'Creature',
    monsterExp: 'EXP',
    monsters: isPl ? 'Potwory' : 'Monsters',
    health: isPl ? 'HP' : 'HP',
    charmPoints: isPl ? 'Charm points' : 'Charm points',
    resistances: isPl ? 'Odporności' : 'Resistances',
    requirements: isPl ? 'Wymagane questy' : 'Required quests',
    imbuements: isPl ? 'Imbuementy' : 'Imbuements',
    trinkets: isPl ? 'Trinkety' : 'Trinkets',
    valuableDrop: isPl ? 'Wartościowy drop' : 'Valuable drop',
    map: isPl ? 'Mapa' : 'Map',
    city: isPl ? 'Miasto' : 'City',
    skills: isPl ? 'Zalecane skille' : 'Recommended skills',
    more: isPl ? 'Więcej (po angielsku)' : 'More',
  };
}
