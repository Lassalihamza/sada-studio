import { supabase } from './client';

const BUCKET = 'audio-files';
const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50 ميجابايت — حد حسابك الحالي

const ALLOWED_MIME_TYPES = [
  'audio/mpeg',
  'audio/mp3',
  'audio/wav',
  'audio/x-wav',
  'audio/mp4',
  'audio/x-m4a',
  'audio/m4a',
];

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

// تحقق من الملف قبل محاولة الرفع — يمنع انتظاراً طويلاً لفشل متوقع
export function validateAudioFile(file: File): FileValidationResult {
  const isAudioByType = ALLOWED_MIME_TYPES.includes(file.type);
  const isAudioByExt = /\.(mp3|wav|m4a)$/i.test(file.name);

  if (!isAudioByType && !isAudioByExt) {
    return {
      valid: false,
      error: 'نوع الملف غير مدعوم. الأنواع المدعومة: MP3، WAV، M4A',
    };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    return {
      valid: false,
      error: `حجم الملف (${sizeMB} ميجابايت) يتجاوز الحد المسموح به حالياً (50 ميجابايت)`,
    };
  }

  if (file.size === 0) {
    return { valid: false, error: 'الملف فارغ' };
  }

  return { valid: true };
}

export interface UploadResult {
  storagePath: string | null;
  signedUrl: string | null;
  error: string | null;
}

// رفع الملف فعلياً لـ Supabase Storage مع تتبع تقدم حقيقي عبر XMLHttpRequest
export async function uploadAudioFile(
  file: File,
  userId: string,
  projectId: string,
  onProgress?: (percent: number) => void
): Promise<UploadResult> {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'mp3';
  const storagePath = `${userId}/${projectId}/audio.${ext}`;

  // الحصول على رابط رفع موقّع (signed upload URL) من Supabase
  const { data: signedUploadData, error: signedError } = await supabase.storage
    .from(BUCKET)
    .createSignedUploadUrl(storagePath);

  if (signedError || !signedUploadData) {
    return {
      storagePath: null,
      signedUrl: null,
      error: signedError?.message ?? 'فشل إنشاء رابط الرفع',
    };
  }

  // الرفع الفعلي عبر XMLHttpRequest لتتبع التقدم الحقيقي (Supabase JS لا يدعم هذا مباشرة)
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();

    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable && onProgress) {
        const percent = Math.round((event.loaded / event.total) * 100);
        onProgress(percent);
      }
    });

    xhr.addEventListener('load', async () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        // الحصول على رابط قراءة موقّت صالح لمدة ساعتين
        const { data: signedUrlData } = await supabase.storage
          .from(BUCKET)
          .createSignedUrl(storagePath, 7200);

        resolve({
          storagePath,
          signedUrl: signedUrlData?.signedUrl ?? null,
          error: null,
        });
      } else {
        resolve({
          storagePath: null,
          signedUrl: null,
          error: `فشل الرفع (رمز الخطأ: ${xhr.status})`,
        });
      }
    });

    xhr.addEventListener('error', () => {
      resolve({
        storagePath: null,
        signedUrl: null,
        error: 'انقطع الاتصال أثناء الرفع. تحقق من اتصالك بالإنترنت.',
      });
    });

    xhr.open('PUT', signedUploadData.signedUrl);
    xhr.setRequestHeader('Content-Type', file.type || 'audio/mpeg');
    xhr.send(file);
  });
}

// قراءة مدة الملف الصوتي (بالثواني) مباشرة من المتصفح، بدون رفع
export function getAudioDuration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const audio = new Audio();
    const url = URL.createObjectURL(file);

    audio.onloadedmetadata = () => {
      URL.revokeObjectURL(url);
      resolve(Math.round(audio.duration));
    };

    audio.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('تعذّرت قراءة بيانات الملف الصوتي'));
    };

    audio.src = url;
  });
}