/**
 * Store with Pub/Sub pattern
 * Adapts Flat UI Data <-> Nested Storage Data
 */
class Store {
    constructor() {
        this.state = {
            lang: 'en', // Default
            step: 1,
            template: 'modern',
            currentCVId: null,
            title: 'Untitled CV',
            // Flat structure for UI binding
            resume: {
                fullName: '',
                jobTitle: '',
                email: '',
                phone: '',
                summary: '',
                address: '',
                photo: null,
                experience: [],
                education: [],
                skills: []
            }
        };

        this.listeners = [];
        this.saveTimeout = null;
    }

    subscribe(listener) {
        this.listeners.push(listener);
        listener(this.state);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.notify();
        this.saveCurrentCV(); // Auto-save on state change
    }

    updateTitle(newTitle) {
        this.setState({ title: newTitle });
    }

    updateResume(field, value) {
        const newState = {
            resume: {
                ...this.state.resume,
                [field]: value
            }
        };
        
        if (field === 'fullName' && value && value.trim()) {
            const name = value.trim().replace(/\s+/g, '_');
            newState.title = `${name}_Resume`;
            const titleInput = document.getElementById('cv-title-input');
            if (titleInput) titleInput.value = newState.title;
        }
        
        this.setState(newState);
    }

    notify() {
        this.listeners.forEach(listener => listener(this.state));
    }

    // REQUIRED: Save function called on input
    saveCurrentCV() {
        if (!this.state.currentCVId || !window.cvManager) return;

        // Debounce slightly to avoid hammering localStorage
        if (this.saveTimeout) clearTimeout(this.saveTimeout);

        this.saveTimeout = setTimeout(() => {
            // Update Meta
            window.cvManager.update(this.state.currentCVId, {
                name: this.state.title,
                template: this.state.template,
                language: this.state.lang
            });

            // Update Data (using special manager method that handles nesting)
            const updatedCV = window.cvManager.saveCurrentCV(this.state.currentCVId, this.state.resume);

            // Cloud Sync if authenticated
            if (window.authManager && window.authManager.user) {
                window.authManager.saveCV(this.state.currentCVId, updatedCV);
            }

            this.showSaveStatus();
        }, 500);
    }

    loadCV(cvId) {
        const cv = window.cvManager.get(cvId);
        if (cv) {
            // Transform Nested -> Flat
            const flatResume = {
                ...cv.data.personalInfo,
                experience: cv.data.experience || [],
                education: cv.data.education || [],
                skills: cv.data.skills || []
            };

            this.state = {
                ...this.state,
                currentCVId: cv.id,
                template: cv.template,
                title: cv.name,
                lang: cv.language,
                step: 1,
                resume: flatResume
            };

            this.notify();
            window.cvManager.setActive(cvId);
        }
    }

    createNew() {
        const newCV = window.cvManager.create('Untitled CV');
        this.loadCV(newCV.id);
        return newCV;
    }

    init() {
        const activeCV = window.cvManager.getActive();
        if (activeCV) {
            this.loadCV(activeCV.id);
        } else {
            // If no CVs allowed to be empty, create one
            if (window.cvManager.getAll().length === 0) {
                this.createNew();
            }
        }
    }

    showSaveStatus() {
        const statusEl = document.getElementById('save-status');
        const textEl = statusEl?.querySelector('[data-i18n]');
        if (statusEl) {
            const isGuest = window.authManager?.isGuest ?? true;
            const msgKey = isGuest ? 'builder.savedLocal' : 'builder.saved';
            if (textEl) {
                textEl.setAttribute('data-i18n', msgKey);
                textEl.textContent = window.i18n?.t(msgKey) || (isGuest ? 'Saved locally' : 'Saved');
            }
            statusEl.style.opacity = '1';
            setTimeout(() => {
                statusEl.style.opacity = '0';
            }, 2000);
        }
    }
}

window.store = new Store();
