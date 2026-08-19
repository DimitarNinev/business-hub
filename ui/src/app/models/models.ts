export interface DropdownOption {
    label: string;
    value: string;
};

export const MENU = [
    { label: 'Оферти', routerLink: '/business-list' },
    { label: 'Оценка на бизнес', routerLink: '/business-valuation' },
    { label: 'Контакти', routerLink: '/contact' },
    { label: 'Регистрация', routerLink: '/register' },
    { label: 'Вход', routerLink: '/login' },
];

export const TYPE = [
  { label: 'Продажба', value: 'SALE' },
  { label: 'Наем', value: 'RENT' },
  { label: 'Франчайз', value: 'FRANCHISE' }
];

export const BUSINESS_GROUPS = [
    { label: 'Търговия', value: 'trade' },
    { label: 'Услуги', value: 'services' },
    { label: 'Производство', value: 'production' },
    { label: 'Други', value: 'other' }
];

export const BUSINESS_CATEGORIES: Record<string, DropdownOption[]> = {
    trade: [
        { label: 'Магазин', value: 'shop' },
        { label: 'Онлайн магазин', value: 'ecommerce' },
        { label: 'Аптека', value: 'pharmacy' },
        { label: 'Супермаркет', value: 'supermarket' }
    ],

    services: [
        { label: 'Фризьорски салон', value: 'hair' },
        { label: 'Автосервиз', value: 'car-service' },
        { label: 'Маркетинг', value: 'marketing' }
    ],

    production: [
        { label: 'Хранително производство', value: 'food' },
        { label: 'Мебели', value: 'furniture' }
    ]
};

export const CITY: DropdownOption[] = [
    { label: 'София', value: 'sofia' },
    { label: 'Пловдив', value: 'plovdiv' },
    { label: 'Варна', value: 'varna' },
    { label: 'Бургас', value: 'burgas' },
    { label: 'Русе', value: 'ruse' },
    { label: 'Стара Загора', value: 'stara-zagora' },
    { label: 'Плевен', value: 'pleven' },
    { label: 'Велико Търново', value: 'veliko-tarnovo' },
    { label: 'Благоевград', value: 'blagoevgrad' },
    { label: 'Хасково', value: 'haskovo' },
    { label: 'Шумен', value: 'shumen' },
    { label: 'Добрич', value: 'dobrich' },
    { label: 'Сливен', value: 'sliven' },
    { label: 'Ямбол', value: 'yambol' },
    { label: 'Перник', value: 'pernik' },
    { label: 'Враца', value: 'vratsa' },
    { label: 'Габрово', value: 'gabrovo' },
    { label: 'Видин', value: 'vidin' },
    { label: 'Пазарджик', value: 'pazardzhik' },
    { label: 'Монтана', value: 'montana' },
    { label: 'Кюстендил', value: 'kyustendil' },
    { label: 'Разград', value: 'razgrad' },
    { label: 'Силистра', value: 'silistra' },
    { label: 'Търговище', value: 'turgovishte' },
    { label: 'Смолян', value: 'smolyan' },
    { label: 'Цялата страна', value: 'other' }
];

export const CITY_TRANSLATIONS: Record<string, string> = {
  sofia: 'София',
  plovdiv: 'Пловдив',
  varna: 'Варна',
  burgas: 'Бургас',
  ruse: 'Русе',
  stara_zagora: 'Стара Загора',
  pleven: 'Плевен',
  veliko_tarnovo: 'Велико Търново',
  blagoevgrad: 'Благоевград',
  haskovo: 'Хасково',
  shumen: 'Шумен',
  dobrich: 'Добрич',
  sliven: 'Сливен',
  yambol: 'Ямбол',
  pernik: 'Перник',
  vratsa: 'Враца',
  gabrovo: 'Габрово',
  vidin: 'Видин',
  pazardzhik: 'Пазарджик',
  montana: 'Монтана',
  kyustendil: 'Кюстендил',
  razgrad: 'Разград',
  silistra: 'Силистра',
  turgovishte: 'Търговище',
  smolyan: 'Смолян',
  other: 'Цялата страна'
};

export const RESPONSIVE_OPTIONS = [
    {
        breakpoint: '1400px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '1199px',
        numVisible: 3,
        numScroll: 1
    },
    {
        breakpoint: '767px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '575px',
        numVisible: 1,
        numScroll: 1
    }
];