import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// content_type الأصلي → content_type المترجم
const TRANSLATED_TYPE_MAP: Record<string, string> = {
  summary:             'summary_translated',
  quotes:              'quotes_translated',
  linkedin_post:       'linkedin_post_translated',
  twitter_thread:      'twitter_thread_translated',
  instagram_caption:   'instagram_caption_translated',
  youtube_description: 'youtube_description_translated',
};

const TRANSLATION_PROMPT = (content: string, contentType: string, targetLang: string) => {
  const isToEnglish = targetLang === 'en';
  const targetLabel = isToEnglish ? 'English' : 'العربية الفصحى المعاصرة';

  const platformInstructions: Record<string, string> = {
    summary: isToEnglish
      ? 'Translate this podcast summary. Preserve the punchy, professional tone. Sound like a smart human editor wrote it — not a machine. No filler.'
      : 'ترجم هذا الملخص للعربية. احتفظ بالأسلوب الاحترافي والمباشر. يجب أن يبدو كأن محرراً بشرياً محترفاً كتبه.',
    quotes: isToEnglish
      ? 'This is a JSON array of quotes. Translate the "text" and "speaker" fields to English. Return valid JSON only, same structure.'
      : 'هذا مصفوفة JSON من الاقتباسات. ترجم حقلَي "text" و"speaker" للعربية. أعد JSON صالحاً فقط بنفس البنية.',
    linkedin_post: isToEnglish
      ? 'Translate this LinkedIn post to English. Preserve the professional, human voice. Keep paragraph breaks. Sound like a respected industry expert wrote it.'
      : 'ترجم منشور LinkedIn هذا للعربية. احتفظ بالأسلوب الاحترافي والإنساني. حافظ على فواصل الفقرات.',
    twitter_thread: isToEnglish
      ? 'Translate this Twitter/X thread to English. Keep each tweet punchy and standalone. Preserve numbering (1/ 2/ etc). Each tweet must work on its own.'
      : 'ترجم هذا الخيط لـ X للعربية. حافظ على إيجاز كل تغريدة واستقلاليتها. احتفظ بالترقيم.',
    instagram_caption: isToEnglish
      ? 'Translate this Instagram caption to English. Preserve the conversational, engaging tone. Keep the hook in the first line strong. Keep hashtags at the end.'
      : 'ترجم تعليق Instagram هذا للعربية. احتفظ بالأسلوب التحادثي والجذاب. أبقِ السطر الأول قوياً. ضع الهاشتاغات في النهاية.',
    youtube_description: isToEnglish
      ? 'Translate this YouTube description to English. Preserve the structure: opening hook, bullet points, closing paragraph.'
      : 'ترجم وصف YouTube هذا للعربية. احتفظ بالبنية: الجملة الافتتاحية، النقاط، الفقرة الختامية.',
  };

  const instruction = platformInstructions[contentType] ?? (isToEnglish
    ? 'Translate to English. Preserve tone and formatting.'
    : 'ترجم للعربية. احتفظ بالأسلوب والتنسيق.');

  return `${instruction}

Target language: ${targetLabel}

Content to translate:
"""
${content}
"""

Return ONLY the translated text. No explanations, no preamble, no quotes around the output.${contentType === 'quotes' ? ' For quotes, return valid JSON only.' : ''}`;
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { projectId, contentType, targetLang } = await req.json();

    if (!projectId || !contentType || !targetLang) {
      return new Response(
        JSON.stringify({ error: 'projectId, contentType, targetLang مطلوبة' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!['en', 'ar'].includes(targetLang)) {
      return new Response(
        JSON.stringify({ error: 'targetLang يجب أن يكون en أو ar' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const translatedType = TRANSLATED_TYPE_MAP[contentType];
    if (!translatedType) {
      return new Response(
        JSON.stringify({ error: `content_type غير مدعوم: ${contentType}` }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // نستخدم anon client مع token المستخدم للتحقق من الهوية
    const supabaseUser = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SERVICE_ROLE_KEY')!
    );

    // التحقق من المستخدم
    const { data: { user }, error: authError } = await supabaseUser.auth.getUser();
    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // التحقق من ملكية المشروع
    const { data: project, error: projectError } = await supabaseAdmin
      .from('projects')
      .select('id, user_id')
      .eq('id', projectId)
      .eq('user_id', user.id)
      .single();

    if (projectError || !project) {
      return new Response(JSON.stringify({ error: 'المشروع غير موجود' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // هل الترجمة موجودة مسبقاً؟
    const { data: existing } = await supabaseAdmin
      .from('generated_content')
      .select('content, metadata')
      .eq('project_id', projectId)
      .eq('user_id', user.id)
      .eq('content_type', translatedType)
      .maybeSingle();

    if (existing) {
      return new Response(
        JSON.stringify({ success: true, content: existing.content, metadata: existing.metadata, cached: true }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // جلب المحتوى الأصلي
    const { data: original, error: fetchError } = await supabaseAdmin
      .from('generated_content')
      .select('content, metadata')
      .eq('project_id', projectId)
      .eq('user_id', user.id)
      .eq('content_type', contentType)
      .single();

    if (fetchError || !original) {
      return new Response(JSON.stringify({ error: 'المحتوى الأصلي غير موجود' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // ترجمة عبر Gemini
    const geminiKey = Deno.env.get('GEMINI_API_KEY')!;
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: TRANSLATION_PROMPT(original.content, contentType, targetLang) }] }],
          generationConfig: { temperature: 0.3 },
        }),
      }
    );

    if (!geminiResponse.ok) {
      const errText = await geminiResponse.text();
      console.log('GEMINI_TRANSLATE_ERROR:', geminiResponse.status, errText);
      return new Response(
        JSON.stringify({ error: 'فشل الاتصال بـ Gemini', details: errText }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const geminiData = await geminiResponse.json();
    const translatedText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    if (!translatedText) {
      return new Response(JSON.stringify({ error: 'لم يصل رد من Gemini' }), {
        status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // للاقتباسات: نحاول parse الـ JSON وحفظ metadata
    let translatedMetadata = null;
    if (contentType === 'quotes') {
      try {
        const parsedQuotes = JSON.parse(translatedText);
        translatedMetadata = { quotes: parsedQuotes };
      } catch {
        // لو فشل الـ parse نحفظ النص كما هو
      }
    }

    // حفظ الترجمة في DB
    const { error: insertError } = await supabaseAdmin
      .from('generated_content')
      .upsert({
        project_id: projectId,
        user_id: user.id,
        content_type: translatedType,
        content: translatedText,
        metadata: translatedMetadata,
      }, { onConflict: 'project_id,content_type' });

    if (insertError) {
      console.log('INSERT_ERROR:', insertError);
      return new Response(
        JSON.stringify({ error: 'فشل حفظ الترجمة', details: insertError.message }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, content: translatedText, metadata: translatedMetadata, cached: false }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (err) {
    console.log('CAUGHT_ERROR:', String(err));
    return new Response(
      JSON.stringify({ error: 'خطأ غير متوقع', details: String(err) }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
