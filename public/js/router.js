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
        return pageId === 'builder' || pageId === 'dashboard';
    }

    navigate(pageId, addToHistory = true) {
        if (!this.routes.includes(pageId)) return;

        if (this.requiresAuth(pageId) && !window.authManager?.user) {
            window.authManager?.signInWithGoogle();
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
}

// Initialize
window.router = new Router();
