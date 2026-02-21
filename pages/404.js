import Head from 'next/head';
import Link from 'next/link';

export default function Custom404() {
    return (
        <div className="error-page">
            <Head>
                <title>404 - Page Not Found | CV Pro Builder</title>
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            </Head>

            <div className="error-container">
                <div className="error-icon">
                    <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M16 16s-1.5-2-4-2-4 2-4 2"></path>
                        <line x1="9" y1="9" x2="9.01" y2="9"></line>
                        <line x1="15" y1="9" x2="15.01" y2="9"></line>
                    </svg>
                </div>

                <h1 className="error-title">404</h1>
                <p className="error-message">Oops! The page you're looking for doesn't exist.</p>
                <p className="error-submessage">The page may have been moved or deleted.</p>

                <div className="error-actions">
                    <Link href="/" className="btn btn-primary">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                            <polyline points="9 22 9 12 15 12 15 22"></polyline>
                        </svg>
                        Back to Home
                    </Link>
                    <a href="/" className="btn btn-outline">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                        </svg>
                        Create New CV
                    </a>
                </div>
            </div>

            <style jsx>{`
                .error-page {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--bg-main, #f8fafc);
                    padding: 2rem;
                }

                .error-container {
                    text-align: center;
                    max-width: 500px;
                }

                .error-icon {
                    color: var(--text-muted, #94a3b8);
                    margin-bottom: 1rem;
                    animation: float 3s ease-in-out infinite;
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }

                .error-title {
                    font-size: 6rem;
                    font-weight: 700;
                    color: var(--primary, #3b82f6);
                    margin: 0;
                    line-height: 1;
                }

                .error-message {
                    font-size: 1.5rem;
                    font-weight: 600;
                    color: var(--text-main, #1e293b);
                    margin: 1rem 0 0.5rem;
                }

                .error-submessage {
                    font-size: 1rem;
                    color: var(--text-muted, #64748b);
                    margin-bottom: 2rem;
                }

                .error-actions {
                    display: flex;
                    gap: 1rem;
                    justify-content: center;
                    flex-wrap: wrap;
                }

                .btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.75rem 1.5rem;
                    font-size: 1rem;
                    font-weight: 500;
                    border-radius: 8px;
                    text-decoration: none;
                    transition: all 0.2s ease;
                    cursor: pointer;
                }

                .btn-primary {
                    background: var(--primary, #3b82f6);
                    color: white;
                    border: none;
                }

                .btn-primary:hover {
                    background: var(--primary-dark, #2563eb);
                }

                .btn-outline {
                    background: transparent;
                    color: var(--text-main, #1e293b);
                    border: 2px solid var(--border, #e2e8f0);
                }

                .btn-outline:hover {
                    border-color: var(--primary, #3b82f6);
                    color: var(--primary, #3b82f6);
                }
            `}</style>
        </div>
    );
}
