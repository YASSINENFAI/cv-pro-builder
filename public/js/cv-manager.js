/**
 * CV Manager - Handles Robust LocalStorage Saving
 * Key: "cvs"
 */
class CVManager {
    constructor() {
        this.storageKey = 'cvs';
        this.activeIdKey = 'active_cv_id';
        this.cvs = this.loadFromStorage();
    }

    loadFromStorage() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error("Error loading CVs:", e);
            return [];
        }
    }

    saveToStorage() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.cvs));
        } catch (e) {
            console.error("Error saving CVs:", e);
            alert("Storage full! Please delete some CVs.");
        }
    }

    getAll() {
        return this.cvs;
    }

    get(id) {
        return this.cvs.find(cv => cv.id === id);
    }

    create(name = 'Untitled CV') {
        const newCV = {
            id: 'cv_' + Date.now() + Math.floor(Math.random() * 1000),
            name: name,
            template: 'modern',
            language: 'en',
            lastEdited: new Date().toISOString().split('T')[0], // YYYY-MM-DD
            data: {
                personalInfo: {
                    fullName: '',
                    jobTitle: '',
                    email: '',
                    phone: '',
                    summary: '',
                    address: '',
                    photo: null
                },
                education: [],
                experience: [],
                skills: []
            }
        };

        this.cvs.unshift(newCV);
        this.saveToStorage();
        this.setActive(newCV.id);
        return newCV;
    }

    update(id, updates) {
        const index = this.cvs.findIndex(cv => cv.id === id);
        if (index !== -1) {
            this.cvs[index] = {
                ...this.cvs[index],
                ...updates,
                lastEdited: new Date().toISOString().split('T')[0]
            };
            this.saveToStorage();
            return this.cvs[index];
        }
        return null;
    }

    // Special method to handle saving specific resume data
    saveCurrentCV(id, flatData) {
        // Transform flat store data to nested storage structure
        const nestedData = {
            personalInfo: {
                fullName: flatData.fullName || '',
                jobTitle: flatData.jobTitle || '',
                email: flatData.email || '',
                phone: flatData.phone || '',
                summary: flatData.summary || '',
                address: flatData.address || '',
                photo: flatData.photo || null
            },
            experience: flatData.experience || [],
            education: flatData.education || [],
            skills: flatData.skills || []
        };

        return this.update(id, { data: nestedData });
    }

    delete(id) {
        const index = this.cvs.findIndex(cv => cv.id === id);
        if (index !== -1) {
            this.cvs.splice(index, 1);
            this.saveToStorage();

            // If active was deleted, reset active
            if (this.getActiveId() === id) {
                this.setActive(this.cvs[0]?.id || null);
            }
            return true;
        }
        return false;
    }

    duplicate(id) {
        const original = this.get(id);
        if (!original) return null;

        const copy = JSON.parse(JSON.stringify(original));
        copy.id = 'cv_' + Date.now() + Math.floor(Math.random() * 1000);
        copy.name = original.name + ' (Copy)';
        copy.lastEdited = new Date().toISOString().split('T')[0];

        this.cvs.unshift(copy);
        this.saveToStorage();
        return copy;
    }

    setActive(id) {
        localStorage.setItem(this.activeIdKey, id);
    }

    getActiveId() {
        return localStorage.getItem(this.activeIdKey);
    }

    getActive() {
        const id = this.getActiveId();
        if (!id && this.cvs.length > 0) return this.cvs[0];
        return this.get(id);
    }
}

window.cvManager = new CVManager();
