import { GalleryPhoto, Residence, WhatsAppLine } from '../types/property';

export const BRAND_LOGO_URL = '/assets/optimized/gitco-logo.webp';
export const BRAND_LOGO_WINE_URL = '/assets/optimized/gitco-logo-wine.webp';
export const POSTER_2BHK_URL = '/assets/optimized/poster-2bhk.webp';
export const POSTER_3BHK_URL = '/assets/optimized/poster-3bhk.webp';

// Exact agent order requested by client:
// Rahim - 7059 3269 | Shameem - 3007 3563 | Salih - 7059 3269 | Muhsin - 3005 5714
export const WHATSAPP_LINES: WhatsAppLine[] = [
  {
    id: 'agent-rahim',
    orderNumber: 1,
    displayNumber: '+974 7059 3269',
    waNumber: '97470593269',
    telHref: 'tel:+97470593269',
    label: {
      en: 'Rahim',
      ar: 'رحيم',
    },
    focus: {
      en: 'Property Advisor · Bin Mahmoud',
      ar: 'مستشار عقاري · بن محمود',
    },
    onPosters: {
      en: 'Bin Mahmoud 2BHK & 3BHK Leasing',
      ar: 'تأجير شقق 2 و3 غرف في بن محمود',
    },
  },
  {
    id: 'agent-shameem',
    orderNumber: 2,
    displayNumber: '+974 3007 3563',
    waNumber: '97430073563',
    telHref: 'tel:+97430073563',
    label: {
      en: 'Shameem',
      ar: 'شميم',
    },
    focus: {
      en: 'Property Advisor · Bin Mahmoud',
      ar: 'مستشار عقاري · بن محمود',
    },
    onPosters: {
      en: 'Bin Mahmoud 2BHK & 3BHK Leasing',
      ar: 'تأجير شقق 2 و3 غرف في بن محمود',
    },
  },
  {
    id: 'agent-salih',
    orderNumber: 3,
    displayNumber: '+974 7059 3269',
    waNumber: '97470593269',
    telHref: 'tel:+97470593269',
    label: {
      en: 'Salih',
      ar: 'صالح',
    },
    focus: {
      en: 'Property Advisor · Bin Mahmoud',
      ar: 'مستشار عقاري · بن محمود',
    },
    onPosters: {
      en: 'Bin Mahmoud 2BHK & 3BHK Leasing',
      ar: 'تأجير شقق 2 و3 غرف في بن محمود',
    },
  },
  {
    id: 'agent-muhsin',
    orderNumber: 4,
    displayNumber: '+974 3005 5714',
    waNumber: '97430055714',
    telHref: 'tel:+97430055714',
    label: {
      en: 'Muhsin',
      ar: 'محسن',
    },
    focus: {
      en: 'Property Advisor · Bin Mahmoud',
      ar: 'مستشار عقاري · بن محمود',
    },
    onPosters: {
      en: 'Bin Mahmoud 2BHK & 3BHK Leasing',
      ar: 'تأجير شقق 2 و3 غرف في بن محمود',
    },
  },
];

// Exterior -> Interior -> Amenities sequence for the slow circular hero scroller & photo gallery
export const PROPERTY_GALLERY: GalleryPhoto[] = [
  {
    id: 'exterior-wide',
    category: 'exterior',
    thumbUrl: '/assets/optimized/exterior-wide-sm.webp',
    fullUrl: '/assets/optimized/exterior-wide-lg.webp',
    caption: {
      en: 'Building Exterior · Bin Mahmoud',
      ar: 'واجهة المبنى · بن محمود',
    },
    alt: {
      en: 'Full exterior view of the brand-new white and grey residential building in Bin Mahmoud, Doha',
      ar: 'إطلالة خارجية كاملة للمبنى السكني الجديد في بن محمود بالدوحة',
    },
  },
  {
    id: 'exterior-balconies',
    category: 'exterior',
    thumbUrl: '/assets/optimized/exterior-balconies-sm.webp',
    fullUrl: '/assets/optimized/exterior-balconies-lg.webp',
    caption: {
      en: 'Facade & Balconies · Parking Entrance',
      ar: 'الواجهة والشرفات · مدخل المواقف',
    },
    alt: {
      en: 'Residential building facade featuring glass upper-floor balconies and covered parking entrance',
      ar: 'واجهة المبنى السكني مع شرفات زجاجية علوية ومدخل المواقف المغطاة',
    },
  },
  {
    id: 'corridor',
    category: 'interior',
    thumbUrl: '/assets/optimized/corridor-sm.webp',
    fullUrl: '/assets/optimized/corridor-lg.webp',
    caption: {
      en: 'Marble Lobby & Corridor',
      ar: 'البهو والممرات الرخامية',
    },
    alt: {
      en: 'Modern marble hallway with warm wood-slat apartment entrances and linear LED lighting',
      ar: 'ممر حديث بأرضيات رخامية وتفاصيل خشبية أنيقة وإضاءة ليد هادئة',
    },
  },
  {
    id: 'living-wide',
    category: 'interior',
    thumbUrl: '/assets/optimized/living-wide-sm.webp',
    fullUrl: '/assets/optimized/living-wide-lg.webp',
    caption: {
      en: 'Spacious Living Room',
      ar: 'صالة معيشة رحبة',
    },
    alt: {
      en: 'Bright furnished living room with L-shaped sofa, accent cushions, and modern chandelier',
      ar: 'صالة معيشة مشرقة ومفروشة بكنب زاوية عصري وإضاءة حديثة',
    },
  },
  {
    id: 'living-tv',
    category: 'interior',
    thumbUrl: '/assets/optimized/living-tv-sm.webp',
    fullUrl: '/assets/optimized/living-tv-lg.webp',
    caption: {
      en: 'Lounge & Entertainment Area',
      ar: 'ركن الجلوس والترفيه',
    },
    alt: {
      en: 'Comfortable lounge corner featuring a walnut TV unit, patterned armchair, and round coffee table',
      ar: 'ركن جلوس مريح يضم وحدة تلفاز خشبية وكرسي استرخاء أنيق وطاولة دائرية',
    },
  },
  {
    id: 'bedroom-1',
    category: 'interior',
    thumbUrl: '/assets/optimized/bedroom-1-sm.webp',
    fullUrl: '/assets/optimized/bedroom-1-lg.webp',
    caption: {
      en: 'Master Bedroom',
      ar: 'غرفة النوم الرئيسية',
    },
    alt: {
      en: 'Furnished master bedroom with tufted grey headboard, crisp white bedding, nightstands, lamps, and curtains',
      ar: 'غرفة نوم رئيسية مفروشة بسرير مريح وطاولات جانبية ومصابيح وستائر أنيقة',
    },
  },
  {
    id: 'bedroom-2',
    category: 'interior',
    thumbUrl: '/assets/optimized/bedroom-2-sm.webp',
    fullUrl: '/assets/optimized/bedroom-2-lg.webp',
    caption: {
      en: 'Guest Bedroom',
      ar: 'غرفة نوم إضافية',
    },
    alt: {
      en: 'Second furnished bedroom with upholstered headboard, framed wall art, bedside lamps, and soft drapery',
      ar: 'غرفة نوم ثانية مفروشة بالكامل مع إضاءة دافئة ولوحة فنية وستائر عصرية',
    },
  },
  {
    id: 'kitchen-fridge',
    category: 'interior',
    thumbUrl: '/assets/optimized/kitchen-fridge-sm.webp',
    fullUrl: '/assets/optimized/kitchen-fridge-lg.webp',
    caption: {
      en: 'Modern Kitchen & Appliances',
      ar: 'مطبخ عصري مجهز بالكامل',
    },
    alt: {
      en: 'Fully equipped kitchen with Sharp inverter refrigerator, oven cooker, exhaust hood, and light-wood cabinetry',
      ar: 'مطبخ مجهز بثلاجة شارب انفرتر وفرن وموقد وشفاط وخزائن خشبية عصرية',
    },
  },
  {
    id: 'kitchen-wide',
    category: 'interior',
    thumbUrl: '/assets/optimized/kitchen-wide-sm.webp',
    fullUrl: '/assets/optimized/kitchen-wide-lg.webp',
    caption: {
      en: 'Kitchen & In-Unit Laundry',
      ar: 'المطبخ ومنطقة الغسيل',
    },
    alt: {
      en: 'Spacious kitchen layout with front-load washing machine, generous counters, water heater, and safety equipment',
      ar: 'تصميم مطبخ عملي يضم غسالة ملابس ومساحات عمل واسعة وسخان مياه ومستلزمات سلامة',
    },
  },
  {
    id: 'bathroom',
    category: 'interior',
    thumbUrl: '/assets/optimized/bathroom-sm.webp',
    fullUrl: '/assets/optimized/bathroom-lg.webp',
    caption: {
      en: 'Contemporary Bathroom',
      ar: 'حمام بتصميم حديث',
    },
    alt: {
      en: 'Clean modern bathroom with LED backlit mirror, walk-in glass rain shower, and textured ceramic walls',
      ar: 'حمام حديث بمرآة مضيئة وكابينة دش زجاجية وتشطيبات سيراميك راقية',
    },
  },
  {
    id: 'amenity-gym',
    category: 'amenities',
    thumbUrl: '/assets/optimized/amenity-gym-sm.webp',
    fullUrl: '/assets/optimized/amenity-gym-lg.webp',
    caption: {
      en: 'Fitness Gym',
      ar: 'النادي الرياضي',
    },
    note: {
      en: 'Under construction',
      ar: 'قيد الإنشاء',
    },
    alt: {
      en: 'Glass-enclosed building gym equipped with ellipticals, dumbbell rack, bench, and cable machine',
      ar: 'نادي رياضي مجهز بأجهزة كارديو وأوزان حرة وآلات تدريب متكاملة',
    },
  },
  {
    id: 'amenity-pool',
    category: 'amenities',
    thumbUrl: '/assets/optimized/amenity-pool-sm.webp',
    fullUrl: '/assets/optimized/amenity-pool-lg.webp',
    caption: {
      en: 'Swimming Pool',
      ar: 'المسبح',
    },
    note: {
      en: 'Under construction',
      ar: 'قيد الإنشاء',
    },
    alt: {
      en: 'Outdoor shaded swimming pool deck with lounge chairs and umbrellas',
      ar: 'مسبح خارجي مظلل مع كراسي استرخاء ومظلات شمسية',
    },
  },
  {
    id: 'amenity-kids-park',
    category: 'amenities',
    thumbUrl: '/assets/optimized/amenity-kids-park-sm.webp',
    fullUrl: '/assets/optimized/amenity-kids-park-lg.webp',
    caption: {
      en: 'Kids’ Play Park',
      ar: 'منطقة ألعاب الأطفال',
    },
    note: {
      en: 'Under construction',
      ar: 'قيد الإنشاء',
    },
    alt: {
      en: 'Fenced green turf children’s playground with slides, swings, seesaw, and spinner',
      ar: 'حديقة ألعاب أطفال مسيجة بأرضية خضراء وزحاليق وأراجيح وألعاب متنوعة',
    },
  },
];

export const OFFICE_INFO = {
  propertyArea: {
    en: 'Bin Mahmoud · Near Hamad Hospital, Al Jazeera Street & Metro Station',
    ar: 'بن محمود · قرب مستشفى حمد وشارع الجزيرة ومحطة المترو',
  },
  landline: '+974 4467 3738',
  landlineHref: 'tel:+97444673738',
  email: 'realestate@gitcogroup.com',
  website: 'https://gitcorealestate.com/',
};

// Strictly the 2 Bin Mahmoud units
export const RESIDENCES: Residence[] = [
  {
    id: 'bin-mahmoud-2bhk',
    unitType: '2bhk',
    title: {
      en: 'Two-Bedroom Residence',
      ar: 'شقة غرفتين وصالة',
    },
    district: {
      en: 'Bin Mahmoud, Doha',
      ar: 'فريج بن محمود، الدوحة',
    },
    subtitle: {
      en: 'Ideal for couples, executives, and small families seeking central Doha convenience.',
      ar: 'مثالية للأزواج والتنفيذيين والعائلات الصغيرة الباحثين عن سكن مركزي في الدوحة.',
    },
    monthlyRentQar: 7500,
    maintenanceIncluded: true,
    billsPolicy: {
      en: 'Bills Excluded',
      ar: 'غير شامل الفواتير',
    },
    furnishedStatus: {
      en: 'Fully Furnished',
      ar: 'مفروشة بالكامل',
    },
    bedrooms: 2,
    bathrooms: 3,
    parkingSpaces: 1,
    highlights: {
      en: [
        '2 Bedrooms & 3 Bathrooms',
        'Private Balcony & Bright Interiors',
        'Equipped Kitchen & Washing Machine',
        'Fitness Gym, Pool & Kids’ Park*',
        '24/7 Security & Dedicated Parking',
      ],
      ar: [
        'غرفتا نوم و3 حمامات',
        'شرفة خاصة وإضاءة طبيعية مميزة',
        'مطبخ مجهز وغسالة ملابس',
        'نادي رياضي ومسبح ومنطقة أطفال*',
        'أمن على مدار الساعة وموقف مخصص',
      ],
    },
    landmarks: {
      en: ['Hamad Hospital', 'Al Jazeera Street', 'Bin Mahmoud Metro Station'],
      ar: ['مستشفى حمد', 'شارع الجزيرة', 'محطة مترو بن محمود'],
    },
    description: {
      en: 'Thoughtfully furnished and brand new, this two-bedroom residence pairs bright living spaces with three full bathrooms, a modern kitchen equipped with major appliances, and a private balcony. Residents enjoy complimentary building maintenance, a fitness gym, a children’s play area, covered parking, and round-the-clock security—moments from Hamad Hospital and the Doha Metro.',
      ar: 'شقة جديدة بالكامل ومفروشة بعناية من غرفتي نوم و3 حمامات، تجمع بين المساحات المشرقة والمطبخ العصري المجهز بالكامل والشرفة الخاصة. يستمتع السكان بصيانة شاملة مجانية ونادٍ رياضي ومنطقة ألعاب أطفال وموقف مغطى وأمن على مدار الساعة، على بُعد دقائق من مستشفى حمد ومحطة مترو الدوحة.',
    },
    imageUrl: '/assets/optimized/living-wide-lg.webp',
    imageAlt: {
      en: 'Bright furnished two-bedroom living room in Bin Mahmoud, Doha',
      ar: 'صالة معيشة مشرقة لشقة غرفتين مفروشة في بن محمود بالدوحة',
    },
    posterUrl: POSTER_2BHK_URL,
    posterNumbers: ['+974 7039 2789', '+974 3007 3563'],
    availableImmediately: true,
  },
  {
    id: 'bin-mahmoud-3bhk',
    unitType: '3bhk',
    title: {
      en: 'Three-Bedroom Family Residence',
      ar: 'شقة عائلية 3 غرف وصالة',
    },
    district: {
      en: 'Bin Mahmoud, Doha',
      ar: 'فريج بن محمود، الدوحة',
    },
    subtitle: {
      en: 'Generous family layout combining modern finishes with effortless city connectivity.',
      ar: 'تصميم عائلي رحب يجمع بين التشطيبات العصرية وسهولة التنقل في قلب الدوحة.',
    },
    monthlyRentQar: 8500,
    maintenanceIncluded: true,
    billsPolicy: {
      en: 'Bills Excluded',
      ar: 'غير شامل الفواتير',
    },
    furnishedStatus: {
      en: 'Fully Furnished',
      ar: 'مفروشة بالكامل',
    },
    bedrooms: 3,
    bathrooms: 3,
    parkingSpaces: 1,
    highlights: {
      en: [
        '3 Bedrooms & 3 Bathrooms',
        'Private Balcony & Spacious Hall',
        'Modern Kitchen & Full Appliances',
        'Fitness Gym, Pool & Kids’ Park*',
        '24/7 Security & Dedicated Parking',
      ],
      ar: [
        '3 غرف نوم و3 حمامات',
        'شرفة خاصة وصالة عائلية واسعة',
        'مطبخ حديث وأجهزة متكاملة',
        'نادي رياضي ومسبح ومنطقة أطفال*',
        'أمن على مدار الساعة وموقف مخصص',
      ],
    },
    landmarks: {
      en: ['Hamad Hospital', 'Al Jazeera Street', 'Bin Mahmoud Metro Station'],
      ar: ['مستشفى حمد', 'شارع الجزيرة', 'محطة مترو بن محمود'],
    },
    description: {
      en: 'Created for families who value comfort and space, this brand-new three-bedroom residence offers an inviting living and dining hall, three contemporary bathrooms, a fully fitted kitchen, and a private balcony. Complete with included maintenance, on-site gym, kids’ play area, dedicated parking, and 24/7 security right off Al Jazeera Street.',
      ar: 'صُممت هذه الشقة الجديدة للعائلات الباحثة عن الرحابة والراحة، وتضم 3 غرف نوم وصالة معيشة وطعام واسعة و3 حمامات حديثة ومطبخاً مجهزاً بالكامل وشرفة خاصة. تشمل الإقامة صيانة مجانية ونادياً رياضياً ومنطقة ألعاب أطفال وموقفاً مخصصاً وأمناً على مدار الساعة بالقرب من شارع الجزيرة.',
    },
    imageUrl: '/assets/optimized/living-tv-lg.webp',
    imageAlt: {
      en: 'Modern furnished three-bedroom family lounge in Bin Mahmoud, Doha',
      ar: 'صالة عائلية حديثة لشقة 3 غرف مفروشة في بن محمود بالدوحة',
    },
    posterUrl: POSTER_3BHK_URL,
    posterNumbers: ['+974 7039 2789', '+974 3007 3563'],
    availableImmediately: true,
  },
];

export const UI_COPY = {
  en: {
    brand: 'Gitco Real Estate',
    nav: {
      units: 'Residences',
      gallery: 'Gallery',
      contact: 'Contact',
    },
    headerCta: 'WhatsApp',
    langSwitch: 'عربي',
    hero: {
      eyebrow: 'Bin Mahmoud, Doha · Steps from Hamad Hospital & Metro',
      title: 'Modern furnished living in the heart of Bin Mahmoud.',
      subtitle:
        'Move into a brand-new 2BHK or 3BHK residence designed for everyday comfort—complete with contemporary furniture, covered parking, building amenities, and maintenance included.',
      primaryCta: 'Schedule a Viewing',
      secondaryCta: 'Explore Apartments',
      adMatchBannerPrefix: 'Filtered for your search:',
      quick2bhk: '2BHK · QAR 7,500 / mo',
      quick3bhk: '3BHK · QAR 8,500 / mo',
    },
    trustStrip: [
      { value: 'QAR 7,500', label: '2BHK · 2 Beds, 3 Baths' },
      { value: 'QAR 8,500', label: '3BHK · 3 Beds, 3 Baths' },
      { value: 'Included', label: 'Year-round maintenance' },
      { value: 'Same Day', label: 'Private viewing on WhatsApp' },
    ],
    units: {
      eyebrow: 'Now Leasing · Bin Mahmoud',
      title: 'Brand-new apartments tailored for city living',
      subtitle:
        'Two thoughtfully furnished layouts offering generous space, modern appliances, and effortless access across central Doha.',
      filters: {
        all: 'All Units',
        '2bhk': '2 BHK',
        '3bhk': '3 BHK',
      },
      perMonth: '/ month',
      maintenanceIncluded: 'Maintenance Included',
      posterBtn: 'Brochure',
      detailsBtn: 'View Details',
      whatsappBtn: 'Book a Viewing',
      bedsLabel: 'Bedrooms',
      bathsLabel: 'Bathrooms',
      parkingLabel: 'Parking',
      amenitiesNote:
        '* Gym, swimming pool, and kids’ play park are currently under construction.',
    },
    gallery: {
      eyebrow: 'Inside the Residences',
      title: 'Step through your next home',
      subtitle:
        'Browse real photography from the building exterior and balconies through the living areas, bedrooms, kitchen, bathroom, and upcoming amenities. Tap any photo to enlarge.',
      filters: {
        all: 'All',
        exterior: 'Exterior',
        interior: 'Interior',
        amenities: 'Amenities',
      },
      swipeHint: 'Swipe to browse photos',
      exteriorNotice:
        'Photos feature our brand-new Bin Mahmoud residences. Arrange a private visit to inspect available floors in person.',
      underConstructionNote:
        'Note: Gym, swimming pool, and kids’ play park are currently under construction.',
    },
    contact: {
      eyebrow: 'Call Our Agents',
      title: 'Speak with our agents today',
      subtitle:
        'Message or call any of our agents below for current floor availability, contract terms, and private viewing appointments.',
      openWhatsApp: 'WhatsApp',
      callNow: 'Call',
      copy: 'Copy',
      copied: 'Copied',
      officeTitle: 'More Contact Details',
      locationLabel: 'Location',
      landlineLabel: 'Office Phone',
      emailLabel: 'Email',
      websiteLabel: 'Website',
    },
    footer: {
      tagline:
        'Your trusted partner in finding exceptional homes in Doha. Quality residential leasing backed by attentive service and local expertise.',
      contactHeading: 'CONTACT',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      rights: 'Gitco Real Estate Qatar',
    },
    modal: {
      title: 'Call Our Agents',
      subtitle:
        'Choose an agent below to call directly or send a personalized WhatsApp message.',
      unitSelectLabel: 'Apartment inquiry',
      noteLabel: 'Preferred viewing day or time (optional)',
      notePlaceholder: 'e.g., Tomorrow after 5:00 PM',
      previewLabel: 'Message preview',
      openLineBtn: 'Start WhatsApp Chat',
      callLineBtn: 'Call',
      copyBtn: 'Copy number',
      closeLabel: 'Close',
    },
    drawer: {
      closeLabel: 'Close details',
      specsTitle: 'Apartment Overview',
      highlightsTitle: 'Features & Amenities',
      landmarksTitle: 'Minutes Away From',
      posterNumbersLabel: 'Direct Leasing Numbers',
      showPoster: 'Brochure',
      showPhotos: 'Photos',
      bookCta: 'Schedule a Viewing on WhatsApp',
      beds: 'Bedrooms',
      baths: 'Bathrooms',
      parking: 'Parking',
      maintenance: 'Maintenance',
      included: 'Included',
    },
    mobileBar: {
      whatsapp: 'Book Viewing',
      call: 'Call',
    },
  },
  ar: {
    brand: 'جيتكو العقارية',
    nav: {
      units: 'الشقق',
      gallery: 'المعرض',
      contact: 'تواصل',
    },
    headerCta: 'واتساب',
    langSwitch: 'EN',
    hero: {
      eyebrow: 'بن محمود، الدوحة · بالقرب من مستشفى حمد والمترو',
      title: 'سكن عصري مفروش في قلب بن محمود.',
      subtitle:
        'انتقل إلى شقة جديدة من غرفتين أو 3 غرف صُممت لراحتك اليومية، مع أثاث حديث ومواقف مغطاة ومرافق متكاملة وصيانة شاملة.',
      primaryCta: 'احجز موعد معاينة',
      secondaryCta: 'استكشف الشقق',
      adMatchBannerPrefix: 'النتائج المطابقة لبحثك:',
      quick2bhk: 'غرفتين · 7,500 ر.ق / شهرياً',
      quick3bhk: '3 غرف · 8,500 ر.ق / شهرياً',
    },
    trustStrip: [
      { value: '7,500 ر.ق', label: 'غرفتين · 3 حمامات' },
      { value: '8,500 ر.ق', label: '3 غرف · 3 حمامات' },
      { value: 'مشمولة', label: 'صيانة على مدار العام' },
      { value: 'بنفس اليوم', label: 'معاينة خاصة عبر واتساب' },
    ],
    units: {
      eyebrow: 'متاحة للتأجير الآن · بن محمود',
      title: 'شقق جديدة كلياً لحياة مريحة في الدوحة',
      subtitle:
        'خياران مفروشان بعناية يجمعان بين المساحات الرحبة والأجهزة الحديثة والموقع الحيوي في وسط المدينة.',
      filters: {
        all: 'الكل',
        '2bhk': 'غرفتين',
        '3bhk': '3 غرف',
      },
      perMonth: '/ شهرياً',
      maintenanceIncluded: 'شامل الصيانة',
      posterBtn: 'البروشور',
      detailsBtn: 'التفاصيل',
      whatsappBtn: 'احجز معاينة',
      bedsLabel: 'غرف',
      bathsLabel: 'حمامات',
      parkingLabel: 'مواقف',
      amenitiesNote:
        '* النادي الرياضي والمسبح ومنطقة ألعاب الأطفال قيد الإنشاء حالياً.',
    },
    gallery: {
      eyebrow: 'جولة داخل الشقق',
      title: 'تعرّف على تفاصيل منزلك القادم',
      subtitle:
        'استعرض صوراً حقيقية من واجهة المبنى والشرفات وحتى الصالات وغرف النوم والمطبخ والحمامات والمرافق. اضغط على أي صورة للتكبير.',
      filters: {
        all: 'الكل',
        exterior: 'الواجهة',
        interior: 'الداخلي',
        amenities: 'المرافق',
      },
      swipeHint: 'اسحب لتصفح الصور',
      exteriorNotice:
        'جميع الصور لشققنا الجديدة في بن محمود. تواصل معنا لحجز زيارة خاصة والاطلاع على الأدوار المتاحة.',
      underConstructionNote:
        'ملاحظة: النادي الرياضي والمسبح ومنطقة ألعاب الأطفال قيد الإنشاء حالياً.',
    },
    contact: {
      eyebrow: 'اتصل بوكلائنا',
      title: 'تواصل مع وكلائنا اليوم',
      subtitle:
        'تواصل عبر واتساب أو الهاتف مع أي من وكلائنا أدناه لمعرفة الطوابق المتاحة وشروط العقد وحجز موعد معاينة يناسبك.',
      openWhatsApp: 'واتساب',
      callNow: 'اتصال',
      copy: 'نسخ',
      copied: 'تم النسخ',
      officeTitle: 'بيانات التواصل الأخرى',
      locationLabel: 'الموقع',
      landlineLabel: 'هاتف المكتب',
      emailLabel: 'البريد الإلكتروني',
      websiteLabel: 'الموقع الرسمي',
    },
    footer: {
      tagline:
        'شريكك الموثوق للعثور على سكن استثنائي في الدوحة. خدمات تأجير سكني راقية مدعومة بخبرة محلية واهتمام شخصي.',
      contactHeading: 'تواصل معنا',
      phoneLabel: 'الهاتف',
      emailLabel: 'البريد الإلكتروني',
      rights: 'جيتكو العقارية قطر',
    },
    modal: {
      title: 'اتصل بوكلائنا',
      subtitle:
        'اختر أحد وكلائنا أدناه للاتصال المباشر أو إرسال رسالة واتساب جاهزة.',
      unitSelectLabel: 'الاستفسار عن',
      noteLabel: 'اليوم أو الوقت المفضل للمعاينة (اختياري)',
      notePlaceholder: 'مثال: غداً بعد الساعة 5:00 مساءً',
      previewLabel: 'معاينة الرسالة',
      openLineBtn: 'ابدأ محادثة واتساب',
      callLineBtn: 'اتصال',
      copyBtn: 'نسخ الرقم',
      closeLabel: 'إغلاق',
    },
    drawer: {
      closeLabel: 'إغلاق التفاصيل',
      specsTitle: 'نظرة عامة على الشقة',
      highlightsTitle: 'المزايا والمرافق',
      landmarksTitle: 'معالم قريبة منك',
      posterNumbersLabel: 'أرقام التأجير المباشرة',
      showPoster: 'البروشور',
      showPhotos: 'الصور',
      bookCta: 'احجز موعد معاينة عبر واتساب',
      beds: 'غرف النوم',
      baths: 'الحمامات',
      parking: 'المواقف',
      maintenance: 'الصيانة',
      included: 'مشمولة',
    },
    mobileBar: {
      whatsapp: 'احجز معاينة',
      call: 'اتصال',
    },
  },
};
