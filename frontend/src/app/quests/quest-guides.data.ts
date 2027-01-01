/** Opis i przebieg napisany dla OmniFrame na podstawie faktów z TibiaWiki. */
export interface QuestGuide {
  description: string;
  requirements?: readonly string[];
  steps: readonly string[];
}

export const QUEST_GUIDES: Readonly<Record<string, QuestGuide>> = {
  annihilator: {
    description:
      'Klasyczny quest dla czterech osób w Hero Cave w Edronie. Drużyna walczy z Angry Demonami w zamkniętej sali, a na końcu każdy wybiera jedną nagrodę: Magic Sword, Demon Armor, Stonecutter Axe albo Present Box z Annihilation Bear.',
    requirements: [
      'Dokładnie 4 osoby, które nie zrobiły jeszcze tego questa',
      'Duży zapas potionów i kilka Might Ringów',
      'Stone Skin Amulet dla blokera',
    ],
    steps: [
      'Zbierz czteroosobową drużynę i zejdźcie do Hero Cave na północy Edronu.',
      'Po drodze uważajcie na Hunterów, Priestess, Heroes, Wild Warriorów i Demon Skeletony.',
      'Ustawcie się we czwórkę i wejdźcie razem do sali z demonami.',
      'Skupcie się na pierwszym Angry Demonie. Im szybciej padnie, tym łatwiejsza reszta walki.',
      'Zabijcie dwa demony, które blokują wyjście. Wcześniej nie da się opuścić sali.',
      'W skarbcu każdy wybiera jedną z czterech nagród.',
    ],
  },
  poi: {
    description:
      'Jeden z najbardziej znanych questów w grze. Przechodzisz przez Pits of Inferno pod Plains of Havoc i odwiedzasz trony Ruthless Seven. Na końcu czekają Soft Boots, Backpack of Holding i broń do wyboru: Arcane Staff, Avenger albo Arbalest.',
    requirements: [
      'Holy Tible i Key 3700 (klucz musi mieć przynajmniej jedna osoba)',
      'Pojemnik z krwią i pojemnik z oliwą',
      'Łopata, lina i kilof',
      'Runy Destroy Field',
    ],
    steps: [
      'Zdobądź Key 3700 i Holy Tible.',
      'Idź do Necromant House na Plains of Havoc i użyj krwi przy grobie Goshnara.',
      'Przejdź przez jaskinię ze smokami. Oliwą nasmaruj dźwignię, która otwiera most.',
      'W Hall of the Five Ways pokonaj próbę swojej profesji.',
      'Przestaw dźwignie, przejdź labirynt i dojdź do głównej sali.',
      'Odwiedź trony Ruthless Seven i przejdź próbę przy każdym z nich.',
      'Otwórz salę z nagrodami kluczem 3700 i wybierz broń.',
    ],
  },
  inquisition: {
    description:
      'Quest dla Inkwizycji z Thais. Najpierw szukasz heretyków i wampirów, a potem idziesz do Demon Forge, gdzie walczysz z bossami i niszczysz Shadow Nexus. Nagrodą jest Demon Hunter Outfit z dodatkami i jeden mocny przedmiot do wyboru.',
    requirements: [
      '20 Vampire Dust i 20 Demonic Essence',
      'Maczeta, łopata i lina',
      'Do misji 7: duch przynajmniej jednego z Ruthless Seven z Pits of Inferno',
    ],
    steps: [
      'Zacznij w siedzibie Inkwizycji w Thais i przesłuchaj strażników: Waltera, Kulaga, Grofa, Milesa i Tima.',
      'Wykonaj misje Eclipse, Vampire Hunt i The Haunted Ruin.',
      'Oddaj esencje i pyły, żeby dostać outfit.',
      'Zabij demona Ungreeza. Za niego jest pierwszy dodatek do outfitu.',
      'Wejdź do Demon Forge i pokonaj kolejnych bossów, zaczynając od Ushuriela, Zugurosha i Madaretha.',
      'Zniszcz Shadow Nexus i odbierz jedną wybraną nagrodę.',
    ],
  },
  'dreamer-challenge': {
    description:
      'Quest z zagadkami, po którym dołączasz do Nightmare Knights albo Brotherhood of Bones. Wybór jest ostateczny: od niego zależy outfit i tarcza (Nightmare Shield albo Necromancer Shield). Dostajesz też teleporty do wielu miejsc w Tibii.',
    requirements: [
      'Lina, łopata i kilof',
      'Life Ring i 2 Death Ringi (mogą być używane)',
      'Pojemniki z wodą, runa Fire Field, Fire Bug i marchewka',
      'Na wyższe rangi: 500, 1000 i 1500 Demonic Essence',
    ],
    steps: [
      'Idź do świątyni na Plains of Havoc, a potem na wschód do ruin. Zejdź przez północno-wschodnią dziurę.',
      'Przekop się kilofem do kolejnych sal.',
      'Rozwiąż zagadkę z kolorami, a potem tę z dźwigniami i ścianami.',
      'Ułóż kółko i krzyżyk.',
      'W Dream Room połóż Life Ring i Death Ring.',
      'Wejdź w teleport swojej frakcji i porozmawiaj z The Dream Master (Nightmare Knights) albo The Bone Master (Brotherhood of Bones).',
      'Oddawaj Demonic Essence, żeby awansować na kolejne rangi.',
    ],
  },
  'killing-in-name': {
    description:
      'Zadania na zabijanie potworów, głównie dla Paw and Fur Society w Port Hope. Dostajesz za nie doświadczenie, złoto i możliwość walki z bossem. Lista zadań zależy od poziomu postaci.',
    steps: [
      'Porozmawiaj z NPC, który zleca zadania (słowo „task” albo „mission”).',
      'Wybierz potwora z listy dla swojego poziomu. Są grupy 6-49, 50-79, 80-129 i wyższe.',
      'Zabij wymaganą liczbę potworów. W drużynie z party share liczy się każdemu, kto zadał obrażenia.',
      'Wróć po nagrodę i, jeśli zadanie na to pozwala, idź na bossa.',
      'Zbieraj punkty, żeby awansować w Paw and Fur Society.',
    ],
  },
  yalahari: {
    description:
      'Główny quest Yalaharu. Pomagasz miastu w dziesięciu misjach i otwierasz przejścia między dzielnicami. Na końcu decydujesz, po czyjej stronie stoisz, i walczysz z Azerusem. Do wyboru jest jeden element zestawu Yalahari.',
    requirements: [
      'Ranga Novice w Explorer Society',
      'Zaliczony Barbarian Test w Svargrondzie',
      'Crowbar do misji 1',
      'Helmet of the Deep albo Depth Galea do misji 7',
    ],
    steps: [
      'Zdobądź dostęp do Yalaharu i zgłoś się do Palimutha.',
      'Zrób misje w kanałach i u strażników (Something Rotten, Watching the Watchmen).',
      'Pomóż w dzielnicach: Alchemist, Trade, Arena, Cemetery, Sunken i Factory.',
      'W misji 9 wybierz stronę konfliktu.',
      'Zbierz drużynę i pokonaj Azerusa w ostatniej bitwie.',
      'Odbierz outfit i wybierz: Yalahari Mask, Armor, Leg Piece albo Footwraps.',
    ],
  },
  feyrist: {
    description:
      'Quest, który otwiera Feyrist, krainę snów z wróżkami i faunami. Pomagasz zwierzętom i magicznym istotom, a w dalszej części zdobywasz też dostęp do Candii.',
    requirements: [
      'Grabie',
      'Po 2 małe zaklęte klejnoty każdego rodzaju (ametyst, szmaragd, rubin, szafir)',
      'Broń do walki wręcz i Panpipes',
    ],
    steps: [
      'Zacznij od misji Troubled Animals i pomóż zwierzętom nękanym przez kłusowników.',
      'Wykonaj zadania dla mieszkańców, m.in. The Swan Maiden, The Fairy Treasure i The Tooth Fairy.',
      'Zrób A Dream Come True. Od niej zależą dalsze misje.',
      'Połącz parę w An Unlikely Couple i zdobądź Swan Feather Cloak.',
      'Dla Candii przejdź Sweet Dreams. Ta część wymaga też Asura Palace, Blood Brothers i Grimvale.',
    ],
  },
  'soul-war': {
    description:
      'Jeden z najtrudniejszych questów w grze, z pięcioma obszarami za Zarganash. Pokonujesz wcielenia Goshnara, a ostatnia walka to Goshnar’s Megalomania. Nagrodą jest losowy przedmiot z Soul Setu.',
    requirements: ['Ukończony Feaster of Souls', 'Drużyna do 5 osób'],
    steps: [
      'Idź przez Vengoth do Zarganash i wejdź w teleport na południu.',
      'Claustrophobic Inferno: pokonaj Goshnar’s Malice.',
      'Mirrored Nightmare: zapoluj na zjawy i pokonaj Goshnar’s Greed.',
      'Ebb and Flow: zabij groźne fantomy i pokonaj Goshnar’s Spite.',
      'Furious Crater: pokonaj Goshnar’s Cruelty.',
      'Rotten Wasteland: znajdź kapliczki i pokonaj Goshnar’s Hatred.',
      'Po pięciu bossach walcz z Goshnar’s Megalomania. Można to powtarzać co 68 godzin, ale piątkę trzeba zabić od nowa.',
    ],
  },
  'grave-danger': {
    description:
      'Odwiedzasz dwanaście grobów rycerzy i święcisz je, zanim Lich Knights obudzą zło. Sześć grobów wymaga tylko wizyty, przy pozostałych czekają bossowie. Quest otwiera Cobra Bastion i daje Hand of the Inquisition Outfit.',
    requirements: ['Vial of Potent Holy Water (kupisz u Jacka Springera)', 'Cheesy Figurine'],
    steps: [
      'Porozmawiaj z Jackiem Springerem w siedzibie Inkwizycji pod Thais.',
      'Poświęć groby bez walki: Dark Cathedral, Femor Hills, Kilmaresh, Vengoth, Orclands i Folda.',
      'Pokonaj bossów przy pozostałych grobach, m.in. Counta Vlarkortha, Lorda Azarama, Earla Osama, Sir Baeloca i Sir Nictrosa oraz Duke’a Krule’a.',
      'W Cobra Bastion pokonaj Scarlett Etzel.',
      'Zbierz drużynę do 10 osób na finałową walkę z King Zelos.',
    ],
  },
  'secret-library': {
    description:
      'Sześć zagadek w różnych częściach świata prowadzi do Secret Library. Po drodze zdobywasz dostęp do Falcon Bastion, podziemi Asura Palace, Deathlings i innych dobrych expowisk.',
    requirements: [
      'Ukończony Asura Palace Quest',
      'Pierwsza misja Liquid Black Quest',
      'Wiadro oraz pojemniki z krwią i wodą',
    ],
    steps: [
      'Porozmawiaj z Dedorasem na południowy wschód od Cormayi.',
      'Przejdź High and Dry, The Path of Defiances, Liquid Death i The Lament.',
      'W The Order of the Falcon wejdź do Falcon Bastion i pokonaj Grand Master Oberona.',
      'Ukończ MoTA Bursting at the Seams w muzeum w Thais.',
      'W bibliotece pokonaj Lokathmora, Mazzinora, Ghulosha i Gorzindela.',
      'Na końcu walczysz z The Scourge of Oblivion.',
    ],
  },
  'demon-helmet': {
    description:
      'Quest w głębi Hero Cave w Edronie. To tutaj zdobywa się Demon Helmet, a razem z nim Demon Shield i Steel Boots. Daje też pierwszy dodatek do Demon Outfit.',
    requirements: [
      '100 poziom (drzwi z ekspertyzą)',
      'Key 6010 z Parchment Room Quest',
      'Dwie dodatkowe osoby do stania na przełącznikach',
    ],
    steps: [
      'Zejdź w Hero Cave do drzwi na 100 poziom.',
      'Otwórz następne drzwi kluczem 6010.',
      'Dwie osoby stają na przełącznikach i otwierają Gate of the Lost Souls.',
      'W sali questa pokonajcie 4 demony i 8 banshee.',
      'Zabierz wszystkie trzy przedmioty. W drodze powrotnej demony mogły się już odrodzić.',
    ],
  },
  'new-frontier': {
    description:
      'Pomagasz krasnoludom założyć Farmine i otwierasz sobie drogę do Zao. To początek całej serii questów na tym kontynencie. Dostajesz też podstawowy Warmaster Outfit.',
    requirements: ['Czar Levitate albo 6 paczek', '77 poziom do ostatniej misji'],
    steps: [
      'Popłyń parowcem do Farmine i zgłoś się do Ongulfa.',
      'Zbadaj okolicę, a potem załatw wsparcie w Kazordoon.',
      'Pomóż w kopalni i przy budowie osady.',
      'Przekonaj sojuszników: króla Thais, kupców z Venore, Explorer Society, akademię w Edronie, Telasa i hodowcę robaków.',
      'Zrób misje Days of Doom, Messengers of Peace i An Offer You Can’t Refuse.',
      'Na koniec walcz na arenie w misji Mortal Combat.',
    ],
  },
  'children-of-the-revolution': {
    description:
      'Druga część historii Zao. Pomagasz jaszczurowi Zalamonowi w buncie przeciwko cesarzowi. Nagrodą jest Serpent Crest, drugi dodatek do Warmaster Outfit, i 10 000 doświadczenia.',
    requirements: ['The New Frontier do misji 8', 'Broń do walki wręcz do wyłamania krat'],
    steps: [
      'Znajdź Zalamona na wschodzie Zao, piętro pod ziemią.',
      'Ukradnij Tactical Map z obozu jaszczurów i oddaj ją w ciągu godziny.',
      'Wykonaj misje Corruption, Imperial Zzecret Weaponzz i Zee Killing Fieldzz.',
      'Rozwiąż zagadkę w Zze Way of Zztonezz.',
      'Pokonaj fale wrogów w misji Phantom Army.',
    ],
  },
  'wrath-of-the-emperor': {
    description:
      'Finał historii Zao: dwanaście misji, które prowadzą przez Razachai aż do walki z cesarzem. Do wyboru jest Elite Draken Helmet, Royal Draken Mail, Royal Scale Robe albo Merudri Scale Mail.',
    requirements: [
      'The New Frontier i Children of the Revolution',
      'Rozpoczęta 9. misja The Ape City',
      '80 poziom do misji 8',
      'Druga osoba do dźwigni w misji 1',
    ],
    steps: [
      'Zanieś Zalamonowi 3 gwoździe i drewno na skrzynię, w której cię przemycą.',
      'Przedostań się do Rebel Camp i zdobądź zaufanie buntowników.',
      'W Sacrament of the Snake zbierz części berła w Banucie.',
      'Działaj pod przykrywką w mieście jaszczurów (misje 5-8).',
      'Obudź Sleeping Dragon i przekaż wiadomość.',
      'Pokonaj cesarza w misji Payback Time i odbierz nagrody.',
    ],
  },
  'ice-islands': {
    description:
      'Cała historia Svargrondu: od wytresowania psiego zaprzęgu po demony w Formorgar Mines. Otwiera Nibelor, Tyrsung, Helheim i Norseman Outfit.',
    requirements: [
      'Zaliczony Barbarian Test',
      'Kilof, mięso, 5 Bat Wing, 4 Bear Paw, 3 Bonelord Eye, 2 Fish Fin i Green Dragon Scale',
    ],
    steps: [
      'Porozmawiaj z Iskanem i nakarm głodnego psa. Nazywa się Sniffler.',
      'Na Nibelorze rozbij lód kilofem.',
      'Zrób misje Ecological Terrorism i Artful Sabotage.',
      'Zbierz składniki na Berserk Brewery i lekarstwo dla psów.',
      'Poznaj tajemnicę Helheim.',
      'Przenikaj do kultystów w Formorgar Mines aż do finału.',
    ],
  },
  'explorer-society': {
    description:
      'Długi quest dla podróżników, który prowadzi przez całą Tibię. Otwiera teleporty Port Hope - Northport i Liberty Bay - Svargrond oraz podwodne miasto Calassa. Bez niego nie zrobisz wielu późniejszych questów.',
    requirements: [
      'Kilof krasnoludów (Dwarven Pickaxe) na start',
      'Orichalcum Pearl do teleportów',
    ],
    steps: [
      'Zapisz się w siedzibie Explorer Society w Port Hope albo Northport.',
      'Ranga Novice: The Ice Delivery, The Butterfly Hunt i The Plant Collection.',
      'Ranga Journeyman: The Lizard Urn, The Bonelord Secret i The Orc Powder.',
      'Ranga Relic Hunter: The Elven Poetry, The Memory Stone i The Rune Writings.',
      'Ranga Explorer: The Ectoplasm, The Spectral Dress i The Spectral Stone.',
      'Uruchom Astral Portals i weź misje dodatkowe, żeby dostać się do Calassy.',
    ],
  },
  'postman-missions': {
    description:
      'Dziesięć misji dla poczty. Niewiele walki, dużo chodzenia. Dostajesz tańsze paczki i listy, zniżkę na statki, Post Officer’s Hat i Post Horn. Zniżki przydają się na każdym poziomie.',
    requirements: ['Pieniądze na podróże', 'Do 500 oz wolnego udźwigu w niektórych misjach'],
    steps: [
      'Zgłoś się do Kevina w biurze poczty.',
      'Misje 1-2: sprawdź trasy statków i napraw skrzynkę. Nagroda: tańsze paczki i listy.',
      'Misje 3-4: dostarcz rachunek i poradź sobie z psami. Nagroda: Post Officer’s Hat.',
      'Misje 5-6: prezent i nowe mundury. Nagroda: tańsze statki.',
      'Misje 7-8: pomiary i zaginiony kurier. Nagroda: Post Horn.',
      'Misje 9-10: list do Świętego Mikołaja i dostawa do Mintwallin.',
    ],
  },
  'djinn-war-marid-faction': {
    description:
      'Dołączasz do niebieskich dżinnów w Ashta’daramai. Po queście handlujesz z Nah’Bobem i Harounem, którzy skupują dobry ekwipunek. Możesz wybrać tylko jedną stronę wojny i nie da się tego cofnąć.',
    requirements: [
      'Ser dla szpiega Rata’mari i Cookbook dla Bo’quesa',
      'Nie zacząłeś questa po stronie Efreetów',
      'To Appease the Mighty zrób wcześniej, później się nie da',
    ],
    steps: [
      'Porozmawiaj z Melchiorem w Ankrahmun i poznaj hasło dżinnów.',
      'Idź do twierdzy Ashta’daramai i zgłoś się do straży.',
      'Misja 1: pomóż Bo’quesowi w kuchni.',
      'Misja 2: dla Fa’hradina odbierz raport od szpiega Rata’mari w twierdzy zielonych dżinnów.',
      'Misja 3: zabierz lampę królowi orków i podłóż ją w komnacie Malora.',
      'Wróć do Gabela po nagrodę i prawo do handlu.',
    ],
  },
  'djinn-war-efreet-faction': {
    description:
      'Dołączasz do zielonych dżinnów w Mal’ouquah. Po queście handlujesz z Yamanem i Alesarem, którzy skupują inne przedmioty niż Maridowie. Możesz wybrać tylko jedną stronę wojny.',
    requirements: [
      'Nie zacząłeś questa po stronie Maridów',
      'To Appease the Mighty zrób wcześniej, później się nie da',
    ],
    steps: [
      'Porozmawiaj z Melchiorem w Ankrahmun i poznaj hasło dżinnów.',
      'Idź do twierdzy Mal’ouquah i zgłoś się do Ubaida.',
      'Misja 1: dla Baa’leala znajdź w Thais złodzieja zapasów.',
      'Misja 2: przynieś Alesarowi Tear of Daraman z twierdzy Maridów.',
      'Misja 3: zabierz lampę królowi orków i podłóż ją w komnacie Gabela.',
      'Wróć do Malora po nagrodę i prawo do handlu.',
    ],
  },
  'queen-of-the-banshees': {
    description:
      'Siedem pieczęci pod Ghostlands. Nie wymaga premium, a nagrody są świetne na średnim poziomie: Boots of Haste, Giant Sword, Tower Shield, Stone Skin Amulet, Stealth Ring i 100 Platinum Coins.',
    requirements: [
      'Lina i kilof',
      'Pojemnik z krwią',
      'Czarna i biała perła (Black Pearl, White Pearl)',
    ],
    steps: [
      'Zejdź w Ghostlands i dojdź do pierwszej pieczęci (Hidden Seal).',
      'Najszybciej idzie się w kolejności: 1, 6, 5, 4, 3, 2 i na końcu 7.',
      'Przy czwartej pieczęci wylej krew między kamieniami. Perły połóż dopiero przy teleporcie.',
      'Porozmawiaj z Banshee Queen i pozwól się pocałować.',
      'W ostatniej sali są 2 Dragon Lordy, 2 Giant Spidery i 6 banshee.',
      'Jeśli dojdziesz do końca, wracasz teleportem i nie musisz walczyć drugi raz.',
    ],
  },
  'demon-oak': {
    description:
      'Ścinasz nawiedzony dąb na Plains of Havoc, a z każdym ciosem pojawiają się silniejsze potwory. Nagroda do wyboru: Demon Legs, Rainbow Shield, Spellbook of Ancient Arcana albo Thorn Spitter.',
    requirements: ['120 poziom', 'Holy Icon z Killing in the Name of...', 'Zwykły topór i 1000 gp'],
    steps: [
      'Wejdź z Holy Icon na skażony teren na wschód od Dark Cathedral.',
      'Wyjdź i porozmawiaj z Oldrakiem w świątyni na Plains of Havoc.',
      'Oddaj mu topór i 1000 gp. Dostaniesz Hallowed Axe.',
      'Wróć i rąb dąb ze wszystkich stron. Po ciosach przychodzą m.in. Dark Torturery, Grim Reapery i Undead Dragony.',
      'Po ścięciu dębu idź do Oldraka, a potem odbierz jedną nagrodę.',
    ],
  },
  'bigfoots-burden': {
    description:
      'Wstępujesz do armii gnomów pod Kazordoon. Zdobywasz reputację małymi zadaniami i dostajesz dostęp do Warzone 1, 2 i 3 z bossami. Dużą część da się robić bez drużyny.',
    steps: [
      'Porozmawiaj z Xelvarem przy Temple Street w Kazordoon. Da ci 4 kryształy teleportu.',
      'W Gnomebase znajdź Gnomerika i zdaj testy: pytania, badania, strzelanie i wytrzymałość.',
      'Ułóż swoją melodię duszy (Soul Melody).',
      'Rób zadania Crystal Keeper, Raiders of the Lost Spark, Exterminators i kolejne, żeby zbierać reputację.',
      'Awansuj, aż dostaniesz wstęp do Gnomebase Alpha.',
      'Zbierz drużynę i idź na bossów w Warzone.',
    ],
  },
  'ferumbras-ascension': {
    description:
      'Siedem pieczęci siedmiu sług Ruthless Seven, a na końcu sam Ferumbras. Wśród nagród są Rift Warrior Outfit, 10 Crystal Coins i szansa na Ferumbras’ Hat.',
    requirements: [
      '30 Demonic Essence',
      'Dwarven Ring',
      'Kilof i łopata',
      'Zalecana ochrona przed ogniem',
    ],
    steps: [
      'Zacznij u Mazariusa w Darashii i oddaj mu 30 Demonic Essence.',
      'Przejdź zagadkę i pokonaj bossa przy każdej z siedmiu pieczęci: Plagirath, Zamulosh, Mazoran, Razzagorn, Ragiaz, Tarbaz i Shulgrax.',
      'Słabsze drużyny (300-400 poziom) mogą iść w 10 osób zamiast 5.',
      'Zbierz dużą drużynę na Ferumbras Mortal Shell.',
      'W finale przyda się ochrona przed wysysaniem many i sprzęt do nurkowania.',
    ],
  },
  'heart-of-destruction': {
    description:
      'Wyprawa do Otherworld, skąd World Devourer zagraża Tibii. Odblokowuje mocne imbuementy Powerful Strike, Void, Vampirism i Epiphany, dlatego robi go prawie każdy.',
    requirements: ['Ochrona przed energią', 'Broń albo czary od ziemi'],
    steps: [
      'Znajdź Messenger of Heaven koło Ankrahmun, Svargrondu albo na Zao Steppe. Miejsce zmienia się co 2 godziny.',
      'W Ankrahmun pokonaj Anomaly, w Zao Rupture, a w Svargrondzie Realityquake.',
      'Potem idź na Eradicatora i Outburst.',
      'W Heart of Destruction pokonaj The Hunger, The Destruction i The Rage.',
      'Ostatni jest World Devourer. Po nim otwiera się sala z nagrodami.',
      'Bossy możesz powtarzać dla Gold Tokenów.',
    ],
  },
  'forgotten-knowledge': {
    description:
      'Quest, który daje możliwość imbuowania przedmiotów. Sześć portali prowadzi do sześciu bossów, a finałem jest The Last Lore Keeper.',
    requirements: [
      '5 Heavy Old Tome',
      'Po 50 przedmiotów na portal: Pelvis Bone, Marsh Stalker Feather, Fish, Acorn i Incantation Notes',
      'The New Frontier i The Ice Islands (do The Contactman)',
      'Drużyna do 5 osób, na finał do 15',
    ],
    steps: [
      'Zacznij w Halls of Hope.',
      'Portal energii: Lloyd. Portal śmierci: Lady Tenebris.',
      'Portal lodu: Melting Frozen Horror. Portal ziemi: The Enraged Thorn Knight.',
      'Portal ognia: Soul of Dragonking Zyrtarch. Portal święty: The Time Guardian.',
      'Po sześciu bossach idź na The Last Lore Keeper.',
    ],
  },
  'cults-of-tibia': {
    description:
      'Tajne kulty działają w całej Tibii, a ty rozbijasz je po kolei. Daje 325 000 doświadczenia i koronę dla profesji, a od 8 poziomu możesz zacząć.',
    requirements: [
      'Dostęp do Feyrist (Threatened Dreams)',
      '20 000 gp i pieniądze na podróże',
      'Key 3520 i runy Disintegrate',
    ],
    steps: [
      'Porozmawiaj z Gerimorem w Feyrist i zapytaj o każdy kult. Wszystkie pojawią się w Quest Logu.',
      'Barkless: pokonaj Ravenous Hunger. Misguided: pokonaj The Souldespoiler.',
      'Patron of the Arts i orkowie: pokonaj The Unarmored Voidborn.',
      'Sandy Cave: pokonaj The Sandking. Minotaury: pokonaj The False God.',
      'Ludzie: pokonaj Essence of Malice.',
      'Na końcu czeka The Source of Corruption.',
    ],
  },
  'dangerous-depths': {
    description:
      'Gnomy i krasnoludy bronią się przed armią z głębin. Zdobywasz reputację w Gnome Deep Hub, a potem walczysz z bossami w Warzone 4, 5 i 6. Daje też imbuement Powerful Featherweight.',
    steps: [
      'Idź do Gnome Deep Hub pod Kazordoon.',
      'Rób codzienne zadania: gnomy otwierają Warzone 4, krasnoludy Warzone 5, a zwiadowcy Warzone 6.',
      'Pokonaj The Count of the Core, The Duke of the Depths i The Baron from Below.',
      'Bossy można powtarzać.',
    ],
  },
  'dream-courts': {
    description:
      'Spór dworów lata i zimy. Otwiera oba dwory i Dream Labyrinth, czyli jedne z najlepszych expowisk od 250 poziomu. Kończy się walką z The Nightmare Beast i daje Dream Warrior Outfit.',
    requirements: [
      'Dostęp do Tyrsung i Okolnir (The Ice Islands)',
      'Dostęp do Feyrist i Meriany',
      'Ranga Relic Hunter w Explorer Society i sprzęt do nurkowania',
      'Ghostsilver Lantern, Flask of Medusa’s Ointment i Broken Compass',
    ],
    steps: [
      'Znajdź Myzzi na północnym wschodzie Edronu i zapytaj o wejścia.',
      'Wejdź do Court of Summer i Court of Winter.',
      'Odszukaj Ward Stones.',
      'Przejdź Haunted House: piwnicę, świątynię, grobowiec i Buried Cathedral.',
      'Zbierz siedem kluczy.',
      'Pokonaj bossów w The Dream Scar: Plagueroot, Malofur Mangrinder, Maxxenius, Alptramun i Izcandar.',
      'Na końcu walczysz z The Nightmare Beast.',
    ],
  },
  'feaster-of-souls': {
    description:
      'Podróż do Netherworld i Zarganash, krainy między życiem a śmiercią. Otwiera expowiska z Lost Souls i jest potrzebna do Soul War. Nagrodą jest Poltergeist Outfit.',
    requirements: [
      'Lion’s Rock i Sea of Light',
      'Dostęp do Ramoa (The Shattered Isles) i Vengoth (Blood Brothers do misji 4)',
      'Skull i Grave Flower',
    ],
    steps: [
      'Zbadaj cztery nowe lochy z Lost Souls i pokonaj Brain Head.',
      'Zrób Burial Shroud i przedostań się do Netherworld.',
      'Pokonaj The Thaian.',
      'W Zarganash pokonaj The Unwelcome, The Dread Maiden i The Fear Feaster.',
      'Zbierz do 10 osób na The Pale Worm.',
      'Wszystkich bossów można powtarzać co 20 godzin. Trzech musisz zabić solo.',
    ],
  },
  'order-of-the-lion': {
    description:
      'Pomagasz mieszkańcom Bounac odeprzeć uzurpatorów. Quest otwiera bossów, z których wypadają przedmioty z Lion Setu, i daje tytuł Hero of Bounac.',
    requirements: [
      'Dostęp do Falcon Bastion (The Secret Library)',
      'Dostęp do Cobra Bastion (Grave Danger)',
      '20 szynek, 10 chlebów i 20 Broken Longbow',
    ],
    steps: [
      'Dostań się do Bounac i poznaj mieszkańców.',
      'Pomóż młynarzowi, kowalowi, piekarzowi, czarodziejowi, łowczyni i rzeźnikowi.',
      'Część zadań działa tylko w dzień albo w nocy, więc czasem trzeba poczekać.',
      'Porozmawiaj z Kesarem the Younger.',
      'Pokonaj Drume’a, dowódcę uzurpatorów.',
    ],
  },
  'primal-ordeal': {
    description:
      'Gnomprona, zapomniana wyspa z prehistorycznymi potworami. Po pokonaniu Magma Bubble dostajesz Hazard System: podnosisz poziom zagrożenia, a w zamian rosną zyski i szansa na Primal Set.',
    requirements: [
      'Within the Tides (misje Coastal Concerns, Mountainous Matters, Of Feathers and Flowers i Star-Crossed Lovers)',
    ],
    steps: [
      'Zgłoś się do gnomów i popłyń na Gnompronę.',
      'Wykonaj misje gnomów na wyspie.',
      'Pokonaj Magma Bubble. To otwiera Hazard System.',
      'Podnoś poziom zagrożenia w Crystal Enigma, Sparkling Pools i Monster Graveyard.',
      'Walcz z The Primal Menace o przedmioty z Primal Setu.',
    ],
  },
  'rotten-blood': {
    description:
      'Quest dla bardzo wysokich poziomów w świątyni zła pod Drefią. Cztery obszary, czterech bossów i finał z Bakragorem. Daje Decaying Defender Outfit i prawo do składania Crimson Offerings.',
    requirements: ['2 Bloody Tears albo 5 000 000 gp', 'Zalecany poziom 800 i mocna drużyna'],
    steps: [
      'Porozmawiaj z Torkadą w Drefii i zapłać za wejście.',
      'Jaded Roots: pokonaj Murciona.',
      'Darklight Core: pokonaj Vemiatha.',
      'Gloom Pillars: pokonaj Chagorza.',
      'Putrefactory: pokonaj Ichgahala.',
      'Po czterech bossach walcz z Bakragorem.',
    ],
  },
  grimvale: {
    description:
      'Klątwa pełni księżyca i trzy osobne historie o likantropach. Otwiera expowiska z Werehyaenami, Werelionami i Oskayaat.',
    requirements: [
      'Blood Brothers do misji 3 (do The Curse Spreads)',
      'Lion’s Rock, Hydra Egg, Haunch of Boar i 5 Lion’s Mane (do An Ancient Feud)',
    ],
    steps: [
      'The Curse of the Full Moon: działa tylko od 12. do 15. dnia miesiąca. Zbierz kwiaty i srebrną pułapkę, a potem idź na Feroxę.',
      'The Curse Spreads: znajdź likantropy w Edronie i na Cormayi i pokonaj ich przywódców.',
      'An Ancient Feud: zbadaj Hyaena Lairs, pomóż Rhargu i zdobądź skrót do Lion Sanctum.',
      'Paradise Lost: otwórz Oskayaat i zbierz mozaiki.',
    ],
  },
  'first-dragon': {
    description:
      'Cztery smocze bossy i The First Dragon na końcu. Możesz zacząć od 40 poziomu, ale do walk potrzebna jest drużyna. Nagrodą jest Festive Outfit i plecak ze skarbami.',
    requirements: [
      'Lina i łopata',
      'Dostęp do Magician Quarter w Yalaharze',
      'Zaliczony Barbarian Test i pierwsza misja The New Frontier',
    ],
    steps: [
      'Zacznij od Vigintiusa na Vigintii, a potem porozmawiaj z Tamorilem.',
      'Siła: pokonaj Tazhadura.',
      'Skarb: pokonaj Kalyassę.',
      'Wiedza: pokonaj Gelidrazaha the Frozen.',
      'Życie: pokonaj Zorvoraxa.',
      'Zbierz do 15 osób na The First Dragon.',
    ],
  },
  kilmaresh: {
    description:
      'Pięć historii mieszkańców Issavi. Po drodze zbierasz części Regalia of Suon i otwierasz skróty na południe wyspy, więc szybciej dojdziesz na expowiska.',
    steps: [
      'Fafnar’s Wrath: pomóż Eshayi zbadać dom ambasadora Rathleton.',
      'Midnight Rituals: zbierz składniki dla Kallimae i weź udział w pielgrzymce.',
      'The Boards that Mean the World: pomóż meduzie Alyxo i pokonaj trzy demony.',
      'The Revenge of the Ogres: rozwiąż cztery zagadki dla Saideh.',
      'Dokończ pozostałe zadania i odbierz części Regalia of Suon.',
    ],
  },
  'desert-dungeon': {
    description:
      'Krótki quest od 20 poziomu na pustyni Jakundaf. Musi iść po jednej osobie z każdej profesji, a każda poświęca swój przedmiot na ołtarzu. Możesz go powtarzać i pomagać innym, ale nagroda jest tylko raz.',
    requirements: [
      'Po jednej osobie z każdej profesji (4 lub 5 osób)',
      'Knight: Sword, Paladin: Crossbow, Druid: Red Apple, Sorcerer: Spellbook, Monk: Pair of Monk Fists',
      'Łopata, lina się przyda',
    ],
    steps: [
      'Spotkajcie się w podziemiach Jakundaf Desert.',
      'Wybierzcie krótką drogę. Długa kończy się w tym samym miejscu.',
      'Każdy kładzie przedmiot swojej profesji. Przepada, więc nie bierz drogiego.',
      'Wejdźcie do skarbca i odbierzcie nagrody.',
    ],
  },
  'ancient-tombs': {
    description:
      'Grobowce faraonów wokół Ankrahmun. Od każdego zbierasz część Helmet of the Ancients, a na końcu schodzisz do Ashmunraha.',
    requirements: [
      'Przynajmniej 8 Scarab Coin',
      'Około 5 osób od 75 poziomu albo 3 od 150',
      'Dwarven Ring do grobowca Dipthraha',
    ],
    steps: [
      'Przejdź grobowce w dowolnej kolejności: Omruc, Thalas, Dipthrah, Mahrdis, Vashresamun, Morguthis i Rahemos.',
      'Zabij faraona i zabierz jego przedmiot przejścia.',
      'Wejdź z nim w pole siłowe. Trafisz do sarkofagu z częścią hełmu.',
      'Z kompletem części idź do Ashmunraha.',
      'Złóż Helmet of the Ancients.',
    ],
  },
  'paradox-tower': {
    description:
      'Wieża pełna zagadek koło Kazordoon. Najważniejsza jest tajemnica „mathemagics” i pytania Riddlera. Wybierasz do dwóch nagród: 10 000 gp, Wand of Cosmic Energy, 32 Talony albo Phoenix Egg.',
    requirements: [
      '8 czaszek, Key 3620 i Key 3899',
      'Lina, łopata i maczeta',
      'Czar Levitate albo 18 paczek',
      'Dla pierwszej osoby danego dnia: owoce oraz White i Black Knight Token',
    ],
    steps: [
      'Poznaj historię The Feared Hugo.',
      'Dojdź do wieży i porozmawiaj z Riddlerem.',
      'Wydostań się z Hellgate, do którego cię przeniesie.',
      'Poznaj tajemnicę „mathemagics”.',
      'Wróć do Riddlera, odpowiedz na pytania i wybierz nagrody.',
    ],
  },
  'hero-of-rathleton': {
    description:
      'Schodzisz do lochu szalonego wynalazcy Jaccusa Maxxena w Oramond. Dobre miejsce na charm Raging Fire (50 punktów) i kilku bossów.',
    requirements: ['Ranga Squire w Rathleton Quest', 'Drużyna'],
    steps: [
      'W Underground Glooth Factory zejdź na dno i porozmawiaj ze Strange Pipe.',
      'Wejdź do lochu przez wschodnie drzwi fabryki.',
      'Uruchom z drużyną 8 Strange Machines i przejdź przez pole siłowe, zanim się wyłączą.',
      'Przetrwaj fale potworów i pokonaj bossów po drodze.',
      'Na końcu walczysz z Professorem Maxxenem i odbierasz nagrodę od Strange Pipe.',
    ],
  },
  'blood-brothers': {
    description:
      'Polowanie na wampirzą rodzinę z Vengoth. Otwiera wyspę i zamek, a bez dostępu do Vengoth nie zrobisz Feaster of Souls. Daje w sumie 13 200 doświadczenia.',
    requirements: [
      'Blessed Wooden Stake (The Blessed Stake)',
      'Czosnek, woda święcona, mąka i forma do pieczenia',
      'Przynajmniej jedna postać kobieca do misji 9',
    ],
    steps: [
      'Porozmawiaj z Juliusem w Trade Quarter w Yalaharze.',
      'Upiecz chleb czosnkowy i sprawdź, kto jest wampirem.',
      'Po misji 3 możesz płynąć na Vengoth.',
      'Zbadaj wyspę i wejdź do zamku.',
      'Pokonaj braci: Boretha, Lersatia, Marziela i Artheia.',
    ],
  },
  'a-pirates-tail': {
    description:
      'Pomagasz Eustaciowi z Venore w walce z piratami. Otwiera wyspę Rascacoon i The Wreckoning, a na końcu dostajesz chowańca (familiar) dla profesji i mounta Krakoloss.',
    steps: [
      'Odpieraj najazdy Piratów, żeby zyskać zaufanie Eustacia.',
      'Popłyń na Rascacoon i pomóż mieszkańcom w ich zadaniach.',
      'Zrób test pamięci, misję skradankową i dostawę zapasów.',
      'Popłyń do The Wreckoning i pokonaj Tentugly’s Head.',
      'Pokonaj Ratmirala Blackwhiskersa.',
      'Osobno możesz szukać ukrytego skarbu Corymów.',
    ],
  },
  'ape-city': {
    description:
      'Dziewięć misji dla małpy Hairyclesa z Banuty. Otwiera Forbidden Lands i Deeper Banuta, czyli popularne expowiska, i daje Shaman Outfit.',
    requirements: [
      'Łopata, lina i crowbar',
      'Key 3940',
      'Cough Syrup i Hydra Egg (możesz kupić wcześniej)',
    ],
    steps: [
      'Znajdź Hairyclesa w Banucie.',
      'Przynieś mu Whisper Moss od dworców i syrop na kaszel.',
      'Zdobądź pergamin jaszczurów i daj go do odczytania.',
      'Przynieś Hydra Egg i Witches’ Cap Spot.',
      'Zniszcz beczki pod Banutą (weź crowbar) i zdobądź dowód na świętą małpę.',
      'W ostatniej misji zejdź do najgłębszych katakumb Banuty.',
    ],
  },
  'blessed-stake': {
    description:
      'Spokojny quest bez walki. Kapłani z dziesięciu miast odmawiają kolejne wersy modlitwy nad kołkiem. Blessed Wooden Stake służy do zbierania Vampire Dust.',
    requirements: ['5000 gp', 'Przynajmniej 1100 gp na podróże'],
    steps: [
      'Porozmawiaj z Quentinem i Gamonem w Thais.',
      'Odwiedź Tibrę w Carlin, Maealil w Ab’Dendriel, Yberiusa w Venore i Isimova w Kazordoon.',
      'Potem Amandę w Edronie, Kasmira w Darashii i Rahkema w Ankrahmun.',
      'Dokończ u Brewstera w Port Hope i Tyriasa w Liberty Bay.',
      'Całość zajmuje 20-30 minut i możesz ją przerwać w dowolnej chwili.',
    ],
  },
  'elemental-spheres': {
    description:
      'Quest dla pełnego składu profesji od 80 poziomu. Każda profesja walczy w swojej sferze z panem żywiołu i dostaje swoją zbroję, np. Dragon Robe dla sorcerera.',
    requirements: [
      'Po jednej osobie z każdej profesji, 80 poziom',
      '20 małych zaklętych klejnotów swojej profesji',
      'Żadnych elementarnych „soil” w plecaku na starcie',
    ],
    steps: [
      'Idźcie do maszyny w Edronie i naładujcie ją (wyłączoną!) klejnotami.',
      'Każdy wchodzi do swojej sfery i pokonuje strażnika żywiołu.',
      'Uruchomcie maszynę zdobytymi przedmiotami.',
      'Razem pokonajcie Lord of the Elements.',
      'Odbierz zbroję dla swojej profesji.',
    ],
  },
};
