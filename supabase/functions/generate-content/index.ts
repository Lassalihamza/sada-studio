import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const PROMPT_TEMPLATE = (transcript: string, language: string) => {
  const isArabic = language === 'ar';
  const langInstruction = isArabic ? 'العربية الفصحى المعاصرة' : 'English';

  return `
You are a world-class content strategist and copywriter who has spent 15 years turning podcast conversations into content that stops people mid-scroll.

Your job is not to summarize. Your job is to extract what makes this episode worth someone's time — and present it so compellingly that readers feel they'd be missing out if they didn't engage.

Here is the full podcast transcript:
"""
${transcript}
"""

Produce a JSON object (no markdown, no backticks, no preamble) in ${langInstruction} with exactly these fields:

{
  "summary": "3–4 sentences. Written as a smart human editor would write it — not a machine. Open with the sharpest insight or tension from the episode. Tell the reader what they'll gain. Make every word earn its place. No filler phrases like 'in this episode' or 'the hosts discuss'. No AI-sounding language.",

  "main_topics": ["3–5 topics, each phrased as a crisp, specific noun phrase — not generic labels"],

  "key_insights": ["4–6 insights. Each one a complete, standalone sentence that could be read out of context and still land. Write them as a journalist would write a pull quote — punchy, specific, worth sharing. Avoid vague statements."],

  "quotes": [
    {
      "text": "Direct quote from the transcript that is genuinely interesting, surprising, or worth sharing. Must be verbatim from the transcript. 1–3 sentences max.",
      "speaker": "Speaker name or role if identifiable, otherwise 'المتحدث' or 'Speaker'"
    }
  ],

  "linkedin_post": "A post written for senior professionals who value their time. Open with a bold statement or question — no 'Excited to share' or emojis at the start. Make it earn the scroll. 3–4 short paragraphs. First paragraph: one strong hook sentence. Second: the core value from the episode. Third: a specific insight or stat. Close with a genuine question that sparks discussion. 150–220 words. Professional but human — sounds like a respected expert wrote it, not a social media manager.",

  "twitter_thread": "A thread that earns retweets. Tweet 1: An opening that makes people stop scrolling — a counterintuitive statement, a specific number, or a tension. Tweets 2–6: Each tweet is ONE idea, stated precisely. No padding. No transitions like 'Here's what I learned'. Each tweet must work as a standalone. Final tweet: A punchy takeaway or call to action. Separate each tweet with a blank line. Number them 1/ 2/ etc.",

  "instagram_caption": "Written for someone who reads captions before deciding to follow. First line: a hook that appears before 'more' — make it irresistible. Body: 3–5 short paragraphs, each with a single idea. Conversational but substantive. Sound like a knowledgeable friend, not a brand. Close with a genuine question to the audience. Then hashtags on separate lines. 120–180 words before hashtags.",

  "youtube_description": "Optimized for both humans and search. First 2 sentences: what the episode covers and who it's for — this appears in search results, make it count. Then: 3–4 bullet points with the specific things viewers will learn (use • symbol). Then: a short paragraph on why this episode matters. No fluff. No 'Don't forget to like and subscribe' unless it's at the very end and brief. 160–200 words."
}

Critical rules:
- Every output must sound like it was written by a skilled human who actually listened to this episode
- Never use phrases like: 'in this episode', 'the hosts discuss', 'we explore', 'join us', 'dive into', 'delve into', 'it's important to note', 'in today's fast-paced world'
- Be specific — use actual names, numbers, and ideas from the transcript
- If the transcript is in Arabic, all outputs must be in ${langInstruction}
- The goal: someone reads the output and immediately wants to listen to the episode
`;
};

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

    if ((groqResponse.status === 502 || groqResponse.status === 503) && attempt < maxRetries) {
      const waitMs = attempt * 4000;
      console.log(`Waiting ${waitMs}ms before retry...`);
      await new Promise((resolve) => setTimeout(resolve, waitMs));
      continue;
    }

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

    // ── الخطوة 1: تحميل الملف الصوتي ──────────────────────────────────────────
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
    const MAX_CHUNK = 24 * 1024 * 1024;

    console.log(`Audio size: ${(totalSize / 1024 / 1024).toFixed(2)}MB`);

    const groqKey = Deno.env.get('GROQ_API_KEY')!;
    let transcript = '';

    // ── الخطوة 2: تفريغ الصوت ──────────────────────────────────────────────────
    if (totalSize <= MAX_CHUNK) {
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
      console.log(`Large file — processing first 24MB only`);
      const firstChunk = audioBuffer.slice(0, MAX_CHUNK);

      const formData = new FormData();
      formData.append('file', new Blob([firstChunk], { type: 'audio/mpeg' }), 'audio.mp3');
      formData.append('model', 'whisper-large-v3-turbo');
      if (project.language === 'ar') formData.append('language', 'ar');

      try {
        transcript = await transcribeWithRetry(formData, groqKey, 'first-chunk');
        transcript += `\n\n[ملاحظة: الحلقة أطول من 45 دقيقة — تم توليد المحتوى من أول 45 دقيقة فقط]`;
      } catch (groqErr) {
        console.log('GROQ_FIRST_CHUNK_FAILED:', String(groqErr));
        await supabaseAdmin
          .from('projects')
          .update({ status: 'failed', error_message: 'فشل تفريغ الصوت' })
          .eq('id', projectId);
        return new Response(
          JSON.stringify({ error: 'فشل تفريغ الصوت', details: String(groqErr) }),
          { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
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
          generationConfig: { temperature: 0.6, responseMimeType: 'application/json' },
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
