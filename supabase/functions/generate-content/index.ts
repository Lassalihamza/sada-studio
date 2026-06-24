import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const PROMPT_TEMPLATE = (transcript: string, language: string) => `
أنت مساعد متخصص في تحليل حلقات البودكاست وإنتاج محتوى تسويقي احترافي.
فيما يلي نص حلقة بودكاست. اقرأه بعناية، ثم أنتج محتوى منظّماً بصيغة JSON فقط (بدون أي نص إضافي قبله أو بعده، بدون backticks).

النص الكامل للحلقة:
"""
${transcript}
"""

أنتج JSON بالضبط بهذا الشكل (اللغة: ${language === 'ar' ? 'العربية الفصحى' : 'English'}):
{
  "summary": "ملخص تنفيذي من 3-4 جمل",
  "main_topics": ["موضوع 1", "موضوع 2", "موضوع 3"],
  "key_insights": ["فكرة 1", "فكرة 2", "فكرة 3"],
  "quotes": [{"text": "اقتباس", "speaker": "المتحدث"}],
  "linkedin_post": "منشور LinkedIn 150-250 كلمة",
  "twitter_thread": "خيط تغريدات X، كل تغريدة بسطر منفصل",
  "instagram_caption": "تعليق Instagram مع هاشتاغات",
  "youtube_description": "وصف YouTube 150-200 كلمة"
}
`;

// دالة مساعدة: إرسال طلب Groq مع retry تلقائي عند 502/503
async function transcribeWithRetry(
  formData: FormData,
  groqKey: string,
  chunkLabel: string,
  maxRetries = 3
): Promise<string> {
  let lastError = '';

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    console.log(`${chunkLabel} — attempt ${attempt}/${maxRetries}`);

    const groqResponse = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${groqKey}` },
      body: formData,
    });

    if (groqResponse.ok) {
      const data = await groqResponse.json();
      return data.text ?? '';
    }

    const errText = await groqResponse.text();
    lastError = errText;
    console.log(`${chunkLabel} attempt ${attempt} failed: ${groqResponse.status} ${errText}`);

    // 502/503 = خادم Groq مشغول مؤقتاً — ننتظر ونحاول مجدداً
    if ((groqResponse.status === 502 || groqResponse.status === 503) && attempt < maxRetries) {
      const waitMs = attempt * 4000; // 4s ثم 8s
      console.log(`Waiting ${waitMs}ms before retry...`);
      await new Promise((resolve) => setTimeout(resolve, waitMs));
      continue;
    }

    // أي خطأ آخر (413, 400, 401...) لا فائدة من إعادة المحاولة
    throw new Error(`GROQ_${groqResponse.status}: ${errText}`);
  }

  throw new Error(`GROQ_MAX_RETRIES_EXCEEDED: ${lastError}`);
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const { projectId, audioPath } = await req.json();

    if (!projectId || !audioPath) {
      return new Response(
        JSON.stringify({ error: 'يجب إرسال معرّف المشروع ومسار الملف الصوتي' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SERVICE_ROLE_KEY')!
    );

    // جلب بيانات المشروع
    const { data: project, error: projectError } = await supabaseAdmin
      .from('projects')
      .select('id, user_id, language')
      .eq('id', projectId)
      .single();

    if (projectError || !project) {
      return new Response(
        JSON.stringify({ error: 'المشروع غير موجود' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    await supabaseAdmin
      .from('projects')
      .update({ status: 'processing', processing_step: 'transcribe' })
      .eq('id', projectId);

    // ── الخطوة 1: تحميل الملف الصوتي من Storage ──────────────────────────────
    const { data: audioBlob, error: downloadError } = await supabaseAdmin
      .storage
      .from('audio-files')
      .download(audioPath);

    if (downloadError || !audioBlob) {
      await supabaseAdmin
        .from('projects')
        .update({ status: 'failed', error_message: 'فشل تحميل الملف الصوتي' })
        .eq('id', projectId);
      return new Response(
        JSON.stringify({ error: 'فشل تحميل الملف الصوتي' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const audioBuffer = await audioBlob.arrayBuffer();
    const totalSize = audioBuffer.byteLength;
    const MAX_CHUNK = 24 * 1024 * 1024; // 24MB — حد Groq الآمن

    console.log(`Audio size: ${(totalSize / 1024 / 1024).toFixed(2)}MB`);

    const groqKey = Deno.env.get('GROQ_API_KEY')!;
    let transcript = '';

    // ── الخطوة 2: تفريغ الصوت عبر Groq ────────────────────────────────────────
    if (totalSize <= MAX_CHUNK) {
      // ملف صغير — إرسال مباشر
      const formData = new FormData();
      formData.append('file', new Blob([audioBuffer], { type: 'audio/mpeg' }), 'audio.mp3');
      formData.append('model', 'whisper-large-v3-turbo');
      if (project.language === 'ar') formData.append('language', 'ar');

      try {
        transcript = await transcribeWithRetry(formData, groqKey, 'single-file');
      } catch (groqErr) {
        console.log('GROQ_FAILED:', String(groqErr));
        await supabaseAdmin
          .from('projects')
          .update({ status: 'failed', error_message: 'فشل تفريغ الصوت' })
          .eq('id', projectId);
        return new Response(
          JSON.stringify({ error: 'فشل تفريغ الصوت', details: String(groqErr) }),
          { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

    } else {
      // ملف كبير — تقسيم إلى أجزاء
      const chunks = Math.ceil(totalSize / MAX_CHUNK);
      console.log(`Large file — splitting into ${chunks} chunks`);
      const transcripts: string[] = [];

      for (let i = 0; i < chunks; i++) {
        const start = i * MAX_CHUNK;
        const end = Math.min(start + MAX_CHUNK, totalSize);
        const chunkBuffer = audioBuffer.slice(start, end);

        console.log(`Chunk ${i + 1}/${chunks}: ${(chunkBuffer.byteLength / 1024 / 1024).toFixed(2)}MB`);

        const formData = new FormData();
        formData.append('file', new Blob([chunkBuffer], { type: 'audio/mpeg' }), `chunk_${i + 1}.mp3`);
        formData.append('model', 'whisper-large-v3-turbo');
        if (project.language === 'ar') formData.append('language', 'ar');

        try {
          const chunkText = await transcribeWithRetry(formData, groqKey, `chunk-${i + 1}/${chunks}`);
          if (chunkText) transcripts.push(chunkText);
        } catch (groqErr) {
          console.log(`GROQ_CHUNK_${i + 1}_FAILED:`, String(groqErr));
          await supabaseAdmin
            .from('projects')
            .update({ status: 'failed', error_message: `فشل تفريغ الجزء ${i + 1} من ${chunks}` })
            .eq('id', projectId);
          return new Response(
            JSON.stringify({ error: 'فشل تفريغ الصوت', details: String(groqErr) }),
            { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
      }

      transcript = transcripts.join(' ');
    }

    if (!transcript || transcript.trim().length < 20) {
      await supabaseAdmin
        .from('projects')
        .update({ status: 'failed', error_message: 'النص الناتج قصير جداً أو فارغ' })
        .eq('id', projectId);
      return new Response(
        JSON.stringify({ error: 'فشل التفريغ، نص فارغ' }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Transcript ready: ${transcript.trim().split(/\s+/).length} words`);
    await supabaseAdmin
      .from('projects')
      .update({ processing_step: 'summary' })
      .eq('id', projectId);

    // ── الخطوة 3: توليد المحتوى عبر Gemini ────────────────────────────────────
    const geminiKey = Deno.env.get('GEMINI_API_KEY')!;
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: PROMPT_TEMPLATE(transcript, project.language) }] }],
          generationConfig: { temperature: 0.4, responseMimeType: 'application/json' },
        }),
      }
    );

    if (!geminiResponse.ok) {
      const errText = await geminiResponse.text();
      console.log('GEMINI_ERROR:', geminiResponse.status, errText);
      await supabaseAdmin
        .from('projects')
        .update({ status: 'failed', error_message: 'فشل توليد المحتوى' })
        .eq('id', projectId);
      return new Response(
        JSON.stringify({ error: 'فشل الاتصال بـ Gemini', details: errText }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const geminiData = await geminiResponse.json();
    const rawText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      await supabaseAdmin
        .from('projects')
        .update({ status: 'failed', error_message: 'لم يُرجع الذكاء الاصطناعي نتيجة' })
        .eq('id', projectId);
      return new Response(
        JSON.stringify({ error: 'لم يصل رد من Gemini' }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // ── الخطوة 4: تحليل الرد وحفظ النتائج ────────────────────────────────────
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawText);
    } catch (parseErr) {
      console.log('JSON_PARSE_ERROR:', String(parseErr), 'rawText:', rawText.slice(0, 200));
      await supabaseAdmin
        .from('projects')
        .update({ status: 'failed', error_message: 'فشل تحليل رد الذكاء الاصطناعي' })
        .eq('id', projectId);
      return new Response(
        JSON.stringify({ error: 'فشل تحليل رد Gemini' }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const rows = [
      { project_id: projectId, user_id: project.user_id, content_type: 'transcript',          content: transcript,                          metadata: null },
      { project_id: projectId, user_id: project.user_id, content_type: 'summary',             content: parsed.summary as string,            metadata: { main_topics: parsed.main_topics, key_insights: parsed.key_insights } },
      { project_id: projectId, user_id: project.user_id, content_type: 'quotes',              content: JSON.stringify(parsed.quotes),       metadata: { quotes: parsed.quotes } },
      { project_id: projectId, user_id: project.user_id, content_type: 'linkedin_post',       content: parsed.linkedin_post as string,      metadata: null },
      { project_id: projectId, user_id: project.user_id, content_type: 'twitter_thread',      content: parsed.twitter_thread as string,     metadata: null },
      { project_id: projectId, user_id: project.user_id, content_type: 'instagram_caption',   content: parsed.instagram_caption as string,  metadata: null },
      { project_id: projectId, user_id: project.user_id, content_type: 'youtube_description', content: parsed.youtube_description as string, metadata: null },
    ];

    const { error: insertError } = await supabaseAdmin
      .from('generated_content')
      .upsert(rows, { onConflict: 'project_id,content_type' });

    if (insertError) {
      await supabaseAdmin
        .from('projects')
        .update({ status: 'failed', error_message: insertError.message })
        .eq('id', projectId);
      return new Response(
        JSON.stringify({ error: 'فشل حفظ النتائج', details: insertError.message }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const wordCount = transcript.trim().split(/\s+/).length;
    await supabaseAdmin
      .from('projects')
      .update({
        status: 'completed',
        processing_step: null,
        word_count: wordCount,
        processed_at: new Date().toISOString(),
      })
      .eq('id', projectId);

    console.log(`Project ${projectId} completed successfully — ${wordCount} words`);

    return new Response(
      JSON.stringify({ success: true }),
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