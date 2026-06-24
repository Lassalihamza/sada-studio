export interface MockProjectDetails {
  id: string;
  title: string;
  date: string;
  duration: string;
  wordCount: number;
  speakersCount: number;
  status: 'completed' | 'processing' | 'failed';
  waveformSeed: string;
  language: string;
}

export const mockProjects: MockProjectDetails[] = [
  {
    id: 'ep-001',
    title: 'حلقة ٤٥ — الذكاء الاصطناعي العربي: هل نحن جاهزون؟',
    date: '2025-07-14',
    duration: '52:34',
    wordCount: 8240,
    speakersCount: 2,
    status: 'completed',
    waveformSeed: 'ep45',
    language: 'ar',
  },
  {
    id: 'ep-002',
    title: 'مستقبل ريادة الأعمال في الخليج — مقابلة مع د. لمى الصالح',
    date: '2025-07-10',
    duration: '38:12',
    wordCount: 5980,
    speakersCount: 2,
    status: 'completed',
    waveformSeed: 'ep44',
    language: 'ar',
  },
  {
    id: 'ep-003',
    title: 'بناء الشركات الناشئة من الصفر — حلقة خاصة',
    date: '2025-07-08',
    duration: '61:08',
    wordCount: 9670,
    speakersCount: 3,
    status: 'processing',
    waveformSeed: 'ep43',
    language: 'ar',
  },
  {
    id: 'ep-004',
    title: 'التسويق بالمحتوى في 2025 — استراتيجيات عملية',
    date: '2025-07-03',
    duration: '44:55',
    wordCount: 7020,
    speakersCount: 2,
    status: 'failed',
    waveformSeed: 'ep42',
    language: 'ar',
  },
  {
    id: 'ep-005',
    title: 'الصحة النفسية للرياديين — محادثة صريحة',
    date: '2025-06-28',
    duration: '56:22',
    wordCount: 8890,
    speakersCount: 2,
    status: 'completed',
    waveformSeed: 'ep41',
    language: 'ar',
  },
];
