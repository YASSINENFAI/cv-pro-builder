/**
 * Builder Controller
 * Manages the multi-step form and UI interactions.
 */
class Builder {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 4;
        this.steps = {
            1: 'renderPersonal',
            2: 'renderExperience',
            3: 'renderEducation',
            4: 'renderSkills'
        };
    }

    init() {
        this.renderForms();
        this.updateStepIndicator();

        // Subscribe to store to refresh preview, but we handle form UI locally
        // to avoid losing focus/input state on every keystroke if we re-rendered forms.
        // Forms are reactive via oninput attributes updating the store.
        window.store.subscribe((state) => {
            if (window.app && window.app.renderPreview) {
                window.app.renderPreview(state);
            }
            this.updateHeader(state);
        });
    }

    updateHeader(state) {
        const titleInput = document.getElementById('cv-title-input');
        if (titleInput && state.title && document.activeElement !== titleInput) {
            titleInput.value = state.title;
        }
    }

    nextStep() {
        if (this.currentStep < this.totalSteps) {
            this.currentStep++;
            this.renderForms();
            this.updateStepIndicator();
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.renderForms();
            this.updateStepIndicator();
        }
    }

    updateStepIndicator() {
        const currentEl = document.getElementById('current-step');
        if (currentEl) currentEl.textContent = this.currentStep;

        // Update progress bar
        const progressFill = document.getElementById('progress-fill');
        if (progressFill) {
            const progress = (this.currentStep / this.totalSteps) * 100;
            progressFill.style.width = `${progress}%`;
        }

        // Disable/Enable buttons
        document.getElementById('prev-step').disabled = this.currentStep === 1;

        const nextBtn = document.getElementById('next-step');
        if (this.currentStep === this.totalSteps) {
            nextBtn.innerHTML = window.i18n.t('builder.finish') || 'Finish';
            nextBtn.onclick = () => window.app.router.navigate('home'); // Or scroll to download
        } else {
            nextBtn.innerHTML = window.i18n.t('builder.next');
            nextBtn.onclick = () => this.nextStep();
        }
    }

    renderForms() {
        const container = document.getElementById('editor-forms');
        if (!container) return;

        // Clear container
        container.innerHTML = '';

        // Call the specific render method for the current step
        const renderMethod = this.steps[this.currentStep];
        if (this[renderMethod]) {
            container.innerHTML = this[renderMethod]();
            this.attachDynamicListeners(); // For things like "Add Job" buttons

            // Re-initialize icons in the dynamic content
            if (window.lucide) {
                window.lucide.createIcons();
            }
        }
    }

    // --- Step Renderers ---

    renderPersonal() {
        const s = window.store.state.resume;
        const t = (k) => window.i18n.t(k);

        // Helper function to create a label with help tooltip
        const labelWithHelp = (labelKey, tipKey) => `
            <div class="form-label-wrapper">
                <label class="form-label">${t(labelKey)}</label>
                <span class="help-icon">
                    <i data-lucide="help-circle"></i>
                    <span class="tooltip">${t(tipKey)}</span>
                </span>
            </div>
        `;

        return `
            <div class="form-section animate-fade-in">
                <h3 class="form-section-title">${t('steps.personal')}</h3>
                
                <div class="form-row">
                    <div class="form-group">
                        ${labelWithHelp('form.fullName', 'tips.fullName')}
                        <input type="text" class="form-input" value="${s.fullName}" maxlength="50" oninput="window.store.updateResume('fullName', this.value)">
                    </div>
                     <div class="form-group">
                        ${labelWithHelp('form.jobTitle', 'tips.jobTitle')}
                        <div class="input-with-ai">
                            <input type="text" class="form-input" id="field-jobTitle" data-ai-field="jobTitle" data-ai-section="jobTitle" 
                                value="${s.jobTitle}" maxlength="50"
                                oninput="window.store.updateResume('jobTitle', this.value); window.aiAssistant?.updateButtonState('jobTitle', this.value)">
                            <button class="ai-assist-btn" id="ai-btn-jobTitle" disabled
                                onclick="window.aiAssistant?.requestSuggestion('jobTitle', 'jobTitle')"
                                title="${t('form.generateAI')}">
                                <i data-lucide="sparkles"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        ${labelWithHelp('form.email', 'tips.email')}
                        <input type="email" class="form-input" value="${s.email}" maxlength="100" oninput="window.store.updateResume('email', this.value)">
                    </div>
                    <div class="form-group">
                        ${labelWithHelp('form.phone', 'tips.phone')}
                        <input type="tel" class="form-input" value="${s.phone}" maxlength="20" oninput="window.store.updateResume('phone', this.value)">
                    </div>
                </div>

                <div class="form-group">
                    ${labelWithHelp('form.photo', 'tips.photo')}
                    <div class="file-upload-wrapper">
                         <input type="file" id="photo-upload" class="hidden" accept="image/*" onchange="window.app.builder.handlePhotoUpload(this)">
                         <label for="photo-upload" class="btn btn-outline" style="width: 100%; justify-content: center;">
                            <i data-lucide="upload"></i> ${t('form.photo')}
                         </label>
                    </div>
                    ${s.photo ? `<div class="photo-success"><i data-lucide="check"></i> ${t('form.photoUploaded')}</div>` : ''}
                </div>

                <div class="form-group">
                    ${labelWithHelp('form.summary', 'tips.summary')}
                    <div class="textarea-wrapper">
                        <textarea class="form-input" id="field-summary" data-ai-field="summary" data-ai-section="summary" 
                            rows="5" maxlength="500"
                            oninput="window.store.updateResume('summary', this.value); window.aiAssistant?.updateButtonState('summary', this.value)">${s.summary}</textarea>
                        <button class="ai-btn" id="ai-btn-summary" 
                            onclick="window.aiAssistant?.requestSuggestion('summary', 'summary')" 
                            title="${t('form.generateAI')}">
                            <i data-lucide="sparkles"></i> AI
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    renderExperience() {
        const s = window.store.state.resume;
        const t = (k) => window.i18n.t(k);

        // Helper to generate a singe job item form
        const renderItem = (job, index) => `
            <div class="repeater-item">
                <div class="repeater-header">
                    <span>${job.role || t('resume.mock.role')}</span>
                    <button class="btn-icon" onclick="window.app.builder.removeItem('experience', ${index})"><i data-lucide="trash-2"></i></button>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <input type="text" class="form-input" placeholder="${t('resume.mock.role')}" value="${job.role}" oninput="window.app.builder.updateItem('experience', ${index}, 'role', this.value)">
                    </div>
                    <div class="form-group">
                        <input type="text" class="form-input" placeholder="${t('resume.mock.company')}" value="${job.company}" oninput="window.app.builder.updateItem('experience', ${index}, 'company', this.value)">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <input type="text" class="form-input" placeholder="2020 - Present" value="${job.date}" oninput="window.app.builder.updateItem('experience', ${index}, 'date', this.value)">
                    </div>
                </div>
                <div class="form-group">
                    <div class="textarea-wrapper">
                        <textarea class="form-input" rows="3" 
                            id="field-exp-desc-${index}" 
                            data-ai-field="exp-desc-${index}" 
                            data-ai-section="experience"
                            placeholder="${t('resume.mock.desc')}" 
                            oninput="window.app.builder.updateItem('experience', ${index}, 'desc', this.value); window.aiAssistant?.updateButtonState('exp-desc-${index}', this.value)">${job.desc}</textarea>
                        <button class="ai-btn" id="ai-btn-exp-desc-${index}"
                            onclick="window.aiAssistant?.requestSuggestion('exp-desc-${index}', 'experience')" 
                            title="${t('form.generateAI')}">
                            <i data-lucide="sparkles"></i> AI
                        </button>
                    </div>
                </div>
            </div>
        `;

        return `
             <div class="form-section animate-fade-in">
                <div class="form-label-wrapper">
                    <h3 class="form-section-title" style="margin-bottom: 0;">${t('steps.experience')}</h3>
                    <span class="help-icon">
                        <i data-lucide="help-circle"></i>
                        <span class="tooltip">${t('tips.experience')}</span>
                    </span>
                </div>
                <div id="experience-list">
                    ${s.experience.map((job, i) => renderItem(job, i)).join('')}
                </div>
                <button class="btn btn-outline btn-full" onclick="window.app.builder.addItem('experience')">
                    <i data-lucide="plus"></i> ${t('form.addExperience')}
                </button>
            </div>
        `;
    }

    renderEducation() {
        const s = window.store.state.resume;
        const t = (k) => window.i18n.t(k);

        const renderItem = (edu, index) => `
            <div class="repeater-item">
                <div class="repeater-header">
                     <span>${edu.school || t('form.school')}</span>
                    <button class="btn-icon" onclick="window.app.builder.removeItem('education', ${index})"><i data-lucide="trash-2"></i></button>
                </div>
                <div class="form-group">
                    <input type="text" class="form-input" placeholder="${t('form.school')}" value="${edu.school}" oninput="window.app.builder.updateItem('education', ${index}, 'school', this.value)">
                </div>
                <div class="form-group">
                    <input type="text" class="form-input" placeholder="${t('form.degree')}" value="${edu.degree}" oninput="window.app.builder.updateItem('education', ${index}, 'degree', this.value)">
                </div>
                <div class="form-group">
                    <input type="text" class="form-input" placeholder="${t('form.date')}" value="${edu.date}" oninput="window.app.builder.updateItem('education', ${index}, 'date', this.value)">
                </div>
            </div>
        `;

        return `
             <div class="form-section animate-fade-in">
                <div class="form-label-wrapper">
                    <h3 class="form-section-title" style="margin-bottom: 0;">${t('steps.education')}</h3>
                    <span class="help-icon">
                        <i data-lucide="help-circle"></i>
                        <span class="tooltip">${t('tips.education')}</span>
                    </span>
                </div>
                <div id="education-list">
                    ${s.education.map((edu, i) => renderItem(edu, i)).join('')}
                </div>
                <button class="btn btn-outline btn-full" onclick="window.app.builder.addItem('education')">
                    <i data-lucide="plus"></i> ${t('form.addEducation')}
                </button>
            </div>
        `;
    }

    renderSkills() {
        const s = window.store.state.resume;
        const t = (k) => window.i18n.t(k);

        return `
             <div class="form-section animate-fade-in">
                <div class="form-label-wrapper">
                    <h3 class="form-section-title" style="margin-bottom: 0;">${t('steps.skills')}</h3>
                    <span class="help-icon">
                        <i data-lucide="help-circle"></i>
                        <span class="tooltip">${t('tips.skills')}</span>
                    </span>
                </div>
                <div class="form-group">
                    <label class="form-label">${t('form.skillsLabel')}</label>
                    <div class="textarea-wrapper">
                        <textarea class="form-input" rows="4" maxlength="300"
                            id="field-skills" 
                            data-ai-field="skills" 
                            data-ai-section="skills"
                            placeholder="${t('form.skillsPlaceholder')}" 
                            oninput="window.store.updateResume('skills', this.value.split(',').map(s=>s.trim()).filter(Boolean)); window.aiAssistant?.updateButtonState('skills', this.value)">${s.skills.join(', ')}</textarea>
                        <button class="ai-btn" id="ai-btn-skills"
                            onclick="window.aiAssistant?.requestSuggestion('skills', 'skills')" 
                            title="${t('form.generateAI')}">
                            <i data-lucide="sparkles"></i> AI
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // --- Logic Helpers ---

    addItem(type) {
        const newItem = type === 'experience'
            ? { role: '', company: '', date: '', desc: '' }
            : { school: '', degree: '', date: '' };

        const list = window.store.state.resume[type] || [];
        window.store.updateResume(type, [...list, newItem]);
        this.renderForms(); // Re-render to show new item
    }

    removeItem(type, index) {
        const list = [...window.store.state.resume[type]];
        list.splice(index, 1);
        window.store.updateResume(type, list);
        this.renderForms();
    }

    updateItem(type, index, field, value) {
        const list = [...window.store.state.resume[type]];
        list[index] = { ...list[index], [field]: value };
        window.store.updateResume(type, list);
        // Note: We don't re-render here to keep focus, but store updates trigger preview
    }

    handlePhotoUpload(input) {
        if (input.files && input.files[0]) {
            const reader = new FileReader();
            reader.onload = (e) => {
                window.store.updateResume('photo', e.target.result);
                this.renderForms();
            };
            reader.readAsDataURL(input.files[0]);
        }
    }

    setTemplate(name) {
        window.store.setState({ template: name });
        this.updateTemplateUI(name);
    }

    updateTemplateUI(templateName) {
        document.querySelectorAll('.template-option').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.template === templateName);
        });
        const select = document.getElementById('template-select');
        if (select) select.value = templateName;
    }

    attachDynamicListeners() {
        // Re-init lucide icons for new elements
        if (window.lucide) window.lucide.createIcons();
    }
}

// Attach to window
window.Builder = Builder;
