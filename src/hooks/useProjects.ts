import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase/client';
import { uploadAudioFile, validateAudioFile, getAudioDuration } from '../lib/supabase/storage';
import { useAuth } from './useAuth';

export interface Project {
  id: string;
  title: string;
  created_at: string;        // ISO date string
  duration_seconds: number;
  duration?: string;         // Helper duration e.g. "25:40"
  status: 'uploading' | 'processing' | 'completed' | 'failed' | 'pending';
  language: 'ar' | 'en';
  file_size_mb?: number;
}

// تحويل صف قاعدة البيانات (snake_case من Supabase) لشكل الـ Project
// الذي تتوقعه المكوّنات الحالية (RecentProjectsSection, ProjectCard...)
function mapDbRowToProject(row: any): Project {
  const seconds = row.audio_duration ?? 0;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;

  return {
    id: row.id,
    title: row.title,
    created_at: row.created_at,
    duration_seconds: seconds,
    duration: seconds ? `${m}:${String(s).padStart(2, '0')}` : undefined,
    status: row.status,
    language: row.language,
    file_size_mb: row.audio_file_size
      ? Math.round((row.audio_file_size / (1024 * 1024)) * 10) / 10
      : undefined,
  };
}

export function useProjects() {
  const { user, initialized } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    if (!user) {
      setProjects([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await supabase
      .from('projects')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (fetchError) {
      console.error('[Sada] خطأ في جلب المشاريع:', fetchError.message);
      setError(fetchError.message);
      setProjects([]);
    } else {
      setProjects((data ?? []).map(mapDbRowToProject));
    }

    setLoading(false);
  }, [user]);

  useEffect(() => {
    // ننتظر اكتمال التحقق من الجلسة أولاً قبل الجلب
    if (!initialized) return;
    fetchProjects();
  }, [initialized, fetchProjects]);

  // تُنشئ صف المشروع، ثم ترفع الملف الصوتي فعلياً، ثم تُحدّث الصف بمساره ومدّته
  const addProject = async (params: {
    title: string;
    language?: 'ar' | 'en';
    file: File;
    onProgress?: (percent: number) => void;
  }): Promise<{ project: Project | null; error: string | null }> => {
    console.log('SADA_DEBUG: addProject called', params.title, !!params.file, !!user);
    if (!user) {
      return { project: null, error: 'لا يمكن إضافة مشروع بدون مستخدم مسجّل دخول' };
    }

    // 1. تحقق من صلاحية الملف قبل أي شيء
    const validation = validateAudioFile(params.file);
    if (!validation.valid) {
      return { project: null, error: validation.error! };
    }

    // 2. قراءة مدة الملف (لا تتطلب رفعاً)
    let duration: number | null = null;
    try {
      duration = await getAudioDuration(params.file);
    } catch {
      duration = null; // غير حرج — نكمل بدونها
    }

    // 3. إنشاء صف المشروع أولاً بحالة "uploading"
    const { data: created, error: insertError } = await supabase
      .from('projects')
      .insert({
        user_id: user.id,
        title: params.title,
        language: params.language ?? 'ar',
        status: 'uploading',
        audio_file_name: params.file.name,
        audio_file_size: params.file.size,
        audio_duration: duration,
      })
      .select()
      .single();

    if (insertError || !created) {
      return { project: null, error: insertError?.message ?? 'فشل إنشاء المشروع' };
    }

    // 4. رفع الملف الصوتي فعلياً
    const uploadResult = await uploadAudioFile(
      params.file,
      user.id,
      created.id,
      params.onProgress
    );

    if (uploadResult.error) {
      // فشل الرفع — نُحدّث الحالة لـ failed بدل تركها عالقة على uploading
      await supabase
        .from('projects')
        .update({ status: 'failed', error_message: uploadResult.error })
        .eq('id', created.id);

      return { project: null, error: uploadResult.error };
    }

    // 5. تحديث المشروع بمسار الملف ورابطه، وتحويل الحالة لـ processing
    const { data: updated, error: updateError } = await supabase
      .from('projects')
      .update({
        audio_file_path: uploadResult.storagePath,
        audio_url: uploadResult.signedUrl,
        status: 'processing',
      })
      .eq('id', created.id)
      .select()
      .single();

    if (updateError || !updated) {
      return { project: null, error: updateError?.message ?? 'فشل تحديث المشروع بعد الرفع' };
    }

    const mapped = mapDbRowToProject(updated);
    setProjects((prev) => [mapped, ...prev]);
    return { project: mapped, error: null };
  };

  return { projects, loading, error, setProjects, addProject, refresh: fetchProjects };
}