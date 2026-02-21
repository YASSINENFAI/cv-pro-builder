export default async function handler(req, res) {
    const allowedOrigins = ['http://localhost:3000', 'https://cv-pro-builder.vercel.app'];
    const origin = req.headers.origin;
    if (allowedOrigins.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
    }
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    const { action, data, language } = req.body;
    if (!action) return res.status(400).json({ error: 'Missing action' });

    const geminiKey = process.env.GEMINI_API_KEY;
    const groqKey = process.env.GROQ_API_KEY;
    const openRouterKey = process.env.OPENROUTER_API_KEY;

    if (!geminiKey && !groqKey && !openRouterKey) {
        return res.status(500).json({ error: 'AI API keys not configured.' });
    }

    const lang = language === 'ar' ? 'ar' : 'en';
    const isAr = lang === 'ar';

    const prompts = {
        generateBullets: {
            system: "You are an expert resume writer. Generate professional bullet points for job responsibilities. Use strong action verbs. Return ONLY the bullet points, one per line, starting with •. No extra text.",
            user: isAr
                ? `أنشئ 4-6 نقاط احترافية للمهام الوظيفية للمسمى: "${data.jobTitle}" في شركة "${data.company || 'شركة'}". اكتب بالعربية. ابدأ كل نقطة بفعل قوي.`
                : `Generate 4-6 professional bullet points for the role: "${data.jobTitle}" at "${data.company || 'a company'}". Start each with a strong action verb.`
        },
        generateSummary: {
            system: "You are an expert resume writer. Generate a compelling professional summary. Return ONLY the summary text (2-3 sentences). No labels or prefixes.",
            user: isAr
                ? `اكتب ملخصاً مهنياً احترافياً (2-3 جمل) بناءً على:\n- المسمى الوظيفي: "${data.jobTitle || ''}"\n- سنوات الخبرة: "${data.years || 'غير محدد'}"\n- المهارات: "${data.skills || ''}"\n- الخبرة: "${data.experience || ''}".\nاكتب بالعربية.`
                : `Write a professional summary (2-3 sentences) based on:\n- Job Title: "${data.jobTitle || ''}"\n- Years of Experience: "${data.years || 'not specified'}"\n- Skills: "${data.skills || ''}"\n- Experience: "${data.experience || ''}".`
        },
        atsAnalysis: {
            system: "You are an ATS (Applicant Tracking System) expert. Analyze the resume against the job description. Return a JSON object with: {score: number 0-100, missingKeywords: string[], suggestions: string[], strengths: string[]}. Return ONLY valid JSON.",
            user: isAr
                ? `حلل هذه السيرة الذاتية مقابل وصف الوظيفة.\n\nالسيرة الذاتية:\nالمسمى: ${data.jobTitle}\nالملخص: ${data.summary}\nالمهارات: ${data.skills}\nالخبرات: ${data.experience}\n\nوصف الوظيفة:\n${data.jobDescription}\n\nأعد النتيجة كـ JSON مع score, missingKeywords, suggestions, strengths. اكتب المحتوى بالعربية.`
                : `Analyze this resume against the job description.\n\nResume:\nTitle: ${data.jobTitle}\nSummary: ${data.summary}\nSkills: ${data.skills}\nExperience: ${data.experience}\n\nJob Description:\n${data.jobDescription}\n\nReturn JSON with score, missingKeywords, suggestions, strengths.`
        },
        resumeScore: {
            system: "You are a resume scoring expert. Evaluate the resume quality. Return a JSON object with: {score: number 0-100, breakdown: {content: number, formatting: number, keywords: number, impact: number}, tips: string[]}. Return ONLY valid JSON.",
            user: isAr
                ? `قيّم هذه السيرة الذاتية وأعطها درجة.\n\nالمسمى: ${data.jobTitle}\nالملخص: ${data.summary}\nالمهارات: ${data.skills}\nالخبرات: ${data.experience}\nالتعليم: ${data.education}\n\nأعد JSON مع score, breakdown (content, formatting, keywords, impact), tips. اكتب بالعربية.`
                : `Score this resume.\n\nTitle: ${data.jobTitle}\nSummary: ${data.summary}\nSkills: ${data.skills}\nExperience: ${data.experience}\nEducation: ${data.education}\n\nReturn JSON with score, breakdown (content, formatting, keywords, impact), tips.`
        },
        translate: {
            system: "You are a professional resume translator. Translate maintaining professional terminology and industry-specific terms. Do NOT literally translate - adapt to the target language's professional standards. Return ONLY the translated text.",
            user: data.direction === 'ar-to-en'
                ? `Translate this Arabic resume content to professional English. Maintain technical and industry terms correctly:\n\n${data.text}`
                : `ترجم هذا المحتوى الإنجليزي للسيرة الذاتية إلى عربية احترافية. حافظ على المصطلحات التقنية والمهنية:\n\n${data.text}`
        },
        changeTone: {
            system: "You are a professional resume writer. Rewrite the text with the specified tone while keeping the same information. Return ONLY the rewritten text.",
            user: isAr
                ? `أعد كتابة هذا النص بنبرة ${data.tone === 'creative' ? 'إبداعية ومبتكرة' : data.tone === 'formal' ? 'رسمية ومحافظة' : 'تقنية ودقيقة'}:\n\n${data.text}`
                : `Rewrite this text with a ${data.tone} tone:\n\n${data.text}`
        },
        suggestSkills: {
            system: "You are a career advisor. Suggest relevant skills. Return a JSON object with: {hardSkills: string[], softSkills: string[]}. Return ONLY valid JSON.",
            user: isAr
                ? `اقترح مهارات تقنية (Hard Skills) ومهارات شخصية (Soft Skills) للمسمى الوظيفي: "${data.jobTitle}". أعد JSON مع hardSkills و softSkills. اكتب بالعربية.`
                : `Suggest Hard Skills and Soft Skills for the job title: "${data.jobTitle}". Return JSON with hardSkills and softSkills arrays.`
        },
        coverLetter: {
            system: "You are an expert cover letter writer. Write a compelling, personalized cover letter. Return ONLY the letter text, properly formatted with paragraphs.",
            user: isAr
                ? `اكتب رسالة تغطية احترافية بالعربية بناءً على:\nالمسمى الوظيفي: ${data.jobTitle}\nالشركة: ${data.company || 'الشركة'}\nالملخص المهني: ${data.summary}\nالمهارات: ${data.skills}\nوصف الوظيفة: ${data.jobDescription || 'غير محدد'}`
                : `Write a professional cover letter based on:\nJob Title: ${data.jobTitle}\nCompany: ${data.company || 'the company'}\nSummary: ${data.summary}\nSkills: ${data.skills}\nJob Description: ${data.jobDescription || 'not specified'}`
        },
        optimizeLayout: {
            system: "You are a resume formatting expert. Analyze the content and suggest how to fit it in one page. Return a JSON object with: {tooLong: boolean, suggestions: string[], sectionsToTrim: [{section: string, currentLength: string, suggestedAction: string}]}. Return ONLY valid JSON.",
            user: isAr
                ? `حلل محتوى هذه السيرة الذاتية واقترح كيفية جعلها تناسب صفحة واحدة:\nالملخص: ${(data.summary || '').length} حرف\nالخبرات: ${data.experienceCount || 0} وظائف\nالتعليم: ${data.educationCount || 0} شهادات\nالمهارات: ${data.skillsCount || 0} مهارة\n\nأعد JSON مع tooLong, suggestions, sectionsToTrim. اكتب بالعربية.`
                : `Analyze this resume content and suggest how to fit in one page:\nSummary: ${(data.summary || '').length} chars\nExperience: ${data.experienceCount || 0} jobs\nEducation: ${data.educationCount || 0} entries\nSkills: ${data.skillsCount || 0} skills\n\nReturn JSON with tooLong, suggestions, sectionsToTrim.`
        }
    };

    const prompt = prompts[action];
    if (!prompt) return res.status(400).json({ error: 'Invalid action: ' + action });

    const maxTokens = ['coverLetter', 'atsAnalysis'].includes(action) ? 800 : ['resumeScore', 'suggestSkills', 'optimizeLayout'].includes(action) ? 500 : 400;

    try {
        const result = await callAI(prompt.system, prompt.user, { geminiKey, groqKey, openRouterKey, maxTokens });
        if (!result) return res.status(500).json({ error: 'All AI services failed' });

        const jsonActions = ['atsAnalysis', 'resumeScore', 'suggestSkills', 'optimizeLayout'];
        if (jsonActions.includes(action)) {
            try {
                const cleaned = result.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
                const parsed = JSON.parse(cleaned);
                return res.status(200).json({ result: parsed });
            } catch {
                return res.status(200).json({ result: result });
            }
        }

        return res.status(200).json({ result });
    } catch (error) {
        console.error('AI Coach Error:', error);
        return res.status(500).json({ error: 'Server error' });
    }
}

async function callAI(system, user, { geminiKey, groqKey, openRouterKey, maxTokens = 400 }) {
    if (geminiKey) {
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: `${system}\n\n${user}` }] }],
                    generationConfig: { maxOutputTokens: maxTokens, temperature: 0.7 }
                })
            });
            if (response.ok) {
                const data = await response.json();
                const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
                if (text) return text;
            }
        } catch (e) { console.error('Gemini failed:', e.message); }
    }

    if (groqKey) {
        try {
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${groqKey}` },
                body: JSON.stringify({
                    model: 'llama-3.3-70b-versatile',
                    messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
                    max_tokens: maxTokens, temperature: 0.7
                })
            });
            if (response.ok) {
                const data = await response.json();
                const text = data.choices[0]?.message?.content?.trim();
                if (text) return text;
            }
        } catch (e) { console.error('Groq failed:', e.message); }
    }

    if (openRouterKey) {
        try {
            const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${openRouterKey}`,
                    'HTTP-Referer': 'https://cv-pro-builder.vercel.app',
                    'X-Title': 'CV Pro Builder'
                },
                body: JSON.stringify({
                    model: 'google/gemini-2.0-flash-exp:free',
                    messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
                    max_tokens: maxTokens
                })
            });
            if (response.ok) {
                const data = await response.json();
                const text = data.choices[0]?.message?.content?.trim();
                if (text) return text;
            }
        } catch (e) { console.error('OpenRouter failed:', e.message); }
    }

    return null;
}
