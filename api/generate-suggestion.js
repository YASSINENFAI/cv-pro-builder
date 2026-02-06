// Vercel Serverless Function for AI Content Generation
// Using Groq API for fast LLM inference

export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { section, userInput, language } = req.body;

    if (!section || !userInput) {
        return res.status(400).json({ error: 'Missing required fields: section, userInput' });
    }

    // Get API key from environment variable
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
        return res.status(500).json({ error: 'API key not configured' });
    }

    // Build the prompt based on section type
    const prompts = {
        summary: {
            en: `You are an expert career coach and professional resume writer. The user is writing their professional summary/profile. Based on their input, create a compelling, professional summary that highlights their key strengths and career goals. Keep it to 2-3 sentences, use powerful action words, and make it ATS-friendly.

User's input: "${userInput}"

Provide only the improved text, nothing else.`,
            ar: `أنت مستشار مهني خبير وكاتب سير ذاتية محترف. المستخدم يكتب ملخصه المهني. بناءً على ما كتبه، اكتب ملخصاً احترافياً جذاباً يبرز نقاط قوته وأهدافه المهنية. اجعله 2-3 جمل، استخدم كلمات قوية، واجعله متوافقاً مع أنظمة ATS.

ما كتبه المستخدم: "${userInput}"

قدم النص المحسّن فقط، بدون أي شرح إضافي.`
        },
        jobTitle: {
            en: `You are an expert career coach. Based on the user's input, suggest a professional, industry-standard job title. Keep it concise and professional.

User's input: "${userInput}"

Provide only the suggested job title, nothing else.`,
            ar: `أنت مستشار مهني خبير. بناءً على ما كتبه المستخدم، اقترح مسمى وظيفي احترافي ومعياري. اجعله موجزاً واحترافياً.

ما كتبه المستخدم: "${userInput}"

قدم المسمى الوظيفي المقترح فقط، بدون أي شرح.`
        },
        experience: {
            en: `You are an expert career coach and professional resume writer. The user is describing a job responsibility or achievement. Rewrite it to be more impactful, using strong action verbs, quantifiable results where possible, and professional language. Keep it concise (1-2 sentences).

User's input: "${userInput}"

Provide only the improved text, nothing else.`,
            ar: `أنت مستشار مهني خبير وكاتب سير ذاتية محترف. المستخدم يصف مسؤولية وظيفية أو إنجاز. أعد كتابته بشكل أكثر تأثيراً، باستخدام أفعال قوية، ونتائج قابلة للقياس إن أمكن، ولغة احترافية. اجعله موجزاً (جملة أو جملتين).

ما كتبه المستخدم: "${userInput}"

قدم النص المحسّن فقط، بدون أي شرح.`
        },
        skills: {
            en: `You are an expert career coach. Based on the user's skills input, suggest additional relevant skills that would complement their profile and improve their CV. Return a comma-separated list of 5-8 skills.

User's current skills: "${userInput}"

Provide only the comma-separated list of skills, nothing else.`,
            ar: `أنت مستشار مهني خبير. بناءً على مهارات المستخدم، اقترح مهارات إضافية ذات صلة تكمل ملفه الشخصي وتحسن سيرته الذاتية. أعطِ قائمة من 5-8 مهارات مفصولة بفواصل.

مهارات المستخدم الحالية: "${userInput}"

قدم قائمة المهارات المفصولة بفواصل فقط، بدون أي شرح.`
        },
        education: {
            en: `You are an expert career coach. Based on the user's education input, suggest a professional way to present this qualification. Keep it clear and professional.

User's input: "${userInput}"

Provide only the improved text, nothing else.`,
            ar: `أنت مستشار مهني خبير. بناءً على ما كتبه المستخدم عن تعليمه، اقترح طريقة احترافية لعرض هذا المؤهل. اجعله واضحاً واحترافياً.

ما كتبه المستخدم: "${userInput}"

قدم النص المحسّن فقط، بدون أي شرح.`
        }
    };

    const lang = language === 'ar' ? 'ar' : 'en';
    const systemPrompt = prompts[section]?.[lang] || prompts.experience[lang];

    try {
        // Using Groq API (compatible with OpenAI format)
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'llama-3.1-70b-versatile',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a professional resume writer and career coach. Always respond in the same language as the user input. Be concise and professional.'
                    },
                    {
                        role: 'user',
                        content: systemPrompt
                    }
                ],
                max_tokens: 300,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const error = await response.json();
            console.error('Groq API Error:', error);
            return res.status(500).json({ error: 'AI service error', details: error });
        }

        const data = await response.json();
        const suggestion = data.choices[0]?.message?.content?.trim();

        if (!suggestion) {
            return res.status(500).json({ error: 'No suggestion generated' });
        }

        return res.status(200).json({ suggestion });

    } catch (error) {
        console.error('Error calling Groq:', error);
        return res.status(500).json({ error: 'Failed to generate suggestion' });
    }
}
