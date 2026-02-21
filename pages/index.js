import Head from 'next/head';
import Script from 'next/script';
import { useEffect, useState } from 'react';

export default function Home() {
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        // Expose Supabase config to vanilla scripts
        window.NEXT_PUBLIC_SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
        window.NEXT_PUBLIC_SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

        setIsReady(true);
    }, []);

    return (
        <div id="app">
            <Head>
                <title>CV Pro Builder - Free Professional Resume Builder Online</title>
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta name="google-site-verification" content="zeXi6m7Zq7mLEqw3vaKfKUXyuL1pqGvM8BJiw_ezZqk" />
                <meta name="description" content="Create a professional CV in minutes. Free online resume builder with ATS-friendly templates, AI-powered suggestions, and instant PDF download. No hidden fees." />
                <meta name="keywords" content="CV builder, resume builder, free CV maker, professional resume, ATS friendly CV, PDF resume, online CV creator, سيرة ذاتية, إنشاء سيرة ذاتية" />
                <meta property="og:title" content="CV Pro Builder - Free Professional Resume Builder" />
                <meta property="og:description" content="Create a professional CV in minutes. Free, ATS-friendly templates with AI suggestions and instant PDF download." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.cvpersonal.xyz" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="CV Pro Builder - Free Professional Resume Builder" />
                <meta name="twitter:description" content="Create a professional CV in minutes. Free, ATS-friendly templates with AI suggestions." />
                <link rel="canonical" href="https://www.cvpersonal.xyz" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Cairo:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700&family=Playfair+Display:wght@400;600;700&family=Roboto:wght@400;500;700&family=Lora:wght@400;500;600&family=Open+Sans:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            {/* Navigation */}
            <nav className="navbar" role="navigation" aria-label="Main navigation">
                <div className="container nav-content">
                    <a href="#" className="logo" aria-label="CV Pro - Go to homepage" onClick={(e) => { e.preventDefault(); window.app?.router?.navigate('home'); }}>
                        <i data-lucide="file-text"></i>
                        <span>CV Pro</span>
                    </a>

                    <button className="hamburger-btn" id="hamburger-btn" aria-label="Open menu" onClick={() => document.getElementById('nav-mobile-menu')?.classList.toggle('active')}>
                        <i data-lucide="menu"></i>
                    </button>

                    <div className="nav-actions" id="nav-actions">
                        <button className="btn btn-ghost" id="nav-dashboard-btn" style={{ display: 'none' }} aria-label="My CVs Dashboard" onClick={() => window.app?.router?.navigate('dashboard')}>
                            <i data-lucide="folder"></i> <span data-i18n="nav.dashboard">My CVs</span>
                        </button>
                        <button className="btn btn-ghost" id="lang-toggle" aria-label="Switch language" onClick={() => window.app?.toggleLanguage()}>
                            <i data-lucide="globe"></i>
                            <span id="current-lang" data-i18n="nav.lang">العربية</span>
                        </button>
                        <div className="theme-selector" role="group" aria-label="Color theme selector" data-i18n-title="nav.theme">
                            <span className="theme-label" data-i18n="nav.theme">Color</span>
                            <span className="theme-dot blue active" role="button" tabIndex="0" aria-label="Blue theme" onClick={() => window.app?.setColorTheme('blue')} data-i18n-title="nav.colorBlue"></span>
                            <span className="theme-dot emerald" role="button" tabIndex="0" aria-label="Emerald theme" onClick={() => window.app?.setColorTheme('emerald')} data-i18n-title="nav.colorEmerald"></span>
                            <span className="theme-dot purple" role="button" tabIndex="0" aria-label="Purple theme" onClick={() => window.app?.setColorTheme('purple')} data-i18n-title="nav.colorPurple"></span>
                            <span className="theme-dot rose" role="button" tabIndex="0" aria-label="Rose theme" onClick={() => window.app?.setColorTheme('rose')} data-i18n-title="nav.colorRose"></span>
                        </div>
                        <button className="btn btn-ghost theme-toggle" id="theme-toggle" aria-label="Toggle dark mode" onClick={() => window.app?.toggleTheme()} title="تغيير الوضع">
                            <i data-lucide="moon" id="theme-icon-moon"></i>
                            <i data-lucide="sun" id="theme-icon-sun" style={{ display: 'none' }}></i>
                        </button>

                        <div id="auth-section" className="auth-section">
                            <span className="auth-tooltip" data-i18n="auth.benefit">Save your CVs to cloud</span>
                            <button className="btn btn-primary" id="login-btn" aria-label="Sign in with Google" onClick={() => window.authManager?.signInWithGoogle()} data-i18n="nav.signIn">
                                <i data-lucide="log-in"></i> Sign In
                            </button>
                        </div>

                        <button className="btn btn-primary" id="nav-create-btn" aria-label="Create new CV" onClick={() => window.app?.handleCreateButtonClick()} data-i18n="nav.create">Create CV</button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className="nav-mobile-menu" id="nav-mobile-menu">
                <button className="btn btn-ghost" id="nav-dashboard-btn-mobile" style={{ display: 'none' }} aria-label="My CVs" onClick={() => { window.app?.router?.navigate('dashboard'); document.getElementById('nav-mobile-menu')?.classList.remove('active'); }}>
                    <i data-lucide="folder"></i> <span data-i18n="nav.dashboard">My CVs</span>
                </button>
                <button className="btn btn-ghost" id="lang-toggle-mobile" aria-label="Switch language" onClick={() => { window.app?.toggleLanguage(); document.getElementById('nav-mobile-menu')?.classList.remove('active'); }}>
                    <i data-lucide="globe"></i> <span id="current-lang-mobile" data-i18n="nav.lang">العربية</span>
                </button>
                <button className="btn btn-ghost" id="theme-toggle-mobile" aria-label="Toggle dark mode" onClick={() => { window.app?.toggleTheme(); document.getElementById('nav-mobile-menu')?.classList.remove('active'); }}>
                    <i data-lucide="moon"></i> <span>Dark Mode</span>
                </button>
                <button className="btn btn-primary" id="login-btn-mobile" aria-label="Sign in" onClick={() => { window.authManager?.signInWithGoogle(); document.getElementById('nav-mobile-menu')?.classList.remove('active'); }}>
                    <i data-lucide="log-in"></i> <span data-i18n="nav.signIn">Sign In</span>
                </button>
                <button className="btn btn-primary" id="nav-create-btn-mobile" aria-label="Create CV" onClick={() => { window.app?.handleCreateButtonClick(); document.getElementById('nav-mobile-menu')?.classList.remove('active'); }}>
                    <i data-lucide="plus"></i> <span data-i18n="nav.create">Create CV</span>
                </button>
            </div>

            {/* Pages Container */}
            <main id="main-content">
                {/* Home Page */}
                <section id="home-page" className="page active">
                    <div className="hero">
                        <div className="container hero-content">
                            <h1 data-i18n="hero.title">Build a Professional CV in Minutes</h1>
                            <p className="subtitle" data-i18n="hero.subtitle">Fast, Easy, and Free. Create a resume that gets you hired.</p>
                            <div className="hero-actions">
                                <button className="btn btn-primary btn-lg" aria-label="Start building your CV now" onClick={() => window.app?.router?.navigate('builder')} data-i18n="hero.cta">
                                    Start Now - It's Free
                                </button>
                            </div>

                            <div className="features-grid">
                                <div className="feature-card">
                                    <i data-lucide="zap"></i>
                                    <h3 data-i18n="features.fast.title">Fast & Easy</h3>
                                    <p data-i18n="features.fast.desc">Fill in the blanks and get a professional resume instantly.</p>
                                </div>
                                <div className="feature-card">
                                    <i data-lucide="check-circle"></i>
                                    <h3 data-i18n="features.ats.title">ATS Friendly</h3>
                                    <p data-i18n="features.ats.desc">Designs optimized for Applicant Tracking Systems.</p>
                                    <span className="feature-tooltip" title="Applicant Tracking Systems - Systems used by companies to screen resumes automatically">
                                        <i data-lucide="info"></i> <span data-i18n="features.ats.tooltip">What is ATS?</span>
                                    </span>
                                </div>
                                <div className="feature-card">
                                    <i data-lucide="download"></i>
                                    <h3 data-i18n="features.pdf.title">Free PDF</h3>
                                    <p data-i18n="features.pdf.desc">Download high-quality PDF. No hidden fees.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '3rem', color: 'var(--text-heading)' }} data-i18n="howItWorks.title">How It Works</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                            <div className="step-card">
                                <div style={{ fontSize: '4rem', fontWeight: 900, color: 'var(--border)', marginBottom: '1rem' }}>1</div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }} data-i18n="howItWorks.step1.title">Choose Template</h3>
                                <p style={{ color: 'var(--text-muted)' }} data-i18n="howItWorks.step1.desc">Select from a variety of professional templates for all fields.</p>
                            </div>
                            <div className="step-card">
                                <div style={{ fontSize: '4rem', fontWeight: 900, color: 'var(--border)', marginBottom: '1rem' }}>2</div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }} data-i18n="howItWorks.step2.title">Enter Your Data</h3>
                                <p style={{ color: 'var(--text-muted)' }} data-i18n="howItWorks.step2.desc">Fill in the fields easily. We handle formatting automatically.</p>
                            </div>
                            <div className="step-card">
                                <div style={{ fontSize: '4rem', fontWeight: 900, color: 'var(--border)', marginBottom: '1rem' }}>3</div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }} data-i18n="howItWorks.step3.title">Download</h3>
                                <p style={{ color: 'var(--text-muted)' }} data-i18n="howItWorks.step3.desc">Instant export to high-quality PDF ready to send.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Dashboard Page */}
                <section id="dashboard-page" className="page hidden">
                    <div className="dashboard-container">
                        <div className="dashboard-header">
                            <div>
                                <h1 data-i18n="dashboard.title">My CVs</h1>
                                <p data-i18n="dashboard.subtitle">Manage your resumes</p>
                            </div>
                            <div className="dashboard-actions">
                                <button className="btn btn-primary btn-lg" aria-label="Create new CV" onClick={() => window.app?.createNewCV()}>
                                    <i data-lucide="plus"></i> <span data-i18n="dashboard.createNew">Create New CV</span>
                                </button>
                            </div>
                        </div>

                        <div className="backup-toolbar" id="backup-toolbar">
                            <div className="backup-info">
                                <i data-lucide="hard-drive"></i>
                                <span data-i18n="dashboard.backupInfo">احفظ نسخة احتياطية من سيرتك الذاتية على جهازك</span>
                            </div>
                            <div className="backup-actions">
                                <button className="btn btn-outline" id="import-btn" aria-label="Import CV from file" onClick={() => window.app?.importCV()}>
                                    <i data-lucide="upload"></i> <span data-i18n="dashboard.import">Import</span>
                                </button>
                                <button className="btn btn-outline" id="export-btn" aria-label="Export all CVs" onClick={() => window.app?.exportAllCVs()}>
                                    <i data-lucide="download"></i> <span data-i18n="dashboard.exportAll">Export All</span>
                                </button>
                            </div>
                        </div>

                        <div className="cv-grid" id="cv-grid"></div>
                    </div>
                </section>

                {/* Builder Page */}
                <section id="builder-page" className="page hidden">
                    <div className="builder-layout">
                        <aside className="editor-sidebar">
                            <div className="editor-header">
                                <div className="cv-title-edit">
                                    <input type="text" id="cv-title-input" className="cv-title-input" defaultValue="Untitled CV"
                                        onInput={(e) => window.store?.updateTitle(e.target.value)} placeholder="CV Name" />
                                    <i data-lucide="edit-2" className="edit-icon"></i>
                                </div>
                                <div className="step-indicator">
                                    <span id="save-status" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginInlineEnd: '10px', opacity: 0, transition: 'opacity 0.3s' }}>
                                        <i data-lucide="save" style={{ width: '12px', verticalAlign: 'middle' }}></i> <span data-i18n="builder.saved">Saved</span>
                                    </span>
                                    <span data-i18n="builder.step">Step</span> <span id="current-step">1</span>/5
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill" id="progress-fill" style={{ width: '20%' }}></div>
                                </div>
                            </div>

                            <div className="editor-forms" id="editor-forms"></div>

                            <div className="editor-footer">
                                <button className="btn btn-outline" id="prev-step" aria-label="Previous step" onClick={() => window.app?.builder?.prevStep()} data-i18n="builder.back">Back</button>
                                <button className="btn btn-primary" id="next-step" aria-label="Next step" onClick={() => window.app?.builder?.nextStep()} data-i18n="builder.next">Next</button>
                            </div>
                        </aside>

                        <main className="preview-area">
                            <div className="preview-toolbar">
                                <div className="template-selector">
                                    <label className="template-label" data-i18n="builder.template">Template:</label>
                                    <div className="template-options">
                                        <button className="template-option active" data-template="modern" onClick={() => window.app?.builder?.setTemplate('modern')} title="Modern Professional">
                                            <div className="template-preview modern"></div>
                                            <span data-i18n="builder.templates.modern">Modern</span>
                                        </button>
                                        <button className="template-option" data-template="minimal" onClick={() => window.app?.builder?.setTemplate('minimal')} title="Minimalist Clean">
                                            <div className="template-preview minimal"></div>
                                            <span data-i18n="builder.templates.minimal">Minimal</span>
                                        </button>
                                        <button className="template-option" data-template="creative" onClick={() => window.app?.builder?.setTemplate('creative')} title="Creative Designer">
                                            <div className="template-preview creative"></div>
                                            <span data-i18n="builder.templates.creative">Creative</span>
                                        </button>
                                        <button className="template-option" data-template="executive" onClick={() => window.app?.builder?.setTemplate('executive')} title="Corporate Formal">
                                            <div className="template-preview executive"></div>
                                            <span data-i18n="builder.templates.executive">Executive</span>
                                        </button>
                                        <button className="template-option" data-template="technical" onClick={() => window.app?.builder?.setTemplate('technical')} title="Elegant Premium">
                                            <div className="template-preview technical"></div>
                                            <span data-i18n="builder.templates.technical">Technical</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="toolbar-actions">
                                    <button className="btn btn-outline" aria-label="Share CV" onClick={() => window.app?.shareCV()}>
                                        <i data-lucide="share-2"></i> <span data-i18n="builder.share">Share</span>
                                    </button>
                                    <button className="btn btn-success" aria-label="Download CV as PDF" onClick={() => window.app?.pdf?.download()}>
                                        <i data-lucide="download"></i> <span data-i18n="builder.download">Download PDF</span>
                                    </button>
                                </div>
                            </div>

                            <div className="resume-paper" id="resume-preview"></div>
                        </main>
                    </div>
                </section>
            </main>

            {/* AI Coach Floating Button */}
            <button className="ai-coach-fab" id="ai-coach-fab" aria-label="Open AI Career Coach" onClick={() => window.aiCoach?.toggle()}>
                <i data-lucide="bot"></i>
            </button>

            {/* External Scripts */}
            <Script src="https://unpkg.com/lucide@latest" strategy="afterInteractive" />
            <Script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js" strategy="lazyOnload" />
            <Script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2" strategy="afterInteractive" />

            {/* Application Scripts in correct order */}
            {isReady && (
                <>
                    <Script src="/js/cv-manager.js" strategy="afterInteractive" />
                    <Script src="/js/store.js" strategy="afterInteractive" />
                    <Script src="/js/router.js" strategy="afterInteractive" />
                    <Script src="/js/i18n.js" strategy="afterInteractive" />
                    <Script src="/js/builder.js" strategy="afterInteractive" />
                    <Script src="/js/templates.js" strategy="afterInteractive" />
                    <Script src="/js/ai-assistant.js" strategy="afterInteractive" />
                    <Script src="/js/ai-coach.js" strategy="afterInteractive" />
                    <Script src="/js/auth-manager.js" strategy="afterInteractive" />
                    <Script src="/js/app.js" strategy="afterInteractive" />
                </>
            )}
        </div>
    );
}
