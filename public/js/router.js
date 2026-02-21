/**
 * Simple Client-Side Router
 * Handles navigation between pages (Home, Dashboard, Builder)
 */
class Router {
    constructor() {
        this.routes = ['home', 'dashboard', 'builder'];
        this.currentPage = 'home';

        // Handle browser back/forward buttons
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.page) {
                this.navigate(e.state.page, false);
            } else {
                this.navigate('home', false);
            }
        });
    }

    requiresAuth(pageId) {
        return pageId === 'dashboard';
    }

    navigate(pageId, addToHistory = true) {
        if (!this.routes.includes(pageId)) return;

        if (this.requiresAuth(pageId) && !window.authManager?.user) {
            window.authManager?.signInWithGoogle();
            return;
        }

        if (pageId === 'builder' && !window.authManager?.user && !this.guestMode) {
            this.showAuthPrompt(pageId);
            return;
        }

        // Hide all pages
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active', 'animate-fade-in');
            p.classList.add('hidden');
        });

        // Show target page
        const page = document.getElementById(pageId + '-page');
        if (page) {
            page.classList.remove('hidden');
            page.classList.add('active', 'animate-fade-in');

            // Scroll to top
            window.scrollTo(0, 0);

            // Update History
            if (addToHistory) {
                history.pushState({ page: pageId }, '', `#${pageId}`);
            }

            this.currentPage = pageId;

            // Trigger specific page events
            if (pageId === 'dashboard' && window.app) {
                window.app.renderDashboard();
            }
        }
    }

    showAuthPrompt(targetPage) {
        const existing = document.querySelector('.auth-prompt-modal');
        if (existing) existing.remove();

        const isAr = window.store?.state?.lang === 'ar';

        const modal = document.createElement('div');
        modal.className = 'confirm-modal auth-prompt-modal active';
        modal.innerHTML = `
            <div class="confirm-modal-backdrop"></div>
            <div class="confirm-modal-content" style="max-width: 450px;">
                <div class="confirm-modal-icon" style="background: var(--primary-icon-bg);">
                    <i data-lucide="user-check" style="color: var(--primary); width: 35px; height: 35px;"></i>
                </div>
                <h3>${isAr ? 'مرحباً بك!' : 'Welcome!'}</h3>
                <p>${isAr
                    ? 'سجّل الدخول بحساب Google لحفظ سيرتك الذاتية في السحابة والوصول إليها من أي جهاز.'
                    : 'Sign in with Google to save your CV to the cloud and access it from any device.'}</p>
                <div class="confirm-modal-actions" style="flex-direction: column; gap: 0.75rem;">
                    <button class="btn btn-primary btn-lg" id="auth-prompt-signin" style="width: 100%; justify-content: center; gap: 0.75rem;">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                        ${isAr ? 'تسجيل الدخول بـ Google' : 'Sign in with Google'}
                    </button>
                    <button class="btn btn-outline" id="auth-prompt-guest" style="width: 100%; justify-content: center;">
                        <i data-lucide="edit-3"></i>
                        ${isAr ? 'جرّب كضيف (بدون حفظ سحابي)' : 'Try as Guest (no cloud save)'}
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        if (window.lucide) window.lucide.createIcons();

        const close = () => {
            modal.classList.remove('active');
            setTimeout(() => modal.remove(), 300);
        };

        modal.querySelector('.confirm-modal-backdrop').onclick = close;

        modal.querySelector('#auth-prompt-signin').onclick = () => {
            close();
            window.authManager?.signInWithGoogle();
        };

        modal.querySelector('#auth-prompt-guest').onclick = () => {
            close();
            this.guestMode = true;
            this.navigate(targetPage);
        };
    }
}

// Initialize
window.router = new Router();
