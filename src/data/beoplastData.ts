export type QuoteCategory =
  | 'PVC prozori'
  | 'AL stolarija'
  | 'Klizni sistemi'
  | 'Ulazna vrata'
  | 'Staklene fasade'
  | 'Roletne i komarnici';

export type GalleryCategory =
  | 'Svi radovi'
  | 'Prozori'
  | 'Ulazna vrata'
  | 'Klizni sistemi i AL'
  | 'Roletne i komarnici';

export interface ProductItem {
  id: string;
  title: string;
  specs: string[];
  description: string;
  image: string;
  imageAlt: string;
  quoteCategory: QuoteCategory;
  technicalNote: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  category: Exclude<GalleryCategory, 'Svi radovi'>;
  caption: string;
  location: string;
  featured?: boolean;
}

export const CONTACT_INFO = {
  phoneDisplay: '+381 64 115 61 18',
  phoneLocal: '064/115-61-18',
  phoneHref: 'tel:+381641156118',
  phoneDigits: '381641156118',
  email: 'beoplast@gmail.com',
  address: 'Đurđevdanska 5, 14255 Beomužević, Valjevo',
  location: 'Valjevo i Kolubarski okrug',
  workingHours: 'Pon – Sub: 08:00 – 17:00',
  facebookUrl: 'https://www.facebook.com/beoplast20/',
  facebookHandle: 'facebook.com/beoplast20',
  instagramUrl: 'https://www.instagram.com/beoplast?avpt=d2xlMnZsa2EyaGtv',
  instagramHandle: '@beoplast',
  legalName: 'PR PVC I AL SYSTEM BEOPLAST — Aleksandar Ilić',
  pib: '115015211',
  mb: '68025346',
};

export const HERO_MEDIA = {
  mainImage: 'assets/radovi/foto-19.jpg',
  mainAlt: 'Antracit aluminijumski i PVC klizni sistem sa integrisanim roletnama — BeoPlast Valjevo',
  detailImage: 'assets/radovi/foto-28.jpg',
  detailAlt: 'Crni aluminijumski stakleni portal od poda do plafona u modernom objektu',
  logoReference: 'assets/radovi/foto-01.jpg',
};

export const PROFILE_RENDERS = {
  tripleGlazed: 'assets/radovi/foto-11.jpg',
  tripleGlazedAlt: 'Presek višekomornog PVC profila u dekoru oraha sa troslojnim termo-staklom',
  goldenOak: 'assets/radovi/foto-22.jpg',
  goldenOakAlt: 'Presek PVC profila u dekoru zlatni hrast sa termoizolacionim staklo-paketom',
};

export const TRUST_PILLARS = [
  {
    number: '01',
    title: 'PVC i AL sistemi',
    description: 'Savremeni višekomorni profili za stanove, kuće i poslovne objekte.',
  },
  {
    number: '02',
    title: 'Vrhunska termo i zvučna izolacija',
    description: 'Troslojno niskoemisiono staklo i precizno dihtovanje.',
  },
  {
    number: '03',
    title: 'Besplatno merenje',
    description: 'Dolazak na adresu u Valjevu i Kolubarskom okrugu bez obaveze.',
  },
  {
    number: '04',
    title: 'Stručna montaža',
    description: 'Demontaža stare stolarije, čista ugradnja i precizno štelovanje.',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'pvc-prozori',
    title: 'PVC Prozori',
    specs: ['Višekomorni profili', 'Troslojno staklo', 'Ušteda energije'],
    description:
      'Višekomorni PVC sistemi sa čeličnim ojačanjem i niskoemisionim troslojnim staklom koji značajno smanjuju gubitak toplote tokom zime.',
    image: 'assets/radovi/foto-52.jpg',
    imageAlt: 'Dvokrilni beli PVC prozor sa integrisanom roletnom na porodičnoj kući',
    quoteCategory: 'PVC prozori',
    technicalNote: 'Uw do 0.78 W/m²K',
  },
  {
    id: 'aluminijumska-stolarija',
    title: 'Aluminijumska stolarija i fasade',
    specs: ['Termo-prekid', 'Velike površine', 'Dugovečnost'],
    description:
      'Konstruktivno snažni aluminijumski profili sa termo-prekidom za velike staklene portale, poslovne lokale i savremene fasadne sisteme.',
    image: 'assets/radovi/foto-28.jpg',
    imageAlt: 'Crni aluminijumski stakleni zidovi od poda do plafona u modernom prostoru',
    quoteCategory: 'AL stolarija',
    technicalNote: 'RAL 7016 / 9005',
  },
  {
    id: 'klizni-sistemi',
    title: 'Klizni i podizno-klizni sistemi',
    specs: ['Maksimum svetlosti', 'Lako otvaranje', 'Moderan dizajn'],
    description:
      'Panoramski klizni zidovi projektovani za široke otvore ka terasama i dvorištima — bez praga koji smeta i bez gubitka dihtovanja.',
    image: 'assets/radovi/foto-19.jpg',
    imageAlt: 'Antracit klizni sistem sa velikim staklenim površinama i roletnama',
    quoteCategory: 'Klizni sistemi',
    technicalNote: 'Nosivost do 300 kg',
  },
  {
    id: 'ulazna-vrata',
    title: 'Ulazna i balkonska vrata',
    specs: ['Antracit & Bela', 'Visoka sigurnost', 'Dekorativni paneli'],
    description:
      'Masivna ulazna i balkonska vrata sa višetačkastim zaključavanjem, ojačanim šarkama i velikim izborom dekorativnih panela i dekora drveta.',
    image: 'assets/radovi/foto-62.jpg',
    imageAlt: 'Ulazna PVC vrata u dekoru oraha sa vertikalnim peskiranim staklom',
    quoteCategory: 'Ulazna vrata',
    technicalNote: '5 tačaka zaključavanja',
  },
  {
    id: 'roletne-komarnici',
    title: 'Roletne i komarnici',
    specs: ['Aluminijumske lamele', 'Plise i rolo sistemi', 'Zaštita cele godine'],
    description:
      'Spoljašnje i nadgradne aluminijumske roletne punjene poliuretanom u kombinaciji sa dugotrajnim plise i rolo komarnicima po meri otvora.',
    image: 'assets/radovi/foto-42.jpg',
    imageAlt: 'Trokrilni PVC prozor sa spoljnim antracit aluminijumskim roletnama',
    quoteCategory: 'Roletne i komarnici',
    technicalNote: 'Alu lamele + PU ispuna',
  },
  {
    id: 'staklene-fasade-garazna',
    title: 'Stakleni portali i segmentna vrata',
    specs: ['Termo-paneli', 'Antracit RAL 7016', 'Po meri objekta'],
    description:
      'Kompletna fasadna zastakljenja, izlozi za lokale i termoizolovana segmentna garažna vrata sa opcijom integrisanog pešačkog prolaza.',
    image: 'assets/radovi/foto-04.jpg',
    imageAlt: 'Antracit segmentna garažna vrata sa integrisanim pešačkim vratima',
    quoteCategory: 'Staklene fasade',
    technicalNote: 'Paneli debljine 40 mm',
  },
];

export const FINISH_SWATCHES = [
  { name: 'Klasična bela', code: 'RAL 9016', color: '#F8FAFC', border: '#CBD5E1' },
  { name: 'Antracit siva', code: 'RAL 7016', color: '#374151', border: '#4B5563' },
  { name: 'Zlatni hrast', code: 'Dekor drveta', color: '#9C662C', border: '#B47B3D' },
  { name: 'Tamni orah', code: 'Dekor drveta', color: '#4E3122', border: '#6A4430' },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Upit i savetovanje',
    description: 'Pošaljite okvirne mere ili nas pozovite za preporuku sistema.',
  },
  {
    step: '02',
    title: 'Besplatno merenje',
    description: 'Dolazimo na vaš objekat u Valjevu i okolini radi preciznih mera.',
  },
  {
    step: '03',
    title: 'Izrada po meri',
    description: 'Precizna proizvodnja od proverenih PVC i AL profila.',
  },
  {
    step: '04',
    title: 'Ugradnja i garancija',
    description: 'Profesionalna montaža, štelovanje i dugoročna podrška.',
  },
];

export const QUOTE_CATEGORIES: QuoteCategory[] = [
  'PVC prozori',
  'AL stolarija',
  'Klizni sistemi',
  'Ulazna vrata',
  'Staklene fasade',
  'Roletne i komarnici',
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Svi radovi',
  'Prozori',
  'Ulazna vrata',
  'Klizni sistemi i AL',
  'Roletne i komarnici',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  // Featured top 12 (curated cleanest architectural & finished photos across all 4 categories)
  {
    id: 'gal-01',
    image: 'assets/radovi/foto-19.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Antracit klizni sistem velikih dimenzija sa ugrađenim spoljnim roletnama za zatvaranje terase',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-02',
    image: 'assets/radovi/foto-28.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Ugaona crna aluminijumska staklena fasada od poda do plafona u savremenom enterijeru',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-03',
    image: 'assets/radovi/foto-62.jpg',
    category: 'Ulazna vrata',
    caption: 'Par ulaznih PVC vrata u dekoru oraha sa vertikalnim peskiranim staklenim panelima',
    location: 'Okolina Valjeva',
    featured: true,
  },
  {
    id: 'gal-04',
    image: 'assets/radovi/foto-55.jpg',
    category: 'Ulazna vrata',
    caption: 'Beli PVC ulazni portal sa nadsvetlom i bočnim fiksnim panelom na antracit fasadi',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-05',
    image: 'assets/radovi/foto-42.jpg',
    category: 'Roletne i komarnici',
    caption: 'Trokrilni beli PVC prozor sa spoljnim antracit aluminijumskim roletnama',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-06',
    image: 'assets/radovi/foto-33.jpg',
    category: 'Roletne i komarnici',
    caption: 'Komplet balkonskih vrata i PVC prozora sa antracit aluminijumskim roletnama',
    location: 'Kolubarski okrug',
    featured: true,
  },
  {
    id: 'gal-07',
    image: 'assets/radovi/foto-04.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Antracit termoizolovana segmentna garažna vrata sa integrisanim pešačkim prolazom',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-08',
    image: 'assets/radovi/foto-41.jpg',
    category: 'Ulazna vrata',
    caption: 'Bela PVC ulazna vrata sa dekorativnim panelom, kvadratnim staklima i fiksnim bočnim delom',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-09',
    image: 'assets/radovi/foto-52.jpg',
    category: 'Prozori',
    caption: 'Dvokrilni beli PVC prozor sa spoljnom obradom i termo-staklom na porodičnoj kući',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-10',
    image: 'assets/radovi/foto-16.jpg',
    category: 'Ulazna vrata',
    caption: 'Antracit dvokrilna aluminijumska ulazna vrata sa staklenim nadsvetlom',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-11',
    image: 'assets/radovi/foto-25.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Aluminijumska staklena pregrada i portal velikog raspona u komercijalnom objektu',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-12',
    image: 'assets/radovi/foto-34.jpg',
    category: 'Prozori',
    caption: 'Završen dvokrilni beli PVC prozor sa troslojnim staklom — pogled iz enterijera',
    location: 'Okolina Valjeva',
    featured: true,
  },

  // All remaining real installation photos from the field
  {
    id: 'gal-13',
    image: 'assets/radovi/foto-23.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Ugaona montaža crnih aluminijumskih staklenih zidova u kamenom i drvenom ambijentu',
    location: 'Valjevo',
  },
  {
    id: 'gal-14',
    image: 'assets/radovi/foto-30.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Postavljanje aluminijumske staklene fasade velikog formata na poslovnom objektu',
    location: 'Valjevo',
  },
  {
    id: 'gal-15',
    image: 'assets/radovi/foto-29.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Spoljni ugao aluminijumskog staklenog atrijuma tokom preciznog nivelisanja',
    location: 'Valjevo',
  },
  {
    id: 'gal-16',
    image: 'assets/radovi/foto-31.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Završno zaptivanje i štelovanje aluminijumske staklene pregrade',
    location: 'Valjevo',
  },
  {
    id: 'gal-17',
    image: 'assets/radovi/foto-39.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Ugradnja visokih crnih aluminijumskih staklenih vrata sa termo-prekidom',
    location: 'Valjevo',
  },
  {
    id: 'gal-18',
    image: 'assets/radovi/foto-40.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Antracit aluminijumska ostava i vrata po meri na terasi stambene zgrade',
    location: 'Valjevo',
  },
  {
    id: 'gal-19',
    image: 'assets/radovi/foto-06.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Spoljašnja montaža antracit segmentnih garažnih vrata sa rebrastim termo-panelima',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-20',
    image: 'assets/radovi/foto-05.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Ugradnja vođica i panela segmentnih garažnih vrata — tim BeoPlast na terenu',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-21',
    image: 'assets/radovi/foto-07.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Podešavanje opruga i mehanizma podizanja segmentnih garažnih vrata',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-22',
    image: 'assets/radovi/foto-08.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Precizno uklapanje gornjih segmenata garažnih vrata na licu mesta',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-23',
    image: 'assets/radovi/foto-09.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Montaža plafonskih nosača i automatike za segmentna vrata',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-24',
    image: 'assets/radovi/foto-27.jpg',
    category: 'Roletne i komarnici',
    caption: 'Ugrađen plise komarnik za balkonska vrata — pouzdana zaštita od insekata',
    location: 'Valjevo',
  },
  {
    id: 'gal-25',
    image: 'assets/radovi/foto-37.jpg',
    category: 'Roletne i komarnici',
    caption: 'Balkonska vrata i prozor sa antracit aluminijumskim roletnama — bočni pogled',
    location: 'Kolubarski okrug',
  },
  {
    id: 'gal-26',
    image: 'assets/radovi/foto-38.jpg',
    category: 'Roletne i komarnici',
    caption: 'Detalj ugradnje antracit roletni iznad dvokrilnog PVC prozora i terasnih vrata',
    location: 'Kolubarski okrug',
  },
  {
    id: 'gal-27',
    image: 'assets/radovi/foto-43.jpg',
    category: 'Roletne i komarnici',
    caption: 'Unutrašnji prikaz trokrilnog PVC prozora sa termoizolovanom kutijom i antracit roletnama',
    location: 'Valjevo',
  },
  {
    id: 'gal-28',
    image: 'assets/radovi/foto-32.jpg',
    category: 'Roletne i komarnici',
    caption: 'Kompletna zamena stolarije u dnevnom boravku sa ugrađenim antracit roletnama',
    location: 'Valjevo',
  },
  {
    id: 'gal-29',
    image: 'assets/radovi/foto-61.jpg',
    category: 'Roletne i komarnici',
    caption: 'Dvokrilni PVC prozor sa nadgradnom kutijom i belim aluminijumskim roletnama',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-30',
    image: 'assets/radovi/foto-63.jpg',
    category: 'Roletne i komarnici',
    caption: 'Sveže ugrađen dvokrilni PVC prozor sa spuštenim roletnama u porodičnoj kući',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-31',
    image: 'assets/radovi/foto-21.jpg',
    category: 'Roletne i komarnici',
    caption: 'PVC prozor sa unutrašnjom kutijom roletne — precizna montaža po meri otvora',
    location: 'Valjevo',
  },
  {
    id: 'gal-32',
    image: 'assets/radovi/foto-51.jpg',
    category: 'Ulazna vrata',
    caption: 'Bela PVC ulazna vrata sa modernim dekorativnim staklenim umetkom i bočnim krilom',
    location: 'Valjevo',
  },
  {
    id: 'gal-33',
    image: 'assets/radovi/foto-44.jpg',
    category: 'Ulazna vrata',
    caption: 'Unutrašnji izgled belih PVC ulaznih vrata sa ukrasnim peskiranim staklom',
    location: 'Valjevo',
  },
  {
    id: 'gal-34',
    image: 'assets/radovi/foto-14.jpg',
    category: 'Ulazna vrata',
    caption: 'Bela PVC ulazna vrata sa bočnim svetlarnikom i pratećim prozorima na fasadi',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-35',
    image: 'assets/radovi/foto-35.jpg',
    category: 'Ulazna vrata',
    caption: 'Kompletna ugradnja ulaznih vrata sa dekorativnim panelom i bočnih PVC prozora',
    location: 'Valjevo',
  },
  {
    id: 'gal-36',
    image: 'assets/radovi/foto-58.jpg',
    category: 'Ulazna vrata',
    caption: 'Detalj belog ulaznog portala sa matiranim staklom i fiksnim panelima',
    location: 'Valjevo',
  },
  {
    id: 'gal-37',
    image: 'assets/radovi/foto-60.jpg',
    category: 'Ulazna vrata',
    caption: 'Dvoja ulazna vrata u dekoru tamnog oraha za dvodelni stambeni objekat',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-38',
    image: 'assets/radovi/foto-53.jpg',
    category: 'Ulazna vrata',
    caption: 'Bliski pogled na ulazna vrata u dekoru oraha sa aluminijumskim okvirom stakla',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-39',
    image: 'assets/radovi/foto-13.jpg',
    category: 'Ulazna vrata',
    caption: 'Dvokrilna PVC vrata u dekoru zlatni hrast sa gornjim peskiranim staklom',
    location: 'Kolubarski okrug',
  },
  {
    id: 'gal-40',
    image: 'assets/radovi/foto-12.jpg',
    category: 'Ulazna vrata',
    caption: 'Zastakljena vrata u dekoru tamnog oraha sa horizontalnim prečkama',
    location: 'Valjevo',
  },
  {
    id: 'gal-41',
    image: 'assets/radovi/foto-20.jpg',
    category: 'Ulazna vrata',
    caption: 'Unutrašnja strana zastakljenih vrata u dekoru oraha sa masivnim šarkama',
    location: 'Valjevo',
  },
  {
    id: 'gal-42',
    image: 'assets/radovi/foto-15.jpg',
    category: 'Ulazna vrata',
    caption: 'Bela PVC ulazna vrata sa ornament staklom u nadsvetlu na fasadnoj cigli',
    location: 'Valjevo',
  },
  {
    id: 'gal-43',
    image: 'assets/radovi/foto-17.jpg',
    category: 'Ulazna vrata',
    caption: 'Sveže montirana antracit dvokrilna staklena vrata sa nadsvetlom i zaštitnom folijom',
    location: 'Valjevo',
  },
  {
    id: 'gal-44',
    image: 'assets/radovi/foto-26.jpg',
    category: 'Ulazna vrata',
    caption: 'Precizno nivelisanje i ugradnja belih PVC balkonskih vrata sa izlazom na terasu',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-45',
    image: 'assets/radovi/foto-24.jpg',
    category: 'Ulazna vrata',
    caption: 'Novougrađena jednokrilna PVC balkonska vrata sa višetačkastim zatvaranjem',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-46',
    image: 'assets/radovi/foto-03.jpg',
    category: 'Ulazna vrata',
    caption: 'Kompletna bela PVC stolarija na pomoćnom i stambenom objektu — dvokrilna vrata i prozori',
    location: 'Kolubarski okrug',
  },
  {
    id: 'gal-47',
    image: 'assets/radovi/foto-50.jpg',
    category: 'Prozori',
    caption: 'Beli dvokrilni PVC prozor sa niskim toplotnim gubicima nakon završene montaže',
    location: 'Valjevo',
  },
  {
    id: 'gal-48',
    image: 'assets/radovi/foto-49.jpg',
    category: 'Prozori',
    caption: 'Kompletna zamena stolarije na spratnoj porodičnoj kući u okolini Valjeva',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-49',
    image: 'assets/radovi/foto-48.jpg',
    category: 'Prozori',
    caption: 'Porodična kuća sa novim PVC prozorima i ugrađenom belom roletnom na spratu',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-50',
    image: 'assets/radovi/foto-46.jpg',
    category: 'Prozori',
    caption: 'Završena ugradnja dvokrilnog PVC prozora i balkonskih vrata u sobi',
    location: 'Valjevo',
  },
  {
    id: 'gal-51',
    image: 'assets/radovi/foto-47.jpg',
    category: 'Prozori',
    caption: 'Dvokrilni beli PVC prozor sa nadgradnom roletnom — unutrašnji prikaz',
    location: 'Valjevo',
  },
  {
    id: 'gal-52',
    image: 'assets/radovi/foto-59.jpg',
    category: 'Prozori',
    caption: 'Sveže ugrađen dvokrilni PVC prozor sa integrisanom kutijom i dvostrukim dihtovanjem',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-53',
    image: 'assets/radovi/foto-18.jpg',
    category: 'Prozori',
    caption: 'Dvokrilni višekomorni PVC prozor montiran na novogradnji',
    location: 'Valjevo',
  },
  {
    id: 'gal-54',
    image: 'assets/radovi/foto-10.jpg',
    category: 'Prozori',
    caption: 'Jednokrilni okretno-nagibni PVC prozor postavljen u gruboj fazi gradnje',
    location: 'Valjevo',
  },
  {
    id: 'gal-55',
    image: 'assets/radovi/foto-36.jpg',
    category: 'Prozori',
    caption: 'Jednokrilni PVC kupatilski prozor sa kvalitetnim zaptivanjem na fasadi',
    location: 'Valjevo',
  },
  {
    id: 'gal-56',
    image: 'assets/radovi/foto-54.jpg',
    category: 'Prozori',
    caption: 'Ugradnja novih jednokrilnih PVC prozora prilikom adaptacije starijeg objekta',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-57',
    image: 'assets/radovi/foto-56.jpg',
    category: 'Prozori',
    caption: 'Manji jednokrilni PVC prozor sa troslojnim staklom u zidanom otvoru',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-58',
    image: 'assets/radovi/foto-57.jpg',
    category: 'Prozori',
    caption: 'Kombinovani PVC prozor sa ispunom po meri za pomoćnu prostoriju',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-59',
    image: 'assets/radovi/foto-45.jpg',
    category: 'Prozori',
    caption: 'Priprema za demontažu stare drvene stolarije i ugradnju novih PVC elemenata',
    location: 'Valjevo',
  },
  {
    id: 'gal-60',
    image: 'assets/radovi/foto-02.jpg',
    category: 'Prozori',
    caption: 'Čista demontaža stare stolarije i priprema zidnog otvora za ugradnju novog sistema',
    location: 'Okolina Valjeva',
  },
];
