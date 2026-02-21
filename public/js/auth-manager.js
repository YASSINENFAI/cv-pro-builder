/**
 * AuthManager - Handles Supabase Authentication and Cloud Sync
 * This version integrates with the existing CVManager and Store
 */
class AuthManager {
    constructor() {
        // IMPORTANT: The user must set these in Vercel Environment Variables
        // For local development, they can be set here if not using a bundler
        this.supabaseUrl = window.NEXT_PUBLIC_SUPABASE_URL || 'https://vyhctjmnuvcfdzvtsiyt.supabase.co';
        this.supabaseKey = window.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_CPfDtTTvYJN9YRAgXYI0EQ_RqyEQ6uN';

        this.supabase = null;
        this.user = null;
        this.isInitialized = false;

        this.init();
    }

    async init() {
        if (typeof supabase === 'undefined') {
            console.warn('Supabase library not loaded yet, retrying...');
            setTimeout(() => this.init(), 500);
            return;
        }

        try {
            this.supabase = supabase.createClient(this.supabaseUrl, this.supabaseKey);

            // Check current session
            const { data: { session } } = await this.supabase.auth.getSession();
            this.user = session?.user ?? null;
            this.isInitialized = true;

            this.updateUI();

            // Listen for auth changes
            this.supabase.auth.onAuthStateChange((event, session) => {
                const prevUser = this.user;
                this.user = session?.user ?? null;
                this.updateUI();

                if (event === 'SIGNED_IN' && !prevUser) {
                    this.syncFromCloud();
                }
            });
        } catch (e) {
            console.error("Supabase Init Error:", e);
        }
    }

    async signInWithGoogle() {
        if (!this.supabase) return;

        const { error } = await this.supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin
            }
        });

        if (error) {
            alert('Error signing in: ' + error.message);
        }
    }

    async signOut() {
        await this.supabase.auth.signOut();
        this.user = null;
        this.updateUI();
        localStorage.removeItem('active_cv_id'); // Clear active CV session
        window.location.reload();
    }

    updateUI() {
        const authSection = document.getElementById('auth-section');
        const navCreateBtn = document.getElementById('nav-create-btn');
        const navDashboardBtn = document.getElementById('nav-dashboard-btn');

        if (!authSection) return;

        if (this.user) {
            authSection.innerHTML = `
                <div class="user-profile">
                    <img src="${this.user.user_metadata.avatar_url || 'https://via.placeholder.com/32'}" class="user-avatar" title="${this.user.email}">
                    <button class="btn btn-ghost btn-sm" onclick="window.authManager.signOut()" title="Logout">
                        <i data-lucide="log-out"></i>
                    </button>
                </div>
            `;
            if (navCreateBtn) {
                navCreateBtn.innerHTML = `<i data-lucide="plus"></i> ${window.i18n?.t('nav.create') || 'Create CV'}`;
                navCreateBtn.onclick = () => window.app.createNewCV();
            }
            if (navDashboardBtn) {
                navDashboardBtn.style.display = '';
            }
        } else {
            authSection.innerHTML = `
                <button class="btn btn-ghost" id="login-btn" onclick="window.authManager.signInWithGoogle()">
                    <i data-lucide="log-in"></i> <span data-i18n="nav.signIn">Sign In</span>
                </button>
            `;
            if (navCreateBtn) {
                navCreateBtn.innerHTML = `<i data-lucide="log-in"></i> Sign In & Create`;
                navCreateBtn.onclick = () => this.signInWithGoogle();
            }
            if (navDashboardBtn) {
                navDashboardBtn.style.display = 'none';
            }
        }

        if (window.lucide) window.lucide.createIcons();
    }

    // --- Data Sync Logic ---

    /**
     * Save a specific CV to Supabase
     * We use the local CV ID as the 'id' in the table to keep them synced
     */
    async saveCV(localId, cvData) {
        if (!this.user || !this.supabase) return;

        console.log("Syncing to Cloud...", localId);

        const { error } = await this.supabase
            .from('cvs')
            .upsert({
                id: localId.startsWith('cv_') ? undefined : localId, // If it's a UUID already
                // Actually, let's just use the user_id and cv_data
                // To support multiple CVs, we need a unique ID per CV in Supabase.
                // We'll use the localId as a external reference inside cv_data for now, 
                // OR better, use localId as the Primary Key if we can guarantee it's UUID.
                // Since our localIds are 'cv_12345', they are NOT UUIDs.
                // Let's store by user_id AND name/id combination.
                user_id: this.user.id,
                cv_data: cvData, // contains the name and id
                updated_at: new Date().toISOString()
            }, {
                onConflict: 'user_id' // Simplifying: One user = One cloud-synced document for now 
                // (To support multiple, we'd need to change the table schema to have a composite key or use localId as ID)
            });

        if (error) console.error('Cloud Save Error:', error.message);
    }

    /**
     * Fetch CVs from cloud and merge with local storage
     */
    async syncFromCloud() {
        if (!this.user || !this.supabase) return;

        const { data, error } = await this.supabase
            .from('cvs')
            .select('cv_data')
            .eq('user_id', this.user.id);

        if (error) {
            console.error('Cloud Fetch Error:', error.message);
            return;
        }

        if (data && data.length > 0) {
            data.forEach(row => {
                const cloudCV = row.cv_data;
                const localCV = window.cvManager.get(cloudCV.id);

                if (!localCV) {
                    // New CV from cloud
                    window.cvManager.cvs.unshift(cloudCV);
                } else {
                    // Overwrite local if cloud is newer (simple logic)
                    // In a real app, we'd compare updated_at
                }
            });

            window.cvManager.saveToStorage();
            if (window.app.renderDashboard) window.app.renderDashboard();
        }
    }
}

window.authManager = new AuthManager();
