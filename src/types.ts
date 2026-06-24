export interface TranslationDict {
  langCode: 'ar' | 'en';
  dir: 'rtl' | 'ltr';
  nav: {
    logo: string;
    features: string;
    problem: string;
    workflow: string;
    pricing: string;
    faq: string;
    ctaBtn: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    titleLine3: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    socialProof: string;
    liveLabel: string;
  };
  simulator: {
    uploadTitle: string;
    uploadSub: string;
    fileLabel: string;
    analyzingText: string;
    generatingText: string;
    processingText: string;
    transcriptTitle: string;
    insightsTitle: string;
    quoteTitle: string;
    linkedinTitle: string;
    instagramTitle: string;
    accuraryBadge: string;
    speedBadge: string;
    languagesBadge: string;
  };
  problemSolution: {
    title: string;
    subtitle: string;
    leftTitle: string;
    rightTitle: string;
    wasteHeading: string;
    wasteDesc: string;
    wasteMetric: string;
    consistencyHeading: string;
    consistencyDesc: string;
    qualityHeading: string;
    qualityDesc: string;
    qualityBad: string;
    qualityGood: string;
    beforeLabel: string;
    afterLabel: string;
  };
  timeline: {
    title: string;
    subtitle: string;
  };
  stats: {
    creatorsNum: string;
    creatorsLabel: string;
    accuracyNum: string;
    accuracyLabel: string;
    speedNum: string;
    speedLabel: string;
  };
  pricing: {
    title: string;
    subtitle: string;
    monthly: string;
    annually: string;
    saveBtn: string;
    currency: string;
    periodMonthly: string;
    periodAnnually: string;
    cta: string;
    popularBadge: string;
  };
  faqs: {
    title: string;
    subtitle: string;
  };
  ctaSection: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    btn: string;
    subtext: string;
  };
  footer: {
    desc: string;
    col1Title: string;
    col2Title: string;
    col3Title: string;
    rights: string;
    links: string[];
  };
}

export const AR_TRANSLATION: TranslationDict = {
  langCode: 'ar',
  dir: 'rtl',
  nav: {
    logo: 'صـدى',
    features: 'المزايا',
    problem: 'المقارنة',
    workflow: 'كيف يعمل',
    pricing: 'الأسعار',
    faq: 'الأسئلة الشائعة',
    ctaBtn: 'جرّب مجاناً',
  },
  hero: {
    badge: '🎙️ من ملف صوتي واحد إلى محتوى جاهز للنشر',
    titleLine1: 'ارفع حلقتك،',
    titleHighlight: 'واحصل على محتواك',
    titleLine3: 'خلال دقيقتين.',
    subtitle:
      'صدى يحوّل ملف البودكاست تلقائياً إلى نص مكتوب، ملخص، أبرز الاقتباسات، ومنشورات جاهزة لـ LinkedIn وX وInstagram — بدون ساعات كتابة يدوية.',
    ctaPrimary: 'ابدأ مجاناً — بدون بطاقة بنكية',
    ctaSecondary: 'شاهد كيف يعمل',
    socialProof: 'يستخدمه أكثر من ٤٢٠٠ بودكاستر في العالم العربي',
    liveLabel: 'عرض تجريبي مباشر',
  },
  simulator: {
    uploadTitle: 'اسحب ملف الصوت هنا أو اضغط للرفع',
    uploadSub: 'يدعم MP3 و WAV و M4A — حتى 500 ميجابايت',
    fileLabel: 'ep-147-startup-stories.mp3',
    analyzingText: 'جارٍ تحليل الملف الصوتي...',
    generatingText: 'جارٍ تحويل الصوت إلى نص...',
    processingText: 'جارٍ استخراج الملخص والاقتباسات...',
    transcriptTitle: 'النص الكامل',
    insightsTitle: 'الملخص والنقاط الرئيسية',
    quoteTitle: 'اقتباس بارز من الحلقة',
    linkedinTitle: 'منشور LinkedIn جاهز',
    instagramTitle: 'تعليق Instagram',
    accuraryBadge: 'دقة ٩٨٪',
    speedBadge: 'في أقل من دقيقتين',
    languagesBadge: 'يدعم ١٢ لغة',
  },
  problemSolution: {
    title: 'كم ساعة تقضيها بعد كل حلقة في الكتابة والترويج؟',
    subtitle:
      'معظم البودكاسترز يقضون ٦-٨ ساعات إضافية بعد كل تسجيل. صدى يختصر هذا الوقت إلى دقائق.',
    leftTitle: 'بدون صدى',
    rightTitle: 'مع صدى',
    wasteHeading: 'وقت مهدور بعد كل حلقة',
    wasteDesc:
      'تستمع للحلقة مرة أخرى لكتابة الملخص، تبحث عن الاقتباسات يدوياً، ثم تكتب منشورات مختلفة لكل منصة — كل هذا يستغرق ساعات لا تملكها.',
    wasteMetric: 'من ٦ إلى ٨ ساعات لكل حلقة',
    consistencyHeading: 'حضور منتظم على كل المنصات',
    consistencyDesc:
      'من حلقة واحدة، احصل على محتوى يكفي أسبوعاً كاملاً: نص، ملخص، اقتباسات، منشورات. كل شيء جاهز للنشر مباشرة.',
    qualityHeading: 'محتوى يعكس أسلوبك فعلاً',
    qualityDesc:
      'الأدوات العامة تنتج نصوصاً مترجمة حرفياً لا تناسب جمهورك. صدى يكتب بنبرتك وبأسلوب مناسب لكل منصة.',
    qualityBad: 'نص مترجم آلياً بدون سياق',
    qualityGood: 'محتوى بأسلوبك ومناسب لجمهورك',
    beforeLabel: 'بدون صدى',
    afterLabel: 'مع صدى',
  },
  timeline: {
    title: 'من التسجيل إلى النشر في ست خطوات',
    subtitle: 'كيف يعالج صدى حلقتك ويحوّلها إلى محتوى جاهز على جميع المنصات.',
  },
  stats: {
    creatorsNum: '+٤,٢٠٠',
    creatorsLabel: 'بودكاستر يستخدم صدى',
    accuracyNum: '٩٨٪',
    accuracyLabel: 'دقة في تحويل الصوت إلى نص',
    speedNum: '٢ دق',
    speedLabel: 'متوسط وقت معالجة نصف ساعة صوتية',
  },
  pricing: {
  title: 'التسعير',
  subtitle: 'ابدأ مجانًا، وارتقِ عندما يبدأ جمهورك بالنمو.',
  monthly: 'شهري',
  annually: 'سنوي',
  saveBtn: 'وفر أكثر من 16%',
  currency: 'دولار',
  periodMonthly: '/ شهر',
  periodAnnually: '/ سنة',
  cta: 'ابدأ الآن',
  popularBadge: 'الأكثر شيوعاً',
},
  faqs: {
    title: 'أسئلة شائعة',
    subtitle: 'إجابات على أكثر ما يسأل عنه البودكاسترز قبل البدء.',
  },
  ctaSection: {
    title: 'جاهز لتوفير ساعات',
    titleHighlight: 'بعد كل حلقة؟',
    subtitle:
      'انضم إلى أكثر من ٤٢٠٠ بودكاستر يستخدمون صدى لتحويل تسجيلاتهم إلى محتوى جاهز للنشر — بدون جهد إضافي.',
    btn: 'ابدأ مجاناً الآن',
    subtext: 'لا يتطلب بطاقة بنكية · معالجة أولى حلقة مجاناً',
  },
  footer: {
    desc:
      'صدى يحوّل ملفات البودكاست إلى نصوص، ملخصات، واقتباسات ومنشورات جاهزة لجميع المنصات — تلقائياً.',
    col1Title: 'المنتج',
    col2Title: 'مصادر',
    col3Title: 'الشركة',
    rights: '© ٢٠٢٦ صدى. جميع الحقوق محفوظة.',
    links: [
      'المزايا',
      'الأسعار',
      'الأسئلة الشائعة',
      'المدونة',
      'قصص نجاح',
      'الدعم الفني',
      'الشروط',
      'الخصوصية',
    ],
  },
};

export const EN_TRANSLATION: TranslationDict = {
  langCode: 'en',
  dir: 'ltr',
  nav: {
    logo: 'Sada',
    features: 'Features',
    problem: 'Compare',
    workflow: 'How It Works',
    pricing: 'Pricing',
    faq: 'FAQs',
    ctaBtn: 'Try Free',
  },
  hero: {
    badge: '🎙️ Turn one episode into a week of content',
    titleLine1: 'Upload your episode.',
    titleHighlight: 'Get your content',
    titleLine3: 'in two minutes.',
    subtitle:
      'Sada automatically turns your podcast audio into a transcript, summary, key quotes, and ready-to-post content for LinkedIn, X, and Instagram — no manual writing required.',
    ctaPrimary: 'Start Free — No Credit Card',
    ctaSecondary: 'See How It Works',
    socialProof: 'Used by 4,200+ podcasters across the Arab world',
    liveLabel: 'Live Demo',
  },
  simulator: {
    uploadTitle: 'Drag & drop your audio or click to browse',
    uploadSub: 'Supports MP3, WAV, M4A — up to 500 MB',
    fileLabel: 'ep-147-startup-stories.mp3',
    analyzingText: 'Reading audio file...',
    generatingText: 'Converting speech to text...',
    processingText: 'Generating summary and quotes...',
    transcriptTitle: 'Full Transcript',
    insightsTitle: 'Summary & Key Points',
    quoteTitle: 'Top Quote from Episode',
    linkedinTitle: 'LinkedIn Post — Ready to Publish',
    instagramTitle: 'Instagram Caption',
    accuraryBadge: '98% Accuracy',
    speedBadge: 'Done in under 2 mins',
    languagesBadge: '12 Languages Supported',
  },
  problemSolution: {
    title: 'How many hours do you spend on each episode after recording?',
    subtitle:
      'Most podcasters spend 6–8 extra hours per episode on writing and promotion. Sada cuts that down to minutes.',
    leftTitle: 'Without Sada',
    rightTitle: 'With Sada',
    wasteHeading: 'Hours lost after every recording',
    wasteDesc:
      'You re-listen to write a summary, manually hunt for quotes, then write different posts for each platform. All of that takes hours you could spend recording instead.',
    wasteMetric: '6–8 hours per episode',
    consistencyHeading: 'Post consistently without the grind',
    consistencyDesc:
      'From one episode, get a full week of content: transcript, summary, quotes, and platform posts. Everything ready to publish in one place.',
    qualityHeading: 'Content that actually sounds like you',
    qualityDesc:
      'Generic tools produce word-for-word translations that feel robotic. Sada writes in your tone, adapted for each platform and audience.',
    qualityBad: 'Auto-translated, context-free output',
    qualityGood: 'Tailored to your voice and your audience',
    beforeLabel: 'Without Sada',
    afterLabel: 'With Sada',
  },
  timeline: {
    title: 'From recording to published in six steps',
    subtitle:
      'Here is how Sada processes your episode and turns it into content ready for every platform.',
  },
  stats: {
    creatorsNum: '4,200+',
    creatorsLabel: 'Podcasters using Sada',
    accuracyNum: '98%',
    accuracyLabel: 'Speech-to-text accuracy',
    speedNum: '2 min',
    speedLabel: 'Average processing time per 30-min episode',
  },
  pricing: {
    title: 'Pricing',
    subtitle: 'Straightforward plans with no hidden fees. Start free and upgrade when you need to.',
    monthly: 'Monthly',
    annually: 'Annually',
    saveBtn: 'Save 17%',
    currency: 'USD',
    periodMonthly: '/month',
    periodAnnually: '/year',
    cta: 'Start Free Trial',
    popularBadge: 'Most Popular',
  },
  faqs: {
    title: 'Frequently Asked Questions',
    subtitle: 'Answers to what podcasters ask most before getting started.',
  },
  ctaSection: {
    title: 'Ready to stop spending hours',
    titleHighlight: 'on content after every episode?',
    subtitle:
      'Join 4,200+ podcasters who use Sada to turn their recordings into published content — without the manual work.',
    btn: 'Start Free Now',
    subtext: 'No credit card required · First episode processed free',
  },
  footer: {
    desc:
      'Sada turns podcast audio into transcripts, summaries, quotes, and ready-to-publish social content — automatically.',
    col1Title: 'Product',
    col2Title: 'Resources',
    col3Title: 'Company',
    rights: '© 2026 Sada. All rights reserved.',
    links: [
      'Features',
      'Pricing',
      'FAQs',
      'Blog',
      'Success Stories',
      'Help Center',
      'Terms',
      'Privacy',
    ],
  },
};

export const FEATURE_MARQUEE_ITEMS_AR = [
  '🎙 تحويل الصوت إلى نص بدقة عالية',
  '📝 ملخص تلقائي لكل حلقة',
  '💬 أبرز الاقتباسات بضغطة واحدة',
  '🔗 منشور LinkedIn جاهز للنشر',
  '🐦 خيط تغريدات X تلقائي',
  '📸 تعليق Instagram مع هاشتاغات',
  '▶️ وصف YouTube يحسّن الظهور',
  '⚡️ من حلقة واحدة — محتوى أسبوع كامل',
  '🌍 يدعم اللهجات العربية المختلفة',
  '📊 تحليل المحاور والنقاط الرئيسية',
  '🔁 إعادة استخدام المحتوى بذكاء',
  '⏱ وفّر ٦ ساعات بعد كل حلقة',
];

export const FEATURE_MARQUEE_ITEMS_EN = [
  '🎙 High-accuracy speech-to-text',
  '📝 Auto-generated episode summary',
  '💬 Key quotes in one click',
  '🔗 LinkedIn post ready to publish',
  '🐦 X thread — auto-written',
  '📸 Instagram caption with hashtags',
  '▶️ YouTube description that improves SEO',
  '⚡️ One episode — a full week of content',
  '🌍 Supports Arabic dialects',
  '📊 Topic and insight analysis',
  '🔁 Smart content repurposing',
  '⏱ Save 6+ hours per episode',
];

export const PLATFORMS_MARQUEE = [
  { name: 'LinkedIn', color: 'rgba(10, 102, 194, 0.15)', text: '#0A66C2' },
  { name: 'Instagram', color: 'rgba(225, 48, 108, 0.15)', text: '#E1306C' },
  { name: 'TikTok', color: 'rgba(0, 0, 0, 0.3)', text: '#FFFFFF' },
  { name: 'Twitter / X', color: 'rgba(255, 255, 255, 0.08)', text: '#F5F5F5' },
  { name: 'YouTube', color: 'rgba(255, 0, 0, 0.12)', text: '#FF0000' },
  { name: 'Spotify', color: 'rgba(30, 215, 96, 0.15)', text: '#1ED760' },
  { name: 'Apple Podcasts', color: 'rgba(135, 44, 255, 0.15)', text: '#872CFF' },
  { name: 'Threads', color: 'rgba(255, 255, 255, 0.1)', text: '#FFFFFF' },
  { name: 'Telegram', color: 'rgba(0, 136, 204, 0.15)', text: '#0088CC' },
  { name: 'Substack', color: 'rgba(255, 100, 0, 0.15)', text: '#FF6400' },
];

export interface PriceTier {
  nameAr: string;
  nameEn: string;
  priceMonthly: number;
  priceAnnually: number;
  featuresAr: string[];
  featuresEn: string[];
  isPopular?: boolean;
}
export const PRICE_TIERS: PriceTier[] = [
  {
    nameAr: 'مجاني',
    nameEn: 'Free',
    priceMonthly: 0,
    priceAnnually: 0,

    featuresAr: [
      'ساعتان من معالجة الصوت شهرياً',
      'تفريغ نصي كامل للحلقات',
      'ملخص تلقائي للحلقة',
      'استخراج 10 اقتباسات جاهزة',
      'إنشاء 5 منشورات LinkedIn',
      'تصدير TXT',
      'علامة Sada المائية'
    ],

    featuresEn: [
      '2 hours audio/month',
      'Full transcription',
      'Episode summary',
      '10 quote extractions',
      '5 LinkedIn posts',
      'TXT export',
      'Sada watermark'
    ]
  },

  {
    nameAr: 'برو',
    nameEn: 'Pro',
    priceMonthly: 19,
    priceAnnually: 190,

    featuresAr: [
      '10 ساعات من معالجة الصوت شهرياً',
      'ملخصات متقدمة بالذكاء الاصطناعي',
      'استخراج غير محدود للاقتباسات',
      'منشورات لجميع المنصات',
      'تقسيم الحلقات إلى فصول',
      'عناوين SEO تلقائية',
      'تصدير Word و PDF',
      'بدون علامة مائية'
    ],

    featuresEn: [
      '10 hours audio/month',
      'Advanced AI summaries',
      'Unlimited quote extraction',
      'Posts for all platforms',
      'Automatic chapters',
      'SEO titles',
      'Word & PDF export',
      'No watermark'
    ],

    isPopular: true
  },

  {
    nameAr: 'ستوديو',
    nameEn: 'Studio',
    priceMonthly: 49,
    priceAnnually: 490,

    featuresAr: [
      '50 ساعة من معالجة الصوت شهرياً',
      'إدارة عدة برامج بودكاست',
      'أعضاء فريق متعددون',
      'تخصيص نبرة العلامة التجارية',
      'أولوية المعالجة',
      'دعم مميز',
      'وصول مستقبلي إلى API'
    ],

    featuresEn: [
      '50 hours audio/month',
      'Multi-show support',
      'Team members',
      'Brand voice customization',
      'Priority processing',
      'Premium support',
      'Future API access'
    ]
  }
];

export interface FaqItem {
  qAr: string;
  qEn: string;
  aAr: string;
  aEn: string;
}

export const FAQs_LIST: FaqItem[] = [
  {
    qAr: 'كيف يميّز صدى بين أصوات المتحدثين المختلفين في الحلقة؟',
    qEn: 'How does Sada tell apart different speakers in an episode?',
    aAr: 'يستخدم صدى تقنية تمييز المتحدثين (Speaker Diarization) لعزل كل صوت وتسميته تلقائياً. يمكنك بعدها إعادة تسمية المتحدثين من داخل المحرر.',
    aEn: 'Sada uses speaker diarization to isolate and label each voice automatically. You can then rename each speaker directly in the editor.',
  },
  {
    qAr: 'هل يدعم صدى اللهجات العربية المختلفة أم الفصحى فقط؟',
    qEn: 'Does Sada support different Arabic dialects or only Modern Standard Arabic?',
    aAr: 'نعم، تدرّب النموذج على ساعات طويلة من المحادثات بلهجات مختلفة — خليجية، شامية، مصرية، ومغربية — وليس على الفصحى وحدها.',
    aEn: 'Yes. The model was trained on hours of conversations in multiple dialects — Gulf, Levantine, Egyptian, and North African — not just Modern Standard Arabic.',
  },
  {
    qAr: 'كم يستغرق تحويل حلقة مدتها ساعة؟',
    qEn: 'How long does it take to process a one-hour episode?',
    aAr: 'في الغالب دقيقتان إلى ثلاث دقائق لمعالجة ساعة كاملة — بما يشمل النص والملخص والاقتباسات والمنشورات.',
    aEn: 'Usually 2 to 3 minutes for a full hour — including transcript, summary, quotes, and all platform posts.',
  },
  {
    qAr: 'هل يمكنني تعديل المحتوى قبل النشر؟',
    qEn: 'Can I edit the generated content before publishing?',
    aAr: 'نعم، كل مخرجات صدى قابلة للتعديل مباشرة من داخل اللوحة. يمكنك تغيير أي نص أو طلب إعادة صياغته بأسلوب مختلف.',
    aEn: 'Yes. All outputs are editable directly inside the dashboard. You can change any text or ask Sada to rewrite it in a different tone.',
  },
  {
    qAr: 'هل هناك تجربة مجانية؟',
    qEn: 'Is there a free trial?',
    aAr: 'نعم، أولى حلقتك مجانية بالكامل — بدون إدخال بطاقة بنكية. تحصل على النص والملخص والمنشورات كاملة.',
    aEn: 'Yes. Your first episode is completely free — no credit card needed. You get the full transcript, summary, and all platform posts.',
  },
];