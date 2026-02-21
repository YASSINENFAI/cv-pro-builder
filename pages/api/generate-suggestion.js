// Vercel Serverless Function for AI Content Generation
// Supports Google Gemini (Recommended for Free Tier) and Groq

export default async function handler(req, res) {
    // Enable CORS
    const allowedOrigins = [
        'http://localhost:3000',
        'https://cv-pro-builder.vercel.app'
    ];
    const origin = req.headers.origin;
    if (allowedOrigins.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
    }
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

    // Try Gemini first, then Groq, then OpenRouter
    const geminiKey = process.env.GEMINI_API_KEY;
    const groqKey = process.env.GROQ_API_KEY;
    const openRouterKey = process.env.OPENROUTER_API_KEY;

    if (!geminiKey && !groqKey && !openRouterKey) {
        return res.status(500).json({ error: 'AI API keys not configured. Please add GEMINI_API_KEY, GROQ_API_KEY, or OPENROUTER_API_KEY in Vercel settings.' });
    }

    const lang = language === 'ar' ? 'ar' : 'en';

    // Prompt configuration
    const prompts = {
        summary: {
            en: `Rewrite this professional summary to be more impactful and professional for a CV. Keep it to 2-3 sentences. User input: "${userInput}"`,
            ar: `أعد كتابة هذا الملخص المهني ليكون أكثر احترافية وقوة للسيرة الذاتية. اجعله جملتين أو ثلاث. ما كتبه المستخدم: "${userInput}"`
        },
        jobTitle: {
            en: `Suggest a professional job title based on this: "${userInput}"`,
            ar: `اقترح مسمى وظيفي احترافي بناءً على هذا: "${userInput}"`
        },
        experience: {
            en: `Improve this job responsibility to use action verbs and sound more professional: "${userInput}"`,
            ar: `حسن هذه المسؤولية الوظيفية لتستخدم أفعالاً قوية وتبدو أكثر احترافية: "${userInput}"`
        },
        skills: {
            en: `Suggest 5-8 related skills based on: "${userInput}"`,
            ar: `اقترح 5-8 مهارات متعلقة بـ: "${userInput}"`
        }
    };

    const promptText = prompts[section]?.[lang] || prompts.experience[lang];
    const systemInstructions = "You are a professional resume writer. Return ONLY the improved text. No explanations. No conversational filler.";

    try {
        if (geminiKey) {
            // Use Google Gemini 1.5 Flash
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: `${systemInstructions}\n\nTask: ${promptText}` }]
                    }],
                    generationConfig: {
                        maxOutputTokens: 300,
                        temperature: 0.7
                    }
                })
            });

            if (response.ok) {
                const data = await response.json();
                const suggestion = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
                if (suggestion) return res.status(200).json({ suggestion });
            }
            console.error('Gemini API failed or returned empty...');
        }

        if (groqKey) {
            // Fallback to Groq
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${groqKey}`
                },
                body: JSON.stringify({
                    model: 'llama-3.3-70b-versatile',
                    messages: [
                        { role: 'system', content: systemInstructions },
                        { role: 'user', content: promptText }
                    ],
                    max_tokens: 300,
                    temperature: 0.7
                })
            });

            if (response.ok) {
                const data = await response.json();
                const suggestion = data.choices[0]?.message?.content?.trim();
                if (suggestion) return res.status(200).json({ suggestion });
            }
            console.error('Groq API failed...');
        }

        if (openRouterKey) {
            // Final fallback to OpenRouter
            const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${openRouterKey}`,
                    'HTTP-Referer': 'https://cv-pro-builder.vercel.app', // Required by OpenRouter
                    'X-Title': 'CV Pro Builder'
                },
                body: JSON.stringify({
                    model: 'google/gemini-2.0-flash-exp:free', // Using a reliable free model on OpenRouter
                    messages: [
                        { role: 'system', content: systemInstructions },
                        { role: 'user', content: promptText }
                    ],
                    max_tokens: 300
                })
            });

            if (response.ok) {
                const data = await response.json();
                const suggestion = data.choices[0]?.message?.content?.trim();
                if (suggestion) return res.status(200).json({ suggestion });
            }
        }

        return res.status(500).json({ error: 'All AI services failed to generate a suggestion' });

    } catch (error) {
        console.error('AI API Error:', error);
        return res.status(500).json({ error: 'Server error while contacting AI' });
    }
}
