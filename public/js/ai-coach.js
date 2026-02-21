class AICoach {
    constructor() {
        this.isOpen = false;
        this.loading = false;
    }

    get isAr() {
        return window.store?.state?.lang === 'ar';
    }

    t(en, ar) {
        return this.isAr ? ar : en;
    }

    getResumeData() {
        const s = window.store?.state?.resume || {};
        return {
            jobTitle: s.jobTitle || '',
            summary: s.summary || '',
            skills: Array.isArray(s.skills) ? s.skills.join(', ') : (s.skills || ''),
            experience: (s.experience || []).map(e => `${e.role} at ${e.company}: ${e.desc}`).join('\n'),
            education: (s.education || []).map(e => `${e.degree} - ${e.school}`).join('\n'),
            experienceCount: (s.experience || []).length,
            educationCount: (s.education || []).length,
            skillsCount: Array.isArray(s.skills) ? s.skills.length : 0
        };
    }

    async callAPI(action, extraData = {}) {
        const resume = this.getResumeData();
        const response = await fetch('/api/ai-coach', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action,
                data: { ...resume, ...extraData },
                language: window.store?.state?.lang || 'en'
            })
        });
        if (!response.ok) {
            const err = await response.json().catch(() => ({}));
            throw new Error(err.error || 'Request failed');
        }
        return response.json();
    }

    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }

    open() {
        this.isOpen = true;
        let panel = document.getElementById('ai-coach-panel');
        let overlay = document.getElementById('ai-coach-overlay');
        if (!panel) {
            this.createPanel();
            panel = document.getElementById('ai-coach-panel');
            overlay = document.getElementById('ai-coach-overlay');
        }
        panel.classList.add('open');
        if (overlay) overlay.classList.add('active');
        this.renderMenu();
    }

    close() {
        this.isOpen = false;
        const panel = document.getElementById('ai-coach-panel');
        const overlay = document.getElementById('ai-coach-overlay');
        if (panel) panel.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
    }

    createPanel() {
        const html = `
            <div id="ai-coach-overlay" class="ai-coach-overlay" onclick="window.aiCoach.close()"></div>
            <div id="ai-coach-panel" class="ai-coach-panel">
                <div class="ai-coach-header">
                    <div class="ai-coach-title">
                        <i data-lucide="bot"></i>
                        <span>${this.t('AI Career Coach', 'المساعد الذكي')}</span>
                    </div>
                    <button class="ai-coach-close" onclick="window.aiCoach.close()" aria-label="Close AI Coach">
                        <i data-lucide="x"></i>
                    </button>
                </div>
                <div class="ai-coach-body" id="ai-coach-body"></div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', html);
        if (window.lucide) window.lucide.createIcons();
    }

    renderMenu() {
        const body = document.getElementById('ai-coach-body');
        if (!body) return;

        const tools = [
            { id: 'generateBullets', icon: 'list', title: this.t('Generate Job Bullet Points', 'توليد نقاط المهام الوظيفية'), desc: this.t('AI writes professional responsibilities from your job title', 'الذكاء الاصطناعي يكتب مهام احترافية من المسمى الوظيفي') },
            { id: 'generateSummary', icon: 'file-text', title: this.t('Write Professional Summary', 'كتابة ملخص مهني'), desc: this.t('Generate a compelling summary from your data', 'توليد ملخص جذاب من بياناتك') },
            { id: 'resumeScore', icon: 'bar-chart-2', title: this.t('Resume Score', 'تقييم السيرة الذاتية'), desc: this.t('Get a score with tips to improve', 'احصل على درجة مع نصائح للتحسين') },
            { id: 'atsAnalysis', icon: 'search', title: this.t('ATS Analysis', 'تحليل ATS'), desc: this.t('Compare your CV against a job description', 'قارن سيرتك مع وصف الوظيفة') },
            { id: 'suggestSkills', icon: 'lightbulb', title: this.t('Suggest Skills', 'اقتراح مهارات'), desc: this.t('Get skill recommendations for your role', 'احصل على توصيات مهارات لوظيفتك') },
            { id: 'translate', icon: 'languages', title: this.t('Professional Translation', 'ترجمة احترافية'), desc: this.t('Translate your CV (AR↔EN)', 'ترجم سيرتك الذاتية (عربي↔إنجليزي)') },
            { id: 'changeTone', icon: 'palette', title: this.t('Change Tone', 'تغيير النبرة'), desc: this.t('Creative, formal, or technical tone', 'إبداعية، رسمية، أو تقنية') },
            { id: 'coverLetter', icon: 'mail', title: this.t('Generate Cover Letter', 'توليد رسالة تغطية'), desc: this.t('Create a personalized cover letter', 'أنشئ رسالة تغطية مخصصة') },
            { id: 'optimizeLayout', icon: 'layout', title: this.t('Layout Optimizer', 'تحسين التنسيق'), desc: this.t('Fit your CV in one page', 'اجعل سيرتك تناسب صفحة واحدة') }
        ];

        body.innerHTML = `
            <div class="ai-coach-menu">
                ${tools.map(t => `
                    <button class="ai-coach-tool" onclick="window.aiCoach.runTool('${t.id}')">
                        <div class="ai-coach-tool-icon"><i data-lucide="${t.icon}"></i></div>
                        <div class="ai-coach-tool-info">
                            <strong>${t.title}</strong>
                            <span>${t.desc}</span>
                        </div>
                        <i data-lucide="chevron-right" class="ai-coach-tool-arrow"></i>
                    </button>
                `).join('')}
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    async runTool(toolId) {
        const body = document.getElementById('ai-coach-body');
        if (!body) return;

        if (toolId === 'atsAnalysis') { this.showATSForm(); return; }
        if (toolId === 'translate') { this.showTranslateForm(); return; }
        if (toolId === 'changeTone') { this.showToneForm(); return; }
        if (toolId === 'coverLetter') { this.showCoverLetterForm(); return; }
        if (toolId === 'generateBullets') { this.showBulletsForm(); return; }
        if (toolId === 'generateSummary') { this.showSummaryForm(); return; }
        if (toolId === 'suggestSkills') { this.showSkillsForm(); return; }

        this.showLoading();

        try {
            const { result } = await this.callAPI(toolId);
            this.showResult(toolId, result);
        } catch (err) {
            this.showError(err.message);
        }
    }

    showLoading() {
        const body = document.getElementById('ai-coach-body');
        body.innerHTML = `
            <div class="ai-coach-loading">
                <div class="ai-spinner"></div>
                <p>${this.t('AI is thinking...', 'الذكاء الاصطناعي يفكر...')}</p>
            </div>
        `;
    }

    showError(msg) {
        const body = document.getElementById('ai-coach-body');
        body.innerHTML = `
            <div class="ai-coach-result">
                <div class="ai-error"><i data-lucide="alert-circle"></i><span>${msg || this.t('An error occurred', 'حدث خطأ')}</span></div>
                <button class="btn btn-outline" style="width:100%;margin-top:1rem;" onclick="window.aiCoach.renderMenu()">
                    <i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}
                </button>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    showResult(toolId, result) {
        const body = document.getElementById('ai-coach-body');

        if (toolId === 'resumeScore' && typeof result === 'object') {
            this.renderScoreResult(result);
            return;
        }
        if (toolId === 'atsAnalysis' && typeof result === 'object') {
            this.renderATSResult(result);
            return;
        }
        if (toolId === 'suggestSkills' && typeof result === 'object') {
            this.renderSkillsResult(result);
            return;
        }
        if (toolId === 'optimizeLayout' && typeof result === 'object') {
            this.renderLayoutResult(result);
            return;
        }

        const text = typeof result === 'string' ? result : JSON.stringify(result, null, 2);

        body.innerHTML = `
            <div class="ai-coach-result">
                <div class="ai-coach-result-text">${this.formatText(text)}</div>
                <div class="ai-coach-actions">
                    <button class="btn btn-outline" onclick="window.aiCoach.renderMenu()"><i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}</button>
                    <button class="btn btn-primary" onclick="window.aiCoach.copyResult()"><i data-lucide="copy"></i> ${this.t('Copy', 'نسخ')}</button>
                    ${toolId === 'generateSummary' ? `<button class="btn btn-primary" onclick="window.aiCoach.applySummary()"><i data-lucide="check"></i> ${this.t('Apply', 'تطبيق')}</button>` : ''}
                </div>
            </div>
        `;
        this._lastResult = text;
        if (window.lucide) window.lucide.createIcons();
    }

    renderScoreResult(data) {
        const body = document.getElementById('ai-coach-body');
        const score = data.score || 0;
        const color = score >= 80 ? '#22c55e' : score >= 60 ? '#f59e0b' : '#ef4444';
        const bd = data.breakdown || {};
        const tips = data.tips || [];

        body.innerHTML = `
            <div class="ai-coach-result">
                <div class="score-circle" style="--score-color: ${color}">
                    <svg viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="54" fill="none" stroke="var(--border)" stroke-width="8"/>
                        <circle cx="60" cy="60" r="54" fill="none" stroke="${color}" stroke-width="8" stroke-dasharray="${(score / 100) * 339} 339" stroke-linecap="round" transform="rotate(-90 60 60)"/>
                    </svg>
                    <div class="score-number">${score}<small>/100</small></div>
                </div>
                ${Object.keys(bd).length ? `
                <div class="score-breakdown">
                    ${Object.entries(bd).map(([k, v]) => `
                        <div class="score-bar-item">
                            <span>${this.t(k.charAt(0).toUpperCase() + k.slice(1), k)}</span>
                            <div class="score-bar"><div class="score-bar-fill" style="width:${v}%;background:${v >= 80 ? '#22c55e' : v >= 60 ? '#f59e0b' : '#ef4444'}"></div></div>
                            <span>${v}%</span>
                        </div>
                    `).join('')}
                </div>` : ''}
                ${tips.length ? `
                <div class="ai-coach-tips">
                    <h4><i data-lucide="lightbulb"></i> ${this.t('Tips to Improve', 'نصائح للتحسين')}</h4>
                    <ul>${tips.map(t => `<li>${t}</li>`).join('')}</ul>
                </div>` : ''}
                <button class="btn btn-outline" style="width:100%;margin-top:1rem;" onclick="window.aiCoach.renderMenu()">
                    <i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}
                </button>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    renderATSResult(data) {
        const body = document.getElementById('ai-coach-body');
        const score = data.score || 0;
        const color = score >= 80 ? '#22c55e' : score >= 60 ? '#f59e0b' : '#ef4444';

        body.innerHTML = `
            <div class="ai-coach-result">
                <div class="score-circle" style="--score-color: ${color}">
                    <svg viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="54" fill="none" stroke="var(--border)" stroke-width="8"/>
                        <circle cx="60" cy="60" r="54" fill="none" stroke="${color}" stroke-width="8" stroke-dasharray="${(score / 100) * 339} 339" stroke-linecap="round" transform="rotate(-90 60 60)"/>
                    </svg>
                    <div class="score-number">${score}<small>/100</small></div>
                </div>
                ${(data.missingKeywords || []).length ? `
                <div class="ai-coach-section">
                    <h4><i data-lucide="alert-triangle" style="color:#f59e0b"></i> ${this.t('Missing Keywords', 'كلمات مفتاحية مفقودة')}</h4>
                    <div class="keyword-tags">${data.missingKeywords.map(k => `<span class="keyword-tag missing">${k}</span>`).join('')}</div>
                </div>` : ''}
                ${(data.strengths || []).length ? `
                <div class="ai-coach-section">
                    <h4><i data-lucide="check-circle" style="color:#22c55e"></i> ${this.t('Strengths', 'نقاط القوة')}</h4>
                    <ul>${data.strengths.map(s => `<li>${s}</li>`).join('')}</ul>
                </div>` : ''}
                ${(data.suggestions || []).length ? `
                <div class="ai-coach-tips">
                    <h4><i data-lucide="lightbulb"></i> ${this.t('Suggestions', 'اقتراحات')}</h4>
                    <ul>${data.suggestions.map(s => `<li>${s}</li>`).join('')}</ul>
                </div>` : ''}
                <button class="btn btn-outline" style="width:100%;margin-top:1rem;" onclick="window.aiCoach.renderMenu()">
                    <i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}
                </button>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    renderSkillsResult(data) {
        const body = document.getElementById('ai-coach-body');
        const hard = data.hardSkills || [];
        const soft = data.softSkills || [];

        body.innerHTML = `
            <div class="ai-coach-result">
                ${hard.length ? `
                <div class="ai-coach-section">
                    <h4><i data-lucide="cpu"></i> ${this.t('Technical Skills (Hard)', 'مهارات تقنية')}</h4>
                    <div class="keyword-tags">${hard.map(s => `<span class="keyword-tag hard" onclick="window.aiCoach.addSkill('${s.replace(/'/g, "\\'")}')">${s} <i data-lucide="plus" style="width:12px;height:12px"></i></span>`).join('')}</div>
                </div>` : ''}
                ${soft.length ? `
                <div class="ai-coach-section">
                    <h4><i data-lucide="heart"></i> ${this.t('Soft Skills', 'مهارات شخصية')}</h4>
                    <div class="keyword-tags">${soft.map(s => `<span class="keyword-tag soft" onclick="window.aiCoach.addSkill('${s.replace(/'/g, "\\'")}')">${s} <i data-lucide="plus" style="width:12px;height:12px"></i></span>`).join('')}</div>
                </div>` : ''}
                <p class="ai-coach-hint">${this.t('Click a skill to add it to your CV', 'اضغط على مهارة لإضافتها لسيرتك')}</p>
                <button class="btn btn-outline" style="width:100%;margin-top:1rem;" onclick="window.aiCoach.renderMenu()">
                    <i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}
                </button>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    renderLayoutResult(data) {
        const body = document.getElementById('ai-coach-body');
        body.innerHTML = `
            <div class="ai-coach-result">
                <div class="layout-status ${data.tooLong ? 'warning' : 'ok'}">
                    <i data-lucide="${data.tooLong ? 'alert-triangle' : 'check-circle'}"></i>
                    <span>${data.tooLong ? this.t('Your CV may be too long for one page', 'سيرتك قد تكون طويلة لصفحة واحدة') : this.t('Your CV fits well in one page', 'سيرتك تناسب صفحة واحدة')}</span>
                </div>
                ${(data.suggestions || []).length ? `
                <div class="ai-coach-tips">
                    <h4><i data-lucide="lightbulb"></i> ${this.t('Suggestions', 'اقتراحات')}</h4>
                    <ul>${data.suggestions.map(s => `<li>${s}</li>`).join('')}</ul>
                </div>` : ''}
                ${(data.sectionsToTrim || []).length ? `
                <div class="ai-coach-section">
                    <h4>${this.t('Sections to Optimize', 'أقسام تحتاج تحسين')}</h4>
                    ${data.sectionsToTrim.map(s => `
                        <div class="trim-item">
                            <strong>${s.section}</strong>
                            <span>${s.suggestedAction}</span>
                        </div>
                    `).join('')}
                </div>` : ''}
                <button class="btn btn-outline" style="width:100%;margin-top:1rem;" onclick="window.aiCoach.renderMenu()">
                    <i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}
                </button>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    showATSForm() {
        const body = document.getElementById('ai-coach-body');
        body.innerHTML = `
            <div class="ai-coach-form">
                <h4>${this.t('Paste the Job Description', 'الصق وصف الوظيفة')}</h4>
                <p class="ai-coach-hint">${this.t('We\'ll compare your CV against this job posting', 'سنقارن سيرتك الذاتية مع هذا الإعلان الوظيفي')}</p>
                <textarea id="ats-job-desc" class="form-input" rows="8" placeholder="${this.t('Paste job description here...', 'الصق وصف الوظيفة هنا...')}"></textarea>
                <div class="ai-coach-actions">
                    <button class="btn btn-outline" onclick="window.aiCoach.renderMenu()"><i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}</button>
                    <button class="btn btn-primary" onclick="window.aiCoach.submitATS()"><i data-lucide="search"></i> ${this.t('Analyze', 'تحليل')}</button>
                </div>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    async submitATS() {
        const desc = document.getElementById('ats-job-desc')?.value;
        if (!desc || desc.trim().length < 20) {
            window.app?.showToast(this.t('Please paste a job description', 'الرجاء لصق وصف الوظيفة'), 'error');
            return;
        }
        this.showLoading();
        try {
            const { result } = await this.callAPI('atsAnalysis', { jobDescription: desc });
            this.renderATSResult(typeof result === 'object' ? result : {});
        } catch (err) { this.showError(err.message); }
    }

    showTranslateForm() {
        const body = document.getElementById('ai-coach-body');
        body.innerHTML = `
            <div class="ai-coach-form">
                <h4>${this.t('Professional Translation', 'ترجمة احترافية')}</h4>
                <div class="tone-options">
                    <button class="tone-btn active" data-dir="ar-to-en" onclick="window.aiCoach.selectDir(this)">العربية → English</button>
                    <button class="tone-btn" data-dir="en-to-ar" onclick="window.aiCoach.selectDir(this)">English → العربية</button>
                </div>
                <textarea id="translate-text" class="form-input" rows="6" placeholder="${this.t('Paste text to translate...', 'الصق النص للترجمة...')}"></textarea>
                <div class="ai-coach-actions">
                    <button class="btn btn-outline" onclick="window.aiCoach.renderMenu()"><i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}</button>
                    <button class="btn btn-primary" onclick="window.aiCoach.submitTranslate()"><i data-lucide="languages"></i> ${this.t('Translate', 'ترجم')}</button>
                </div>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    selectDir(btn) {
        btn.parentElement.querySelectorAll('.tone-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }

    async submitTranslate() {
        const text = document.getElementById('translate-text')?.value;
        const direction = document.querySelector('.tone-btn.active')?.dataset.dir || 'ar-to-en';
        if (!text || text.trim().length < 5) { window.app?.showToast(this.t('Enter text to translate', 'أدخل نصاً للترجمة'), 'error'); return; }
        this.showLoading();
        try {
            const { result } = await this.callAPI('translate', { text, direction });
            this.showResult('translate', result);
        } catch (err) { this.showError(err.message); }
    }

    showToneForm() {
        const body = document.getElementById('ai-coach-body');
        body.innerHTML = `
            <div class="ai-coach-form">
                <h4>${this.t('Change Resume Tone', 'تغيير نبرة السيرة الذاتية')}</h4>
                <div class="tone-options">
                    <button class="tone-btn active" data-tone="creative" onclick="window.aiCoach.selectDir(this)"><i data-lucide="sparkles"></i> ${this.t('Creative', 'إبداعية')}</button>
                    <button class="tone-btn" data-tone="formal" onclick="window.aiCoach.selectDir(this)"><i data-lucide="briefcase"></i> ${this.t('Formal', 'رسمية')}</button>
                    <button class="tone-btn" data-tone="technical" onclick="window.aiCoach.selectDir(this)"><i data-lucide="code"></i> ${this.t('Technical', 'تقنية')}</button>
                </div>
                <textarea id="tone-text" class="form-input" rows="6" placeholder="${this.t('Paste text to restyle...', 'الصق النص لتغيير نبرته...')}"></textarea>
                <div class="ai-coach-actions">
                    <button class="btn btn-outline" onclick="window.aiCoach.renderMenu()"><i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}</button>
                    <button class="btn btn-primary" onclick="window.aiCoach.submitTone()"><i data-lucide="palette"></i> ${this.t('Restyle', 'تغيير')}</button>
                </div>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    async submitTone() {
        const text = document.getElementById('tone-text')?.value;
        const tone = document.querySelector('.tone-btn.active')?.dataset.tone || 'formal';
        if (!text || text.trim().length < 10) { window.app?.showToast(this.t('Enter text', 'أدخل نصاً'), 'error'); return; }
        this.showLoading();
        try {
            const { result } = await this.callAPI('changeTone', { text, tone });
            this.showResult('changeTone', result);
        } catch (err) { this.showError(err.message); }
    }

    showCoverLetterForm() {
        const body = document.getElementById('ai-coach-body');
        const resume = this.getResumeData();
        body.innerHTML = `
            <div class="ai-coach-form">
                <h4>${this.t('Generate Cover Letter', 'توليد رسالة تغطية')}</h4>
                <div class="form-group">
                    <label class="form-label">${this.t('Company Name', 'اسم الشركة')}</label>
                    <input type="text" id="cl-company" class="form-input" placeholder="${this.t('e.g. Google', 'مثال: جوجل')}" />
                </div>
                <div class="form-group">
                    <label class="form-label">${this.t('Job Description (optional)', 'وصف الوظيفة (اختياري)')}</label>
                    <textarea id="cl-job-desc" class="form-input" rows="4" placeholder="${this.t('Paste job description...', 'الصق وصف الوظيفة...')}"></textarea>
                </div>
                <div class="ai-coach-actions">
                    <button class="btn btn-outline" onclick="window.aiCoach.renderMenu()"><i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}</button>
                    <button class="btn btn-primary" onclick="window.aiCoach.submitCoverLetter()"><i data-lucide="mail"></i> ${this.t('Generate', 'توليد')}</button>
                </div>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    async submitCoverLetter() {
        const company = document.getElementById('cl-company')?.value || '';
        const jobDescription = document.getElementById('cl-job-desc')?.value || '';
        this.showLoading();
        try {
            const { result } = await this.callAPI('coverLetter', { company, jobDescription });
            this.showResult('coverLetter', result);
        } catch (err) { this.showError(err.message); }
    }

    showBulletsForm() {
        const body = document.getElementById('ai-coach-body');
        const resume = this.getResumeData();
        body.innerHTML = `
            <div class="ai-coach-form">
                <h4>${this.t('Generate Job Bullet Points', 'توليد نقاط المهام')}</h4>
                <div class="form-group">
                    <label class="form-label">${this.t('Job Title', 'المسمى الوظيفي')}</label>
                    <input type="text" id="bp-title" class="form-input" value="${resume.jobTitle}" placeholder="${this.t('e.g. Software Engineer', 'مثال: مهندس برمجيات')}" />
                </div>
                <div class="form-group">
                    <label class="form-label">${this.t('Company (optional)', 'الشركة (اختياري)')}</label>
                    <input type="text" id="bp-company" class="form-input" placeholder="${this.t('e.g. Google', 'مثال: جوجل')}" />
                </div>
                <div class="ai-coach-actions">
                    <button class="btn btn-outline" onclick="window.aiCoach.renderMenu()"><i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}</button>
                    <button class="btn btn-primary" onclick="window.aiCoach.submitBullets()"><i data-lucide="list"></i> ${this.t('Generate', 'توليد')}</button>
                </div>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    showSummaryForm() {
        const body = document.getElementById('ai-coach-body');
        const resume = this.getResumeData();
        body.innerHTML = `
            <div class="ai-coach-form">
                <h4>${this.t('Write Professional Summary', 'كتابة ملخص مهني')}</h4>
                <p class="ai-coach-hint">${this.t('Enter your job title to generate a tailored summary', 'أدخل المسمى الوظيفي لتوليد ملخص مناسب')}</p>
                <div class="form-group">
                    <label class="form-label">${this.t('Job Title', 'المسمى الوظيفي')}</label>
                    <input type="text" id="sum-title" class="form-input" value="${resume.jobTitle}" placeholder="${this.t('e.g. Senior Developer', 'مثال: مطور أول')}" />
                </div>
                <div class="form-group">
                    <label class="form-label">${this.t('Years of Experience (optional)', 'سنوات الخبرة (اختياري)')}</label>
                    <input type="number" id="sum-years" class="form-input" placeholder="${this.t('e.g. 5', 'مثال: 5')}" />
                </div>
                <div class="ai-coach-actions">
                    <button class="btn btn-outline" onclick="window.aiCoach.renderMenu()"><i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}</button>
                    <button class="btn btn-primary" onclick="window.aiCoach.submitSummary()"><i data-lucide="file-text"></i> ${this.t('Generate', 'توليد')}</button>
                </div>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    async submitSummary() {
        const jobTitle = document.getElementById('sum-title')?.value;
        const years = document.getElementById('sum-years')?.value || '';
        if (!jobTitle) { window.app?.showToast(this.t('Enter a job title', 'أدخل المسمى الوظيفي'), 'error'); return; }
        this.showLoading();
        try {
            const { result } = await this.callAPI('generateSummary', { jobTitle, years });
            this.showResult('generateSummary', result);
        } catch (err) { this.showError(err.message); }
    }

    showSkillsForm() {
        const body = document.getElementById('ai-coach-body');
        const resume = this.getResumeData();
        body.innerHTML = `
            <div class="ai-coach-form">
                <h4>${this.t('Suggest Skills', 'اقتراح مهارات')}</h4>
                <p class="ai-coach-hint">${this.t('Enter your job title to get relevant skill recommendations', 'أدخل المسمى الوظيفي للحصول على توصيات مهارات مناسبة')}</p>
                <div class="form-group">
                    <label class="form-label">${this.t('Job Title', 'المسمى الوظيفي')}</label>
                    <input type="text" id="sk-title" class="form-input" value="${resume.jobTitle}" placeholder="${this.t('e.g. UX Designer', 'مثال: مصمم تجربة المستخدم')}" />
                </div>
                <div class="ai-coach-actions">
                    <button class="btn btn-outline" onclick="window.aiCoach.renderMenu()"><i data-lucide="arrow-left"></i> ${this.t('Back', 'رجوع')}</button>
                    <button class="btn btn-primary" onclick="window.aiCoach.submitSkills()"><i data-lucide="lightbulb"></i> ${this.t('Get Suggestions', 'احصل على اقتراحات')}</button>
                </div>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    async submitSkills() {
        const jobTitle = document.getElementById('sk-title')?.value;
        if (!jobTitle) { window.app?.showToast(this.t('Enter a job title', 'أدخل المسمى الوظيفي'), 'error'); return; }
        this.showLoading();
        try {
            const { result } = await this.callAPI('suggestSkills', { jobTitle });
            this.renderSkillsResult(typeof result === 'object' ? result : {});
        } catch (err) { this.showError(err.message); }
    }

    async submitBullets() {
        const jobTitle = document.getElementById('bp-title')?.value;
        const company = document.getElementById('bp-company')?.value || '';
        if (!jobTitle) { window.app?.showToast(this.t('Enter a job title', 'أدخل المسمى الوظيفي'), 'error'); return; }
        this.showLoading();
        try {
            const { result } = await this.callAPI('generateBullets', { jobTitle, company });
            this.showResult('generateBullets', result);
        } catch (err) { this.showError(err.message); }
    }

    addSkill(skill) {
        const current = window.store?.state?.resume?.skills || [];
        if (!current.includes(skill)) {
            window.store.updateResume('skills', [...current, skill]);
            window.app?.showToast(`${this.t('Added', 'تمت إضافة')}: ${skill}`, 'success');
        }
    }

    applySummary() {
        if (this._lastResult) {
            window.store?.updateResume('summary', this._lastResult);
            window.app?.showToast(this.t('Summary applied!', 'تم تطبيق الملخص!'), 'success');
            window.app?.builder?.renderForms();
        }
    }

    copyResult() {
        if (this._lastResult) {
            navigator.clipboard?.writeText(this._lastResult).then(() => {
                window.app?.showToast(this.t('Copied!', 'تم النسخ!'), 'success');
            });
        }
    }

    formatText(text) {
        return text.replace(/\n/g, '<br>').replace(/•/g, '<br>•');
    }
}

window.aiCoach = new AICoach();
