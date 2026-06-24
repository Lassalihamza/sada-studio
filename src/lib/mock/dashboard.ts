// lib/mock/dashboard.ts
export interface MockProject {
  id: string;
  title: string;
  date: string;
  duration: string;
  status: 'completed' | 'processing' | 'failed';
  waveformSeed: string;
}

export interface MockInsight {
  type: 'discovery' | 'idea' | 'publish' | 'action';
  text: string;
  icon: string;
  cta?: boolean;
}

export const mockProjects: MockProject[] = [
  {
    id: '1',
    title: 'حلقة ٤٥ — ريادة الأعمال في العالم العربي',
    date: '2025-07-10',
    duration: '52:34',
    status: 'completed',
    waveformSeed: 'ep45',
  },
  {
    id: '2',
    title: 'مقابلة خاصة مع د. خالد المنصور',
    date: '2025-07-08',
    duration: '38:12',
    status: 'processing',
    waveformSeed: 'ep44',
  },
  {
    id: '3',
    title: 'حلقة ٤٣ — مستقبل الذكاء الاصطناعي في الإعلام',
    date: '2025-07-05',
    duration: '61:08',
    status: 'failed',
    waveformSeed: 'ep43',
  },
];

export const mockInsights: MockInsight[] = [
  { type: 'discovery', text: 'تم اكتشاف 12 اقتباساً قابلاً للنشر', icon: '🔍' },
  { type: 'idea',      text: 'هذه الحلقة تحتوي على 4 أفكار رئيسية متميزة', icon: '💡' },
  { type: 'publish',   text: 'أفضل منصة لنشر هذا المحتوى وتضخيمه للجمهور: LinkedIn', icon: '📊' },
  { type: 'action',    text: 'جاهز لتوليد ملخص تلقائي لحلقة ٤٥؟', icon: '⚡', cta: true },
];
