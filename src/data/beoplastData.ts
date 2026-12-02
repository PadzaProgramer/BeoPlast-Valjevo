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
  mainImage: '/assets/aistudio/825352781_1584986940091761_6546964228968912592_n_-_Copy_a6984d6d.jpg',
  mainAlt: 'Antracit aluminijumski i PVC klizni sistem sa integrisanim roletnama — BeoPlast Valjevo',
  detailImage: '/assets/aistudio/869619236_1618245430099245_7390717291740191887_n_e9c594bb.jpg',
  detailAlt: 'Crni aluminijumski stakleni portal od poda do plafona u modernom objektu',
  logoReference: '/assets/aistudio/724097664_1492488166008306_2265617831540626725_n_-_Copy_28a8accb.jpg',
};

export const PROFILE_RENDERS = {
  tripleGlazed: '/assets/aistudio/825329518_1584986936758428_3364178745753350155_n_-_Copy_f146064e.jpg',
  tripleGlazedAlt: 'Presek višekomornog PVC profila u dekoru oraha sa troslojnim termo-staklom',
  goldenOak: '/assets/aistudio/828532323_1584986930091762_4104924486248488737_n_-_Copy_de080e59.jpg',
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
    image: '/assets/aistudio/913812477_1640006291256492_172885495727958341_n_-_Copy_8bf5e75b.jpg',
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
    image: '/assets/aistudio/869619236_1618245430099245_7390717291740191887_n_e9c594bb.jpg',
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
    image: '/assets/aistudio/825352781_1584986940091761_6546964228968912592_n_-_Copy_a6984d6d.jpg',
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
    image: '/assets/aistudio/922441658_1640006284589826_537149095027630996_n_-_Copy_29ab1835.jpg',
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
    image: '/assets/aistudio/882488050_1618245460099242_5547980319891518922_n_-_Copy_6fe4ae04.jpg',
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
    image: '/assets/aistudio/795524102_1579144250676030_5863642866516083777_n_-_Copy_c94a2791.jpg',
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
    image: '/assets/aistudio/825352781_1584986940091761_6546964228968912592_n_-_Copy_a6984d6d.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Antracit klizni sistem velikih dimenzija sa ugrađenim spoljnim roletnama za zatvaranje terase',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-02',
    image: '/assets/aistudio/869619236_1618245430099245_7390717291740191887_n_e9c594bb.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Ugaona crna aluminijumska staklena fasada od poda do plafona u savremenom enterijeru',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-03',
    image: '/assets/aistudio/922441658_1640006284589826_537149095027630996_n_-_Copy_29ab1835.jpg',
    category: 'Ulazna vrata',
    caption: 'Par ulaznih PVC vrata u dekoru oraha sa vertikalnim peskiranim staklenim panelima',
    location: 'Okolina Valjeva',
    featured: true,
  },
  {
    id: 'gal-04',
    image: '/assets/aistudio/913966108_1640008904589564_2597597517671070761_n_47f58773.jpg',
    category: 'Ulazna vrata',
    caption: 'Beli PVC ulazni portal sa nadsvetlom i bočnim fiksnim panelom na antracit fasadi',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-05',
    image: '/assets/aistudio/882488050_1618245460099242_5547980319891518922_n_-_Copy_6fe4ae04.jpg',
    category: 'Roletne i komarnici',
    caption: 'Trokrilni beli PVC prozor sa spoljnim antracit aluminijumskim roletnama',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-06',
    image: '/assets/aistudio/875599763_1618245500099238_4894818745334801174_n_-_Copy_dec932ab.jpg',
    category: 'Roletne i komarnici',
    caption: 'Komplet balkonskih vrata i PVC prozora sa antracit aluminijumskim roletnama',
    location: 'Kolubarski okrug',
    featured: true,
  },
  {
    id: 'gal-07',
    image: '/assets/aistudio/795524102_1579144250676030_5863642866516083777_n_-_Copy_c94a2791.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Antracit termoizolovana segmentna garažna vrata sa integrisanim pešačkim prolazom',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-08',
    image: '/assets/aistudio/881775930_1619368956653559_6273862132563517155_n_1a124203.jpg',
    category: 'Ulazna vrata',
    caption: 'Bela PVC ulazna vrata sa dekorativnim panelom, kvadratnim staklima i fiksnim bočnim delom',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-09',
    image: '/assets/aistudio/913812477_1640006291256492_172885495727958341_n_-_Copy_8bf5e75b.jpg',
    category: 'Prozori',
    caption: 'Dvokrilni beli PVC prozor sa spoljnom obradom i termo-staklom na porodičnoj kući',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-10',
    image: '/assets/aistudio/825329751_1584986913425097_2477620232414269530_n_-_Copy_43343673.jpg',
    category: 'Ulazna vrata',
    caption: 'Antracit dvokrilna aluminijumska ulazna vrata sa staklenim nadsvetlom',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-11',
    image: '/assets/aistudio/864469756_1618245563432565_183956789750556205_n_-_Copy_2a6ade80.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Aluminijumska staklena pregrada i portal velikog raspona u komercijalnom objektu',
    location: 'Valjevo',
    featured: true,
  },
  {
    id: 'gal-12',
    image: '/assets/aistudio/876881086_1619368979986890_3803580627730793693_n_-_Copy_c5839262.jpg',
    category: 'Prozori',
    caption: 'Završen dvokrilni beli PVC prozor sa troslojnim staklom — pogled iz enterijera',
    location: 'Okolina Valjeva',
    featured: true,
  },

  // All remaining real installation photos from the field
  {
    id: 'gal-13',
    image: '/assets/aistudio/861358199_1618245553432566_59078859169268749_n_-_Copy_d33b0c92.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Ugaona montaža crnih aluminijumskih staklenih zidova u kamenom i drvenom ambijentu',
    location: 'Valjevo',
  },
  {
    id: 'gal-14',
    image: '/assets/aistudio/873924100_1618245503432571_4397954800421346942_n_-_Copy_681f7682.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Postavljanje aluminijumske staklene fasade velikog formata na poslovnom objektu',
    location: 'Valjevo',
  },
  {
    id: 'gal-15',
    image: '/assets/aistudio/870637641_1618245550099233_175005714046371135_n_-_Copy_bfe36dfb.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Spoljni ugao aluminijumskog staklenog atrijuma tokom preciznog nivelisanja',
    location: 'Valjevo',
  },
  {
    id: 'gal-16',
    image: '/assets/aistudio/874186373_1618245436765911_127067957807664050_n_-_Copy_b6435e15.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Završno zaptivanje i štelovanje aluminijumske staklene pregrade',
    location: 'Valjevo',
  },
  {
    id: 'gal-17',
    image: '/assets/aistudio/879550767_1618245516765903_1237135729956407356_n_03934a2d.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Ugradnja visokih crnih aluminijumskih staklenih vrata sa termo-prekidom',
    location: 'Valjevo',
  },
  {
    id: 'gal-18',
    image: '/assets/aistudio/881144844_1619368976653557_43670503768374944_n_508ea4ed.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Antracit aluminijumska ostava i vrata po meri na terasi stambene zgrade',
    location: 'Valjevo',
  },
  {
    id: 'gal-19',
    image: '/assets/aistudio/802900085_1571311831459272_8909415014031673865_n_-_Copy_e2b4fbea.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Spoljašnja montaža antracit segmentnih garažnih vrata sa rebrastim termo-panelima',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-20',
    image: '/assets/aistudio/802642136_1571311844792604_2350940112105046746_n_04e5d83b.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Ugradnja vođica i panela segmentnih garažnih vrata — tim BeoPlast na terenu',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-21',
    image: '/assets/aistudio/805784308_1571311838125938_3354274729847192694_n_-_Copy_abe9cc83.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Podešavanje opruga i mehanizma podizanja segmentnih garažnih vrata',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-22',
    image: '/assets/aistudio/806022397_1571311834792605_7814844129932940565_n_92625a35.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Precizno uklapanje gornjih segmenata garažnih vrata na licu mesta',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-23',
    image: '/assets/aistudio/807284845_1571311841459271_3135354881825423647_n_-_Copy_62340e5d.jpg',
    category: 'Klizni sistemi i AL',
    caption: 'Montaža plafonskih nosača i automatike za segmentna vrata',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-24',
    image: '/assets/aistudio/866063060_1619226553334466_4449724988622569020_n_-_Copy_a05dd433.jpg',
    category: 'Roletne i komarnici',
    caption: 'Ugrađen plise komarnik za balkonska vrata — pouzdana zaštita od insekata',
    location: 'Valjevo',
  },
  {
    id: 'gal-25',
    image: '/assets/aistudio/878355972_1618245510099237_6241037792576724301_n_-_Copy_77c3bc53.jpg',
    category: 'Roletne i komarnici',
    caption: 'Balkonska vrata i prozor sa antracit aluminijumskim roletnama — bočni pogled',
    location: 'Kolubarski okrug',
  },
  {
    id: 'gal-26',
    image: '/assets/aistudio/879550767_1618245400099248_5688816669562521485_n_-_Copy_6d539e64.jpg',
    category: 'Roletne i komarnici',
    caption: 'Detalj ugradnje antracit roletni iznad dvokrilnog PVC prozora i terasnih vrata',
    location: 'Kolubarski okrug',
  },
  {
    id: 'gal-27',
    image: '/assets/aistudio/883563021_1618245333432588_4933087601618444788_n_-_Copy_bc33da59.jpg',
    category: 'Roletne i komarnici',
    caption: 'Unutrašnji prikaz trokrilnog PVC prozora sa termoizolovanom kutijom i antracit roletnama',
    location: 'Valjevo',
  },
  {
    id: 'gal-28',
    image: '/assets/aistudio/875193351_1618245506765904_8227334458463481615_n_-_Copy_31a956dd.jpg',
    category: 'Roletne i komarnici',
    caption: 'Kompletna zamena stolarije u dnevnom boravku sa ugrađenim antracit roletnama',
    location: 'Valjevo',
  },
  {
    id: 'gal-29',
    image: '/assets/aistudio/921476346_1640006301256491_6963008126553007318_n_-_Copy_6c7ed615.jpg',
    category: 'Roletne i komarnici',
    caption: 'Dvokrilni PVC prozor sa nadgradnom kutijom i belim aluminijumskim roletnama',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-30',
    image: '/assets/aistudio/924011317_1640006294589825_2307085477242177749_n_-_Copy_b99bf3cb.jpg',
    category: 'Roletne i komarnici',
    caption: 'Sveže ugrađen dvokrilni PVC prozor sa spuštenim roletnama u porodičnoj kući',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-31',
    image: '/assets/aistudio/828391449_1584986943425094_7641838616716133162_n_-_Copy_535d46fd.jpg',
    category: 'Roletne i komarnici',
    caption: 'PVC prozor sa unutrašnjom kutijom roletne — precizna montaža po meri otvora',
    location: 'Valjevo',
  },
  {
    id: 'gal-32',
    image: '/assets/aistudio/887213743_1619226440001144_9186976408883967060_n_1ce7b215.jpg',
    category: 'Ulazna vrata',
    caption: 'Bela PVC ulazna vrata sa modernim dekorativnim staklenim umetkom i bočnim krilom',
    location: 'Valjevo',
  },
  {
    id: 'gal-33',
    image: '/assets/aistudio/884350783_1619226496667805_9085287542119721859_n_75bf1aeb.jpg',
    category: 'Ulazna vrata',
    caption: 'Unutrašnji izgled belih PVC ulaznih vrata sa ukrasnim peskiranim staklom',
    location: 'Valjevo',
  },
  {
    id: 'gal-34',
    image: '/assets/aistudio/825329667_1584986920091763_2517248313583254649_n_-_Copy_7338ac91.jpg',
    category: 'Ulazna vrata',
    caption: 'Bela PVC ulazna vrata sa bočnim svetlarnikom i pratećim prozorima na fasadi',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-35',
    image: '/assets/aistudio/877661754_1619368823320239_5406189081825573080_n_-_Copy_cb3fdd30.jpg',
    category: 'Ulazna vrata',
    caption: 'Kompletna ugradnja ulaznih vrata sa dekorativnim panelom i bočnih PVC prozora',
    location: 'Valjevo',
  },
  {
    id: 'gal-36',
    image: '/assets/aistudio/915673729_1640008911256230_2698447519165046626_n_-_Copy_f4c3349f.jpg',
    category: 'Ulazna vrata',
    caption: 'Detalj belog ulaznog portala sa matiranim staklom i fiksnim panelima',
    location: 'Valjevo',
  },
  {
    id: 'gal-37',
    image: '/assets/aistudio/920166386_1640006274589827_3812092756986028044_n_768184c9.jpg',
    category: 'Ulazna vrata',
    caption: 'Dvoja ulazna vrata u dekoru tamnog oraha za dvodelni stambeni objekat',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-38',
    image: '/assets/aistudio/913847712_1640006304589824_2180822522288871946_n_-_Copy_19332ddb.jpg',
    category: 'Ulazna vrata',
    caption: 'Bliski pogled na ulazna vrata u dekoru oraha sa aluminijumskim okvirom stakla',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-39',
    image: '/assets/aistudio/825329653_1584986933425095_5718918992984499896_n_-_Copy_557d54e8.jpg',
    category: 'Ulazna vrata',
    caption: 'Dvokrilna PVC vrata u dekoru zlatni hrast sa gornjim peskiranim staklom',
    location: 'Kolubarski okrug',
  },
  {
    id: 'gal-40',
    image: '/assets/aistudio/825329585_1584986953425093_5167528123606794358_n_274e8574.jpg',
    category: 'Ulazna vrata',
    caption: 'Zastakljena vrata u dekoru tamnog oraha sa horizontalnim prečkama',
    location: 'Valjevo',
  },
  {
    id: 'gal-41',
    image: '/assets/aistudio/828202048_1584986946758427_6603638934706425102_n_-_Copy_e71226eb.jpg',
    category: 'Ulazna vrata',
    caption: 'Unutrašnja strana zastakljenih vrata u dekoru oraha sa masivnim šarkama',
    location: 'Valjevo',
  },
  {
    id: 'gal-42',
    image: '/assets/aistudio/825329725_1584986923425096_1723324363257297375_n_-_Copy_1e076930.jpg',
    category: 'Ulazna vrata',
    caption: 'Bela PVC ulazna vrata sa ornament staklom u nadsvetlu na fasadnoj cigli',
    location: 'Valjevo',
  },
  {
    id: 'gal-43',
    image: '/assets/aistudio/825329758_1584986950091760_5273489970084850814_n_-_Copy_d8f9f874.jpg',
    category: 'Ulazna vrata',
    caption: 'Sveže montirana antracit dvokrilna staklena vrata sa nadsvetlom i zaštitnom folijom',
    location: 'Valjevo',
  },
  {
    id: 'gal-44',
    image: '/assets/aistudio/865202574_1619226500001138_109503796923195647_n_696635b3.jpg',
    category: 'Ulazna vrata',
    caption: 'Precizno nivelisanje i ugradnja belih PVC balkonskih vrata sa izlazom na terasu',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-45',
    image: '/assets/aistudio/863827425_1619226626667792_6583606026092237204_n_-_Copy_d2bdf89a.jpg',
    category: 'Ulazna vrata',
    caption: 'Novougrađena jednokrilna PVC balkonska vrata sa višetačkastim zatvaranjem',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-46',
    image: '/assets/aistudio/725708859_1495263295730793_8554522609579294613_n_-_Copy_b3626748.jpg',
    category: 'Ulazna vrata',
    caption: 'Kompletna bela PVC stolarija na pomoćnom i stambenom objektu — dvokrilna vrata i prozori',
    location: 'Kolubarski okrug',
  },
  {
    id: 'gal-47',
    image: '/assets/aistudio/887199199_1619368969986891_6003656835106863388_n_-_Copy_483a1b68.jpg',
    category: 'Prozori',
    caption: 'Beli dvokrilni PVC prozor sa niskim toplotnim gubicima nakon završene montaže',
    location: 'Valjevo',
  },
  {
    id: 'gal-48',
    image: '/assets/aistudio/885451181_1619226490001139_7192003034477520402_n_-_Copy_5282f758.jpg',
    category: 'Prozori',
    caption: 'Kompletna zamena stolarije na spratnoj porodičnoj kući u okolini Valjeva',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-49',
    image: '/assets/aistudio/885360931_1619226423334479_4873767982055300600_n_-_Copy_1c621d72.jpg',
    category: 'Prozori',
    caption: 'Porodična kuća sa novim PVC prozorima i ugrađenom belom roletnom na spratu',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-50',
    image: '/assets/aistudio/885084064_1619226623334459_2640999584399091650_n_-_Copy_2aeb75f5.jpg',
    category: 'Prozori',
    caption: 'Završena ugradnja dvokrilnog PVC prozora i balkonskih vrata u sobi',
    location: 'Valjevo',
  },
  {
    id: 'gal-51',
    image: '/assets/aistudio/885229991_1619226606667794_8646371414326504086_n_-_Copy_63588e49.jpg',
    category: 'Prozori',
    caption: 'Dvokrilni beli PVC prozor sa nadgradnom roletnom — unutrašnji prikaz',
    location: 'Valjevo',
  },
  {
    id: 'gal-52',
    image: '/assets/aistudio/916920166_1640006307923157_4889327492210102576_n_-_Copy_9801d1a1.jpg',
    category: 'Prozori',
    caption: 'Sveže ugrađen dvokrilni PVC prozor sa integrisanom kutijom i dvostrukim dihtovanjem',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-53',
    image: '/assets/aistudio/825329950_1584986926758429_3351604220399670021_n_-_Copy_354e7657.jpg',
    category: 'Prozori',
    caption: 'Dvokrilni višekomorni PVC prozor montiran na novogradnji',
    location: 'Valjevo',
  },
  {
    id: 'gal-54',
    image: '/assets/aistudio/825329482_1584986916758430_2304651304200845904_n_bead7529.jpg',
    category: 'Prozori',
    caption: 'Jednokrilni okretno-nagibni PVC prozor postavljen u gruboj fazi gradnje',
    location: 'Valjevo',
  },
  {
    id: 'gal-55',
    image: '/assets/aistudio/878220994_1618245556765899_4447146913909580894_n_d0a22ce0.jpg',
    category: 'Prozori',
    caption: 'Jednokrilni PVC kupatilski prozor sa kvalitetnim zaptivanjem na fasadi',
    location: 'Valjevo',
  },
  {
    id: 'gal-56',
    image: '/assets/aistudio/913892522_1640006281256493_288402953169832815_n_-_Copy_403d2d55.jpg',
    category: 'Prozori',
    caption: 'Ugradnja novih jednokrilnih PVC prozora prilikom adaptacije starijeg objekta',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-57',
    image: '/assets/aistudio/914834188_1640006277923160_2429613159088028986_n_-_Copy_9229016e.jpg',
    category: 'Prozori',
    caption: 'Manji jednokrilni PVC prozor sa troslojnim staklom u zidanom otvoru',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-58',
    image: '/assets/aistudio/915497200_1640006287923159_3133289057597264205_n_-_Copy_66eddd12.jpg',
    category: 'Prozori',
    caption: 'Kombinovani PVC prozor sa ispunom po meri za pomoćnu prostoriju',
    location: 'Okolina Valjeva',
  },
  {
    id: 'gal-59',
    image: '/assets/aistudio/884789984_1619226620001126_6260501134175350014_n_-_Copy_4d83d566.jpg',
    category: 'Prozori',
    caption: 'Priprema za demontažu stare drvene stolarije i ugradnju novih PVC elemenata',
    location: 'Valjevo',
  },
  {
    id: 'gal-60',
    image: '/assets/aistudio/724164150_1492487562675033_2724502015059248975_n_-_Copy_ca5f1ffd.jpg',
    category: 'Prozori',
    caption: 'Čista demontaža stare stolarije i priprema zidnog otvora za ugradnju novog sistema',
    location: 'Okolina Valjeva',
  },
];
