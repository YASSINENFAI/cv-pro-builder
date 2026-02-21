/**
 * AI Content Assistant Module
 * Provides AI-powered suggestions for CV content
 */

class AIAssistant {
    constructor() {
        this.isLoading = false;
        this.currentSuggestion = null;
        this.activeField = null;
        this.minWords = 3;
        this.initModal();
    }

    // Initialize the suggestion modal
    initModal() {
        // Create modal HTML
        const modalHTML = `
            <div id="ai-suggestion-modal" class="ai-modal">
                <div class="ai-modal-backdrop"></div>
                <div class="ai-modal-content">
                    <div class="ai-modal-header">
                        <div class="ai-modal-title">
                            <i data-lucide="sparkles"></i>
                            <span data-i18n="ai.title">اقتراح الذكاء الاصطناعي</span>
                        </div>
                        <button class="ai-modal-close" onclick="window.aiAssistant.closeModal()">
                            <i data-lucide="x"></i>
                        </button>
                    </div>
                    <div class="ai-modal-body">
                        <div class="ai-loading" id="ai-loading">
                            <div class="ai-spinner"></div>
                            <span data-i18n="ai.loading">جارٍ التفكير...</span>
                        </div>
                        <div class="ai-suggestion-text" id="ai-suggestion-text"></div>
                    </div>
                    <div class="ai-modal-actions">
                        <button class="btn btn-outline" onclick="window.aiAssistant.closeModal()">
                            <i data-lucide="x"></i>
                            <span data-i18n="ai.close">إغلاق</span>
                        </button>
                        <button class="btn btn-primary" onclick="window.aiAssistant.replaceText()">
                            <i data-lucide="check"></i>
                            <span data-i18n="ai.replace">استبدال</span>
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Append modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    // Count words in text
    countWords(text) {
        if (!text) return 0;
        return text.trim().split(/\s+/).filter(word => word.length > 0).length;
    }

    // Check if AI button should be enabled
    shouldEnableAI(text) {
        return this.countWords(text) >= this.minWords;
    }

    // Generate AI button HTML
    getAIButtonHTML(fieldId, section) {
        return `
            <button class="ai-assist-btn" 
                    id="ai-btn-${fieldId}" 
                    data-field="${fieldId}" 
                    data-section="${section}"
                    onclick="window.aiAssistant.requestSuggestion('${fieldId}', '${section}')"
                    disabled
                    title="احصل على اقتراح من الذكاء الاصطناعي">
                <i data-lucide="sparkles"></i>
            </button>
        `;
    }

    // Update AI button state based on input
    updateButtonState(fieldId, text) {
        const btn = document.getElementById(`ai-btn-${fieldId}`);
        if (!btn) return;

        if (this.shouldEnableAI(text)) {
            btn.disabled = false;
            btn.classList.add('active');
        } else {
            btn.disabled = true;
            btn.classList.remove('active');
        }
    }

    // Request suggestion from API
    async requestSuggestion(fieldId, section) {
        const field = document.querySelector(`[data-ai-field="${fieldId}"]`);
        if (!field) return;

        const userInput = field.value || field.textContent;
        if (!this.shouldEnableAI(userInput)) {
            window.app.showToast(window.i18n.t('ai.minWords') || 'اكتب 3 كلمات على الأقل', 'error');
            return;
        }

        this.activeField = field;
        this.isLoading = true;
        this.showModal();

        try {
            const response = await fetch('/api/generate-suggestion', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    section: section,
                    userInput: userInput,
                    language: window.store?.state?.lang || 'ar'
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || 'API request failed');
            }

            const data = await response.json();
            this.currentSuggestion = data.suggestion;
            this.showSuggestion(data.suggestion);

        } catch (error) {
            console.error('AI Assistant Error:', error);
            this.showError();
        }

        this.isLoading = false;
    }

    // Show the modal
    showModal() {
        const modal = document.getElementById('ai-suggestion-modal');
        const loading = document.getElementById('ai-loading');
        const suggestionText = document.getElementById('ai-suggestion-text');

        if (modal) {
            modal.classList.add('active');
            loading.style.display = 'flex';
            suggestionText.style.display = 'none';
            suggestionText.textContent = '';
        }

        if (window.lucide) window.lucide.createIcons();
    }

    // Close the modal
    closeModal() {
        const modal = document.getElementById('ai-suggestion-modal');
        if (modal) {
            modal.classList.remove('active');
        }
        this.currentSuggestion = null;
        this.activeField = null;
    }

    // Show suggestion in modal
    showSuggestion(text) {
        const loading = document.getElementById('ai-loading');
        const suggestionText = document.getElementById('ai-suggestion-text');

        loading.style.display = 'none';
        suggestionText.style.display = 'block';
        suggestionText.textContent = text;
    }

    // Show error in modal
    showError() {
        const loading = document.getElementById('ai-loading');
        const suggestionText = document.getElementById('ai-suggestion-text');

        loading.style.display = 'none';
        suggestionText.style.display = 'block';
        suggestionText.innerHTML = `
            <div class="ai-error">
                <i data-lucide="alert-circle"></i>
                <span>${window.i18n?.t('ai.error') || 'حدث خطأ. حاول مرة أخرى.'}</span>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    }

    // Replace text in field with suggestion
    replaceText() {
        if (!this.currentSuggestion || !this.activeField) return;

        const field = this.activeField;
        const section = field.dataset.aiSection;

        // Update the field value
        if (field.tagName === 'TEXTAREA' || field.tagName === 'INPUT') {
            field.value = this.currentSuggestion;
            // Trigger input event to update store
            field.dispatchEvent(new Event('input', { bubbles: true }));
        }

        // Show success toast
        window.app.showToast(window.i18n?.t('ai.replaced') || 'تم تطبيق الاقتراح! ✨', 'success');

        this.closeModal();
    // Initialize and expose to window
    initFromExistingData() {
        const fields = ['jobTitle', 'summary', 'skills'];
        fields.forEach(fieldId => {
            const field = document.querySelector(`[data-ai-field="${fieldId}"]`);
            if (field) {
                this.updateButtonState(fieldId, field.value || field.textContent);
            }
        });
    }
}

window.aiAssistant = new AIAssistant();

// Initialize button states after DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.aiAssistant.initFromExistingData());
} else {
    setTimeout(() => window.aiAssistant.initFromExistingData(), 100);
}
