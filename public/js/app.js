/**
 * Main Application Logic
 */

// Router is now in js/router.js
const router = window.router;

// Builder Logic is now in js/builder.js
// We instantiate it here
const builder = new window.Builder();

const pdf = {
    download() {
        const element = document.getElementById('resume-preview');
        const opt = {
            margin: 0,
            filename: 'my-cv.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    }
};

const app = {
    router,
    builder,
    pdf,

    init() {
        console.log("App Initializing...");

        // Initialize Store with CV Manager
        window.store.init();

        // Set initial language from store
        window.i18n.setLanguage(window.store.state.lang);

        // Initialize modules
        this.builder.init();

        // تحميل الثيم المحفوظ
        this.loadTheme();

        // Render dashboard if we're on that page
        if (window.location.hash === '#dashboard') {
            this.router.navigate('dashboard');
            this.renderDashboard();
        }

        // Handle Back/Forward browser
        window.onpopstate = () => {
            // handle routing
        };
    },

    toggleLanguage() {
        const newLang = window.store.state.lang === 'en' ? 'ar' : 'en';
        window.store.setState({ lang: newLang });
        window.i18n.setLanguage(newLang);

        // Re-render forms to show new language labels
        this.builder.renderForms();
        this.builder.updateStepIndicator();

        // Re-render dashboard if visible
        if (document.getElementById('dashboard-page').classList.contains('active')) {
            this.renderDashboard();
        }
    },

    // تبديل الوضع الليلي / النهاري
    toggleTheme() {
        const html = document.documentElement;
        const isDark = html.getAttribute('data-theme') === 'dark';

        if (isDark) {
            html.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            document.getElementById('theme-icon-moon').style.display = 'block';
            document.getElementById('theme-icon-sun').style.display = 'none';
        } else {
            html.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            document.getElementById('theme-icon-moon').style.display = 'none';
            document.getElementById('theme-icon-sun').style.display = 'block';
        }
    },

    // تحميل الثيم المحفوظ
    loadTheme() {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            document.getElementById('theme-icon-moon').style.display = 'none';
            document.getElementById('theme-icon-sun').style.display = 'block';
        }
        // Load color theme
        this.loadColorTheme();
    },

    // تغيير لوحة الألوان
    setColorTheme(theme) {
        const html = document.documentElement;

        // Remove all color themes
        html.removeAttribute('data-color-theme');

        // Set new theme if not default (blue)
        if (theme !== 'blue') {
            html.setAttribute('data-color-theme', theme);
        }

        // Save to localStorage
        localStorage.setItem('colorTheme', theme);

        // Update active state on dots
        document.querySelectorAll('.theme-dot').forEach(dot => {
            dot.classList.remove('active');
            if (dot.classList.contains(theme)) {
                dot.classList.add('active');
            }
        });
    },

    // تحميل لوحة الألوان المحفوظة
    loadColorTheme() {
        const saved = localStorage.getItem('colorTheme') || 'blue';
        this.setColorTheme(saved);
    },

    generateAI() {
        const summaries = [
            "Experienced professional with a proven track record of success in [Industry]. Skilled in [Skill 1], [Skill 2], and [Skill 3]. Committed to driving business growth and achieving organizational goals.",
            "محترف ذو خبرة و سجل حافل بالنجاح في [المجال]. ماهر في [المهارة 1] و [المهارة 2]. ملتزم بدفع نمو الأعمال وتحقيق الأهداف التنظيمية."
        ];
        const isAr = window.store.state.lang === 'ar';
        const text = isAr ? summaries[1] : summaries[0];
        window.store.updateResume('summary', text);
        this.builder.renderForms();
    },

    // Check if we need to polyfill renderPreview if builder doesn't have it
    // Actually the builder subscribes to store and calls renderPreview. 
    // We should move renderPreview INSIDE builder or keep it here?
    // The previous implementation had it in builder. Let's keep it in app 
    // or add it to builder.js?
    // builder.js calls window.app.renderPreview(state), so let's keep it here.

    renderPreview(state) {
        const preview = document.getElementById('resume-preview');
        const r = state.resume;
        const templateName = state.template || 'modern';

        if (window.templates && window.templates[templateName]) {
            preview.innerHTML = window.templates[templateName](r);
        } else {
            console.error("Template not found:", templateName);
        }
    },

    // === Dashboard Functions ===

    renderDashboard() {
        const container = document.getElementById('cv-grid');
        const cvs = window.cvManager.getAll();
        const t = window.i18n.t.bind(window.i18n);

        // Show/hide backup toolbar based on CV count
        const backupToolbar = document.getElementById('backup-toolbar');
        if (backupToolbar) {
            backupToolbar.style.display = cvs.length > 0 ? 'flex' : 'none';
        }

        if (cvs.length === 0) {
            container.innerHTML = `
                <div class="empty-state onboarding">
                    <div class="onboarding-illustration">
                        <svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="20" y="20" width="160" height="110" rx="8" fill="var(--primary-icon-bg)" stroke="var(--primary)" stroke-width="2"/>
                            <rect x="35" y="40" width="80" height="8" rx="2" fill="var(--primary)"/>
                            <rect x="35" y="55" width="130" height="6" rx="2" fill="var(--border)"/>
                            <rect x="35" y="68" width="100" height="6" rx="2" fill="var(--border)"/>
                            <rect x="35" y="81" width="120" height="6" rx="2" fill="var(--border)"/>
                            <circle cx="145" cy="100" r="20" fill="var(--primary)"/>
                            <path d="M138 100L143 105L152 96" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <h3>${t('dashboard.welcomeTitle') || 'Welcome to CV Pro!'}</h3>
                    <p>${t('dashboard.welcomeDesc') || 'Create your first professional resume in minutes. It\'s free!'}</p>
                    <div class="onboarding-features">
                        <div class="onboarding-feature">
                            <i data-lucide="zap"></i>
                            <span>${t('dashboard.onboardFast') || 'Fast & Easy'}</span>
                        </div>
                        <div class="onboarding-feature">
                            <i data-lucide="sparkles"></i>
                            <span>${t('dashboard.onboardAI') || 'AI-Powered'}</span>
                        </div>
                        <div class="onboarding-feature">
                            <i data-lucide="download"></i>
                            <span>${t('dashboard.onboardPDF') || 'Free PDF'}</span>
                        </div>
                    </div>
                    <button class="btn btn-primary btn-lg" onclick="app.createNewCV()">
                        <i data-lucide="plus"></i> ${t('dashboard.createNew')}
                    </button>
                </div>
            `;
            if (window.lucide) window.lucide.createIcons();
            return;
        }

        container.innerHTML = cvs.map(cv => {
            const date = new Date(cv.lastEdited).toLocaleDateString(window.store.state.lang === 'ar' ? 'ar-SA' : 'en-US');
            const templateLabel = t(`builder.templates.${cv.template}`);

            // Important: Flatten data for template preview
            const flatData = {
                ...cv.data.personalInfo,
                experience: cv.data.experience,
                education: cv.data.education,
                skills: cv.data.skills
            };

            return `
                <div class="cv-card" onclick="app.editCV('${cv.id}')">
                    <div class="cv-card-preview">
                        <div style="transform: scale(0.2); width: 500%; height: 500%; transform-origin: top left;">
                            ${window.templates[cv.template](flatData)}
                        </div>
                    </div>
                    <div class="cv-card-content">
                        <h3 class="cv-card-title">${cv.name}</h3>
                        <div class="cv-card-meta">
                            <span><i data-lucide="calendar" style="width: 14px; vertical-align: middle;"></i> ${date}</span>
                            <span class="cv-card-template">
                                <i data-lucide="layout-template" style="width: 12px;"></i>
                                ${templateLabel}
                            </span>
                        </div>
                        <div class="cv-card-actions" onclick="event.stopPropagation()">
                            <button class="btn btn-outline" onclick="app.editCV('${cv.id}')">
                                <i data-lucide="edit-3"></i> ${t('dashboard.edit')}
                            </button>
                            <button class="btn btn-outline" onclick="app.duplicateCV('${cv.id}')">
                                <i data-lucide="copy"></i> ${t('dashboard.duplicate')}
                            </button>
                            <button class="btn btn-outline" onclick="app.downloadCV('${cv.id}')" title="${t('dashboard.download')}">
                                <i data-lucide="file-text"></i>
                            </button>
                            <button class="btn btn-outline" onclick="app.exportCV('${cv.id}')" title="${t('dashboard.export')}">
                                <i data-lucide="save"></i>
                            </button>
                            <button class="btn btn-outline" onclick="app.deleteCV('${cv.id}')" style="color: #ef4444;">
                                <i data-lucide="trash-2"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        if (window.lucide) window.lucide.createIcons();
    },

    handleCreateButtonClick() {
        if (!window.authManager.user) {
            window.authManager.signInWithGoogle();
        } else {
            this.createNewCV();
        }
    },

    createNewCV() {
        window.store.createNew();
        this.router.navigate('builder');
        this.showToast(window.i18n.t('dashboard.createNew'), 'success');
    },

    editCV(cvId) {
        window.store.loadCV(cvId);
        this.router.navigate('builder');

        // Update template selector
        const selector = document.getElementById('template-select');
        if (selector) {
            selector.value = window.store.state.template;
        }
    },

    duplicateCV(cvId) {
        const duplicate = window.cvManager.duplicate(cvId);
        if (duplicate) {
            this.renderDashboard();
            this.showToast(`${duplicate.name} created!`, 'success');
        }
    },

    downloadCV(cvId) {
        // Load CV, render it, download, then restore current
        const currentId = window.store.state.currentCVId;
        const cv = window.cvManager.get(cvId);

        if (cv) {
            const preview = document.getElementById('resume-preview');
            const tempPreview = preview.cloneNode();

            // Flatten for template
            const flatData = {
                ...cv.data.personalInfo,
                experience: cv.data.experience,
                education: cv.data.education,
                skills: cv.data.skills
            };

            tempPreview.innerHTML = window.templates[cv.template](flatData);

            const opt = {
                margin: 0,
                filename: `${cv.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2 },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            html2pdf().set(opt).from(tempPreview).save().then(() => {
                this.showToast('PDF Downloaded', 'success');
            });
        }
    },

    deleteCV(cvId) {
        const cv = window.cvManager.get(cvId);
        if (!cv) return;

        const t = window.i18n.t.bind(window.i18n);

        // إنشاء نافذة التأكيد
        const modal = document.createElement('div');
        modal.className = 'confirm-modal';
        modal.innerHTML = `
            <div class="confirm-modal-backdrop"></div>
            <div class="confirm-modal-content">
                <div class="confirm-modal-icon">
                    <i data-lucide="alert-triangle"></i>
                </div>
                <h3>${t('dashboard.confirmDelete')}</h3>
                <p>${t('dashboard.confirmDeleteDesc', { name: cv.name })}</p>
                <p style="color: #ef4444; font-size: 0.85rem;">${t('dashboard.confirmDeleteWarning')}</p>
                <div class="confirm-modal-actions">
                    <button class="btn btn-outline" id="cancel-delete">${t('dashboard.cancel')}</button>
                    <button class="btn btn-danger" id="confirm-delete">
                        <i data-lucide="trash-2"></i> ${t('dashboard.yesDelete')}
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        if (window.lucide) window.lucide.createIcons();

        // تحريك النافذة
        setTimeout(() => modal.classList.add('active'), 10);

        // أحداث الأزرار
        modal.querySelector('#cancel-delete').onclick = () => {
            modal.classList.remove('active');
            setTimeout(() => modal.remove(), 300);
        };

        modal.querySelector('#confirm-delete').onclick = () => {
            window.cvManager.delete(cvId);
            modal.classList.remove('active');
            setTimeout(() => modal.remove(), 300);
            this.renderDashboard();
            this.showToast(t('dashboard.deleteSuccess'), 'success');
        };

        // إغلاق بالضغط على الخلفية
        modal.querySelector('.confirm-modal-backdrop').onclick = () => {
            modal.classList.remove('active');
            setTimeout(() => modal.remove(), 300);
        };
    },

    // === تصدير واستيراد السير الذاتية ===

    // تصدير سيرة ذاتية واحدة كملف JSON
    exportCV(cvId) {
        const cv = window.cvManager.get(cvId);
        if (!cv) return;

        const dataStr = JSON.stringify(cv, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `${cv.name.replace(/[^a-z0-9أ-ي]/gi, '_')}_backup.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showToast(window.i18n.t('dashboard.exportSuccess'), 'success');
    },

    // تصدير جميع السير الذاتية
    exportAllCVs() {
        const allCVs = window.cvManager.getAll();
        if (allCVs.length === 0) {
            this.showToast(window.i18n.t('dashboard.noCVExport'), 'error');
            return;
        }

        const dataStr = JSON.stringify(allCVs, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `all_cvs_backup_${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showToast(window.i18n.t('dashboard.multiExportSuccess', { count: allCVs.length }), 'success');
    },

    // مشاركة السيرة الذاتية
    shareCV() {
        const resume = window.store?.state?.resume;
        const title = window.store?.state?.title || 'My CV';
        
        if (!resume?.fullName) {
            this.showToast(window.i18n.t('share.needName') || 'Please enter your name first', 'error');
            return;
        }

        const shareText = window.store?.state?.lang === 'ar' 
            ? `تقدم لوظيفة مع سيرة ذاتية احترافية!\n\n👤 ${resume.fullName}\n💼 ${resume.jobTitle || ''}\n\nصُنع بـ CV Pro Builder`
            : `Apply for jobs with a professional resume!\n\n👤 ${resume.fullName}\n💼 ${resume.jobTitle || ''}\n\nCreated with CV Pro Builder`;

        if (navigator.share) {
            navigator.share({
                title: title,
                text: shareText,
                url: window.location.href
            }).catch(() => {});
        } else {
            navigator.clipboard?.writeText(shareText).then(() => {
                this.showToast(window.i18n.t('share.copied') || 'Copied to clipboard!', 'success');
            }).catch(() => {
                this.showToast(window.i18n.t('share.error') || 'Could not copy', 'error');
            });
        }
    },

    // استيراد سيرة ذاتية من ملف JSON
    importCV() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';

        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);

                    // Check if it's an array (multiple CVs) or single CV
                    if (Array.isArray(data)) {
                        // Import multiple CVs
                        data.forEach(cv => {
                            cv.id = 'cv_' + Date.now() + Math.floor(Math.random() * 1000);
                            cv.name = cv.name + window.i18n.t('dashboard.importedSuffix');
                            window.cvManager.cvs.unshift(cv);
                        });
                        window.cvManager.saveToStorage();
                        this.showToast(window.i18n.t('dashboard.multiImportSuccess', { count: data.length }), 'success');
                    } else if (data.id && data.data) {
                        // Import single CV
                        data.id = 'cv_' + Date.now() + Math.floor(Math.random() * 1000);
                        data.name = data.name + window.i18n.t('dashboard.importedSuffix');
                        window.cvManager.cvs.unshift(data);
                        window.cvManager.saveToStorage();
                        this.showToast(window.i18n.t('dashboard.importSuccess'), 'success');
                    } else {
                        this.showToast(window.i18n.t('dashboard.importError'), 'error');
                    }

                    this.renderDashboard();
                } catch (err) {
                    console.error(err);
                    this.showToast(window.i18n.t('dashboard.importReadError'), 'error');
                }
            };
            reader.readAsText(file);
        };

        input.click();
    },

    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i data-lucide="${type === 'success' ? 'check-circle' : 'alert-circle'}" style="width: 20px; color: ${type === 'success' ? 'var(--success)' : '#ef4444'};"></i>
            <span>${message}</span>
        `;

        document.body.appendChild(toast);
        if (window.lucide) window.lucide.createIcons();

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(400px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
};

// Expose to window for inline onclick handlers
window.app = app;

// Start App when scripts are loaded
function initializeApp() {
    if (window.store && window.i18n && window.Builder) {
        app.init();
    } else {
        setTimeout(initializeApp, 100);
    }
}

if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initializeApp();
} else {
    document.addEventListener('DOMContentLoaded', initializeApp);
}
