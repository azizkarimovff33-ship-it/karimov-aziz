// ===== TAJIKISTAN TOURIST GUIDE - MAIN APP =====
// Author: TajikTour
// Stack: HTML + CSS + Vanilla JS + Google Maps + Claude AI

'use strict';

// ===== STATE =====
const state = {
  map: null,
  routeMap: null,
  markers: [],
  routeDirections: null,
  travelMode: 'WALKING',
  lang: 'ru',
  userLoc: null,
  places: [],
  infoWindow: null,
};

// ===== AI KEY (from user) =====
const AI_API_KEY = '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';
const MAPS_KEY = 'AIzaSyDx3R6YwYrdCP-KDIUFUcsC1vb7FhqBzQQ';

// ===== TRANSLATIONS =====
const T = {
  ru: {
    nav_map: 'Карта', nav_ai: 'AI Гид', nav_route: 'Маршрут', nav_search: 'Поиск',
    settings_title: '⚙️ Настройки', settings_lang: '🌐 Язык', settings_theme: '🎨 Тема',
    settings_geo: 'Моя геолокация', settings_nearby: '🔍 Найти рядом:',
    nearby_hotel: 'Отели', nearby_rest: 'Рестораны', nearby_shop: 'Магазины',
    nearby_school: 'Школы', nearby_hosp: 'Больницы', nearby_park: 'Парки',
    filter_all: 'Всё', filter_rest: 'Рестораны', filter_hotel: 'Отели',
    filter_market: 'Магазины', filter_park: 'Парки', filter_sight: 'Достопримечательности',
    filter_hosp: 'Медицина', map_live: 'ОНЛАЙН',
    chat_title: 'AI Гид Таджикистана', chat_sub: 'Спросите о любом месте!',
    chat_welcome: 'Привет! Я ваш AI гид по Таджикистану 🏔️ Могу порекомендовать рестораны, отели, достопримечательности. Что вас интересует?',
    route_title: '🧭 Построить Маршрут', route_from: 'Откуда', route_to: 'Куда',
    mode_walk: 'Пешком', mode_car: 'Машина', mode_bike: 'Велосипед', mode_bus: 'Транспорт',
    route_build: '🗺️ Построить маршрут',
    search_title: '🔍 Поиск мест',
    prices: '💰 Цены', reviews: '⭐ Отзывы', route_to_here: '🧭 Маршрут сюда', show_map: '🗺️ На карте',
  },
  en: {
    nav_map: 'Map', nav_ai: 'AI Guide', nav_route: 'Route', nav_search: 'Search',
    settings_title: '⚙️ Settings', settings_lang: '🌐 Language', settings_theme: '🎨 Theme',
    settings_geo: 'My Location', settings_nearby: '🔍 Find Nearby:',
    nearby_hotel: 'Hotels', nearby_rest: 'Restaurants', nearby_shop: 'Shops',
    nearby_school: 'Schools', nearby_hosp: 'Hospitals', nearby_park: 'Parks',
    filter_all: 'All', filter_rest: 'Restaurants', filter_hotel: 'Hotels',
    filter_market: 'Shops', filter_park: 'Parks', filter_sight: 'Sights',
    filter_hosp: 'Medical', map_live: 'LIVE',
    chat_title: 'Tajikistan AI Guide', chat_sub: 'Ask about any place!',
    chat_welcome: 'Hello! I am your AI guide to Tajikistan 🏔️ I can recommend restaurants, hotels, and attractions. What interests you?',
    route_title: '🧭 Build Route', route_from: 'From', route_to: 'To',
    mode_walk: 'Walk', mode_car: 'Car', mode_bike: 'Bike', mode_bus: 'Transit',
    route_build: '🗺️ Build Route',
    search_title: '🔍 Search Places',
    prices: '💰 Prices', reviews: '⭐ Reviews', route_to_here: '🧭 Route Here', show_map: '🗺️ On Map',
  },
  tg: {
    nav_map: 'Харита', nav_ai: 'AI Роҳнамо', nav_route: 'Роҳ', nav_search: 'Ҷустуҷӯ',
    settings_title: '⚙️ Танзимот', settings_lang: '🌐 Забон', settings_theme: '🎨 Мавзӯъ',
    settings_geo: 'Мавзеи ман', settings_nearby: '🔍 Дар наздикӣ:',
    nearby_hotel: 'Меҳмонхонаҳо', nearby_rest: 'Тарабхонаҳо', nearby_shop: 'Дӯконҳо',
    nearby_school: 'Мактабҳо', nearby_hosp: 'Беморхонаҳо', nearby_park: 'Боғҳо',
    filter_all: 'Ҳама', filter_rest: 'Тарабхонаҳо', filter_hotel: 'Меҳмонхонаҳо',
    filter_market: 'Дӯконҳо', filter_park: 'Боғҳо', filter_sight: 'Ҷойҳои таърихӣ',
    filter_hosp: 'Тиб', map_live: 'ЗИНДА',
    chat_title: 'AI Роҳнамои Тоҷикистон', chat_sub: 'Дар бораи ҳар ҷое бипурсед!',
    chat_welcome: 'Салом! Ман роҳнамои AI-и Тоҷикистон 🏔️ Тавсия дода метавонам.',
    route_title: '🧭 Сохтани роҳ', route_from: 'Аз куҷо', route_to: 'Ба куҷо',
    mode_walk: 'Пиёда', mode_car: 'Мошин', mode_bike: 'Велосипед', mode_bus: 'Нақлиёт',
    route_build: '🗺️ Сохтани роҳ',
    search_title: '🔍 Ҷустуҷӯи ҷойҳо',
    prices: '💰 Нархҳо', reviews: '⭐ Шарҳҳо', route_to_here: '🧭 Роҳ ба ин ҷо', show_map: '🗺️ Дар харита',
  },
  zh: {
    nav_map: '地图', nav_ai: 'AI向导', nav_route: '路线', nav_search: '搜索',
    settings_title: '⚙️ 设置', settings_lang: '🌐 语言', settings_theme: '🎨 主题',
    settings_geo: '我的位置', settings_nearby: '🔍 附近查找:',
    nearby_hotel: '酒店', nearby_rest: '餐厅', nearby_shop: '商店',
    nearby_school: '学校', nearby_hosp: '医院', nearby_park: '公园',
    filter_all: '全部', filter_rest: '餐厅', filter_hotel: '酒店',
    filter_market: '商店', filter_park: '公园', filter_sight: '景点',
    filter_hosp: '医疗', map_live: '实时',
    chat_title: '塔吉克斯坦AI向导', chat_sub: '询问任何地方!',
    chat_welcome: '你好！我是您的塔吉克斯坦AI向导 🏔️ 我可以推荐餐厅、酒店和景点。',
    route_title: '🧭 建立路线', route_from: '出发地', route_to: '目的地',
    mode_walk: '步行', mode_car: '驾车', mode_bike: '骑行', mode_bus: '公交',
    route_build: '🗺️ 建立路线',
    search_title: '🔍 搜索地点',
    prices: '💰 价格', reviews: '⭐ 评价', route_to_here: '🧭 路线到这里', show_map: '🗺️ 在地图上',
  },
  ar: {
    nav_map: 'الخريطة', nav_ai: 'دليل AI', nav_route: 'المسار', nav_search: 'بحث',
    settings_title: '⚙️ الإعدادات', settings_lang: '🌐 اللغة', settings_theme: '🎨 السمة',
    settings_geo: 'موقعي', settings_nearby: '🔍 بالقرب:',
    nearby_hotel: 'فنادق', nearby_rest: 'مطاعم', nearby_shop: 'متاجر',
    nearby_school: 'مدارس', nearby_hosp: 'مستشفيات', nearby_park: 'حدائق',
    filter_all: 'الكل', filter_rest: 'مطاعم', filter_hotel: 'فنادق',
    filter_market: 'متاجر', filter_park: 'حدائق', filter_sight: 'معالم',
    filter_hosp: 'طب', map_live: 'مباشر',
    chat_title: 'دليل طاجيكستان AI', chat_sub: 'اسأل عن أي مكان!',
    chat_welcome: 'مرحباً! أنا دليلك AI في طاجيكستان 🏔️',
    route_title: '🧭 بناء المسار', route_from: 'من', route_to: 'إلى',
    mode_walk: 'مشياً', mode_car: 'سيارة', mode_bike: 'دراجة', mode_bus: 'مواصلات',
    route_build: '🗺️ بناء المسار',
    search_title: '🔍 البحث عن أماكن',
    prices: '💰 الأسعار', reviews: '⭐ المراجعات', route_to_here: '🧭 مسار هنا', show_map: '🗺️ على الخريطة',
  },
  de: { nav_map: 'Karte', nav_ai: 'KI-Führer', nav_route: 'Route', nav_search: 'Suche',
    filter_all: 'Alle', filter_rest: 'Restaurants', filter_hotel: 'Hotels', filter_market: 'Geschäfte',
    filter_park: 'Parks', filter_sight: 'Sehenswürdigkeiten', filter_hosp: 'Medizin', map_live: 'LIVE',
    chat_title: 'Tadschikistan KI-Führer', chat_sub: 'Fragen Sie nach jedem Ort!',
    chat_welcome: 'Hallo! Ich bin Ihr KI-Führer für Tadschikistan 🏔️',
    route_title: '🧭 Route erstellen', route_from: 'Von', route_to: 'Nach',
    mode_walk: 'Gehen', mode_car: 'Auto', mode_bike: 'Fahrrad', mode_bus: 'ÖPNV',
    route_build: '🗺️ Route erstellen', search_title: '🔍 Orte suchen',
    settings_title: '⚙️ Einstellungen', settings_lang: '🌐 Sprache', settings_theme: '🎨 Thema',
    settings_geo: 'Mein Standort', settings_nearby: '🔍 In der Nähe:',
    nearby_hotel: 'Hotels', nearby_rest: 'Restaurants', nearby_shop: 'Geschäfte',
    nearby_school: 'Schulen', nearby_hosp: 'Krankenhäuser', nearby_park: 'Parks',
    prices: '💰 Preise', reviews: '⭐ Bewertungen', route_to_here: '🧭 Route hierher', show_map: '🗺️ Auf Karte',
  },
  fr: { nav_map: 'Carte', nav_ai: 'Guide IA', nav_route: 'Itinéraire', nav_search: 'Recherche',
    filter_all: 'Tout', filter_rest: 'Restaurants', filter_hotel: 'Hôtels', filter_market: 'Magasins',
    filter_park: 'Parcs', filter_sight: 'Sites', filter_hosp: 'Médecine', map_live: 'EN DIRECT',
    chat_title: 'Guide IA Tadjikistan', chat_sub: 'Posez des questions sur chaque lieu!',
    chat_welcome: 'Bonjour! Je suis votre guide IA pour le Tadjikistan 🏔️',
    route_title: '🧭 Créer un itinéraire', route_from: 'Départ', route_to: 'Destination',
    mode_walk: 'À pied', mode_car: 'Voiture', mode_bike: 'Vélo', mode_bus: 'Transport',
    route_build: '🗺️ Créer itinéraire', search_title: '🔍 Rechercher des lieux',
    settings_title: '⚙️ Paramètres', settings_lang: '🌐 Langue', settings_theme: '🎨 Thème',
    settings_geo: 'Ma position', settings_nearby: '🔍 À proximité:',
    nearby_hotel: 'Hôtels', nearby_rest: 'Restaurants', nearby_shop: 'Magasins',
    nearby_school: 'Écoles', nearby_hosp: 'Hôpitaux', nearby_park: 'Parcs',
    prices: '💰 Prix', reviews: '⭐ Avis', route_to_here: '🧭 Itinéraire ici', show_map: '🗺️ Sur la carte',
  },
  tr: { nav_map: 'Harita', nav_ai: 'AI Rehber', nav_route: 'Rota', nav_search: 'Ara',
    filter_all: 'Tümü', filter_rest: 'Restoranlar', filter_hotel: 'Oteller', filter_market: 'Mağazalar',
    filter_park: 'Parklar', filter_sight: 'Tarihi Yerler', filter_hosp: 'Sağlık', map_live: 'CANLI',
    chat_title: 'Tacikistan AI Rehberi', chat_sub: 'Her yer hakkında sorun!',
    chat_welcome: 'Merhaba! Tacikistan\'ın AI rehberi olarak hizmetinizdeyim 🏔️',
    route_title: '🧭 Rota Oluştur', route_from: 'Nereden', route_to: 'Nereye',
    mode_walk: 'Yürüyerek', mode_car: 'Araba', mode_bike: 'Bisiklet', mode_bus: 'Toplu Taşıma',
    route_build: '🗺️ Rota Oluştur', search_title: '🔍 Yer Ara',
    settings_title: '⚙️ Ayarlar', settings_lang: '🌐 Dil', settings_theme: '🎨 Tema',
    settings_geo: 'Konumum', settings_nearby: '🔍 Yakında:',
    nearby_hotel: 'Oteller', nearby_rest: 'Restoranlar', nearby_shop: 'Mağazalar',
    nearby_school: 'Okullar', nearby_hosp: 'Hastaneler', nearby_park: 'Parklar',
    prices: '💰 Fiyatlar', reviews: '⭐ Yorumlar', route_to_here: '🧭 Buraya Rota', show_map: '🗺️ Haritada',
  },
  fa: { nav_map: 'نقشه', nav_ai: 'راهنمای هوش مصنوعی', nav_route: 'مسیر', nav_search: 'جستجو',
    filter_all: 'همه', filter_rest: 'رستوران‌ها', filter_hotel: 'هتل‌ها', filter_market: 'فروشگاه‌ها',
    filter_park: 'پارک‌ها', filter_sight: 'جاذبه‌ها', filter_hosp: 'پزشکی', map_live: 'زنده',
    chat_title: 'راهنمای تاجیکستان', chat_sub: 'در مورد هر مکانی بپرسید!',
    chat_welcome: 'سلام! من راهنمای هوش مصنوعی تاجیکستان هستم 🏔️',
    route_title: '🧭 ساخت مسیر', route_from: 'از', route_to: 'به',
    mode_walk: 'پیاده', mode_car: 'ماشین', mode_bike: 'دوچرخه', mode_bus: 'حمل و نقل',
    route_build: '🗺️ ساخت مسیر', search_title: '🔍 جستجوی مکان',
    settings_title: '⚙️ تنظیمات', settings_lang: '🌐 زبان', settings_theme: '🎨 تم',
    settings_geo: 'موقعیت من', settings_nearby: '🔍 در نزدیکی:',
    nearby_hotel: 'هتل‌ها', nearby_rest: 'رستوران‌ها', nearby_shop: 'فروشگاه‌ها',
    nearby_school: 'مدارس', nearby_hosp: 'بیمارستان‌ها', nearby_park: 'پارک‌ها',
    prices: '💰 قیمت‌ها', reviews: '⭐ نظرات', route_to_here: '🧭 مسیر به اینجا', show_map: '🗺️ روی نقشه',
  },
  ur: { nav_map: 'نقشہ', nav_ai: 'AI رہنما', nav_route: 'راستہ', nav_search: 'تلاش',
    filter_all: 'سب', filter_rest: 'ریستوران', filter_hotel: 'ہوٹل', filter_market: 'دکان',
    filter_park: 'پارک', filter_sight: 'مقامات', filter_hosp: 'طب', map_live: 'براہ راست',
    chat_title: 'تاجکستان AI رہنما', chat_sub: 'کسی بھی جگہ کے بارے میں پوچھیں!',
    chat_welcome: 'ہیلو! میں آپ کا تاجکستان کا AI رہنما ہوں 🏔️',
    route_title: '🧭 راستہ بنائیں', route_from: 'سے', route_to: 'تک',
    mode_walk: 'پیدل', mode_car: 'گاڑی', mode_bike: 'سائیکل', mode_bus: 'ٹرانسپورٹ',
    route_build: '🗺️ راستہ بنائیں', search_title: '🔍 جگہ تلاش کریں',
    settings_title: '⚙️ ترتیبات', settings_lang: '🌐 زبان', settings_theme: '🎨 تھیم',
    settings_geo: 'میری جگہ', settings_nearby: '🔍 قریب:',
    nearby_hotel: 'ہوٹل', nearby_rest: 'ریستوران', nearby_shop: 'دکان',
    nearby_school: 'اسکول', nearby_hosp: 'ہسپتال', nearby_park: 'پارک',
    prices: '💰 قیمتیں', reviews: '⭐ جائزے', route_to_here: '🧭 راستہ یہاں', show_map: '🗺️ نقشے پر',
  },
};

// ===== PLACES DATA (Dushanbe & Tajikistan) =====
const PLACES = [
  // RESTAURANTS
  { id: 1, type: 'restaurant', name: 'Ресторан Серена', nameTg: 'Тарабхонаи Серена', lat: 38.5598, lng: 68.7740, emoji: '🍽️',
    address: 'ул. Айни 14, Душанбе', rating: 4.7, priceRange: '$$',
    prices: [{name:'Плов',price:'35 сомони'},{name:'Шашлык',price:'55 сомони'},{name:'Манты',price:'30 сомони'},{name:'Чай',price:'8 сомони'},{name:'Самса',price:'12 сомони'}],
    photos: ['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800','https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400'],
    reviews: [{author:'Алексей', stars: 5, text:'Потрясающий плов! Лучший в Душанбе.'},{author:'Sarah K.', stars:4, text:'Excellent tajik food, very authentic.'},{author:'Фаррух', stars:5, text:'Хамеша хуш. Хизматрасонӣ олӣ.'}]
  },
  { id: 2, type: 'restaurant', name: 'Чайхана Рохат', nameTg: 'Чойхонаи Роҳат', lat: 38.5612, lng: 68.7750, emoji: '🫖',
    address: 'Пр. Рудаки 36, Душанбе', rating: 4.5, priceRange: '$',
    prices: [{name:'Плов',price:'25 сомони'},{name:'Лагман',price:'22 сомони'},{name:'Самса',price:'8 сомони'},{name:'Зелёный чай',price:'5 сомони'}],
    photos: ['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800','https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400'],
    reviews: [{author:'Дима', stars:5, text:'Настоящая чайхана с уютной атмосферой!'},{author:'Tourist2024', stars:4, text:'Good tea, nice atmosphere'}]
  },
  { id: 3, type: 'restaurant', name: 'Ресторан Орзу', lat: 38.5580, lng: 68.7760, emoji: '🍖',
    address: 'ул. Бухоро 22, Душанбе', rating: 4.3, priceRange: '$$',
    prices: [{name:'Шашлык',price:'50 сомони'},{name:'Шурпо',price:'28 сомони'},{name:'Кабоб',price:'45 сомони'},{name:'Сок',price:'15 сомони'}],
    photos: ['https://images.unsplash.com/photo-1544025162-d76694265947?w=800'],
    reviews: [{author:'Камол', stars:4, text:'Хорошее мясо, большие порции.'},{author:'Marco', stars:4, text:'Traditional food, friendly staff!'}]
  },
  { id: 4, type: 'restaurant', name: 'Pizza Dushanbe', lat: 38.5630, lng: 68.7720, emoji: '🍕',
    address: 'ул. Саади 7, Душанбе', rating: 4.1, priceRange: '$',
    prices: [{name:'Пицца Маргарита',price:'45 сомони'},{name:'Пицца Пепперони',price:'55 сомони'},{name:'Напиток',price:'10 сомони'}],
    photos: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800'],
    reviews: [{author:'Лена', stars:4, text:'Хорошая пицца для Душанбе!'},{author:'Ali', stars:3, text:'Decent pizza, quick service'}]
  },

  // HOTELS
  { id: 5, type: 'hotel', name: 'Hotel Hyatt Regency', nameTg: 'Меҳмонхонаи Хайат', lat: 38.5650, lng: 68.7780, emoji: '🏨',
    address: 'Пр. Рудаки 14, Душанбе', rating: 4.9, priceRange: '$$$$',
    prices: [{name:'Стандарт/ночь',price:'800 сомони'},{name:'Люкс/ночь',price:'2000 сомони'},{name:'Завтрак',price:'120 сомони'}],
    photos: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800','https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400'],
    reviews: [{author:'Business Traveler', stars:5, text:'Excellent 5-star service in Dushanbe!'},{author:'Мария', stars:5, text:'Лучший отель в городе!'}]
  },
  { id: 6, type: 'hotel', name: 'Вахш Отель', lat: 38.5570, lng: 68.7800, emoji: '🏩',
    address: 'ул. Айни 99, Душанбе', rating: 4.2, priceRange: '$$',
    prices: [{name:'Стандарт/ночь',price:'350 сомони'},{name:'Двухместный/ночь',price:'500 сомони'},{name:'Завтрак',price:'60 сомони'}],
    photos: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800'],
    reviews: [{author:'Sergei', stars:4, text:'Good value for money, central location'},{author:'Надежда', stars:4, text:'Чисто, удобно, доступно'}]
  },
  { id: 7, type: 'hotel', name: 'Гостиница Душанбе', lat: 38.5660, lng: 68.7730, emoji: '🏠',
    address: 'пр. Рудаки 7, Душанбе', rating: 3.9, priceRange: '$',
    prices: [{name:'Одноместный',price:'180 сомони'},{name:'Двухместный',price:'250 сомони'}],
    photos: ['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800'],
    reviews: [{author:'Budget Traveler', stars:4, text:'Affordable, clean, good location'},{author:'Ахмад', stars:3, text:'Нормальная гостиница для цены'}]
  },

  // MARKETS & SHOPS
  { id: 8, type: 'market', name: 'Рынок Баракат', nameTg: 'Бозори Баракат', lat: 38.5510, lng: 68.7830, emoji: '🛒',
    address: 'ул. Ленина 45, Душанбе', rating: 4.3, priceRange: '$',
    prices: [{name:'Помидоры 1кг',price:'6 сомони'},{name:'Мясо баранина',price:'80 сомони/кг'},{name:'Хлеб лепёшка',price:'3 сомони'},{name:'Специи 100г',price:'8 сомони'},{name:'Сухофрукты',price:'25 сомони/кг'}],
    photos: ['https://images.unsplash.com/photo-1542838132-92c53300491e?w=800'],
    reviews: [{author:'Fatima', stars:5, text:'Great fresh produce at good prices!'},{author:'Борис', stars:4, text:'Свежие продукты, торговаться можно'}]
  },
  { id: 9, type: 'market', name: 'ТЦ Рухшона', lat: 38.5640, lng: 68.7710, emoji: '🏬',
    address: 'ул. Ашт 14, Душанбе', rating: 4.0, priceRange: '$$',
    prices: [{name:'Джинсы',price:'150-400 сомони'},{name:'Рубашка',price:'80-200 сомони'},{name:'Кроссовки',price:'200-600 сомони'},{name:'Куртка',price:'300-900 сомони'}],
    photos: ['https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800'],
    reviews: [{author:'Зарина', stars:4, text:'Хороший выбор одежды, нормальные цены.'},{author:'Shopaholic', stars:3, text:'OK selection, prices negotiable'}]
  },
  { id: 10, type: 'market', name: 'Супермаркет Ориёно', lat: 38.5590, lng: 68.7765, emoji: '🏪',
    address: 'пр. Рудаки 78, Душанбе', rating: 4.1, priceRange: '$',
    prices: [{name:'Молоко 1л',price:'9 сомони'},{name:'Хлеб',price:'4 сомони'},{name:'Рис 1кг',price:'12 сомони'},{name:'Масло',price:'25 сомони'}],
    photos: ['https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=800'],
    reviews: [{author:'Resident', stars:4, text:'Good supermarket for daily needs'},{author:'Диля', stars:4, text:'Всё есть, цены нормальные'}]
  },

  // PARKS & SIGHTS
  { id: 11, type: 'park', name: 'Национальный Парк Рудаки', lat: 38.5700, lng: 68.7745, emoji: '🌳',
    address: 'Пр. Рудаки, Душанбе', rating: 4.5, priceRange: 'FREE',
    prices: [{name:'Вход',price:'Бесплатно'},{name:'Аренда велосипеда',price:'20 сомони/час'}],
    photos: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800','https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400'],
    reviews: [{author:'Туристка', stars:5, text:'Прекрасный парк для прогулок!'},{author:'Ali T.', stars:5, text:'Beautiful park, great for morning walks'}]
  },
  { id: 12, type: 'sight', name: 'Национальный музей', lat: 38.5635, lng: 68.7758, emoji: '🏛️',
    address: 'ул. Ашт 2, Душанбе', rating: 4.6, priceRange: '$',
    prices: [{name:'Взрослый',price:'30 сомони'},{name:'Студент',price:'15 сомони'},{name:'Дети до 7',price:'Бесплатно'},{name:'Фото',price:'20 сомони'}],
    photos: ['https://images.unsplash.com/photo-1569587112025-0d460e81a126?w=800'],
    reviews: [{author:'History Buff', stars:5, text:'Amazing collection of Tajik artifacts!'},{author:'Наташа', stars:5, text:'Потрясающий музей, очень рекомендую!'}]
  },
  { id: 13, type: 'sight', name: 'Статуя Исмоила Сомони', lat: 38.5680, lng: 68.7755, emoji: '🗿',
    address: 'Пл. Дустии, Душанбе', rating: 4.8, priceRange: 'FREE',
    prices: [{name:'Посещение',price:'Бесплатно'}],
    photos: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'],
    reviews: [{author:'Tourist', stars:5, text:'Iconic landmark of Dushanbe!'},{author:'Шамсия', stars:5, text:'Символ нашего государства. Красиво!'}]
  },
  { id: 14, type: 'park', name: 'Парк Победы', lat: 38.5720, lng: 68.7700, emoji: '🌸',
    address: 'ул. Дружбы, Душанбе', rating: 4.3, priceRange: 'FREE',
    prices: [{name:'Вход',price:'Бесплатно'},{name:'Аттракционы',price:'5-15 сомони'}],
    photos: ['https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800'],
    reviews: [{author:'Семья', stars:5, text:'Отличное место для семейного отдыха'},{author:'Иван', stars:4, text:'Nice park for walks in the evening'}]
  },
  { id: 15, type: 'hospital', name: 'Центральная больница', lat: 38.5560, lng: 68.7740, emoji: '🏥',
    address: 'ул. Боги Сафо 14, Душанбе', rating: 3.8, priceRange: '$$',
    prices: [{name:'Приём терапевта',price:'60 сомони'},{name:'Анализы',price:'от 30 сомони'},{name:'Скорая помощь',price:'Бесплатно'}],
    photos: ['https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800'],
    reviews: [{author:'Patient', stars:4, text:'Good doctors, reasonable prices'},{author:'Лилия', stars:3, text:'Нормально, но иногда очереди'}]
  },
  { id: 16, type: 'sight', name: 'Мечеть Хазрати Имом', lat: 38.5620, lng: 68.7810, emoji: '🕌',
    address: 'ул. Хазрати Имом, Душанбе', rating: 4.9, priceRange: 'FREE',
    prices: [{name:'Посещение',price:'Бесплатно'},{name:'Экскурсия',price:'20 сомони'}],
    photos: ['https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800'],
    reviews: [{author:'Visitor', stars:5, text:'Magnificent mosque, a must-see!'},{author:'Рустам', stars:5, text:'Красивейшая мечеть, духовное место'}]
  },
  { id: 17, type: 'market', name: 'Зелёный Базар', lat: 38.5530, lng: 68.7820, emoji: '🥦',
    address: 'ул. Ленина, Душанбе', rating: 4.4, priceRange: '$',
    prices: [{name:'Зелень пучок',price:'2 сомони'},{name:'Фрукты 1кг',price:'8-20 сомони'},{name:'Мёд 1кг',price:'120 сомони'}],
    photos: ['https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800'],
    reviews: [{author:'Foodie', stars:5, text:'Best fresh produce in Dushanbe!'},{author:'Мама', stars:5, text:'Свежайшие овощи и фрукты!'}]
  },
  { id: 18, type: 'sight', name: 'Флагшток (5-й в мире)', lat: 38.5690, lng: 68.7750, emoji: '🚩',
    address: 'Пл. Флага, Душанбе', rating: 4.7, priceRange: 'FREE',
    prices: [{name:'Осмотр',price:'Бесплатно'}],
    photos: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800'],
    reviews: [{author:'Record Chaser', stars:5, text:'5th tallest flagpole in the world! 165m!'},{author:'Эмин', stars:5, text:'Гордость Таджикистана! Очень высоко!'}]
  },
];

// ===== CATEGORY TYPE MAPPING =====
const typeMap = { restaurant:'restaurant', hotel:'hotel', market:'market', park:'park', sight:'sight', hospital:'hospital' };

// ===== LOADER =====
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('fade-out');
    setTimeout(() => { document.getElementById('loader').style.display = 'none'; }, 800);
  }, 2800);

  // RTL languages
  window.rtlLangs = ['ar','fa','ur'];
});

// ===== MAP INIT =====
window.initTajikMap = function() {
  const mapStyle = [
    { elementType: "geometry", stylers: [{ color: "#0a1628" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#050a14" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#7ec8e3" }] },
    { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#c9a84c" }] },
    { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#c9a84c" }] },
    { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#0f2a14" }] },
    { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#4caf50" }] },
    { featureType: "road", elementType: "geometry", stylers: [{ color: "#1a3060" }] },
    { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#0a1628" }] },
    { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#2a4a8a" }] },
    { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#1a3060" }] },
    { featureType: "transit", elementType: "geometry", stylers: [{ color: "#1a3060" }] },
    { featureType: "transit.station", elementType: "labels.text.fill", stylers: [{ color: "#00d4ff" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#0a2040" }] },
    { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#4fc3f7" }] },
  ];

  state.map = new google.maps.Map(document.getElementById('map'), {
    center: { lat: 38.5598, lng: 68.7740 },
    zoom: 14,
    styles: mapStyle,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: false,
    zoomControlOptions: { position: google.maps.ControlPosition.RIGHT_CENTER },
  });

  state.infoWindow = new google.maps.InfoWindow();
  addMarkersToMap(PLACES);

  // Route map
  state.routeMap = new google.maps.Map(document.getElementById('route-map'), {
    center: { lat: 38.5598, lng: 68.7740 },
    zoom: 13, styles: mapStyle,
    mapTypeControl: false, streetViewControl: false, fullscreenControl: false,
  });
  state.routeDirections = new google.maps.DirectionsRenderer({ map: state.routeMap });
};

// ===== ADD MARKERS =====
function addMarkersToMap(places) {
  state.markers.forEach(m => m.setMap(null));
  state.markers = [];

  places.forEach(place => {
    const marker = new google.maps.Marker({
      position: { lat: place.lat, lng: place.lng },
      map: state.map,
      title: place.name,
      icon: {
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(makeMarkerSVG(place.emoji, place.type))}`,
        scaledSize: new google.maps.Size(48, 56),
        anchor: new google.maps.Point(24, 56),
      }
    });

    marker.addListener('click', () => {
      showPlaceModal(place);
    });

    // Info window on hover
    marker.addListener('mouseover', () => {
      const content = `
        <div style="background:#0f1f3d;padding:10px 14px;border-radius:8px;min-width:160px;">
          <div style="color:#c9a84c;font-weight:700;font-size:13px;font-family:Montserrat,sans-serif">${place.name}</div>
          <div style="color:#a0b0cc;font-size:11px;margin-top:3px">${place.address}</div>
          <div style="color:#e8c97a;font-size:12px;margin-top:3px">⭐ ${place.rating} · ${place.priceRange}</div>
        </div>`;
      state.infoWindow.setContent(content);
      state.infoWindow.open(state.map, marker);
    });
    marker.addListener('mouseout', () => state.infoWindow.close());

    marker._placeData = place;
    state.markers.push(marker);
  });
}

function makeMarkerSVG(emoji, type) {
  const colors = { restaurant:'#c9a84c', hotel:'#00d4ff', market:'#00e676', park:'#69f0ae', sight:'#ff6b6b', hospital:'#ef5350' };
  const c = colors[type] || '#c9a84c';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="56" viewBox="0 0 48 56">
    <defs><filter id="s"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity="0.5"/></filter></defs>
    <path d="M24 2 C13 2 4 11 4 22 C4 36 24 54 24 54 C24 54 44 36 44 22 C44 11 35 2 24 2Z" fill="${c}" opacity="0.9" filter="url(#s)"/>
    <circle cx="24" cy="22" r="14" fill="#050a14" opacity="0.8"/>
    <text x="24" y="28" text-anchor="middle" font-size="16">${emoji}</text>
  </svg>`;
}

// ===== FILTER MAP =====
function filterMap(type) {
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  event.target.classList.add('active');

  const filtered = type === 'all' ? PLACES : PLACES.filter(p => p.type === type);
  addMarkersToMap(filtered);

  if (filtered.length > 0) {
    const bounds = new google.maps.LatLngBounds();
    filtered.forEach(p => bounds.extend({ lat: p.lat, lng: p.lng }));
    state.map.fitBounds(bounds, { padding: 60 });
  }
}

// ===== SHOW MODAL =====
function showPlaceModal(place) {
  const t = T[state.lang] || T.ru;
  const photosHtml = place.photos && place.photos.length
    ? place.photos.map((url, i) =>
        `<img src="${url}" alt="${place.name}" style="${i===0?'grid-column:1/-1;height:250px;':'height:180px;'}width:100%;object-fit:cover;" onerror="this.style.display='none'">`
      ).join('')
    : `<div class="modal-gallery-placeholder">${place.emoji}</div>`;

  const pricesHtml = place.prices.map(p => `
    <div class="price-item">
      <div class="price-item-name">${p.name}</div>
      <div class="price-item-val">${p.price}</div>
    </div>`).join('');

  const reviewsHtml = place.reviews.map(r => `
    <div class="review-item">
      <div class="review-header">
        <span class="review-author">👤 ${r.author}</span>
        <span class="review-stars">${'⭐'.repeat(r.stars)}</span>
      </div>
      <div class="review-text">${r.text}</div>
    </div>`).join('');

  document.getElementById('modal-body').innerHTML = `
    <div class="modal-gallery">${photosHtml}</div>
    <div class="modal-info">
      <div class="modal-type">${place.emoji} ${place.type.toUpperCase()}</div>
      <h2 class="modal-title">${place.name}</h2>
      <div class="modal-rating">⭐ ${place.rating} · ${place.priceRange}</div>
      <div class="modal-address">📍 ${place.address}</div>
      <div class="modal-section-title">${t.prices || '💰 Цены'}</div>
      <div class="prices-grid">${pricesHtml}</div>
      <div class="modal-section-title">${t.reviews || '⭐ Отзывы'}</div>
      <div class="reviews-list">${reviewsHtml}</div>
      <div class="modal-actions">
        <button class="modal-action-btn primary" onclick="buildRouteTo(${place.lat},${place.lng},'${escHtml(place.name)}')">${t.route_to_here || '🧭 Маршрут сюда'}</button>
        <button class="modal-action-btn secondary" onclick="flyToOnMap(${place.lat},${place.lng})">${t.show_map || '🗺️ На карте'}</button>
      </div>
    </div>`;

  document.getElementById('place-modal').classList.remove('hidden');
}

function escHtml(str) { return str.replace(/'/g, "\\'"); }

function closeModal() {
  document.getElementById('place-modal').classList.add('hidden');
}

function flyToOnMap(lat, lng) {
  closeModal();
  showSection('map');
  state.map.panTo({ lat, lng });
  state.map.setZoom(17);
}

// ===== SECTIONS =====
function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('section-' + name).classList.add('active');
  document.querySelectorAll('.nav-btn')[['map','chat','route','search'].indexOf(name)].classList.add('active');

  const filterBar = document.getElementById('filter-bar');
  filterBar.style.display = name === 'map' ? 'flex' : 'none';

  if (name === 'map' && state.map) {
    google.maps.event.trigger(state.map, 'resize');
  }
  if (name === 'route' && state.routeMap) {
    setTimeout(() => google.maps.event.trigger(state.routeMap, 'resize'), 100);
  }
}

// ===== SETTINGS =====
function toggleSettings() {
  document.getElementById('settings-panel').classList.toggle('hidden');
}

function changeLanguage(lang) {
  state.lang = lang;
  applyTranslations(lang);
  showToast(`🌐 Язык изменён / Language changed`);

  // Change Google Maps language (reload map with new language)
  const rtl = window.rtlLangs.includes(lang);
  document.documentElement.setAttribute('dir', rtl ? 'rtl' : 'ltr');
}

function applyTranslations(lang) {
  const d = T[lang] || T.ru;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (d[key]) el.textContent = d[key];
  });
}

function changeTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  showToast('🎨 Тема изменена');
}

// ===== GEOLOCATION =====
function getUserLocation() {
  const statusEl = document.getElementById('geo-status');
  statusEl.textContent = '📡 Определяем вашу геолокацию...';

  if (!navigator.geolocation) {
    statusEl.textContent = '❌ Геолокация не поддерживается браузером';
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.userLoc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      statusEl.textContent = `✅ Местоположение: ${state.userLoc.lat.toFixed(4)}, ${state.userLoc.lng.toFixed(4)}`;

      if (state.map) {
        const marker = new google.maps.Marker({
          position: state.userLoc, map: state.map,
          title: 'Вы здесь',
          icon: { url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(userLocationSVG())}`, scaledSize: new google.maps.Size(40, 40), anchor: new google.maps.Point(20, 20) }
        });
        state.map.panTo(state.userLoc);
        state.map.setZoom(15);
      }
      showToast('📍 Геолокация определена!');
    },
    (err) => {
      statusEl.textContent = `❌ Ошибка: ${err.message}. Используем Душанбе.`;
      state.userLoc = { lat: 38.5598, lng: 68.7740 };
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function userLocationSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
    <circle cx="20" cy="20" r="18" fill="#00d4ff" opacity="0.3"/>
    <circle cx="20" cy="20" r="10" fill="#00d4ff" opacity="0.6"/>
    <circle cx="20" cy="20" r="6" fill="#fff"/>
  </svg>`;
}

function findNearby(type) {
  if (!state.userLoc && !state.map) { showToast('📍 Сначала определите геолокацию'); return; }
  const loc = state.userLoc || { lat: 38.5598, lng: 68.7740 };

  const typeLabels = { hotel:'🏨 отели', restaurant:'🍽️ рестораны', store:'🛍️ магазины', school:'🏫 школы', hospital:'🏥 больницы', park:'🌳 парки' };

  if (state.map) {
    const service = new google.maps.places.PlacesService(state.map);
    service.nearbySearch({ location: loc, radius: 2000, type }, (results, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK && results.length) {
        results.slice(0, 8).forEach(r => {
          new google.maps.Marker({
            position: r.geometry.location, map: state.map,
            title: r.name,
            icon: { path: google.maps.SymbolPath.CIRCLE, scale: 8, fillColor: '#00d4ff', fillOpacity: 0.8, strokeColor: '#fff', strokeWeight: 2 }
          });
        });
        state.map.panTo(loc);
        showSection('map');
        showToast(`✅ Найдено ${results.length} мест: ${typeLabels[type]}`);
        document.getElementById('geo-status').textContent = `✅ Показано ${results.length} ближайших: ${typeLabels[type]}`;
      } else {
        showToast('Мест не найдено рядом');
      }
    });
  }
  toggleSettings();
}

// ===== ROUTE =====
let selectedMode = 'WALKING';
function selectMode(mode, btn) {
  selectedMode = mode;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function useMyLocation() {
  if (state.userLoc) {
    document.getElementById('route-from').value = `${state.userLoc.lat.toFixed(4)}, ${state.userLoc.lng.toFixed(4)}`;
  } else {
    getUserLocation();
    setTimeout(() => {
      if (state.userLoc) document.getElementById('route-from').value = `${state.userLoc.lat.toFixed(4)}, ${state.userLoc.lng.toFixed(4)}`;
      else document.getElementById('route-from').value = 'Душанбе, Таджикистан';
    }, 3000);
  }
}

function buildRouteTo(lat, lng, name) {
  closeModal();
  showSection('route');
  document.getElementById('route-to').value = `${lat}, ${lng}`;
  if (state.userLoc) document.getElementById('route-from').value = `${state.userLoc.lat}, ${state.userLoc.lng}`;
  else document.getElementById('route-from').value = 'Душанбе, Таджикистан';
  setTimeout(() => buildRoute(), 300);
}

function buildRoute() {
  const from = document.getElementById('route-from').value.trim();
  const to = document.getElementById('route-to').value.trim();

  if (!from || !to) { showToast('⚠️ Введите начало и конец маршрута'); return; }

  const directionsService = new google.maps.DirectionsService();
  directionsService.route({
    origin: from,
    destination: to,
    travelMode: google.maps.TravelMode[selectedMode],
    region: 'tj',
  }, (result, status) => {
    if (status === 'OK') {
      state.routeDirections.setDirections(result);
      const leg = result.routes[0].legs[0];
      const modeIcons = { WALKING:'🚶', DRIVING:'🚗', BICYCLING:'🚲', TRANSIT:'🚌' };
      document.getElementById('route-info').innerHTML = `
        <strong>${modeIcons[selectedMode]} Маршрут построен!</strong><br>
        📍 Откуда: ${leg.start_address}<br>
        🎯 Куда: ${leg.end_address}<br>
        📏 Расстояние: <strong>${leg.distance.text}</strong><br>
        ⏱️ Время в пути: <strong>${leg.duration.text}</strong>
      `;
      google.maps.event.trigger(state.routeMap, 'resize');
    } else {
      document.getElementById('route-info').innerHTML = `❌ Не удалось построить маршрут. Попробуйте указать другие адреса. Статус: ${status}`;
    }
  });
}

// ===== SEARCH =====
let searchTimeout = null;
function liveSearch(val) {
  clearTimeout(searchTimeout);
  if (val.length < 2) { document.getElementById('search-results').innerHTML = ''; return; }
  searchTimeout = setTimeout(() => {
    const q = val.toLowerCase();
    const results = PLACES.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (p.address || '').toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q)
    );
    renderSearchResults(results);
  }, 300);
}

function doSearch() {
  const q = document.getElementById('search-input').value.trim();
  if (!q) return;

  const local = PLACES.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.type.toLowerCase().includes(q.toLowerCase())
  );

  if (local.length > 0) {
    renderSearchResults(local);
  } else if (state.map) {
    // Google Places search
    const service = new google.maps.places.PlacesService(state.map);
    service.textSearch({ query: q + ' Душанбе Таджикистан' }, (results, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK) {
        renderGoogleResults(results);
      } else {
        document.getElementById('search-results').innerHTML = `<p style="color:var(--text2);text-align:center;padding:30px">🔍 По запросу "${q}" ничего не найдено</p>`;
      }
    });
  }
}

function searchCategory(query) {
  document.getElementById('search-input').value = query;
  doSearch();
}

function renderSearchResults(places) {
  if (!places.length) {
    document.getElementById('search-results').innerHTML = '<p style="color:var(--text2);padding:20px;text-align:center">Ничего не найдено</p>';
    return;
  }
  document.getElementById('search-results').innerHTML = places.map(p => `
    <div class="search-card card-3d" onclick="showPlaceModal(${JSON.stringify(p).replace(/"/g,'&quot;')})">
      ${p.photos && p.photos[0]
        ? `<img class="search-card-img" src="${p.photos[0]}" alt="${p.name}" onerror="this.parentNode.querySelector('.search-card-placeholder').style.display='flex';this.style.display='none'">`
        : ''
      }
      <div class="search-card-placeholder" style="${p.photos && p.photos[0] ? 'display:none' : ''}">${p.emoji}</div>
      <div class="search-card-body">
        <div class="search-card-name">${p.name}</div>
        <div class="search-card-type">${p.emoji} ${p.type}</div>
        <div class="search-card-addr">📍 ${p.address}</div>
        <div class="search-card-rating">⭐ ${p.rating} · ${p.priceRange}</div>
      </div>
    </div>`).join('');
}

function renderGoogleResults(results) {
  document.getElementById('search-results').innerHTML = results.slice(0, 12).map((r, i) => `
    <div class="search-card card-3d" onclick="flyToGooglePlace(${r.geometry.location.lat()},${r.geometry.location.lng()})">
      ${r.photos && r.photos[0]
        ? `<img class="search-card-img" src="${r.photos[0].getUrl({maxWidth:400})}" alt="${r.name}" onerror="this.style.display='none'">`
        : `<div class="search-card-placeholder">🏢</div>`
      }
      <div class="search-card-body">
        <div class="search-card-name">${r.name}</div>
        <div class="search-card-type">🔍 Google Places</div>
        <div class="search-card-addr">📍 ${r.formatted_address || r.vicinity || ''}</div>
        <div class="search-card-rating">⭐ ${r.rating || '?'} · ${r.price_level ? '$'.repeat(r.price_level) : 'N/A'}</div>
      </div>
    </div>`).join('');
}

function flyToGooglePlace(lat, lng) {
  showSection('map');
  state.map.panTo({ lat, lng });
  state.map.setZoom(17);
}

// ===== AI CHAT =====
const chatMessages = [];

async function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  addChatMessage(text, 'user');
  await getAIResponse(text);
}

function sendQuick(text) {
  document.getElementById('chat-input').value = text;
  sendMessage();
}

function addChatMessage(text, role) {
  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = `msg ${role === 'user' ? 'user-msg' : 'ai-msg'}`;
  div.innerHTML = `
    <div class="msg-avatar">${role === 'user' ? '👤' : '🤖'}</div>
    <div class="msg-bubble">${text.replace(/\n/g, '<br>')}</div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  chatMessages.push({ role, content: text });
}

function showTyping() {
  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'msg ai-msg';
  div.id = 'typing-indicator';
  div.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="typing-indicator">
      <div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>
    </div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('typing-indicator');
  if (t) t.remove();
}

async function getAIResponse(userMsg) {
  showTyping();

  const systemPrompt = `Ты — AI гид по Таджикистану. Помогаешь туристам узнать о достопримечательностях, ресторанах, отелях и маршрутах Таджикистана. 
Отвечай на языке пользователя (русский, английский, таджикский и другие). 
Давай конкретные советы о местах в Душанбе и других городах Таджикистана.
Упоминай реальные места: Национальный парк, Гиссарская крепость, Пенджикент, Хорог, горы Памир, рынок Баракат и т.д.
Отвечай дружелюбно, кратко и информативно. Используй эмодзи для наглядности.`;

  const messages = chatMessages.slice(-8).map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.content }));
  messages.push({ role: 'user', content: userMsg });

  try {
    // Using OpenRouter API (user provided key)
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AI_API_KEY}`,
        'HTTP-Referer': 'https://tajiktour.app',
        'X-Title': 'TajikTour AI Guide',
      },
      body: JSON.stringify({
        model: 'anthropic/claude-3-haiku',
        max_tokens: 600,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
      })
    });

    const data = await res.json();
    removeTyping();

    if (data.choices && data.choices[0]) {
      addChatMessage(data.choices[0].message.content, 'assistant');
    } else if (data.error) {
      addChatMessage(`❌ Ошибка API: ${data.error.message || 'Попробуйте снова'}`, 'assistant');
    } else {
      addChatMessage('🤖 Привет! Я ваш гид по Таджикистану. Задайте вопрос о местах, ресторанах или маршрутах!', 'assistant');
    }
  } catch (err) {
    removeTyping();
    addChatMessage(`🔌 Нет подключения к AI. Могу рассказать о популярных местах:\n\n🏔️ **Горы Памир** — самые высокие в СНГ\n🏰 **Гиссарская крепость** — 3000 лет истории\n🌊 **Озеро Каракул** — на высоте 3900м\n🕌 **Мечеть Хазрати Имом** — главная в Душанбе`, 'assistant');
  }
}

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.add('hidden'), 3000);
}

// ===== INIT =====
window.addEventListener('DOMContentLoaded', () => {
  if (window.mapReady && window.initTajikMap) window.initTajikMap();
});
