import type { BoostableBossDto, CreatureDetailDto, CreatureLootEntry } from '@shared/api-contract';

export type BoostedBossDetailEntry = CreatureDetailDto;

export const BOOSTED_BOSSES: BoostedBossDetailEntry[] = [
  {
    name: 'Abyssador',
    slug: 'Abyssador',
    imageUrl: 'https://static.tibia.com/images/library/abyssador.gif',
    boss: true,
    shortDescription:
      'Najtrudniejszy z bossów Warzone, bardzo mobilny i często staje się niewidzialny. Zadaje dużo obrażeń earth i fizycznych, a do tego potrafi bardzo mocno się leczyć.',
    accessQuest: 'Wymaga dostępu do Warzone 3.',
    location: 'Warzone 3.',
    soloLevel: '650+',
    groupLevel: '350+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'fala earth',
      'bomby earth',
      'niewidzialność i silne leczenie',
    ],
    resistances: {
      physical: 0,
      earth: -100,
      fire: -75,
      ice: -75,
      energy: -75,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: "Abyssador's Lash",
        chance: 'very common',
      },
      {
        name: 'Crystal Crossbow',
        chance: 'common',
      },
      {
        name: 'Crystalline Axe',
        chance: 'common',
      },
      {
        name: 'Crystalline Sword',
        chance: 'common',
      },
      {
        name: 'Decorative Ribbon',
        chance: 'uncommon',
      },
      {
        name: 'Mycological Bow',
        chance: 'uncommon',
      },
      {
        name: 'Mycological Mace',
        chance: 'uncommon',
      },
      {
        name: 'Shiny Blade',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Adventurer Group',
    slug: 'Adventurer-Group',
    imageUrl: 'https://static.tibia.com/images/library/adventurergroup.gif',
    boss: true,
    shortDescription:
      'To starcie z pięcioma przeciwnikami naraz, po jednym na każdą profesję, a po zejściu na czerwone HP przechodzą oni w silniejsze formy avatarów. Trzeba unikać bright crystalów z mana drainem i przygotować się, że po ich zabiciu pojawia się Fatal Bug.',
    accessQuest: 'Wymaga Jade Dragon Head i dostępu do The Roost of the Graveborn Quest.',
    location: 'Greenshore, arena questa The Roost of the Graveborn Quest.',
    soloLevel: '700+',
    groupLevel: '350+',
    attackStyle: [
      'mieszane obrażenia wszystkich żywiołów',
      'ataki dystansowe i wręcz',
      'formy avatarów z większą ochroną',
      'bright crystale z mana drainem',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Worn Guide Book',
        chance: 'rare',
      },
      {
        name: 'Ancient Crypt Rune',
        chance: 'rare',
        notes: 'Może wypaść dopiero po pełnym ukończeniu questa.',
      },
    ],
  },
  {
    name: 'Ahau',
    slug: 'Ahau',
    imageUrl: 'https://static.tibia.com/images/library/ahau.gif',
    boss: true,
    shortDescription:
      'Przywódca Iksów walczący głównie obrażeniami earth i fire. Najważniejsza mechanika to cztery życia oraz coraz większa strefa lawy po każdym odrodzeniu.',
    accessQuest:
      'Wymaga dostępu do Iksupan w Adventures of Galthen Quest i użycia The Key Intihuatac.',
    location: 'Iksupan, północna część trzeciego poziomu miasta, arena z niebieskimi płomieniami.',
    soloLevel: '300+',
    groupLevel: '220+',
    attackStyle: [
      'uderzenia wręcz z poisonem',
      'strike earth',
      'beam fire',
      'pierścienie i bomby earth',
    ],
    resistances: {
      physical: 0,
      earth: -100,
      fire: 0,
      ice: 25,
      energy: 0,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'gold coin',
        chance: 'very common',
      },
      {
        name: 'Great Health Potion',
        chance: 'common',
      },
      {
        name: 'Great Mana Potion',
        chance: 'common',
      },
      {
        name: 'Great Spirit Potion',
        chance: 'common',
      },
      {
        name: 'diamond',
        chance: 'common',
      },
      {
        name: 'bar of gold',
        chance: 'uncommon',
      },
      {
        name: 'Amber with a Bug',
        chance: 'uncommon',
      },
      {
        name: 'The Living Idol of Tukh',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Amenef The Burning',
    slug: 'Amenef-The-Burning',
    imageUrl: 'https://static.tibia.com/images/library/ameneftheburning.gif',
    boss: true,
    shortDescription:
      'Ognisty miniboss kultystów Fafnara z Kilmaresh. Sam zestaw ciosów nie jest skomplikowany, ale bije solidnie w zwarciu i premiuje graczy z ochroną na fire oraz energy.',
    accessQuest:
      'Miniboss linii Wanted w Kilmaresh Quest, dostępny przez teleport w Ruins of Nuur.',
    location: 'Ruins of Nuur, za teleportem wewnątrz ruin.',
    soloLevel: '250+',
    groupLevel: '180+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'obrażenia fire',
      'obrażenia energy',
      'presja w zwarciu',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: -75,
      ice: 25,
      energy: -75,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'crystal coin',
        chance: 'common',
      },
      {
        name: 'Mastermind Potion',
        chance: 'common',
      },
      {
        name: 'Blue Gem',
        chance: 'uncommon',
      },
      {
        name: 'Golden Mask',
        chance: 'uncommon',
      },
      {
        name: 'Focus Cape',
        chance: 'uncommon',
      },
      {
        name: 'Eye-Embroidered Veil',
        chance: 'rare',
      },
      {
        name: 'Tagralt-Inlaid Scabbard',
        chance: 'rare',
      },
      {
        name: 'Sea Horse Figurine',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Anomaly',
    slug: 'Anomaly',
    imageUrl: 'https://static.tibia.com/images/library/anomaly.gif',
    boss: true,
    shortDescription:
      'Boss z Heart of Destruction, który regularnie przechodzi w formę Charged Anomaly odporną na zwykły damage. Wtedy trzeba przeciągać go przez czerwone vortexy, bo to one zdejmują mu życie.',
    accessQuest:
      'Wymaga rozpoczęcia Heart of Destruction Quest i ukończenia dostępu do walki w Otherworld.',
    location: 'Otherworld, arena bossa w ścieżce ankrahmuńskiej.',
    soloLevel: '450+',
    groupLevel: '250+',
    attackStyle: [
      'uderzenia wręcz',
      'transformacja w Charged Anomaly',
      'silniejsze ciosy w formie naładowanej',
      'częsty retarget',
    ],
    resistances: {
      physical: -75,
      earth: -75,
      fire: -75,
      ice: -75,
      energy: -75,
      holy: -75,
      death: -75,
    },
    loot: [
      {
        name: 'Gold Token',
        chance: 'very common',
      },
      {
        name: 'Mysterious Remains',
        chance: 'very common',
      },
      {
        name: 'gold coin',
        chance: 'common',
      },
      {
        name: 'Great Spirit Potion',
        chance: 'common',
      },
      {
        name: 'great mana potion',
        chance: 'common',
      },
      {
        name: 'Curious Matter',
        chance: 'uncommon',
      },
      {
        name: 'Void Boots',
        chance: 'rare',
      },
      {
        name: 'Frozen Lightning',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Arbaziloth',
    slug: 'Arbaziloth',
    imageUrl: 'https://static.tibia.com/images/library/arbaziloth4spheres.gif',
    boss: true,
    shortDescription:
      'Finałowy boss No Rest for the Wicked Quest z wyraźną mechaniką faz i zdejmowania niewrażliwości wędką. Trzeba uważać na ciągłe przywołania, efekt Powerless i momenty, w których boss staje się nietykalny aż do przeciągnięcia go przez fioletowy ogień.',
    accessQuest:
      'Finał No Rest for the Wicked Quest, dostęp do areny na -3 poziomie Azzilon Castle.',
    location: 'Azzilon Castle.',
    soloLevel: '900+',
    groupLevel: '500+',
    attackStyle: [
      'uderzenia wręcz',
      'nakładanie Powerless',
      'okresowa niewrażliwość',
      'przywołania i wzmacniana faza końcowa',
    ],
    resistances: {
      physical: -75,
      earth: 0,
      fire: -75,
      ice: -75,
      energy: 0,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'Strong Mana Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Giant Ruby',
        chance: 'uncommon',
      },
      {
        name: 'Demonrage Sword',
        chance: 'rare',
      },
      {
        name: 'Demonfang Mask',
        chance: 'rare',
      },
      {
        name: 'Dreadfire Headpiece',
        chance: 'very rare',
      },
      {
        name: 'Hellstalker Visor',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Black Vixen',
    slug: 'Black-Vixen',
    imageUrl: 'https://static.tibia.com/images/library/vixen.gif',
    boss: true,
    shortDescription:
      'Liderka werefoxów walcząca na dystans i lubiąca znikanie oraz przywołania. Sama walka nie jest bardzo ciężka, ale paraliż, death beam i summon werefoxa potrafią szybko dołożyć obrażeń.',
    accessQuest: 'Solo boss w Grimvale Quest, część The Curse Spreads.',
    location: 'Cormaya, za Earth Portalem w jaskini werebestii.',
    soloLevel: '160+',
    groupLevel: '120+',
    attackStyle: [
      'atak dystansowy',
      'beam death',
      'paraliżujący stalagmite',
      'niewidzialność i summon werefoxa',
    ],
    resistances: {
      physical: 0,
      earth: -75,
      fire: 25,
      ice: -75,
      energy: -75,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'Fox Paw',
        chance: 'very common',
      },
      {
        name: 'Werefox Tail',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'Assassin Star',
        chance: 'common',
      },
      {
        name: 'Great Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Moonlight Crystals',
        chance: 'semi-rare',
      },
      {
        name: 'Werefox Trophy',
        chance: 'semi-rare',
      },
      {
        name: 'Foxtail',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Blight Mariner',
    slug: 'Blight-Mariner',
    imageUrl: 'https://static.tibia.com/images/library/blightmariner.gif',
    boss: true,
    shortDescription:
      'Boss z Between the Lines Quest oparty bardziej na mechanice niż na samych statystykach. Nie wolno bić go, gdy żyją Drowned Deck Hands, bo wtedy leczy 5000 HP, a z czasem arena zalewa się dodatkowymi spittersami.',
    accessQuest: 'Wymaga dostępu do Between the Lines Quest i wejścia przez obraz w Venore.',
    location: 'Venore, ukryta arena dostępna po kliknięciu obrazu.',
    soloLevel: '350+',
    groupLevel: '250+',
    attackStyle: [
      'uderzenia wręcz',
      'leczenie po trafieniach gdy żyją addy',
      'cykliczne wycofywanie się na statek',
      'ciągłe przywołania Drowned Deck Handów',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'Small Topaz',
        chance: 'common',
      },
      {
        name: 'moonstone',
        chance: 'common',
      },
      {
        name: 'Sword Ring',
        chance: 'uncommon',
      },
      {
        name: 'Terra Boots',
        chance: 'uncommon',
      },
      {
        name: 'Gold Ingot',
        chance: 'uncommon',
      },
      {
        name: 'Proficiency Catalyst',
        chance: 'rare',
      },
      {
        name: 'Crystalline Armor',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Bloodback',
    slug: 'Bloodback',
    imageUrl: 'https://static.tibia.com/images/library/bloodhoof.gif',
    boss: true,
    shortDescription:
      'Lider wereboarów walczący głównie fizycznie i przez przywołanie wsparcia. To prosty solo boss, ale w zwarciu potrafi mocno przycisnąć, więc dystans i fire wciąż działają najlepiej.',
    accessQuest: 'Solo boss w Grimvale Quest, część The Curse Spreads.',
    location: 'Edron, za Earth Portalem w jaskini werebestii.',
    soloLevel: '150+',
    groupLevel: '110+',
    attackStyle: ['uderzenia wręcz', 'fizyczny burst', 'wzmocnienie berserk', 'summon wereboara'],
    resistances: {
      physical: 0,
      earth: -75,
      fire: 25,
      ice: 0,
      energy: -75,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'very common',
      },
      {
        name: 'Wereboar Hooves',
        chance: 'very common',
      },
      {
        name: 'Wereboar Tusks',
        chance: 'very common',
      },
      {
        name: 'Great Health Potion',
        chance: 'common',
      },
      {
        name: 'Wereboar Loincloth',
        chance: 'common',
      },
      {
        name: 'Dreaded Cleaver',
        chance: 'uncommon',
      },
      {
        name: 'Wereboar Trophy',
        chance: 'semi-rare',
      },
      {
        name: 'Spiked Squelcher',
        chance: 'semi-rare',
      },
    ],
  },
  {
    name: 'Bone Overlord',
    slug: 'Bone-Overlord',
    imageUrl: 'https://static.tibia.com/images/library/boneoverlordbosstiary.gif',
    boss: true,
    shortDescription:
      'Finał The Roost of the Graveborn Quest z rozbudowaną walką fazową. Najpierw trzeba zniszczyć soulcage’e i ogarniać teleporty, agony, curse oraz mana drain, a dopiero potem dobić właściwą phylactery z lootem.',
    accessQuest:
      'Wymaga ukończenia czterech poprzednich bossów w The Roost of the Graveborn Quest.',
    location: 'Forgotten Crypt pod Draconią.',
    soloLevel: '1000+',
    groupLevel: '600+',
    attackStyle: [
      'teleportowanie graczy do izolatki',
      'agony z oczu i wraithfire',
      'mana drain w czasie',
      'klątwa z obszarową eksplozją fizyczną',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Bonelord Eye',
        chance: 'common',
      },
      {
        name: 'Unholy Bone',
        chance: 'common',
      },
      {
        name: 'Haunted Blade',
        chance: 'uncommon',
      },
      {
        name: 'Giant Ruby',
        chance: 'uncommon',
      },
      {
        name: 'Giant Sapphire',
        chance: 'uncommon',
      },
      {
        name: 'Soul Trap',
        chance: 'rare',
      },
      {
        name: 'Necromantic Crypt Rune',
        chance: 'rare',
        notes: 'Drop pochodzi z Bonelords’s Phylactery, a nie bezpośrednio z modelu bossa.',
      },
    ],
  },
  {
    name: 'Brain Head',
    slug: 'Brain-Head',
    imageUrl: 'https://static.tibia.com/images/library/brainhead.gif',
    boss: true,
    shortDescription:
      'Undead boss z Feaster of Souls, którego trzeba bić głównie ice. Należy najpierw oczyścić część Cerebellumów i bardzo uważać na energię, bo ta leczy bossa, a fire według strategii też jest złym wyborem.',
    accessQuest: 'Wymaga postępu w Feaster of Souls Quest po misji Drain the Brain.',
    location: 'Netherworld.',
    soloLevel: '500+',
    groupLevel: '300+',
    attackStyle: [
      'uderzenia wręcz',
      'silne kontry po podejściu addów',
      'leczenie od obrażeń energy',
      'presja od Cerebellumów i Bad Thoughtów',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: -75,
      ice: 25,
      energy: -100,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Death Toll',
        chance: 'uncommon',
      },
      {
        name: "Brain Head's Giant Neuron",
        chance: 'rare',
      },
      {
        name: "Brain Head's Left Hemisphere",
        chance: 'rare',
      },
      {
        name: "Brain Head's Right Hemisphere",
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Brokul',
    slug: 'Brokul',
    imageUrl: 'https://static.tibia.com/images/library/brokul.gif',
    boss: true,
    shortDescription:
      'Boss deathlingów z Secret Library, bardzo groźny dla graczy stojących na linii jego beamów. Nie wolno stać przed nim ani zbyt blisko, bo łączy mocne beamy z bombami, paraliżem i leczeniem.',
    accessQuest: 'Część The Secret Library Quest.',
    location: 'Deepling Ancestorial Grounds.',
    soloLevel: '450+',
    groupLevel: '250+',
    attackStyle: [
      'mocne beamy fire, holy i death',
      'bomby obszarowe',
      'paraliż dystansowy',
      'leczenie',
    ],
    resistances: {
      physical: 0,
      earth: -100,
      fire: -100,
      ice: -100,
      energy: 25,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'The True Book of Death',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'Broccoli',
        chance: 'common',
      },
      {
        name: 'Red Gem',
        chance: 'common',
      },
      {
        name: 'Gold Ingot',
        chance: 'uncommon',
      },
      {
        name: 'Deepling Ceremonial Dagger',
        chance: 'rare',
      },
      {
        name: 'Deepling Fork',
        chance: 'rare',
      },
      {
        name: 'Small Diamond',
        chance: 'uncommon',
      },
    ],
  },
  {
    name: 'Chagorz',
    slug: 'Chagorz',
    imageUrl: 'https://static.tibia.com/images/library/chagorz.gif',
    boss: true,
    shortDescription:
      'Jeden z najcięższych bossów Rotten Blood Quest, mocno oparty na polach darkfield, pillarach i rotten charge. Jeśli drużyna źle zarządza ruchem albo dopuści do złych eksplozji i beamów, boss szybko zaczyna leczyć się i karać ogromnym burstem fire.',
    accessQuest:
      'Wymaga dostępu do Rotten Blood Quest i pełnego naładowania Rotten Charges w Gloom Pillars.',
    location: 'Gloom Pillars.',
    soloLevel: '1100+',
    groupLevel: '650+',
    attackStyle: [
      'pierścień energy o ogromnym zasięgu',
      'bomby i beam death',
      'pola darkfield leczące bossa',
      'summon Pillar of Dark Energy',
    ],
    resistances: {
      physical: 0,
      earth: -75,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Spirit Potion',
        chance: 'common',
      },
      {
        name: 'The Essence of Chagorz',
        chance: 'uncommon',
      },
      {
        name: 'Spiritual Horseshoe',
        chance: 'rare',
      },
      {
        name: 'Darklight Geode',
        chance: 'rare',
      },
      {
        name: 'Bag You Covet',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Count Vlarkorth',
    slug: 'Count-Vlarkorth',
    imageUrl: 'https://static.tibia.com/images/library/countvlarkort.gif',
    boss: true,
    shortDescription:
      'Boss z Grave Danger Quest, który robi się uciążliwy głównie przez summonowanie minionów i fazy niewrażliwości. Trzeba trzymać Soulless Miniony z dala od niego i poprawnie używać szczątków dark vocationów, inaczej walka mocno się przeciąga.',
    accessQuest: 'Jeden z bossów Grave Danger Quest pod cmentarzem na północ od Edron.',
    location: 'Pod cmentarzem na północ od Edron.',
    soloLevel: '650+',
    groupLevel: '350+',
    attackStyle: [
      'uderzenia wręcz',
      'mocny beam fire',
      'summon Soulless Minionów',
      'leczenie i life steal',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: -75,
      ice: 0,
      energy: -75,
      holy: 0,
      death: 25,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'very common',
      },
      {
        name: 'Silver Token',
        chance: 'very common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Medal of Valiance',
        chance: 'uncommon',
      },
      {
        name: 'Ancient Liche Bone',
        chance: 'rare',
      },
      {
        name: 'Final Judgement',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Court Warlock',
    slug: 'Court-Warlock',
    imageUrl: 'https://static.tibia.com/images/library/courtwarlock.gif',
    boss: true,
    shortDescription:
      'Finał The Order of the Stag Quest zaczyna się od długiej gauntletowej obrony przeciw falom Raubritterów i zabójczemu death terenowi. Sam Court Warlock pojawia się dopiero po wyczyszczeniu minionów i jego końcowa siła zależy od tego, jak dobrze drużyna poradziła sobie wcześniej.',
    accessQuest:
      'Finalny boss The Order of the Stag Quest, po rozmowie z Captain Marie-Denise Banner na Isle of Ada.',
    location: 'Isle of Ada.',
    soloLevel: '600+',
    groupLevel: '400+',
    attackStyle: [
      'walka wręcz',
      'teleportowanie graczy po arenie',
      'ciągłe fale Raubritterów',
      'death tiles i finałowa faza bossa',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Spellbook of Mind Control',
        chance: 'common',
      },
      {
        name: 'Twisted Marionette',
        chance: 'rare',
      },
      {
        name: 'Stag Plate',
        chance: 'very rare',
      },
      {
        name: 'Stag Spellbook',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Darkfang',
    slug: 'Darkfang',
    imageUrl: 'https://static.tibia.com/images/library/darkfang.gif',
    boss: true,
    shortDescription:
      'Wilkołaczy boss z Grimvale, walczący głównie w zwarciu i wspierający się przywołaniami. Największe zagrożenie robi, gdy summonowane wilki zaczynają dokładać obrażenia obok jego falowego ataku.',
    accessQuest:
      'Teleport w jaskini werebestii na Edron w trakcie Grimvale Quest (The Curse Spreads).',
    location: 'Edron, po teleporcie wewnątrz jaskini werebestii.',
    soloLevel: '130+',
    groupLevel: '80+',
    attackStyle: ['uderzenia wręcz', 'przywołania gloom wolfów', 'falowy atak obszarowy'],
    resistances: {
      physical: 0,
      earth: -75,
      fire: 25,
      ice: -75,
      energy: -75,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'gold coin',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'very common',
      },
      {
        name: 'black pearl',
        chance: 'common',
      },
      {
        name: 'werewolf fur',
        chance: 'common',
      },
      {
        name: 'werewolf fangs',
        chance: 'common',
      },
      {
        name: 'stone skin amulet',
        chance: 'uncommon',
      },
      {
        name: 'silver token',
        chance: 'rare',
      },
      {
        name: 'dreaded cleaver',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Deathstrike',
    slug: 'Deathstrike',
    imageUrl: 'https://static.tibia.com/images/library/deathstrike.gif',
    boss: true,
    shortDescription:
      "Warzone'owy geo-elemental z bardzo mocnym melee, niewidzialnością i częstym leczeniem. Walka dłuży się przez jego self-heal, więc potrzebuje stałej presji i sensownego focusu drużyny.",
    accessQuest: "Wymagany dostęp do Warzone 1 w Bigfoot's Burden oraz wejście do sali bossa.",
    location: 'Warzone 1.',
    soloLevel: '700+',
    groupLevel: '250+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'mana drain wave',
      'fire beam i energy missile',
      'niewidzialność oraz samoleczenie',
    ],
    resistances: {
      physical: -75,
      earth: -100,
      fire: -75,
      ice: -75,
      energy: -75,
      holy: -75,
      death: -75,
    },
    loot: [
      {
        name: "deathstrike's snippet",
        chance: 'very common',
      },
      {
        name: 'crystal crossbow',
        chance: 'uncommon',
      },
      {
        name: 'crystalline axe',
        chance: 'uncommon',
      },
      {
        name: 'crystalline sword',
        chance: 'uncommon',
      },
      {
        name: 'mycological bow',
        chance: 'uncommon',
      },
      {
        name: 'mycological mace',
        chance: 'uncommon',
      },
      {
        name: 'shiny blade',
        chance: 'uncommon',
      },
      {
        name: 'decorative ribbon',
        chance: 'semi-rare',
      },
    ],
  },
  {
    name: 'Dragon Pack',
    slug: 'Dragon-Pack',
    imageUrl: 'https://static.tibia.com/images/library/representingdespor.gif',
    boss: true,
    shortDescription:
      'To nie klasyczny pojedynczy boss, lecz reprezentacja Dragon Hoard z finalu 20 Years a Cook Quest. Sam cel jest nieosiągalny, a zagrożenie pochodzi od ostatniego smoka, z którym dzieli pulę życia.',
    accessQuest:
      'Pojawia się tylko w finalnej walce 20 Years a Cook Quest po ubiciu siedmiu smoków.',
    location: 'Sala finalna Dragon Hoard w 20 Years a Cook Quest.',
    soloLevel: '900+',
    groupLevel: '400+',
    attackStyle: [
      'brak bezpośrednich ataków',
      'dzielona pula hp z ostatnim smokiem',
      'zagrożenia zależne od aktywnego smoka',
    ],
    resistances: {
      physical: -100,
      earth: -100,
      fire: -100,
      ice: -100,
      energy: -100,
      holy: -100,
      death: -100,
    },
    loot: [
      {
        name: 'gold-scaled sentinel',
        chance: 'semi-rare',
      },
      {
        name: 'arcane dragon robe',
        chance: 'rare',
      },
      {
        name: 'mystical dragon robe',
        chance: 'rare',
      },
      {
        name: 'dauntless dragon scale armor',
        chance: 'rare',
      },
      {
        name: 'unerring dragon scale armor',
        chance: 'rare',
      },
      {
        name: 'heralds insignia',
        chance: 'very rare',
      },
      {
        name: 'heralds wings',
        chance: 'very rare',
      },
      {
        name: 'merudri battle mail',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Drume',
    slug: 'Drume',
    imageUrl: 'https://static.tibia.com/images/library/drume.gif',
    boss: true,
    shortDescription:
      'Uzurpator z Order of the Lion walczący w zwarciu, ale dorzucający mocne earth i death. Dodatkowe ryzyko dają jego przywołania, więc walka robi się niebezpieczna, gdy zespół traci kontrole nad polem.',
    accessQuest:
      'Boss z The Order of the Lion Quest, odblokowywany podczas wątku uzurpatorów w Bounac.',
    location: 'Bounac, pola na południowy wschód od miasta.',
    soloLevel: '400+',
    groupLevel: '250+',
    attackStyle: [
      'uderzenia wręcz',
      'earth strike i trucizna',
      'death projectile',
      'przywołania rycerzy zakonu',
    ],
    resistances: {
      physical: -75,
      earth: -100,
      fire: 0,
      ice: 0,
      energy: 25,
      holy: 25,
      death: -75,
    },
    loot: [
      {
        name: 'royal star',
        chance: 'very common',
      },
      {
        name: 'ultimate mana potion',
        chance: 'common',
      },
      {
        name: 'supreme health potion',
        chance: 'common',
      },
      {
        name: 'bullseye potion',
        chance: 'common',
      },
      {
        name: 'silver token',
        chance: 'uncommon',
      },
      {
        name: 'lion amulet',
        chance: 'rare',
      },
      {
        name: 'lion spellbook',
        chance: 'rare',
      },
      {
        name: 'lion plate',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Duke Krule',
    slug: 'Duke-Krule',
    imageUrl: 'https://static.tibia.com/images/library/dukekrule.gif',
    boss: true,
    shortDescription:
      'Undead boss z Grave Danger, który sam nie jest najgorszy, ale jego summony i mechanika ognia oraz wody potrafią skasować nieustawioną drużynę. Gracze z różną przemianą nie powinni podchodzić do siebie, bo dostają bardzo wysoki burst.',
    accessQuest: 'Wymagany postęp w Grave Danger Quest i wejście do instancji pod Ancient Temple.',
    location: 'Pod Ancient Temple pod Thais.',
    soloLevel: '900+',
    groupLevel: '450+',
    attackStyle: [
      'uderzenia wręcz',
      'przywołania',
      'obrażenia od efektów ognia i lodu',
      'mechanika przemiany drużyny',
    ],
    resistances: {
      physical: 0,
      earth: -75,
      fire: 25,
      ice: 0,
      energy: -75,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'ultimate mana potion',
        chance: 'common',
      },
      {
        name: 'supreme health potion',
        chance: 'common',
      },
      {
        name: 'silver token',
        chance: 'uncommon',
      },
      {
        name: 'young lich worm',
        chance: 'uncommon',
      },
      {
        name: 'rotten heart',
        chance: 'rare',
      },
      {
        name: 'noble amulet',
        chance: 'rare',
      },
      {
        name: 'final judgement',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Earl Osam',
    slug: 'Earl-Osam',
    imageUrl: 'https://static.tibia.com/images/library/earlosam.gif',
    boss: true,
    shortDescription:
      'Nekromantyczny boss z Grave Danger oparty o ice i earth. Kluczowy moment walki to faza channelingu, kiedy trzeba błyskawicznie zbijać Magical Spheres, bo każda kula może podleczyć go o ogromną ilość hp.',
    accessQuest: 'Wymagany postęp w Grave Danger Quest i dostęp do walki na cmentarzu Cormayi.',
    location: 'Cmentarz na Cormayi.',
    soloLevel: '900+',
    groupLevel: '450+',
    attackStyle: [
      'uderzenia wręcz',
      'ice beam i ice chain',
      'earth wave',
      'faza channelingu z leczącymi kulami',
    ],
    resistances: {
      physical: 0,
      earth: -75,
      fire: 25,
      ice: -100,
      energy: 25,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'ultimate spirit potion',
        chance: 'common',
      },
      {
        name: 'supreme health potion',
        chance: 'common',
      },
      {
        name: 'silver token',
        chance: 'uncommon',
      },
      {
        name: 'ancient liche bone',
        chance: 'uncommon',
      },
      {
        name: 'rotten heart',
        chance: 'rare',
      },
      {
        name: 'token of love',
        chance: 'rare',
      },
      {
        name: 'final judgement',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Ekatrix',
    slug: 'Ekatrix',
    imageUrl: 'https://static.tibia.com/images/library/ekatrix.gif',
    boss: true,
    shortDescription:
      'Niski poziomem boss-czarownica z Tainted Souls, walcząca jak mocniejsza Witch. Trzyma dystans, rzuca ogień i zostawia fire fieldy, ale dla przygotowanej postaci nie stanowi dużego zagrożenia.',
    accessQuest: 'Część The Tainted Souls Quest, z dostępem do Tainted Caves w Green Claw Swamp.',
    location: 'Tainted Caves w Green Claw Swamp.',
    soloLevel: '80+',
    groupLevel: '40+',
    attackStyle: ['fireball', 'fire field', 'walka na dystans'],
    resistances: {
      physical: 25,
      earth: -75,
      fire: 0,
      ice: 0,
      energy: -100,
      holy: 25,
      death: 0,
    },
    loot: [
      {
        name: 'gold coin',
        chance: 'very common',
      },
      {
        name: 'cookie',
        chance: 'common',
      },
      {
        name: 'broom',
        chance: 'common',
      },
      {
        name: 'witch broom',
        chance: 'uncommon',
      },
      {
        name: 'necrotic rod',
        chance: 'uncommon',
      },
      {
        name: 'stuffed toad',
        chance: 'uncommon',
      },
      {
        name: 'stealth ring',
        chance: 'rare',
      },
      {
        name: 'witch hat',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Eldritch Dragon Lord',
    slug: 'Eldritch-Dragon-Lord',
    imageUrl: 'https://static.tibia.com/images/library/eldritchdragonlord.gif',
    boss: true,
    shortDescription:
      'Nowoczesny smok-boss z Roost of the Graveborn, nastawiony na mocną presję i nagrody questowe. Przy skromnych danych na wiki najlepiej traktować go jak znacznie wzmocnionego Dragon Lorda z wysoką karą za błędy pozycyjne.',
    accessQuest:
      'Część The Roost of the Graveborn Quest; cooldown można resetować Golden Claw, a Fiery Crypt Rune wypada dopiero po pełnym ukończeniu questa.',
    location: 'Pits of Inferno Dragon Lair.',
    soloLevel: '1000+',
    groupLevel: '600+',
    attackStyle: ['mocne ataki ogniowe', 'obrażenia obszarowe smoczego typu', 'uderzenia wręcz'],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'crystal coin',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: 'dragon tongue',
        chance: 'common',
      },
      {
        name: 'dragonbone staff',
        chance: 'uncommon',
      },
      {
        name: 'dragon shield',
        chance: 'uncommon',
      },
      {
        name: 'dragon slayer',
        chance: 'uncommon',
      },
      {
        name: 'golden claw',
        chance: 'rare',
      },
      {
        name: 'fiery crypt rune',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Eradicator',
    slug: 'Eradicator',
    imageUrl: 'https://static.tibia.com/images/library/eradicator.gif',
    boss: true,
    shortDescription:
      'Elektryczny boss z Heart of Destruction z bardzo mocnym melee i stałym spamem energy wave oraz beam. Co pewien czas zmienia formę i przywołuje Sparks of Destruction, więc drużyna musi szybko przełączać fokus.',
    accessQuest: 'Jeden z bossów Heart of Destruction Quest, wymagający dostępu do Otherworldu.',
    location: 'Otherworld.',
    soloLevel: '900+',
    groupLevel: '450+',
    attackStyle: [
      'bardzo mocne uderzenia wręcz',
      'great energy wave',
      'great energy beam',
      'zmiana formy i przywołania spark of destruction',
    ],
    resistances: {
      physical: -75,
      earth: -75,
      fire: -75,
      ice: -75,
      energy: -75,
      holy: -75,
      death: 0,
    },
    loot: [
      {
        name: 'gold token',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'yellow gem',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: 'spark sphere',
        chance: 'uncommon',
      },
      {
        name: 'mysterious remains',
        chance: 'uncommon',
      },
      {
        name: 'void boots',
        chance: 'rare',
      },
      {
        name: 'plasmatic lightning',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Essence Of Malice',
    slug: 'Essence-Of-Malice',
    imageUrl: 'https://static.tibia.com/images/library/essenceofmalice.gif',
    boss: true,
    shortDescription:
      'Smoczo-undeadowy boss z Cults of Tibia, bijący głównie death i walczący bez szczególnie skomplikowanej mechaniki. Najważniejsze to nie opierać dps-u na death i wykorzystywać jego wyraźne słabości na żywioły.',
    accessQuest: 'Część Cults of Tibia Quest, z walką odblokowywaną w Forbidden Temple pod Carlin.',
    location: 'Forbidden Temple pod Carlin.',
    soloLevel: '350+',
    groupLevel: '220+',
    attackStyle: ['uderzenia wręcz', 'death missile', 'death beam', 'chain lightning z death'],
    resistances: {
      physical: 0,
      earth: 25,
      fire: 25,
      ice: -75,
      energy: 25,
      holy: 25,
      death: -100,
    },
    loot: [
      {
        name: 'gold coin',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: 'demon shield',
        chance: 'uncommon',
      },
      {
        name: 'shockwave amulet',
        chance: 'uncommon',
      },
      {
        name: 'gold token',
        chance: 'uncommon',
      },
      {
        name: 'blade of corruption',
        chance: 'rare',
      },
      {
        name: 'magma monocle',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Faceless Bane',
    slug: 'Faceless-Bane',
    imageUrl: 'https://static.tibia.com/images/library/facelessbane.gif',
    boss: true,
    shortDescription:
      'Dream Courtsowy duch-boss, który łączy energy, death i life drain oraz dokłada trzy typy spectrów naraz. W praktyce trzeba unikać death damage i dobrze zabezpieczyć blockerowi energy/death, bo combo wchodzi niemal co turę.',
    accessQuest:
      'Część The Dream Courts Quest (linia Haunted House), z dostępem do Buried Cathedral.',
    location: 'Buried Cathedral.',
    soloLevel: '450+',
    groupLevel: '250+',
    attackStyle: [
      'uderzenia wręcz',
      'energy strike',
      'death strike',
      'beam life drain i przywołania spectrów',
    ],
    resistances: {
      physical: -75,
      earth: 0,
      fire: 25,
      ice: 0,
      energy: 0,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'small sapphire',
        chance: 'common',
      },
      {
        name: 'life crystal',
        chance: 'uncommon',
      },
      {
        name: 'violet gem',
        chance: 'uncommon',
      },
      {
        name: 'book backpack',
        chance: 'rare',
      },
      {
        name: 'ectoplasmic shield',
        chance: 'rare',
      },
      {
        name: 'spirit guide',
        chance: 'rare',
      },
      {
        name: 'dream blossom staff',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Ghulosh',
    slug: 'Ghulosh',
    imageUrl: 'https://static.tibia.com/images/library/ghulosh.gif',
    boss: true,
    shortDescription:
      'Biblioteczny demon z Secret Library z charakterystyczną fazą Deathgaze. Walka polega na ustawianiu odbitych beamów w Concentrated Death i jednoczesnym pilnowaniu minionów, bo samo bicie bossa nie wystarczy.',
    accessQuest:
      'Część The Secret Library Quest; wejście przez Fire Section i aktywacja walki przy Ostentatious Bookstand.',
    location: 'Fire Section w Secret Library.',
    soloLevel: '1100+',
    groupLevel: '600+',
    attackStyle: [
      'uderzenia wręcz',
      'death beam i death wave',
      'poison explosion',
      'physical chain i faza deathgaze',
    ],
    resistances: {
      physical: 0,
      earth: 25,
      fire: -100,
      ice: -75,
      energy: -75,
      holy: 25,
      death: -75,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'supreme health potion',
        chance: 'common',
      },
      {
        name: 'silver token',
        chance: 'common',
      },
      {
        name: 'knowledgeable book',
        chance: 'uncommon',
      },
      {
        name: 'solid rage',
        chance: 'uncommon',
      },
      {
        name: 'unliving demonbone',
        chance: 'rare',
      },
      {
        name: 'ornate tome',
        chance: 'rare',
      },
      {
        name: 'gold token',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Gnomevil',
    slug: 'Gnomevil',
    imageUrl: 'https://static.tibia.com/images/library/gnomehorticulist.gif',
    boss: true,
    shortDescription:
      'Warzone 2 boss, relatywnie łatwy jak na swoją pulę hp, ale z bardzo mocnym melee i paskudnym mana drainem. Najbezpieczniej zamknąć go na blokerach, bo wtedy jego beamy i retarget na najwyższy dps są dużo łatwiejsze do opanowania.',
    accessQuest: "Wymagany dostęp do Warzone 2 w Bigfoot's Burden.",
    location: 'Sala bossa w Warzone 2.',
    soloLevel: '650+',
    groupLevel: '250+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'ice i earth strike',
      'mana drain beams',
      'niewidzialność i samoleczenie',
    ],
    resistances: {
      physical: -75,
      earth: -100,
      fire: -75,
      ice: -75,
      energy: -100,
      holy: -75,
      death: -75,
    },
    loot: [
      {
        name: "gnomevil's hat",
        chance: 'very common',
      },
      {
        name: 'crystalline sword',
        chance: 'uncommon',
      },
      {
        name: 'crystal crossbow',
        chance: 'uncommon',
      },
      {
        name: 'crystalline axe',
        chance: 'uncommon',
      },
      {
        name: 'mycological bow',
        chance: 'uncommon',
      },
      {
        name: 'mycological mace',
        chance: 'uncommon',
      },
      {
        name: 'shiny blade',
        chance: 'uncommon',
      },
      {
        name: 'decorative ribbon',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Gorzindel',
    slug: 'Gorzindel',
    imageUrl: 'https://static.tibia.com/images/library/gorzindel.gif',
    boss: true,
    shortDescription:
      'Demoniczny boss z Secret Library, którego najpierw trzeba osłabić przez niszczenie ksiąg w osobnych pokojach. Walka mocno premiuje kontrolę minionów, szybkie przejścia przez teleport i odporną drużynę na paraliż.',
    accessQuest:
      'Część The Secret Library Quest; wejście przez Fire Section i teleport aktywowany Ostentatious Bookstand.',
    location: 'Secret Library.',
    soloLevel: '1200+',
    groupLevel: '650+',
    attackStyle: [
      'mocne czary obszarowe',
      'paraliż',
      'przywołania minionów',
      'mechanika niszczenia ksiąg',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: -100,
      ice: 0,
      energy: -75,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'crystal coin',
        chance: 'common',
      },
      {
        name: 'ultimate spirit potion',
        chance: 'common',
      },
      {
        name: 'knowledgeable book',
        chance: 'uncommon',
      },
      {
        name: 'sinister book',
        chance: 'uncommon',
      },
      {
        name: 'ominous book',
        chance: 'uncommon',
      },
      {
        name: 'curious matter',
        chance: 'rare',
      },
      {
        name: 'gold token',
        chance: 'rare',
      },
    ],
  },
  {
    name: "Goshnar's Cruelty",
    slug: "Goshnar's-Cruelty",
    imageUrl: 'https://static.tibia.com/images/library/goshnarscruelty.gif',
    boss: true,
    shortDescription:
      'Soul Warowy boss-duch walczący przeważnie w zwarciu, ale regularnie mieszający fizyczne combosy z life drainem. Nie ma wyraźnych słabości elementarnych, więc najważniejsze są defensy i stabilne utrzymanie pozycji.',
    accessQuest: 'Część Soul War Quest; wymagany dostęp do Furious Crater i instancji bossa.',
    location: 'Furious Crater.',
    soloLevel: '1600+',
    groupLevel: '800+',
    attackStyle: [
      'uderzenia wręcz',
      'life drain wave',
      'physical chain i dust berserk',
      'krwawe pociski obszarowe',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'ultimate mana potion',
        chance: 'common',
      },
      {
        name: 'crystal coin',
        chance: 'common',
      },
      {
        name: "cruelty's chest",
        chance: 'rare',
      },
      {
        name: "cruelty's claw",
        chance: 'rare',
      },
      {
        name: 'figurine of cruelty',
        chance: 'rare',
      },
      {
        name: 'bag you desire',
        chance: 'rare',
      },
      {
        name: 'spectral saddle',
        chance: 'very rare',
      },
      {
        name: 'spectral horse tack',
        chance: 'very rare',
      },
    ],
  },
  {
    name: "Goshnar's Greed",
    slug: "Goshnar's-Greed",
    imageUrl: 'https://static.tibia.com/images/library/goshnarsgreed.gif',
    boss: true,
    shortDescription:
      'Soul Warowy boss z Mirrored Nightmare, opisany na wiki dość skromnie, ale traktowany jako długa i wymagająca walka endgame. Przy braku oczywistych słabości najlepiej wejść z pełnym przygotowaniem defensywnym i mocnym, równym dps-em.',
    accessQuest: 'Część Soul War Quest; wymagany dostęp do Mirrored Nightmare i instancji bossa.',
    location: 'Mirrored Nightmare.',
    soloLevel: '1600+',
    groupLevel: '800+',
    attackStyle: [
      'uderzenia wręcz',
      'obrażenia obszarowe',
      'długa walka na wytrzymałość',
      'brak wyraźnych słabości elementarnych',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'ultimate mana potion',
        chance: 'common',
      },
      {
        name: 'crystal coin',
        chance: 'common',
      },
      {
        name: 'giant shimmering pearl',
        chance: 'uncommon',
      },
      {
        name: 'figurine of greed',
        chance: 'rare',
      },
      {
        name: "greed's arm",
        chance: 'rare',
      },
      {
        name: 'bag you desire',
        chance: 'rare',
      },
      {
        name: 'spectral saddle',
        chance: 'very rare',
      },
      {
        name: 'spectral horseshoe',
        chance: 'very rare',
      },
    ],
  },
  {
    name: "Goshnar's Hatred",
    slug: "Goshnar's-Hatred",
    imageUrl: 'https://static.tibia.com/images/library/goshnarshatred.gif',
    boss: true,
    shortDescription:
      'Upiorny archfoe z Soul War skupiony na czystej wytrzymałości i długiej walce w ciasnej arenie.',
    accessQuest: 'Wymaga dostępu do Soul War Quest.',
    location: 'Rotten Wasteland.',
    soloLevel: '1000+',
    groupLevel: '600+',
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Figurine of Hatred',
        chance: 'uncommon',
      },
      {
        name: 'Vial of Hatred',
        chance: 'uncommon',
      },
      {
        name: 'Bracelet of Strengthening',
        chance: 'rare',
      },
      {
        name: 'Bag You Desire',
        chance: 'rare',
      },
      {
        name: 'Spectral Horse Tack',
        chance: 'very rare',
      },
    ],
  },
  {
    name: "Goshnar's Malice",
    slug: "Goshnar's-Malice",
    imageUrl: 'https://static.tibia.com/images/library/goshnarsmalice.gif',
    boss: true,
    shortDescription:
      'Lodowy archfoe z Soul War, który odbija żywiołowe obrażenia i potrafi mocno karać za zły element ataku.',
    accessQuest: 'Wymaga dostępu do Soul War Quest.',
    location: 'Claustrophobic Inferno.',
    soloLevel: '1000+',
    groupLevel: '600+',
    attackStyle: ['mocne ataki ice', 'odbicie obrażeń żywiołowych', 'ice beamy', 'krwawe bomby'],
    resistances: {
      physical: 0,
      earth: -30,
      fire: -30,
      ice: 0,
      energy: -30,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Figurine of Malice',
        chance: 'uncommon',
      },
      {
        name: "Malice's Horn",
        chance: 'uncommon',
      },
      {
        name: "Malice's Spine",
        chance: 'uncommon',
      },
      {
        name: 'The Skull of a Beast',
        chance: 'semi-rare',
      },
      {
        name: 'Dragon Figurine',
        chance: 'rare',
      },
      {
        name: 'Spectral Saddle',
        chance: 'very rare',
      },
    ],
  },
  {
    name: "Goshnar's Spite",
    slug: "Goshnar's-Spite",
    imageUrl: 'https://static.tibia.com/images/library/goshnarsspite.gif',
    boss: true,
    shortDescription:
      'Soul Warowy archfoe bazujący na energii, earth i life drainie, groźny zwłaszcza dla źle ustawionej drużyny.',
    accessQuest: 'Wymaga dostępu do Soul War Quest.',
    location: 'Ebb and Flow.',
    soloLevel: '1000+',
    groupLevel: '600+',
    attackStyle: ['fale energy', 'beam earth', 'life drain wave', 'mocne obrażenia fizyczne'],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Figurine of Spite',
        chance: 'uncommon',
      },
      {
        name: "Spite's Spirit",
        chance: 'uncommon',
      },
      {
        name: 'The Skull of a Beast',
        chance: 'semi-rare',
      },
      {
        name: 'Bag You Desire',
        chance: 'rare',
      },
      {
        name: 'Spectral Horseshoe',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Grand Master Oberon',
    slug: 'Grand-Master-Oberon',
    imageUrl: 'https://static.tibia.com/images/library/grandmasteroberon.gif',
    boss: true,
    shortDescription:
      'Lider Order of the Falcon z wyraźną mechaniką debat i resetowania życia przy niskim hp.',
    accessQuest: 'Część The Secret Library Quest i wejście do Falcon Bastion.',
    location: 'Falcon Bastion.',
    soloLevel: '500+',
    groupLevel: '300+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'holy beam',
      'groundshaker earth',
      'death strike i leczenie z debata',
    ],
    resistances: {
      physical: -30,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 25,
      death: -75,
    },
    loot: [
      {
        name: 'The Spatial Warp Almanac',
        chance: 'very common',
      },
      {
        name: 'Falcon Bow',
        chance: 'rare',
      },
      {
        name: 'Falcon Shield',
        chance: 'rare',
      },
      {
        name: 'Falcon Plate',
        chance: 'very rare',
      },
      {
        name: 'Falcon Greaves',
        chance: 'very rare',
      },
      {
        name: 'Falcon Longsword',
        chance: 'rare',
      },
      {
        name: 'Falcon Coif',
        chance: 'rare',
      },
      {
        name: 'Grant of Arms',
        chance: 'semi-rare',
      },
    ],
  },
  {
    name: 'Ice Horror',
    slug: 'Ice-Horror',
    imageUrl: 'https://static.tibia.com/images/library/icehorror.gif',
    boss: true,
    shortDescription:
      'Nowoczesny boss z Okolnir oparty o burst energy i death, z lodową odpornością i questowym cooldown resetem.',
    accessQuest:
      'Część The Roost of the Graveborn Quest; cooldown można resetować Icy Horns, a Icy Crypt Rune wypada dopiero po ukończeniu questa.',
    location: 'Okolnir.',
    soloLevel: '1000+',
    groupLevel: '600+',
    attackStyle: ['uderzenia wręcz', 'death ring', 'szeroka fala energy', 'presja obszarowa'],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: -100,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Great Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Ice Rapier',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Frosty Heart',
        chance: 'common',
      },
      {
        name: 'Crystal Ring',
        chance: 'uncommon',
      },
      {
        name: 'Pair of Earmuffs',
        chance: 'uncommon',
      },
      {
        name: 'Icy Crypt Rune',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Ichgahal',
    slug: 'Ichgahal',
    imageUrl: 'https://static.tibia.com/images/library/ichgahal.gif',
    boss: true,
    shortDescription:
      'Jeden z najcięższych bossów Rotten Blood, z ogromnym hp, przywołaniami i bardzo mocnym death ringiem.',
    accessQuest: 'Jeden z bossów Rotten Blood Quest.',
    location: 'Putrefactory.',
    soloLevel: '1200+',
    groupLevel: '700+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'great death ring',
      'agony beam',
      'mana drain i summon grzybów',
    ],
    resistances: {
      physical: 0,
      earth: -75,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'The Essence of Ichgahal',
        chance: 'uncommon',
      },
      {
        name: "Ichgahal's Fungal Infestation",
        chance: 'rare',
      },
      {
        name: 'Putrefactive Figurine',
        chance: 'rare',
      },
      {
        name: 'Spiritual Horseshoe',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Irgix The Flimsy',
    slug: 'Irgix-The-Flimsy',
    imageUrl: 'https://static.tibia.com/images/library/irgix.gif',
    boss: true,
    shortDescription:
      'Widmowy boss z Feaster of Souls, prostszy mechanicznie, ale mocno niewrażliwy na energy i death.',
    accessQuest: 'Część Feaster of Souls Quest.',
    location: 'Netherworld.',
    soloLevel: '900+',
    groupLevel: '500+',
    attackStyle: ['walka wręcz'],
    resistances: {
      physical: -75,
      earth: 0,
      fire: 0,
      ice: 25,
      energy: -100,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'Skull Coin',
        chance: 'common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Diamond',
        chance: 'common',
      },
      {
        name: 'Silver Hand Mirror',
        chance: 'uncommon',
      },
      {
        name: 'Death Toll',
        chance: 'rare',
      },
      {
        name: 'Pair of Nightmare Boots',
        chance: 'rare',
      },
      {
        name: 'Glacial Rod',
        chance: 'semi-rare',
      },
      {
        name: 'Springsprout Rod',
        chance: 'semi-rare',
      },
    ],
  },
  {
    name: 'Katex Blood Tongue',
    slug: 'Katex-Blood-Tongue',
    imageUrl: 'https://static.tibia.com/images/library/katex.gif',
    boss: true,
    shortDescription:
      'Werehyaenowy boss z Lion Sanctum, niepozorny na papierze, ale groźny przez summon i szybkie kombo death plus earth.',
    accessQuest: 'Część Grimvale Quest, etap An Ancient Feud.',
    location: 'Lion Sanctum.',
    soloLevel: '250+',
    groupLevel: '180+',
    attackStyle: [
      'uderzenia wręcz',
      'death bomb i death wave',
      'earth hit',
      'przywołanie werehyaeny',
    ],
    resistances: {
      physical: 0,
      earth: -75,
      fire: -30,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: "Katex' Blood",
        chance: 'uncommon',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Werehyaena Nose',
        chance: 'common',
      },
      {
        name: 'Werehyaena Talisman',
        chance: 'uncommon',
      },
      {
        name: 'Werehyaena Trophy',
        chance: 'semi-rare',
      },
      {
        name: 'Magic Plate Armor',
        chance: 'rare',
      },
      {
        name: 'Ornate Crossbow',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'King Zelos',
    slug: 'King-Zelos',
    imageUrl: 'https://static.tibia.com/images/library/kingzelos.gif',
    boss: true,
    shortDescription:
      'Final Grave Danger, były król Thais oparty na death obrażeniach, hexie i skalowaniu trudności zależnie od postępu drużyny.',
    accessQuest: 'Finalny boss Grave Danger Quest po pokonaniu czterech minibossów.',
    location: 'Isle of the Kings.',
    soloLevel: '1000+',
    groupLevel: '500+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'great hex beam',
      'rozszerzający się death ring',
      'przywołania risen soldierów',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Silver Token',
        chance: 'common',
      },
      {
        name: 'Gold Token',
        chance: 'uncommon',
      },
      {
        name: 'Ultimate Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Galea Mortis',
        chance: 'rare',
      },
      {
        name: 'Bow of Cataclysm',
        chance: 'rare',
      },
      {
        name: 'Death Oyoroi',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Kusuma',
    slug: 'Kusuma',
    imageUrl: 'https://static.tibia.com/images/library/kusuma.gif',
    boss: true,
    shortDescription:
      "Asuryjski boss z Marapur, mobilny i wygodny do kite'owania dzięki unikaniu energy fieldów.",
    accessQuest: 'Dostęp do areny przez Energy Vein na Marapur.',
    location: 'Marapur.',
    soloLevel: '250+',
    groupLevel: '180+',
    attackStyle: ['uderzenia wręcz', 'earth damage', 'death damage', 'samoleczenie'],
    resistances: {
      physical: 0,
      earth: -100,
      fire: 25,
      ice: 0,
      energy: 25,
      holy: -30,
      death: 0,
    },
    loot: [
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Leaf Star',
        chance: 'common',
      },
      {
        name: 'Gold Ingot',
        chance: 'uncommon',
      },
      {
        name: 'Soul Orb',
        chance: 'uncommon',
      },
      {
        name: 'Golden Lotus Brooch',
        chance: 'semi-rare',
      },
      {
        name: 'Terra Hood',
        chance: 'semi-rare',
      },
      {
        name: 'Terra Legs',
        chance: 'rare',
      },
      {
        name: 'Snakebite Rod',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Lady Tenebris',
    slug: 'Lady-Tenebris',
    imageUrl: 'https://static.tibia.com/images/library/ladytenebris.gif',
    boss: true,
    shortDescription:
      'Boss Forgotten Knowledge skupiony na death obrażeniach i groźnej eksplozji po teleportowaniu graczy do środka areny.',
    accessQuest: 'Jeden z bossów Forgotten Knowledge Quest.',
    location: 'Dungeon za Death Portalem i Old Masonry.',
    soloLevel: '500+',
    groupLevel: '300+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'death beam',
      'death strike',
      'teleport do centrum i eksplozja',
    ],
    resistances: {
      physical: 0,
      earth: -30,
      fire: -30,
      ice: -30,
      energy: -30,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'Gold Coin',
        chance: 'very common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Great Mana Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Silver Token',
        chance: 'uncommon',
      },
      {
        name: 'Gold Token',
        chance: 'uncommon',
      },
      {
        name: 'Shadow Sceptre',
        chance: 'rare',
      },
      {
        name: 'Book of Lies',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Lloyd',
    slug: 'Lloyd',
    imageUrl: 'https://static.tibia.com/images/library/lloyd.gif',
    boss: true,
    shortDescription:
      'Piracki boss nastawiony na obrażenia fizyczne i death, dobry do szybkiego sprawdzenia statusu pod główną postać.',
    accessQuest: 'Brak specjalnego questa dostępowego.',
    location: 'Vandura, piracka forteca na Vandura.',
    soloLevel: '250+',
    groupLevel: '150+',
    attackStyle: ['mocne uderzenia fizyczne', 'obrażenia death', 'przywołania'],
    resistances: {
      physical: -50,
      earth: -20,
      fire: -10,
      ice: -10,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'very common',
      },
      {
        name: 'great mana potion',
        chance: 'common',
      },
      {
        name: 'great health potion',
        chance: 'common',
      },
      {
        name: 'pirate boots',
        chance: 'uncommon',
      },
      {
        name: 'pirate shirt',
        chance: 'uncommon',
      },
      {
        name: 'ring of healing',
        chance: 'rare',
      },
      {
        name: 'gold ingot',
        chance: 'rare',
      },
      {
        name: 'small emerald',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Lokathmor',
    slug: 'Lokathmor',
    imageUrl: 'https://static.tibia.com/images/library/lokathmor.gif',
    boss: true,
    shortDescription:
      'Demoniczny boss z Secret Library, słaby na earth i energy, a odporny na fire, z klasycznym bibliotekowym lootem tokenowym.',
    accessQuest: 'Część The Secret Library Quest.',
    location: 'The Secret Library.',
    soloLevel: '500+',
    groupLevel: '300+',
    resistances: {
      physical: 0,
      earth: 25,
      fire: -75,
      ice: -30,
      energy: 25,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Silver Token',
        chance: 'common',
      },
      {
        name: 'Gold Token',
        chance: 'uncommon',
      },
      {
        name: 'Knowledgeable Book',
        chance: 'uncommon',
      },
      {
        name: 'Ominous Book',
        chance: 'uncommon',
      },
      {
        name: 'Crystallized Anger',
        chance: 'rare',
      },
      {
        name: "Spellweaver's Robe",
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Lord Azaram',
    slug: 'Lord-Azaram',
    imageUrl: 'https://static.tibia.com/images/library/lordazaram.gif',
    boss: true,
    shortDescription:
      "Jeden z bossów Grave Danger, oparty na fazie z Azaram's Soul i wymuszający dobre prowadzenie duszy przez fioletowy ogień.",
    accessQuest: 'Jeden z bossów Grave Danger Quest.',
    location: 'Ghostlands.',
    soloLevel: '900+',
    groupLevel: '450+',
    attackStyle: [
      'uderzenia wręcz',
      'earth beam',
      'male i duże poison wave',
      "faza z Azaram's Soul",
    ],
    resistances: {
      physical: 0,
      earth: -100,
      fire: 25,
      ice: 0,
      energy: -30,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Silver Token',
        chance: 'common',
      },
      {
        name: 'Ultimate Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Ancient Liche Bone',
        chance: 'uncommon',
      },
      {
        name: 'Rotten Heart',
        chance: 'uncommon',
      },
      {
        name: 'Final Judgement',
        chance: 'rare',
      },
      {
        name: 'Noble Cape',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Lord Retro',
    slug: 'Lord-Retro',
    imageUrl: 'https://static.tibia.com/images/library/lordretro.gif',
    boss: true,
    shortDescription:
      'Rocznicowy final 25 Years of Tibia Quest, bardziej mechaniczny niż lootowy, z praktycznie pełną niewrażliwością na standardowe obrażenia.',
    accessQuest: 'Finalny boss 25 Years of Tibia Quest.',
    location: 'Time Travel Dungeon.',
    soloLevel: '400+',
    groupLevel: '250+',
    resistances: {
      physical: -100,
      earth: -100,
      fire: -100,
      ice: -100,
      energy: -100,
      holy: -100,
      death: -100,
    },
  },
  {
    name: 'Magma Bubble',
    slug: 'Magma-Bubble',
    imageUrl: 'https://static.tibia.com/images/library/magmacolossus.gif',
    boss: true,
    shortDescription:
      'Finalny boss Primal Ordeal stojący w miejscu i zasypujący arenę projektylami fire oraz efektami obszarowymi.',
    accessQuest: 'Finalny boss Primal Ordeal Quest.',
    location: 'Sparkling Pools.',
    soloLevel: '1000+',
    groupLevel: '600+',
    attackStyle: [
      'stacjonarna walka',
      'fire balle',
      'obszarowe eksplozje',
      'duża presja dystansowa',
    ],
    resistances: {
      physical: 0,
      earth: -100,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Alicorn Headguard',
        chance: 'rare',
      },
      {
        name: 'Alicorn Quiver',
        chance: 'rare',
      },
      {
        name: 'Arboreal Crown',
        chance: 'rare',
      },
      {
        name: 'Spiritthorn Armor',
        chance: 'very rare',
      },
      {
        name: 'Spiritthorn Helmet',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Maior Domus',
    slug: 'Maior-Domus',
    imageUrl: 'https://static.tibia.com/images/library/maiordomus.gif',
    boss: true,
    shortDescription:
      'Pierwsza forma Maior Domus z finalnej walki Make Believe Quest, dostępna też w Boss Difficulty System.',
    accessQuest: 'Pojawia się podczas Make Believe Quest i w Boss Difficulty System.',
    soloLevel: '1200+',
    groupLevel: '700+',
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Figurine of Maior Domus',
        chance: 'rare',
      },
      {
        name: 'Moonsilver Strike Helm',
        chance: 'very rare',
      },
      {
        name: 'Moonsilver Trail Hood',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Mazoran',
    slug: 'Mazoran',
    imageUrl: 'https://static.tibia.com/images/library/mazoran.gif',
    boss: true,
    shortDescription:
      "Demoniczny boss z Ferumbras' Ascension, który sam w sobie jest prosty, ale arena regularnie zamienia się w lawę. Największe zagrożenie to obrażenia fire z podłogi i dodatkowe przywołania podczas kolejnych fal.",
    accessQuest: "Wymagany dostęp do Ferumbras' Ascension Quest i wejście do Grounds of Fire.",
    location: "Grounds of Fire, obszar Ferumbras' Ascension Quest.",
    soloLevel: '600+',
    groupLevel: '300+',
    attackStyle: [
      'mocne uderzenia fizyczne',
      'zalewanie areny lawa',
      'obrażenia fire z podłogi',
      'przywołania Rage of Mazoran',
    ],
    resistances: {
      physical: 0,
      earth: -75,
      fire: -100,
      ice: 0,
      energy: -75,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Silver Token',
        chance: 'very common',
      },
      {
        name: 'Gold Coin',
        chance: 'common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Maimer',
        chance: 'uncommon',
      },
      {
        name: 'Wand of Everblazing',
        chance: 'semi-rare',
      },
      {
        name: 'Impaler of the Igniter',
        chance: 'rare',
      },
      {
        name: 'Tempest Shield',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Mazzinor',
    slug: 'Mazzinor',
    imageUrl: 'https://static.tibia.com/images/library/mazzinor.gif',
    boss: true,
    shortDescription:
      'Biblioteczny demon energy, który co pewien czas przechodzi w fazę nieśmiertelności i przygotowuje zabójcze eksplozje na całą komnatę. Kluczowe jest tworzenie vortexów z Wild Knowledge i wejście w nie we właściwym momencie.',
    accessQuest:
      'Walka w ramach The Secret Library Quest; drużyna musi dotrzeć do Earth Section i aktywować Ostentatious Bookstand.',
    location: 'The Secret Library, sekcja Earth Section.',
    soloLevel: '950+',
    groupLevel: '500+',
    attackStyle: [
      'obrażenia energy z beamów i chainów',
      'faza nieśmiertelności',
      'pełnopokojowe eksplozje energy',
      'przywołania Wild Knowledge',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: -100,
      ice: 0,
      energy: -75,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Platinum Coin',
        chance: 'very common',
      },
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Silver Token',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Knowledgeable Book',
        chance: 'uncommon',
      },
      {
        name: 'Lightning Robe',
        chance: 'uncommon',
      },
      {
        name: 'Frozen Lightning',
        chance: 'rare',
      },
      {
        name: 'Energized Demonbone',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Megasylvan Yselda',
    slug: 'Megasylvan-Yselda',
    imageUrl: 'https://static.tibia.com/images/library/yselda.gif',
    boss: true,
    shortDescription:
      'Stacjonarny boss z Adventures of Galthen Quest, którego trzeba najpierw osłabić wypowiadając konkretne słowa. Do pełnego zaliczenia walki warto dodatkowo utrzymać przy życiu cztery Megasylvan Saplings w rogach sali.',
    accessQuest:
      'Wymagany postęp w Adventures of Galthen Quest; do pełnego zaliczenia walki trzeba też uleczyć cztery Megasylvan Saplings.',
    location: 'Forest of Life, przez Sleeping Carnisylvan.',
    soloLevel: '250+',
    groupLevel: '180+',
    attackStyle: [
      'uderzenia fizyczne',
      'przywołania Carnisylvan Sapling',
      'mechanika aktywacji haslem',
      'presja na leczenie sadzonek',
    ],
    resistances: {
      physical: -75,
      earth: -75,
      fire: -75,
      ice: -75,
      energy: -75,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Mastermind Potion',
        chance: 'common',
      },
      {
        name: 'Terra Mantle',
        chance: 'uncommon',
      },
      {
        name: 'Old Royal Diary',
        chance: 'uncommon',
      },
      {
        name: 'Megasylvan Sapling',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Melting Frozen Horror',
    slug: 'Melting-Frozen-Horror',
    imageUrl: 'https://static.tibia.com/images/library/frozenhorror.gif',
    boss: true,
    shortDescription:
      'Lodowy boss z Forgotten Knowledge, który leczy się od obrażeń ice i wymusza grę wokół Dragon Egg. Drużyna musi utrzymać bossa z dala od jajka i kontrolować przywołane Frozen Miniony, bo ich ataki również go wzmacniają.',
    accessQuest:
      'Boss z Forgotten Knowledge Quest; trzeba wejść do komnaty w Formorgar Mines i obsłużyć mechanikę z Dragon Egg.',
    location: 'Formorgar Mines.',
    soloLevel: '500+',
    groupLevel: '180+',
    attackStyle: [
      'mocne uderzenia fizyczne',
      'leczenie od obrażeń ice',
      'presja wokół Dragon Egg',
      'wsparcie Frozen Minionów',
    ],
    resistances: {
      physical: -75,
      earth: 0,
      fire: 25,
      ice: -100,
      energy: 25,
      holy: 0,
      death: 25,
    },
    loot: [
      {
        name: 'Frosty Heart',
        chance: 'very common',
      },
      {
        name: 'Spark Sphere',
        chance: 'very common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Crystalline Arrow',
        chance: 'common',
      },
      {
        name: 'Runic Ice Shield',
        chance: 'uncommon',
      },
      {
        name: 'Ornate Crossbow',
        chance: 'rare',
      },
      {
        name: 'Glowing Carrot',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Mimar Haffar',
    slug: 'Mimar-Haffar',
    imageUrl: 'https://static.tibia.com/images/library/mimarhaffar.gif',
    boss: true,
    shortDescription:
      'Pierwsza forma Mimar Haffar z Make Believe Quest i zarazem walka podpięta pod Boss Difficulty System. Strona wiki jest uboga, ale sam encounter należy traktować jako nowoczesnego questa-bossa z rosnącą presją, zależną od wybranego poziomu trudności.',
    accessQuest:
      'Walka podczas Make Believe Quest w Moonstone Crater; dostęp i nagrody zależą od ustawień Boss Difficulty System.',
    location: 'Moonstone Crater.',
    soloLevel: '900+',
    groupLevel: '500+',
    attackStyle: [
      'presja pierwszej fazy',
      'atak bossa questowego',
      'mechaniki zależne od poziomu trudności',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Dirty Turban',
        chance: 'common',
      },
      {
        name: 'Moonsilver Battle Visor',
        chance: 'uncommon',
      },
      {
        name: 'Moonsilver Spirit Mask',
        chance: 'uncommon',
      },
      {
        name: 'Figurine of Mimar Haffar',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Mitmah Vanguard',
    slug: 'Mitmah-Vanguard',
    imageUrl: 'https://static.tibia.com/images/library/mitmahvanguard.gif',
    boss: true,
    shortDescription:
      'Bardzo niebezpieczny boss Iksupan, który teleportuje się, rootuje całą drużynę i karze stanie blisko potężnym energy UE. Walka wymaga dystansu, bo potrafi też przebijać magic wall i wild growth.',
    accessQuest:
      'Dostęp przez Iksupan Occupied Sanctuary; pierwsze zabicie daje Museum Goer i drugi addon Ancient Aucar Outfits.',
    location: 'Iksupan Occupied Sanctuary.',
    soloLevel: '650+',
    groupLevel: '350+',
    attackStyle: [
      'ciosy w zwarciu',
      'energy UE i energy beam',
      'pełnoekranowy root',
      'fire wave oraz death ring',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: -75,
      ice: -75,
      energy: 0,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'Crystal of the Mitmah',
        chance: 'common',
      },
      {
        name: 'Iks Footwraps',
        chance: 'uncommon',
      },
      {
        name: 'Stoic Iks Boots',
        chance: 'uncommon',
      },
      {
        name: 'Stoic Iks Casque',
        chance: 'uncommon',
      },
      {
        name: 'Stoic Iks Chestplate',
        chance: 'uncommon',
      },
      {
        name: 'Stoic Iks Robe',
        chance: 'uncommon',
      },
    ],
  },
  {
    name: 'Murcion',
    slug: 'Murcion',
    imageUrl: 'https://static.tibia.com/images/library/murcion.gif',
    boss: true,
    shortDescription:
      'Jeden z trudniejszych bossów Rotten Blood Quest, zostawiający mould zadający procentowe obrażenia i leczący go, gdy sam na nim stoi. Dodatkową presję robią wybuchające Mushrooms oraz Elder Bloodjawy, przez co walka wymaga bardzo zdyscyplinowanego ruchu po małej sali.',
    accessQuest: 'Jeden z bossów Rotten Blood Quest, dostępny po wejściu do Jaded Roots.',
    location: 'Jaded Roots.',
    soloLevel: '1000+',
    groupLevel: '600+',
    attackStyle: [
      'obrażenia death i agony',
      'mould z procentowymi obrażeniami',
      'wybuchające Mushrooms z life drain',
      'przywołania Elder Bloodjaw',
    ],
    resistances: {
      physical: 0,
      earth: -75,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Spirit Potion',
        chance: 'common',
      },
      {
        name: 'The Essence of Murcion',
        chance: 'uncommon',
      },
      {
        name: 'Putrefactive Figurine',
        chance: 'uncommon',
      },
      {
        name: 'Spiritual Horseshoe',
        chance: 'rare',
      },
      {
        name: 'Bag You Covet',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Neferi The Spy',
    slug: 'Neferi-The-Spy',
    imageUrl: 'https://static.tibia.com/images/library/neferithespy.gif',
    boss: true,
    shortDescription:
      'Miniboss z Kilmaresh, stawiający głównie na zwarcie, death damage i pojedyncze przywołanie Skeleton Elite Warrior. To raczej szybka walka, ale warto uważać na nagłe skoki obrażeń oraz słabość na ice.',
    accessQuest:
      'Miniboss Wanted mission z Kilmaresh Quest; wejście przez teleport przy łodzi w Issavi.',
    location: 'Teleport przy łodzi w Issavi prowadzi do komnaty bossa.',
    soloLevel: '300+',
    groupLevel: '180+',
    attackStyle: [
      'mocne uderzenia fizyczne',
      'obrażenia death',
      'przywołania Skeleton Elite Warrior',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 25,
      energy: 0,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Great Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Eye-Embroidered Veil',
        chance: 'uncommon',
      },
      {
        name: 'Tagralt-Inlaid Scabbard',
        chance: 'uncommon',
      },
      {
        name: 'Stealth Ring',
        chance: 'uncommon',
      },
      {
        name: 'Golden Mask',
        chance: 'uncommon',
      },
      {
        name: 'Sea Horse Figurine',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Outburst',
    slug: 'Outburst',
    imageUrl: 'https://static.tibia.com/images/library/outburst.gif',
    boss: true,
    shortDescription:
      'Elektro-elementalny boss z Otherworld, który po przyjęciu obrażeń kilkukrotnie przechodzi w formę Charging Outburst. Sama walka jest prostsza od bardziej technicznych encounterów, ale transformacje i obrażenia energy nadal potrafią zaboleć słabsze postacie.',
    accessQuest:
      'Boss Heart of Destruction Quest w Otherworld; wymaga odblokowania odpowiedniej komnaty bossa.',
    location: 'Otherworld.',
    soloLevel: '500+',
    groupLevel: '250+',
    attackStyle: [
      'ciosy w zwarciu',
      'fazy Charging Outburst',
      'obrażenia energy',
      'presja pojedynczego celu',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 25,
      ice: 0,
      energy: 25,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'Gold Token',
        chance: 'very common',
      },
      {
        name: 'Gold Coin',
        chance: 'common',
      },
      {
        name: 'Great Mana Potion',
        chance: 'common',
      },
      {
        name: 'Instable Proto Matter',
        chance: 'uncommon',
      },
      {
        name: 'Energy Ball',
        chance: 'uncommon',
      },
      {
        name: 'Void Boots',
        chance: 'rare',
      },
      {
        name: 'Tiara of Power',
        chance: 'rare',
      },
      {
        name: 'Lightning Robe',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Plagirath',
    slug: 'Plagirath',
    imageUrl: 'https://static.tibia.com/images/library/plagirath.gif',
    boss: true,
    shortDescription:
      "Plagowy demon z Ferumbras' Ascension, który zasypuje salę Oozami, paraliżem i mocnym poison damage. Dodatkowo czasami przemienia cel w Bog Raider, a po zakończeniu efektu następuje bolesna eksplozja wokół gracza.",
    accessQuest: "Wymagany dostęp do Ferumbras' Ascension Quest i wejście do Grounds of Plague.",
    location: "Grounds of Plague, obszar Ferumbras' Ascension Quest.",
    soloLevel: '750+',
    groupLevel: '350+',
    attackStyle: [
      'mocne uderzenia fizyczne',
      'poison UE, beam i wave',
      'death explosion',
      'transformacja celu w Bog Raider',
    ],
    resistances: {
      physical: 0,
      earth: -100,
      fire: 25,
      ice: -75,
      energy: 25,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Silver Token',
        chance: 'very common',
      },
      {
        name: 'Gold Coin',
        chance: 'common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Great Mana Potion',
        chance: 'common',
      },
      {
        name: 'Plague Bite',
        chance: 'uncommon',
      },
      {
        name: 'Terra Legs',
        chance: 'uncommon',
      },
      {
        name: 'Muck Rod',
        chance: 'uncommon',
      },
      {
        name: 'Traditional Sai',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Ragiaz',
    slug: 'Ragiaz',
    imageUrl: 'https://static.tibia.com/images/library/ragiaz.gif',
    boss: true,
    shortDescription:
      'Nieumarło-demoniczny boss z Grounds of Undeath, który miesza mocne ciosy fizyczne z earth damage i leczeniem. Najważniejsza mechanika to szybkie zbicie Bone Capsule, bo w tej formie odzyskuje sporo życia.',
    accessQuest: "Wymagany dostęp do Ferumbras' Ascension Quest i wejście do Grounds of Undeath.",
    location: "Grounds of Undeath, obszar Ferumbras' Ascension Quest.",
    soloLevel: '650+',
    groupLevel: '320+',
    attackStyle: [
      'mocne uderzenia fizyczne',
      'obrażenia earth',
      'samoleczenie przez Bone Capsule',
      'przywołania Death Dragon',
    ],
    resistances: {
      physical: 0,
      earth: -75,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'Silver Token',
        chance: 'very common',
      },
      {
        name: 'Gold Coin',
        chance: 'common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Great Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Death Gaze',
        chance: 'uncommon',
      },
      {
        name: 'Death Ring',
        chance: 'uncommon',
      },
      {
        name: "Reaper's Axe",
        chance: 'rare',
      },
      {
        name: 'Skull Staff',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Ratmiral Blackwhiskers',
    slug: 'Ratmiral-Blackwhiskers',
    imageUrl: 'https://static.tibia.com/images/library/ratmiral.gif',
    boss: true,
    shortDescription:
      "Finalny boss A Pirate's Tail Quest, walczący w zwarciu, ale wspierany przez całą piracko-szczurzą załogę. Sama postać Ratmirala nie jest najgorsza, lecz dodatkowe Piraty i minibossowie szybko podnoszą presję na drużynę.",
    accessQuest: "Finalny boss A Pirate's Tail Quest, walka w The Wreckoning.",
    location: 'The Wreckoning.',
    soloLevel: '400+',
    groupLevel: '220+',
    attackStyle: [
      'ciosy w zwarciu',
      'presja life drain od załogi',
      'przywołania Elite Piratów i minibossów',
      'walka single-target z dodatkiem AoE',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Pirate Coin',
        chance: 'common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: "Ratmiral's Hat",
        chance: 'semi-rare',
      },
      {
        name: 'Golden Cheese Wedge',
        chance: 'semi-rare',
      },
      {
        name: 'Cheesy Membership Card',
        chance: 'rare',
      },
      {
        name: 'Small Treasure Chest',
        chance: 'rare',
      },
      {
        name: 'Make-Do Boots',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Ravenous Hunger',
    slug: 'Ravenous-Hunger',
    imageUrl: 'https://static.tibia.com/images/library/ravenoushunger.gif',
    boss: true,
    shortDescription:
      'Popularny daily boss z Cults of Tibia, głównie przez szansę na Elven Mail. Walczy w zwarciu, przywołuje Mutated Bats i leczy się life drain wave, dlatego magowie powinni trzymać bezpieczny dystans.',
    accessQuest:
      "Boss z Cults of Tibia Quest, odblokowywany po dostępie do kryjówki pod jaskinia trolli w Ab'Dendriel.",
    location: "Pod trollowa jaskinia w Ab'Dendriel.",
    soloLevel: '450+',
    groupLevel: '250+',
    attackStyle: [
      'ciosy w zwarciu',
      'fala life drain',
      'przywołania Mutated Bat',
      'kontrola pola Fire Bomb Rune',
    ],
    resistances: {
      physical: 0,
      earth: -100,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'Mysterious Remains',
        chance: 'very common',
      },
      {
        name: 'Gold Coin',
        chance: 'common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Sacred Tree Amulet',
        chance: 'uncommon',
      },
      {
        name: 'Terra Boots',
        chance: 'uncommon',
      },
      {
        name: 'Cobra Crown',
        chance: 'rare',
      },
      {
        name: 'Elven Mail',
        chance: 'rare',
      },
      {
        name: 'Enchanted Merudri Brooch',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Razzagorn',
    slug: 'Razzagorn',
    imageUrl: 'https://static.tibia.com/images/library/razzargorn.gif',
    boss: true,
    shortDescription:
      "Destrukcyjny demon z Ferumbras' Ascension, mieszający fire, energy i death damage z przywołaniami Eruption of Destruction. Gdy addy zostaną zignorowane, boss staje się wyraźnie groźniejszy i walka szybko się destabilizuje.",
    accessQuest:
      "Wymagany dostęp do Ferumbras' Ascension Quest i wejście do Grounds of Destruction.",
    location: "Grounds of Destruction, obszar Ferumbras' Ascension Quest.",
    soloLevel: '700+',
    groupLevel: '350+',
    attackStyle: [
      'uderzenia fizyczne',
      'death beam',
      'fire wave i eksplozje',
      'przywołania Eruption of Destruction',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: -75,
      ice: 0,
      energy: 0,
      holy: -75,
      death: 0,
    },
    loot: [
      {
        name: 'Silver Token',
        chance: 'very common',
      },
      {
        name: 'Gold Coin',
        chance: 'common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Great Shield',
        chance: 'uncommon',
      },
      {
        name: 'Maimer',
        chance: 'uncommon',
      },
      {
        name: 'Visage of the End Days',
        chance: 'rare',
      },
      {
        name: 'Rift Crossbow',
        chance: 'rare',
      },
      {
        name: 'Orichalcum Pearl',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Realityquake',
    slug: 'Realityquake',
    imageUrl: 'https://static.tibia.com/images/library/realityquake.gif',
    boss: true,
    shortDescription:
      'Boss z Heart of Destruction pojawiający się dopiero po pokonaniu Foreshock i Aftershock. Sama strona wiki podaje mało detali, ale encounter pełni role finalnego stat-checku tej sekwencji w Otherworld.',
    accessQuest:
      'Boss Heart of Destruction Quest; pojawia się po pokonaniu Foreshock i Aftershock.',
    location: 'Otherworld.',
    soloLevel: '450+',
    groupLevel: '250+',
    attackStyle: ['ciosy fizyczne', 'presja energy', 'finalna faza po Foreshock i Aftershock'],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Gold Token',
        chance: 'very common',
      },
      {
        name: 'Gold Coin',
        chance: 'common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Crystallized Anger',
        chance: 'uncommon',
      },
      {
        name: 'Energy Vein',
        chance: 'uncommon',
      },
      {
        name: 'Void Boots',
        chance: 'rare',
      },
      {
        name: 'Tiara of Power',
        chance: 'rare',
      },
      {
        name: 'Golden Legs',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Rupture',
    slug: 'Rupture',
    imageUrl: 'https://static.tibia.com/images/library/rupture.gif',
    boss: true,
    shortDescription:
      'Boss z Otherworld, którego nie wolno bezmyślnie bić przez całą walkę. Po pojawieniu się Damage Resonance trzeba natychmiast przerzucić obrażenia na przywołanie, bo każdy hit w Rupture leczy go o tysiace punktów życia.',
    accessQuest:
      'Boss Heart of Destruction Quest w Otherworld; po odblokowaniu odpowiedniej areny.',
    location: 'Otherworld.',
    soloLevel: '650+',
    groupLevel: '320+',
    attackStyle: [
      'uderzenia fizyczne',
      'great drown beam',
      'great energy wave',
      'przywołania Damage Resonance',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Gold Token',
        chance: 'very common',
      },
      {
        name: 'Mysterious Remains',
        chance: 'very common',
      },
      {
        name: 'Gold Coin',
        chance: 'common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Odd Organ',
        chance: 'uncommon',
      },
      {
        name: 'Plasma Pearls',
        chance: 'uncommon',
      },
      {
        name: 'Shadow Sceptre',
        chance: 'rare',
      },
      {
        name: 'Ruthless Axe',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Scarlett Etzel',
    slug: 'Scarlett-Etzel',
    imageUrl: 'https://static.tibia.com/images/library/scarlettetzelstill.gif',
    boss: true,
    shortDescription:
      "Boss z Cobra Bastion z mechanika luster i Galthen's Chestplate. Największe ryzyko daje leczenie przy złym oknie podatności oraz potężny wybuch earth podczas poprawnego trafienia.",
    accessQuest:
      'Wymagany dostęp do Cobra Bastion i możliwość wejścia do sali Scarlet w ramach tego obszaru.',
    location: 'Cobra Bastion.',
    soloLevel: '500+',
    groupLevel: '300+',
    attackStyle: [
      'uderzenia wręcz',
      'holy beam',
      'death strike',
      'wybuch earth przy mechanice luster',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'very common',
      },
      {
        name: 'supreme health potion',
        chance: 'common',
      },
      {
        name: 'ultimate mana potion',
        chance: 'common',
      },
      {
        name: 'silver token',
        chance: 'common',
      },
      {
        name: 'cobra axe',
        chance: 'rare',
      },
      {
        name: 'cobra crossbow',
        chance: 'rare',
      },
      {
        name: 'the cobra amulet',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Shadowpelt',
    slug: 'Shadowpelt',
    imageUrl: 'https://static.tibia.com/images/library/blackpelt.gif',
    boss: true,
    shortDescription:
      'Lider werebearów z Grimvale, walczący głównie w zwarciu i wspierający się leczeniem oraz summonem. Sama walka jest prosta, ale przedłużanie jej daje bossowi czas na odnowienie życia.',
    accessQuest: 'Część Grimvale Quest, etap The Curse Spreads.',
    location: 'Cormaya, po przejściu przez Earth Portal w jaskini werebestii.',
    soloLevel: '120+',
    groupLevel: '80+',
    attackStyle: ['uderzenia wręcz', 'samoleczenie', 'przywołanie werebeara'],
    resistances: {
      physical: 0,
      earth: -30,
      fire: 25,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'gold coin',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'werebear fur',
        chance: 'common',
      },
      {
        name: 'werebear skull',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'uncommon',
      },
      {
        name: 'moonlight crystals',
        chance: 'semi-rare',
      },
      {
        name: 'silver token',
        chance: 'semi-rare',
      },
      {
        name: 'werebear trophy',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Sharpclaw',
    slug: 'Sharpclaw',
    imageUrl: 'https://static.tibia.com/images/library/sharpclaw.gif',
    boss: true,
    shortDescription:
      'Przywódca werebadgerów z Grimvale, nastawiony na zwarcie i irytujące wsparcie kontrola many. Dodatkowe zagrożenie tworzą invis, osłabienie magii i przywołany werebadger.',
    accessQuest: 'Część Grimvale Quest, etap The Curse Spreads.',
    location: 'Edron, po teleporcie w jaskini werebestii.',
    soloLevel: '110+',
    groupLevel: '70+',
    attackStyle: ['uderzenia wręcz', 'mana drain', 'niewidzialność', 'przywołanie werebadgera'],
    resistances: {
      physical: 0,
      earth: -30,
      fire: 25,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'gold coin',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'werebadger claws',
        chance: 'common',
      },
      {
        name: 'werebadger skull',
        chance: 'common',
      },
      {
        name: 'great mana potion',
        chance: 'common',
      },
      {
        name: 'moonlight crystals',
        chance: 'uncommon',
      },
      {
        name: 'silver token',
        chance: 'uncommon',
      },
      {
        name: 'wolf backpack',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Shulgrax',
    slug: 'Shulgrax',
    imageUrl: 'https://static.tibia.com/images/library/shulgrax.gif',
    boss: true,
    shortDescription:
      "Ciężki demoniczny boss z Ferumbras' Ascension, który łączy wysokie melee z fire i śmiercionośnym sustainem. Bloker traci na nim sporo skuteczności przez częste obniżanie skilli melee.",
    accessQuest: "Wymagany dostęp do Ferumbras' Ascension Quest i Dark Torturer Seal.",
    location: "Grounds of Damnation, obszar questa Ferumbras' Ascension.",
    soloLevel: '600+',
    groupLevel: '350+',
    attackStyle: ['mocne uderzenia wręcz', 'fire wave', 'fire beam', 'leczenie'],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 25,
      ice: 0,
      energy: 25,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'silver token',
        chance: 'very common',
      },
      {
        name: 'gold coin',
        chance: 'common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'great mana potion',
        chance: 'common',
      },
      {
        name: 'great spirit potion',
        chance: 'common',
      },
      {
        name: 'underworld rod',
        chance: 'uncommon',
      },
      {
        name: 'pair of iron fists',
        chance: 'rare',
      },
      {
        name: 'treader of torment',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Sir Baeloc',
    slug: 'Sir-Baeloc',
    imageUrl: 'https://static.tibia.com/images/library/sirbaeloc.gif',
    boss: true,
    shortDescription:
      'Undead boss z Grave Danger, który sam w sobie nie jest najgorszy, ale wymusza równoczesne ubicie z Sir Nictrosem. Dodatkowy problem tworzą summony i leczenie od death damage.',
    accessQuest: 'Wymagany postęp w Grave Danger Quest i wejście na cmentarz Darashii.',
    location: 'Cmentarz w Darashii.',
    soloLevel: '900+',
    groupLevel: '450+',
    attackStyle: [
      'hex',
      'przywołania',
      'presja w zwarciu',
      'mechanika wspólnego killu z Sir Nictrosem',
    ],
    resistances: {
      physical: 0,
      earth: -30,
      fire: 25,
      ice: -30,
      energy: 0,
      holy: 25,
      death: -100,
    },
    loot: [
      {
        name: 'silver token',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'ultimate spirit potion',
        chance: 'common',
      },
      {
        name: 'supreme health potion',
        chance: 'common',
      },
      {
        name: 'ultimate mana potion',
        chance: 'common',
      },
      {
        name: 'ancient liche bone',
        chance: 'uncommon',
      },
      {
        name: 'rotten heart',
        chance: 'rare',
      },
      {
        name: 'final judgement',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Sir Nictros',
    slug: 'Sir-Nictros',
    imageUrl: 'https://static.tibia.com/images/library/sirnictros.gif',
    boss: true,
    shortDescription:
      'Brat Sir Baeloca i druga połowa pary z Grave Danger. Kluczowe jest ubijanie obu bossów naraz, bo inaczej będą się wzajemnie leczyć, a death damage dodatkowo bardzo mu pomaga.',
    accessQuest: 'Wymagany postęp w Grave Danger Quest i wejście na cmentarz Darashii.',
    location: 'Cmentarz w Darashii.',
    soloLevel: '900+',
    groupLevel: '450+',
    attackStyle: [
      'hex',
      'przywołania',
      'presja w zwarciu',
      'mechanika wspólnego killu z Sir Baelokiem',
    ],
    resistances: {
      physical: 0,
      earth: -75,
      fire: 25,
      ice: -30,
      energy: 0,
      holy: 25,
      death: -100,
    },
    loot: [
      {
        name: 'death oyoroi',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Sister Hetai',
    slug: 'Sister-Hetai',
    imageUrl: 'https://static.tibia.com/images/library/sisterhetai.gif',
    boss: true,
    shortDescription:
      'Miniboss kultystów Fafnara z Kilmaresh, oparty głównie na mocnym melee i presji w zwarciu. Nie ma rozbudowanej mechaniki, ale jej wytrzymałość i szybki kontakt karza słabo przygotowane postacie.',
    accessQuest:
      'Miniboss misji Wanted w Kilmaresh Quest, dostępny przez teleport w Kilmaresh Catacombs.',
    location: 'Kilmaresh Catacombs, za teleportem w katakumbach.',
    soloLevel: '250+',
    groupLevel: '180+',
    attackStyle: ['uderzenia wręcz', 'presja w zwarciu'],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 50,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'crystal coin',
        chance: 'common',
      },
      {
        name: 'gold ingot',
        chance: 'uncommon',
      },
      {
        name: 'lightning legs',
        chance: 'uncommon',
      },
      {
        name: 'focus cape',
        chance: 'uncommon',
      },
      {
        name: 'terra hood',
        chance: 'uncommon',
      },
      {
        name: 'eye-embroidered veil',
        chance: 'rare',
      },
      {
        name: 'sea horse figurine',
        chance: 'rare',
      },
      {
        name: 'Tagralt-Inlaid Scabbard',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Soul Of Dragonking Zyrtarch',
    slug: 'Soul-Of-Dragonking-Zyrtarch',
    imageUrl: 'https://static.tibia.com/images/library/dragonkingzyrtrachkillable.gif',
    boss: true,
    shortDescription:
      'Śmiertelna forma Dragonking Zyrtarcha z Forgotten Knowledge. Wiki ma skromny opis walki, ale boss wyraźnie należy do drakenów i jest całkowicie odporny na fire.',
    accessQuest: 'Jeden z bossów Forgotten Knowledge Quest.',
    location: 'Zao, Temple Complex.',
    soloLevel: '600+',
    groupLevel: '300+',
    resistances: {
      physical: 0,
      earth: 0,
      fire: -100,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'gold coin',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: 'silver token',
        chance: 'uncommon',
      },
      {
        name: 'gold token',
        chance: 'rare',
      },
      {
        name: 'drachaku',
        chance: 'rare',
      },
      {
        name: 'dragon scale helmet',
        chance: 'very rare',
      },
      {
        name: "snake god's sceptre",
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Srezz Yellow Eyes',
    slug: 'Srezz-Yellow-Eyes',
    imageUrl: 'https://static.tibia.com/images/library/srezz.gif',
    boss: true,
    shortDescription:
      'Serpentowaty boss z Lion Sanctum, groźny głównie przez life drain i solidny earth burst. Nie ma skomplikowanej mechaniki, ale stałe obrażenia wysysające życie szybko zużywają zasoby.',
    accessQuest: 'Część Grimvale Quest, etap An Ancient Feud.',
    location: 'Lion Sanctum.',
    soloLevel: '220+',
    groupLevel: '130+',
    attackStyle: ['uderzenia wręcz', 'life drain wave', 'life drain bomb', 'earth ball'],
    resistances: {
      physical: 0,
      earth: -30,
      fire: -30,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: "Srezz' Eye",
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: 'snake skin',
        chance: 'common',
      },
      {
        name: 'mastermind potion',
        chance: 'uncommon',
      },
      {
        name: 'gemmed figurine',
        chance: 'uncommon',
      },
      {
        name: 'winged tail',
        chance: 'rare',
      },
      {
        name: 'glacier robe',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Tarbaz',
    slug: 'Tarbaz',
    imageUrl: 'https://static.tibia.com/images/library/tarbaz.gif',
    boss: true,
    shortDescription:
      'Demoniczny miniboss z Ferumbras’ Ascension nastawiony na obrażenia fire i death. Walka jest prosta mechanicznie, ale trzeba uważać na beam oraz niszczenie magic walli i wild growthów.',
    accessQuest: 'Wymaga dostępu do Ferumbras’ Ascension Quest i wejścia do Grounds of Despair.',
    location: 'Grounds of Despair, obszar questa Ferumbras’ Ascension Quest.',
    soloLevel: '500+',
    groupLevel: '300+',
    attackStyle: ['uderzenia wręcz', 'fala fire', 'beam fire', 'eksplozje death'],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Silver Token',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'great mana potion',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: 'demonic essence',
        chance: 'uncommon',
      },
      {
        name: 'Underworld Rod',
        chance: 'uncommon',
      },
      {
        name: 'Maimer',
        chance: 'rare',
      },
      {
        name: 'Shroud of Despair',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Tentugly',
    slug: 'Tentugly',
    imageUrl: 'https://static.tibia.com/images/library/fakeseamonster.gif',
    boss: true,
    shortDescription:
      "Morski boss z A Pirate's Tail Quest, w praktyce walczony jako głowa Tentuglyego wspierana przez macki. Sam się nie porusza, ale dokłada energy i wymaga szybkiego focusu po pojawieniu się.",
    accessQuest: "Jeden z bossów A Pirate's Tail Quest.",
    location: 'Łódź między Rascacoon a The Wreckoning.',
    soloLevel: '350+',
    groupLevel: '220+',
    attackStyle: [
      'uderzenia wręcz',
      'thunderstorm',
      'energy wave',
      'walka wspierana przez tentacles',
    ],
    resistances: {
      physical: 0,
      earth: 50,
      fire: 25,
      ice: 0,
      energy: -30,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'pirate coin',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'ultimate mana potion',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: "Tentugly's Eye",
        chance: 'uncommon',
      },
      {
        name: 'small treasure chest',
        chance: 'uncommon',
      },
      {
        name: "Tentugly's Jaws",
        chance: 'rare',
      },
      {
        name: 'Plushie of Tentugly',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Thaian',
    slug: 'Thaian',
    imageUrl: 'https://static.tibia.com/images/library/thaian.gif',
    boss: true,
    shortDescription:
      'Boss z Feaster of Souls o ekstremalnie wysokich redukcjach na wszystkie typy obrażeń. Największym problemem jest długość walki i konieczność utrzymania stałego dps mimo jego twardości.',
    accessQuest: 'Część Feaster of Souls Quest.',
    location: 'Barren Drift.',
    soloLevel: '700+',
    groupLevel: '350+',
    attackStyle: ['uderzenia wręcz', 'bardzo wysoka wytrzymałość'],
    resistances: {
      physical: -75,
      earth: -75,
      fire: -75,
      ice: -75,
      energy: -75,
      holy: -75,
      death: -75,
    },
    loot: [
      {
        name: 'green gem',
        chance: 'common',
      },
      {
        name: 'yellow gem',
        chance: 'common',
      },
      {
        name: 'blue gem',
        chance: 'uncommon',
      },
      {
        name: 'phantasmal hair',
        chance: 'uncommon',
      },
      {
        name: 'death toll',
        chance: 'rare',
      },
      {
        name: 'eye of the chasm',
        chance: 'rare',
      },
      {
        name: 'luminescent crystal pickaxe',
        chance: 'rare',
      },
      {
        name: 'pair of old bracers',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Blazing Rose',
    slug: 'The-Blazing-Rose',
    imageUrl: 'https://static.tibia.com/images/library/blazingrose.gif',
    boss: true,
    shortDescription:
      'Asuri boss z The Secret Library Quest, opisany na wiki bardzo skromnie. Najpewniejsza informacja to całkowita odporność na fire i osadzenie walki w Asura Palace.',
    accessQuest: 'Część The Secret Library Quest.',
    location: 'Asura Palace.',
    soloLevel: '300+',
    groupLevel: '180+',
    resistances: {
      physical: 0,
      earth: 0,
      fire: -100,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'great spirit potion',
        chance: 'common',
      },
      {
        name: 'demonic essence',
        chance: 'common',
      },
      {
        name: 'golden lotus brooch',
        chance: 'uncommon',
      },
      {
        name: 'moonlight rod',
        chance: 'uncommon',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: 'oriental shoes',
        chance: 'uncommon',
      },
    ],
  },
  {
    name: 'The Brainstealer',
    slug: 'The-Brainstealer',
    imageUrl: 'https://static.tibia.com/images/library/brainstealer.gif',
    boss: true,
    shortDescription:
      'Finalny boss Too Hot to Handle Quest, oparty o mocne life drainy i mechanikę Madness. Walka wymaga dobrej pozycji, bo beam boli bardzo mocno, a Mental Nexus robi fazy niewrażliwości.',
    accessQuest: 'Finalny boss Too Hot to Handle Quest.',
    location: 'Dwelling of the Forgotten.',
    soloLevel: '1000+',
    groupLevel: '500+',
    attackStyle: [
      'uderzenia wręcz',
      'life drain beam',
      'death ring',
      'fazy niewrażliwości z Mental Nexus',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: "Brainstealer's Tissue",
        chance: 'common',
      },
      {
        name: 'eldritch crystal',
        chance: 'uncommon',
      },
      {
        name: "Brainstealer's Brain",
        chance: 'rare',
      },
      {
        name: "Brainstealer's Brainwave",
        chance: 'rare',
      },
      {
        name: 'eldritch bow',
        chance: 'rare',
      },
      {
        name: 'eldritch hood',
        chance: 'rare',
      },
      {
        name: 'gilded eldritch wand',
        chance: 'very rare',
      },
      {
        name: 'eldritch monk boots',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Diamond Blossom',
    slug: 'The-Diamond-Blossom',
    imageUrl: 'https://static.tibia.com/images/library/diamondblossom.gif',
    boss: true,
    shortDescription:
      'Asuri boss z The Secret Library Quest, o słabiej opisanej walce niż większość nowoczesnych bossów. Z pewnych danych wynika jedynie, ze lepiej znosi death niż pozostałe żywioły i przebywa w Asura Palace.',
    accessQuest: 'Część The Secret Library Quest.',
    location: 'Asura Palace.',
    soloLevel: '300+',
    groupLevel: '180+',
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: -30,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'soul orb',
        chance: 'common',
      },
      {
        name: 'demonic essence',
        chance: 'common',
      },
      {
        name: 'great spirit potion',
        chance: 'common',
      },
      {
        name: 'golden lotus brooch',
        chance: 'uncommon',
      },
      {
        name: 'moonlight rod',
        chance: 'uncommon',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
    ],
  },
  {
    name: 'The Dread Maiden',
    slug: 'The-Dread-Maiden',
    imageUrl: 'https://static.tibia.com/images/library/dreadmaiden.gif',
    boss: true,
    shortDescription:
      'Boss z Feaster of Souls, który trzeba osłabić przez prowadzenie kolorowych duchów do odpowiednich vorteksów. Zla obsługa tej mechaniki leczy bossa albo karze drużynę dodatkowymi obrażeniami.',
    accessQuest: 'Część Feaster of Souls Quest.',
    location: 'Zarganash.',
    soloLevel: '1000+',
    groupLevel: '500+',
    attackStyle: ['uderzenia wręcz', 'mechanika kolorowych duchów', 'osłabianie przez vorteksy'],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 25,
      ice: 0,
      energy: 0,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'crystal coin',
        chance: 'common',
      },
      {
        name: 'supreme health potion',
        chance: 'common',
      },
      {
        name: 'ultimate spirit potion',
        chance: 'common',
      },
      {
        name: 'death toll',
        chance: 'uncommon',
      },
      {
        name: 'soulforged lantern',
        chance: 'rare',
      },
      {
        name: 'spooky hood',
        chance: 'rare',
      },
      {
        name: 'pair of nightmare boots',
        chance: 'rare',
      },
      {
        name: 'ghost claw',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Enraged Thorn Knight',
    slug: 'The-Enraged-Thorn-Knight',
    imageUrl: 'https://static.tibia.com/images/library/thornknight.gif',
    boss: true,
    shortDescription:
      'Jedna z form Thorn Knighta w Forgotten Knowledge, wyglądająca jak Crystal Warlord. Najważniejsza zasada walki to całkowite unikanie death damage, bo boss leczy wtedy wielokrotność otrzymanych obrażeń.',
    accessQuest: 'Jeden z bossów Forgotten Knowledge Quest, dostępny przez Desecrated Glade.',
    location: 'Loch dostępny przez Desecrated Glade.',
    soloLevel: '400+',
    groupLevel: '250+',
    attackStyle: ['uderzenia wręcz', 'presja fizyczna', 'kara za death damage'],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'gold coin',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'great mana potion',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: 'silver token',
        chance: 'uncommon',
      },
      {
        name: 'gold token',
        chance: 'rare',
      },
      {
        name: 'thorn seed',
        chance: 'rare',
      },
      {
        name: 'ruthless axe',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The False God',
    slug: 'The-False-God',
    imageUrl: 'https://static.tibia.com/images/library/falsegod.gif',
    boss: true,
    shortDescription:
      'Mocny minotaurzy boss z Cults of Tibia, oparty głównie na melee i presji obszarowej. Najważniejsza mechanika walki to ciągły ruch po sali i unikanie Sphere of Wrath.',
    accessQuest: 'Część Cults of Tibia Quest.',
    location: 'Kryjówka kultu minotaurów niedaleko Mintwallin.',
    soloLevel: '350+',
    groupLevel: '220+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'kamienna fala fizyczna',
      'presja obszarowa',
      'gonienie po arenie',
    ],
    resistances: {
      physical: -30,
      earth: 0,
      fire: -30,
      ice: 0,
      energy: -30,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'Gold Coin',
        chance: 'very common',
      },
      {
        name: 'Necromantic Rust',
        chance: 'very common',
      },
      {
        name: 'Mysterious Remains',
        chance: 'very common',
      },
      {
        name: 'Great Mana Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Maimer',
        chance: 'rare',
      },
      {
        name: 'Ornate Mace',
        chance: 'rare',
      },
      {
        name: 'Blood of the Mountain',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'The Fear Feaster',
    slug: 'The-Fear-Feaster',
    imageUrl: 'https://static.tibia.com/images/library/fearfeaster.gif',
    boss: true,
    shortDescription:
      'Nieumarła bestia z Feaster of Souls, która lubi cisnąć walkę w zwarciu. Jest wyraźnie słabsza na physical, fire i energy, ale death zamiast szkodzić może ja podleczyć.',
    accessQuest: 'Część Feaster of Souls Quest.',
    location: 'Zarganash.',
    soloLevel: '700+',
    groupLevel: '450+',
    attackStyle: [
      'uderzenia wręcz',
      'wysoki burst w zwarciu',
      'brak odwrotu',
      'presja pod boss room',
    ],
    resistances: {
      physical: 25,
      earth: -30,
      fire: 25,
      ice: 0,
      energy: 25,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'White Gem',
        chance: 'uncommon',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Soulforged Lantern',
        chance: 'rare',
      },
      {
        name: 'Ghost Chestplate',
        chance: 'rare',
      },
      {
        name: 'Spooky Hood',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Flaming Orchid',
    slug: 'The-Flaming-Orchid',
    imageUrl: 'https://static.tibia.com/images/library/flamingorchid.gif',
    boss: true,
    shortDescription:
      'Asuryjski boss z Asura Palace, który miesza fire, death i mana drain. Potrafi paraliżować, znikać i leczyć się, więc walka robi się groźna dla postaci bez ochrony na żywioły.',
    accessQuest:
      'Boss z Asura Palace Quest; wejście co 20 godzin po zabiciu 3 Cave Hydr i 2 Greater Fire Elementals.',
    location: 'Asura Palace.',
    soloLevel: '250+',
    groupLevel: '180+',
    attackStyle: [
      'uderzenia wręcz',
      'beam z mana drainem',
      'pociski fire i death',
      'paraliżująca chmura',
      'niewidzialność i leczenie',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: -100,
      ice: 25,
      energy: 0,
      holy: 0,
      death: -30,
    },
    loot: [
      {
        name: 'Gold Coin',
        chance: 'common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Great Mana Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Golden Lotus Brooch',
        chance: 'uncommon',
      },
      {
        name: 'Moonlight Rod',
        chance: 'uncommon',
      },
      {
        name: 'Assassin Dagger',
        chance: 'uncommon',
      },
      {
        name: 'Violet Gem',
        chance: 'uncommon',
      },
    ],
  },
  {
    name: 'The Gravedigger',
    slug: 'The-Gravedigger',
    imageUrl: 'https://static.tibia.com/images/library/thegravedigger.gif',
    boss: true,
    shortDescription:
      'Boss z The Roost of the Graveborn Quest, który stoi blisko celu, rzuca mocne fire balle i dorzuca przywołania Bonelord Totemów. Dodatkowo ignoruje Challenge i zwykłe skupia się na najbliższym graczu.',
    accessQuest:
      'Część The Roost of the Graveborn Quest; cooldown można resetować itemem Shrunken Head, a Deathly Crypt Rune wypada dopiero po pełnym ukończeniu questa.',
    location: 'Wejście do sali na dźwignię znajduje się na pustyni Ankrahmun.',
    soloLevel: '800+',
    groupLevel: '450+',
    attackStyle: [
      'uderzenia wręcz',
      'fire balle',
      'przywołania Bonelord Totemów',
      'focus najbliższego celu',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Great Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Bonelord Shield',
        chance: 'uncommon',
      },
      {
        name: 'Shrunken Head',
        chance: 'uncommon',
      },
      {
        name: 'Grave Flower',
        chance: 'uncommon',
      },
      {
        name: 'Deathly Crypt Rune',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Lily Of Night',
    slug: 'The-Lily-Of-Night',
    imageUrl: 'https://static.tibia.com/images/library/lilyofnight.gif',
    boss: true,
    shortDescription:
      'Słabo opisana bosska powiązana z Secret Library, ale z dostępną listą lootu i wyraźna odpornością na death. Z uwagi na skape dane z wiki najlepiej traktować ja jako asuryjskiego archfoe z neutralnymi pozostałymi żywiołami.',
    accessQuest: 'Powiązana z The Secret Library Quest.',
    location: 'Asura Palace.',
    soloLevel: '500+',
    groupLevel: '300+',
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'Gold Coin',
        chance: 'very common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Great Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Assassin Star',
        chance: 'common',
      },
      {
        name: 'Demonic Essence',
        chance: 'uncommon',
      },
      {
        name: 'Golden Lotus Brooch',
        chance: 'uncommon',
      },
      {
        name: 'Moonlight Rod',
        chance: 'uncommon',
      },
      {
        name: 'Necrotic Rod',
        chance: 'uncommon',
      },
    ],
  },
  {
    name: 'The Mega Magmaoid',
    slug: 'The-Mega-Magmaoid',
    imageUrl: 'https://static.tibia.com/images/library/megamagmaoid.gif',
    boss: true,
    shortDescription:
      'Pyro-elementalny boss z Too Hot to Handle Quest. Jest odporny na earth, wzmacnia go fire i ma widoczną słabość na death, ale wiki nie podaje jeszcze wiarygodnej tabeli lootu.',
    accessQuest: 'Część Too Hot to Handle Quest.',
    location: 'Dwelling of the Forgotten.',
    soloLevel: '350+',
    groupLevel: '220+',
    resistances: {
      physical: 0,
      earth: -100,
      fire: -100,
      ice: 0,
      energy: -30,
      holy: 0,
      death: 25,
    },
  },
  {
    name: 'The Monster',
    slug: 'The-Monster',
    imageUrl: 'https://static.tibia.com/images/library/themonster.gif',
    boss: true,
    shortDescription:
      'Finalowy eksperyment Doctor Marrow z Cradle of Monsters. Na starcie jest praktycznie niewrażliwy i trzeba osłabić go, przeciągając po rozlanych odczynnikach z niszczonych pojemników.',
    accessQuest: 'Final boss The Cradle of Monsters Quest.',
    location: 'Deeper Ingol.',
    soloLevel: '500+',
    groupLevel: '300+',
    attackStyle: ['uderzenia wręcz', 'hex', 'rzadki retarget', 'mechanika osłabiania pojemnikami'],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Platinum Coin',
        chance: 'very common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Yellow Gem',
        chance: 'common',
      },
      {
        name: 'Giant Amethyst',
        chance: 'semi-rare',
      },
      {
        name: 'Watermelon Tourmaline',
        chance: 'rare',
      },
      {
        name: "Alchemist's Notepad",
        chance: 'very rare',
      },
      {
        name: 'Mutated Skin Armor',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'The Moonlight Aster',
    slug: 'The-Moonlight-Aster',
    imageUrl: 'https://static.tibia.com/images/library/moonlightaster.gif',
    boss: true,
    shortDescription:
      'Asuryjski boss z wyraźnym pakietem kontroli: mana drain, curse, paraliż, niewidzialność i samoleczenie. Walka jest podobna do Flaming Orchid, ale mocniej karze słabości na earth i energy.',
    accessQuest:
      'Boss z Asura Palace Quest; wejście co 20 godzin po zabiciu 2 Vicious Liches i 2 Vile Destroyerów.',
    location: 'Asura Palace.',
    soloLevel: '250+',
    groupLevel: '180+',
    attackStyle: [
      'uderzenia wręcz',
      'beam z mana drainem',
      'kulka death z curse',
      'paraliżująca chmura',
      'niewidzialność i leczenie',
    ],
    resistances: {
      physical: 0,
      earth: 25,
      fire: -30,
      ice: -30,
      energy: 25,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'Gold Coin',
        chance: 'common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Great Mana Potion',
        chance: 'common',
      },
      {
        name: 'Moonlight Rod',
        chance: 'uncommon',
      },
      {
        name: 'Peacock Feather Fan',
        chance: 'uncommon',
      },
      {
        name: 'Skullcracker Armor',
        chance: 'rare',
      },
      {
        name: 'Spellbook of Mind Control',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Moonsnow Magnolia',
    slug: 'The-Moonsnow-Magnolia',
    imageUrl: 'https://static.tibia.com/images/library/moonsnowmagnolia.gif',
    boss: true,
    shortDescription:
      'Boss z Shards of a Broken Moon Quest, o słabo opisanej mechanice, ale dobrze udokumentowanych nagrodach. Złe znosi earth, fire i energy, a najlepiej broni się przed ice.',
    accessQuest:
      'Część Shards of a Broken Moon Quest; cooldown można resetować Frozen Peacock Feather.',
    location: 'Asura Citadel.',
    soloLevel: '700+',
    groupLevel: '450+',
    resistances: {
      physical: 0,
      earth: 25,
      fire: 25,
      ice: -30,
      energy: 25,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Enchanted Flamingo Amulet of Destruction',
        chance: 'rare',
      },
      {
        name: 'Enchanted Flamingo Amulet of Nature',
        chance: 'rare',
      },
      {
        name: 'Enchanted Flamingo Amulet of Precision',
        chance: 'rare',
      },
      {
        name: 'Enchanted Flamingo Amulet of Valor',
        chance: 'rare',
      },
      {
        name: 'Enchanted Swan Amulet of Balance',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Nightmare Beast',
    slug: 'The-Nightmare-Beast',
    imageUrl: 'https://static.tibia.com/images/library/nightmarebeast.gif',
    boss: true,
    shortDescription:
      'Final boss Dream Courts z bardzo mocnymi atakami death na dystans. Kluczem do walki jest rotacyjne używanie totemu i tworzenie Dream Catcherów, aby zdejmować curse z drużyny.',
    accessQuest: 'Final boss The Dream Courts Quest.',
    location: 'Dream Scar.',
    soloLevel: '700+',
    groupLevel: '450+',
    attackStyle: [
      'ataki dystansowe death',
      'death beam i chain',
      'częsty retarget',
      'mechanika curse z Dream Catcherami',
    ],
    resistances: {
      physical: -30,
      earth: 0,
      fire: -30,
      ice: 0,
      energy: 0,
      holy: -30,
      death: 0,
    },
    loot: [
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Mana Potion',
        chance: 'common',
      },
      {
        name: 'Silver Token',
        chance: 'uncommon',
      },
      {
        name: 'Gold Token',
        chance: 'uncommon',
      },
      {
        name: "Beast's Nightmare-Cushion",
        chance: 'rare',
      },
      {
        name: 'Turquoise Tendril Lantern',
        chance: 'rare',
      },
      {
        name: 'Dark Whispers',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Pale Worm',
    slug: 'The-Pale-Worm',
    imageUrl: 'https://static.tibia.com/images/library/paleworm.gif',
    boss: true,
    shortDescription:
      'Koncowy boss Feaster of Souls, dzielący pulę życia z A Weak Spot. Jest bardzo odporny na praktycznie każdy żywioł i odpowiada potężnym melee, poison, death oraz holy.',
    accessQuest: 'Final boss Feaster of Souls Quest, ze wspólną pulą życia z A Weak Spot.',
    location: 'Zarganash.',
    soloLevel: '1000+',
    groupLevel: '600+',
    attackStyle: [
      'bardzo mocne uderzenia wręcz',
      'poison gfb',
      'death wave',
      'holy beam',
      'wspólna pula życia z A Weak Spot',
    ],
    resistances: {
      physical: -75,
      earth: -75,
      fire: -75,
      ice: -75,
      energy: -75,
      holy: -75,
      death: -75,
    },
    loot: [
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Ultimate Spirit Potion',
        chance: 'common',
      },
      {
        name: "Pale Worm's Scalp",
        chance: 'rare',
      },
      {
        name: 'Ring of Souls',
        chance: 'rare',
      },
      {
        name: 'Ghost Backpack',
        chance: 'rare',
      },
      {
        name: 'Phantasmal Axe',
        chance: 'rare',
      },
      {
        name: 'Pair of Nightmare Boots',
        chance: 'rare',
      },
      {
        name: 'Fabulous Legs',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'The Rootkraken',
    slug: 'The-Rootkraken',
    imageUrl: 'https://static.tibia.com/images/library/rootkraken.gif',
    boss: true,
    shortDescription:
      'Finalowy boss Podzilla Quest, który miesza root, earth, death i holy. Największym zagrożeniem sa strefy kontroli i utrudnianie ruchu, a nie sam prosty burst z jednego żywiołu.',
    accessQuest: 'Final boss Podzilla Quest.',
    location: 'Podzilla.',
    soloLevel: '600+',
    groupLevel: '350+',
    attackStyle: ['root', 'strefy earth i death', 'holy obszarówki', 'death strike'],
    resistances: {
      physical: 0,
      earth: 25,
      fire: 50,
      ice: 0,
      energy: -30,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Great Mana Potion',
        chance: 'common',
      },
      {
        name: 'Supreme Health Potion',
        chance: 'common',
      },
      {
        name: 'Amber Crusher',
        chance: 'uncommon',
      },
      {
        name: 'Root Tentacle',
        chance: 'uncommon',
      },
      {
        name: 'Strange Inedible Fruit',
        chance: 'uncommon',
      },
      {
        name: 'Amber Kusarigama',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Sandking',
    slug: 'The-Sandking',
    imageUrl: 'https://static.tibia.com/images/library/sandkingfinal.gif',
    boss: true,
    shortDescription:
      'Pustynny boss z Cults of Tibia, który miesza melee, chainy i obszarowe trucizny. Kluczowe jest niedopuszczenie, by wchodził na zwłoki Sand Broodow, bo wtedy mocno się leczy.',
    accessQuest: 'Część Cults of Tibia Quest.',
    location: 'Pod Dark Pyramid.',
    soloLevel: '350+',
    groupLevel: '220+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'fala poison/energy',
      'death chain',
      'leczenie na zwłokach Sand Brood',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Gold Coin',
        chance: 'very common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Great Mana Potion',
        chance: 'common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Silver Token',
        chance: 'uncommon',
      },
      {
        name: 'Gold Token',
        chance: 'uncommon',
      },
      {
        name: 'Cobra Crown',
        chance: 'rare',
      },
      {
        name: 'Calopteryx Cape',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Scourge Of Oblivion',
    slug: 'The-Scourge-Of-Oblivion',
    imageUrl: 'https://static.tibia.com/images/library/scourgeofoblivion00.gif',
    boss: true,
    shortDescription:
      'Finalowy boss Secret Library z wielofazową walką i okresami niewrażliwości. Podczas invul faz trzeba czyścić summony i przetrwać mieszankę fire, physical oraz death.',
    accessQuest: 'Final battle The Secret Library Quest.',
    location: 'Secret Library.',
    soloLevel: '1200+',
    groupLevel: '700+',
    attackStyle: [
      'fazy niewrażliwości',
      'great wave fire',
      'beam fizyczny',
      'death ball i chain',
      'przywołania podczas walki',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Royal Star',
        chance: 'common',
      },
      {
        name: 'Crystal Coin',
        chance: 'common',
      },
      {
        name: 'Ultimate Spirit Potion',
        chance: 'common',
      },
      {
        name: 'Silver Token',
        chance: 'common',
      },
      {
        name: 'Gold Token',
        chance: 'uncommon',
      },
      {
        name: 'Spark Sphere',
        chance: 'uncommon',
      },
      {
        name: 'Library Ticket',
        chance: 'rare',
      },
      {
        name: 'The Calamity',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'The Souldespoiler',
    slug: 'The-Souldespoiler',
    imageUrl: 'https://static.tibia.com/images/library/souldespoiler.gif',
    boss: true,
    shortDescription:
      'Cults of Tibia boss, który realnie traci życie głównie dzięki Freed Soulom. Sam zadaje głównie physical i death, ale walka jest bardziej o obsługę mechaniki summonów niż o czysty dps.',
    accessQuest: 'Część Cults of Tibia Quest.',
    location: 'Kryjówka Humans Cult pod Outlaw Camp.',
    soloLevel: '350+',
    groupLevel: '220+',
    attackStyle: [
      'uderzenia wręcz',
      'death bomb i death strike',
      'spawn Freed Souls',
      'mechanika zabijania przez summony',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: -30,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Gold Coin',
        chance: 'very common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Mysterious Remains',
        chance: 'common',
      },
      {
        name: 'Ultimate Health Potion',
        chance: 'common',
      },
      {
        name: 'Curious Matter',
        chance: 'uncommon',
      },
      {
        name: 'Spark Sphere',
        chance: 'uncommon',
      },
      {
        name: 'Shield of Corruption',
        chance: 'rare',
      },
      {
        name: 'Rift Lance',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Source Of Corruption',
    slug: 'The-Source-Of-Corruption',
    imageUrl: 'https://static.tibia.com/images/library/sourceofcorruption.gif',
    boss: true,
    shortDescription:
      'Elektro-elementalny final boss Cults of Tibia. Walczy w zwarciu, rzuca energy beam, przywołuje Soul Reapery i odbija część otrzymanych obrażeń, więc shooterzy muszą pilnować hp.',
    accessQuest: 'Final boss Cults of Tibia Quest.',
    location: 'Feyrist, za teleportem obok Gerimor.',
    soloLevel: '450+',
    groupLevel: '280+',
    attackStyle: [
      'uderzenia wręcz',
      'energy beam',
      'odbicie części obrażeń',
      'przywołania Soul Reaperów',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'Gold Coin',
        chance: 'very common',
      },
      {
        name: 'Platinum Coin',
        chance: 'common',
      },
      {
        name: 'Crystallized Anger',
        chance: 'common',
      },
      {
        name: 'Solid Rage',
        chance: 'common',
      },
      {
        name: 'Gold Token',
        chance: 'uncommon',
      },
      {
        name: 'Silver Token',
        chance: 'uncommon',
      },
      {
        name: 'Umbral Slayer',
        chance: 'rare',
      },
      {
        name: 'Rift Bow',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Time Guardian',
    slug: 'The-Time-Guardian',
    imageUrl: 'https://static.tibia.com/images/library/timeguardian.gif',
    boss: true,
    shortDescription:
      'Maszynowy miniboss z Forgotten Knowledge Quest, walczący w kilku formach ze wspólnym paskiem życia. W podstawowej postaci najlepiej przyjmuje obrażenia fizyczne, a żywiołami bije wyraźnie słabiej.',
    accessQuest:
      'Wymagany dostęp do Forgotten Knowledge Quest oraz wejście przez Holy Portal za Astral Shaper Dungeon.',
    location: 'Gleboko pod północno-zachodnim Edron, arena The Time Guardian.',
    soloLevel: '500+',
    groupLevel: '300+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'fire strike',
      'energy wave',
      'zmiana form ze wspólnym hp',
    ],
    resistances: {
      physical: 0,
      earth: -75,
      fire: -75,
      ice: 0,
      energy: -75,
      holy: 0,
      death: -75,
    },
    loot: [
      {
        name: 'gold coin',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: 'silver token',
        chance: 'uncommon',
      },
      {
        name: 'guardian boots',
        chance: 'rare',
      },
      {
        name: 'frozen time',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Unarmored Voidborn',
    slug: 'The-Unarmored-Voidborn',
    imageUrl: 'https://static.tibia.com/images/library/voidbornvulnerable.gif',
    boss: true,
    shortDescription:
      'Druga forma voidborna z Cults of Tibia Quest, skrajnie podatna na praktycznie każdy typ obrażeń. Mimo olbrzymiej słabej odporności ma dużo hp, więc walka nadal trwa chwilę.',
    accessQuest: 'Pojawia się po zabiciu The Armored Voidborn w Cults of Tibia Quest.',
    location: 'Kryjówka orkowego kultu w Edron Orc Cave.',
    soloLevel: '220+',
    groupLevel: '140+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'death wave',
      'energy chain attack',
      'walka bez złożonej mechaniki',
    ],
    resistances: {
      physical: 50,
      earth: 50,
      fire: 50,
      ice: 50,
      energy: 50,
      holy: 50,
      death: 50,
    },
    loot: [
      {
        name: 'gold coin',
        chance: 'very common',
      },
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'great mana potion',
        chance: 'common',
      },
      {
        name: 'silver token',
        chance: 'uncommon',
      },
      {
        name: 'gold token',
        chance: 'uncommon',
      },
      {
        name: 'heart of the mountain',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'The Unwelcome',
    slug: 'The-Unwelcome',
    imageUrl: 'https://static.tibia.com/images/library/theunwelcome.gif',
    boss: true,
    shortDescription:
      'Archfoe z Feaster of Souls Quest o bardzo wysokich odpornościach na wszystkie podstawowe źródła obrażeń. To prostsza mechanicznie walka, ale wymaga solidnego sustainu i cierpliwego bicia.',
    accessQuest: 'Część Feaster of Souls Quest.',
    location: 'Zarganash.',
    soloLevel: '450+',
    groupLevel: '250+',
    attackStyle: ['uderzenia wręcz', 'duża wytrzymałość', 'presja przez długi czas walki'],
    resistances: {
      physical: -75,
      earth: -75,
      fire: -75,
      ice: -75,
      energy: -75,
      holy: -75,
      death: -75,
    },
    loot: [
      {
        name: 'crystal coin',
        chance: 'common',
      },
      {
        name: 'berserk potion',
        chance: 'common',
      },
      {
        name: 'ultimate mana potion',
        chance: 'common',
      },
      {
        name: 'writhing heart',
        chance: 'uncommon',
      },
      {
        name: 'soulforged lantern',
        chance: 'rare',
      },
      {
        name: 'fabulous legs',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'The Winter Bloom',
    slug: 'The-Winter-Bloom',
    imageUrl: 'https://static.tibia.com/images/library/winterbloom.gif',
    boss: true,
    shortDescription:
      'Asura boss łączący ice i death z niewidzialnością, paraliżem oraz mana drainem. Najlatwiej wejść przygotowanym na lód i szybko skrócić walkę, bo potrafi też się podleczać.',
    accessQuest:
      'Dostęp z Asura Palace Quest, co 20 godzin po pokonaniu Solitary Frost Dragon i 2 Greater Energy Elementali.',
    location: 'Asura Palace.',
    soloLevel: '250+',
    groupLevel: '150+',
    attackStyle: [
      'uderzenia wręcz',
      'ice missile i ice bomb',
      'death bomb',
      'paralyze, niewidzialność i mana drain',
    ],
    resistances: {
      physical: 0,
      earth: -30,
      fire: 25,
      ice: -100,
      energy: 0,
      holy: 0,
      death: -30,
    },
    loot: [
      {
        name: 'gold coin',
        chance: 'very common',
      },
      {
        name: 'great mana potion',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: 'demonic essence',
        chance: 'common',
      },
      {
        name: 'glacier robe',
        chance: 'rare',
      },
      {
        name: 'golden lotus brooch',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Timira The Many-Headed',
    slug: 'Timira-The-Many-Headed',
    imageUrl: 'https://static.tibia.com/images/library/timira.gif',
    boss: true,
    shortDescription:
      'Finalna naga z Within the Tides Quest, walcząca głównie z bliska, ale rozlewająca obrażenia po całej sali łańcuchami i polami ognia. Większość żywiołów działa na nią dobrze, a sorcererzy zwykłe lepiej wypadają na single target.',
    accessQuest: 'Część Within the Tides Quest.',
    location: 'Emerald Gardens na wyspie Marapur.',
    soloLevel: '700+',
    groupLevel: '400+',
    attackStyle: [
      'uderzenia wręcz',
      'fire bomby i ringi',
      'death chain',
      'energy strike i mana drain chain',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: -30,
      ice: 25,
      energy: -30,
      holy: 0,
      death: -30,
    },
    loot: [
      {
        name: 'crystal coin',
        chance: 'common',
      },
      {
        name: 'ultimate mana potion',
        chance: 'common',
      },
      {
        name: 'naga basin',
        chance: 'uncommon',
      },
      {
        name: "piece of Timira's sensors",
        chance: 'rare',
      },
      {
        name: "one of Timira's many heads",
        chance: 'rare',
      },
      {
        name: 'naga quiver',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Tropical Desolator',
    slug: 'Tropical-Desolator',
    imageUrl: 'https://static.tibia.com/images/library/tropicaldesolator.gif',
    boss: true,
    shortDescription:
      'Iksowy boss z Between the Lines Quest, wspierany przez egzotyczne owoce z losowymi efektami. Największe ryzyko daje heal dla bossa i fear, więc trzeba stale kontrolować pozycję.',
    accessQuest: 'Część Between the Lines Quest.',
    location: 'Liberty Bay.',
    soloLevel: '250+',
    groupLevel: '180+',
    attackStyle: [
      'uderzenia wręcz',
      'przywołania',
      'wybuchające owoce z earth damage',
      'fear i leczenie bossa',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 25,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'very common',
      },
      {
        name: 'white pearl',
        chance: 'common',
      },
      {
        name: 'black pearl',
        chance: 'common',
      },
      {
        name: 'gold ingot',
        chance: 'uncommon',
      },
      {
        name: 'proficiency catalyst',
        chance: 'rare',
      },
      {
        name: 'scallop shell',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Unaz The Mean',
    slug: 'Unaz-The-Mean',
    imageUrl: 'https://static.tibia.com/images/library/unaz.gif',
    boss: true,
    shortDescription:
      'Upiorny boss z Feaster of Souls Quest, odporny na physical i energy, a całkowicie niewrażliwy na death. Walczy kontaktowo, ale potrafi dorzucić mocne komba żywiołowe, więc warto podejść z dobrą ochroną.',
    accessQuest: 'Część Feaster of Souls Quest.',
    location: 'Netherworld.',
    soloLevel: '400+',
    groupLevel: '250+',
    attackStyle: ['uderzenia wręcz', 'mocne komba energy i physical', 'life drain', 'death damage'],
    resistances: {
      physical: -30,
      earth: 0,
      fire: 0,
      ice: 25,
      energy: -30,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'ivory comb',
        chance: 'common',
      },
      {
        name: 'moonstone',
        chance: 'common',
      },
      {
        name: 'skull coin',
        chance: 'uncommon',
      },
      {
        name: 'death toll',
        chance: 'rare',
      },
      {
        name: 'pair of nightmare boots',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Urmahlullu The Weakened',
    slug: 'Urmahlullu-The-Weakened',
    imageUrl: 'https://static.tibia.com/images/library/urmahlulluweakest.gif',
    boss: true,
    shortDescription:
      'Osłabiona forma urmahlullu z Kilmaresh, która mimo nazwy nadal ma dużo życia i nagradza mocnym burstem fire. To raczej statyczny boss do ustawienia i szybkiego fokusowania.',
    accessQuest: 'Część Kilmaresh Quest.',
    location: 'Issavi, Green Belt.',
    soloLevel: '400+',
    groupLevel: '250+',
    attackStyle: ['uderzenia wręcz', 'walka w zwarciu', 'prosta mechanika bez wielu faz'],
    resistances: {
      physical: 0,
      earth: 0,
      fire: -100,
      ice: 0,
      energy: -30,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'supreme health potion',
        chance: 'common',
      },
      {
        name: 'ultimate mana potion',
        chance: 'common',
      },
      {
        name: 'silver token',
        chance: 'uncommon',
      },
      {
        name: 'winged boots',
        chance: 'rare',
      },
      {
        name: 'sunray emblem',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Utua Stone Sting',
    slug: 'Utua-Stone-Sting',
    imageUrl: 'https://static.tibia.com/images/library/utua.gif',
    boss: true,
    shortDescription:
      'Pajęczy boss z wątku An Ancient Feud, oparty na poisonie i physicalu. Jest wolny, więc dystans ma sporo kontroli nad walka, a knight może ograniczyć zagrożenie ustawieniem po skosie.',
    accessQuest: 'Część Grimvale Quest, etap An Ancient Feud.',
    location: 'Lion Sanctum.',
    soloLevel: '180+',
    groupLevel: '120+',
    attackStyle: ['uderzenia wręcz', 'blood wave', 'poison hit', 'poison ball'],
    resistances: {
      physical: 0,
      earth: -30,
      fire: -30,
      ice: 0,
      energy: -30,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: "Utua's Poison",
        chance: 'uncommon',
      },
      {
        name: 'gold ingot',
        chance: 'uncommon',
      },
      {
        name: 'magic plate armor',
        chance: 'rare',
      },
      {
        name: 'skull helmet',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Vemiath',
    slug: 'Vemiath',
    imageUrl: 'https://static.tibia.com/images/library/vemiath.gif',
    boss: true,
    shortDescription:
      'Rotten Blood boss z bardzo ciężka mechanika agony, pól darklight i eksplodującego Rotten Charge. Sama odporność jest neutralna, ale walka wymaga perfekcyjnego ruchu i podziału rol.',
    accessQuest: 'Jeden z bossów Rotten Blood Quest.',
    location: 'Darklight Core.',
    soloLevel: '1200+',
    groupLevel: '600+',
    attackStyle: [
      'mocne uderzenia wręcz',
      'death beam',
      'great energy ring',
      'mana drain, agony i przywołania',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'crystal coin',
        chance: 'common',
      },
      {
        name: 'ultimate mana potion',
        chance: 'common',
      },
      {
        name: 'supreme health potion',
        chance: 'common',
      },
      {
        name: 'raw watermelon tourmaline',
        chance: 'uncommon',
      },
      {
        name: "Vemiath's Infused Basalt",
        chance: 'rare',
      },
      {
        name: 'bag you covet',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Vladrukh',
    slug: 'Vladrukh',
    imageUrl: 'https://static.tibia.com/images/library/vladrukh.gif',
    boss: true,
    shortDescription:
      'Boss z Bloody Tusks Quest, o którym wiki podaje niewiele szczegółów bojowych. Traktuj go jako późniejszy questowy cel z nastawieniem na wytrzymanie i loot endgame.',
    accessQuest: 'Część Bloody Tusks Quest.',
    soloLevel: '500+',
    groupLevel: '300+',
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'ultimate mana potion',
        chance: 'common',
      },
      {
        name: 'greater proficiency catalyst',
        chance: 'uncommon',
      },
      {
        name: 'blood preservation',
        chance: 'rare',
      },
      {
        name: 'blood sceptre',
        chance: 'rare',
      },
      {
        name: 'skull belt',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Vok The Freakish',
    slug: 'Vok-The-Freakish',
    imageUrl: 'https://static.tibia.com/images/library/vok.gif',
    boss: true,
    shortDescription:
      'Duchowy boss z Feaster of Souls Quest, bardzo twardy na death i energy, ale słabszy na ice. Sama strona nie opisuje wielu mechanik, dlatego walka zwykłe sprowadza się do ostrożnego focusu i trzymania ochron.',
    accessQuest: 'Część Feaster of Souls Quest.',
    location: 'Netherworld.',
    soloLevel: '450+',
    groupLevel: '250+',
    attackStyle: ['uderzenia wręcz', 'presja w zwarciu', 'wysoka odporność na death i energy'],
    resistances: {
      physical: -30,
      earth: 0,
      fire: 0,
      ice: 25,
      energy: -100,
      holy: 0,
      death: -100,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'cursed bone',
        chance: 'common',
      },
      {
        name: 'skull coin',
        chance: 'uncommon',
      },
      {
        name: 'death toll',
        chance: 'rare',
      },
      {
        name: 'ornate crossbow',
        chance: 'rare',
      },
      {
        name: 'pair of nightmare boots',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Wrathful Archivist',
    slug: 'Wrathful-Archivist',
    imageUrl: 'https://static.tibia.com/images/library/wrathfularchivist.gif',
    boss: true,
    shortDescription:
      'Biblioteczny boss z Between the Lines Quest, odporności ma neutralne, ale cała trudność bierze się z mechanik aktywowanych przez niebieskie książki. Bez szybkiego ogarniania run, duchów i zwierząt pozostaje nieśmiertelny.',
    accessQuest: 'Jeden z bossów Between the Lines Quest.',
    location: 'Yalahar, na dachu domu Soilance po użyciu levitate.',
    soloLevel: '250+',
    groupLevel: '180+',
    attackStyle: [
      'death damage',
      'energy damage',
      'mana drain',
      'okna podatności od mechanik z książkami',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: 0,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'strong mana potion',
        chance: 'common',
      },
      {
        name: 'great mana potion',
        chance: 'common',
      },
      {
        name: 'blank imbuement scroll',
        chance: 'uncommon',
      },
      {
        name: 'proficiency catalyst',
        chance: 'rare',
      },
      {
        name: 'sand-filled horn',
        chance: 'very rare',
      },
    ],
  },
  {
    name: 'Yirkas Blue Scales',
    slug: 'Yirkas-Blue-Scales',
    imageUrl: 'https://static.tibia.com/images/library/yirkass.gif',
    boss: true,
    shortDescription:
      'Jaszczurzy boss z An Ancient Feud, bazujący głównie na energy i earth. Dystans ma tu przewagę, bo można ograniczać jego fale i wykorzystywać filary do bezpieczniejszego kitingu.',
    accessQuest: 'Część Grimvale Quest, etap An Ancient Feud.',
    location: 'Lion Sanctum.',
    soloLevel: '180+',
    groupLevel: '120+',
    attackStyle: ['uderzenia wręcz', 'energy strike i energy ball', 'energy bomb', 'earth wave'],
    resistances: {
      physical: 0,
      earth: -30,
      fire: -30,
      ice: 0,
      energy: -30,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'ultimate health potion',
        chance: 'common',
      },
      {
        name: "Yirkas' Egg",
        chance: 'uncommon',
      },
      {
        name: 'gold ingot',
        chance: 'uncommon',
      },
      {
        name: 'alloy legs',
        chance: 'rare',
      },
      {
        name: 'ornate crossbow',
        chance: 'rare',
      },
    ],
  },
  {
    name: 'Zamulosh',
    slug: 'Zamulosh',
    imageUrl: 'https://static.tibia.com/images/library/zamulosh.gif',
    boss: true,
    shortDescription:
      "Demoniczny slug Ferumbras' Ascension, walczący z klonami, niewidzialnością i teleportami do centrum sali. Najwygodniej ubijać go obszarowo, bo skupienie tylko prawdziwej kopii zwykłe spowalnia walkę.",
    accessQuest: "Część Ferumbras' Ascension Quest jako slug Bazira.",
    location: 'Grounds of Deceit.',
    soloLevel: '500+',
    groupLevel: '300+',
    attackStyle: [
      'uderzenia wręcz',
      'death wave',
      'life drain i poison',
      'niewidzialność oraz przywołania klonów',
    ],
    resistances: {
      physical: 0,
      earth: 0,
      fire: -30,
      ice: 0,
      energy: 0,
      holy: 0,
      death: 0,
    },
    loot: [
      {
        name: 'platinum coin',
        chance: 'common',
      },
      {
        name: 'great mana potion',
        chance: 'common',
      },
      {
        name: 'silver token',
        chance: 'uncommon',
      },
      {
        name: 'demonic essence',
        chance: 'common',
      },
      {
        name: 'book of lies',
        chance: 'rare',
      },
      {
        name: 'rift crossbow',
        chance: 'rare',
      },
    ],
  },
];

export function findBoostedBossDetails(name: string | undefined): BoostedBossDetailEntry | null {
  if (!name) {
    return null;
  }

  return BOOSTED_BOSSES.find((entry) => entry.name === name) ?? null;
}

/**
 * Bosses don't change their library image over time - prefer the curated,
 * already-verified `imageUrl` over whatever TibiaData returns for the same
 * name, and only fall back to the API value for bosses we haven't curated
 * yet (e.g. newly added ones).
 */
export function resolveBossImageUrl(name: string, apiImageUrl: string): string {
  const match = BOOSTED_BOSSES.find((entry) => entry.name.toLowerCase() === name.toLowerCase());
  return match?.imageUrl ?? apiImageUrl;
}

export function withResolvedBossImage(boss: BoostableBossDto): BoostableBossDto {
  return { ...boss, imageUrl: resolveBossImageUrl(boss.name, boss.imageUrl) };
}

export type { CreatureLootEntry as BoostedLootEntry };
