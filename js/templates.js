/**
 * Premium HR-Friendly CV Templates
 * Designed for Professional Excellence & ATS Compatibility
 */

// Helper: Get Primary Font based on Language
const getFont = (family = 'sans-serif') => {
    return `'Noto Sans Arabic', ${family}`;
};

const templates = {
    /**
     * 1. Modern Professional
     * Recommended for companies. Clean sidebar, clear hierarchy.
     */
    modern: (data) => {
        const isRtl = document.documentElement.dir === 'rtl';
        const t = window.i18n.t.bind(window.i18n);

        // Colors
        const c = {
            primary: '#2563EB', // Bright Blue
            text: '#1F2937',
            muted: '#6B7280',
            bg: '#F3F4F6',
            sidebar: '#F8FAFC'
        };

        const dirStyle = isRtl ? 'flex-direction: row-reverse;' : 'flex-direction: row;';
        const alignStart = isRtl ? 'text-align: right;' : 'text-align: left;';
        const borderSide = isRtl ? 'border-right' : 'border-left';

        // Items
        const renderExp = (job) => `
            <div style="margin-bottom: 24px; break-inside: avoid;">
                <h3 style="font-size: 15px; font-weight: 700; color: ${c.text}; margin: 0;">${job.role}</h3>
                <div style="font-size: 14px; color: ${c.primary}; font-weight: 600; margin-bottom: 4px;">${job.company}</div>
                <div style="font-size: 12px; color: ${c.muted}; margin-bottom: 8px;">${job.date}</div>
                <p style="font-size: 13px; color: #374151; line-height: 1.6; margin: 0;">${job.desc}</p>
            </div>
        `;

        const renderEdu = (edu) => `
            <div style="margin-bottom: 16px; break-inside: avoid;">
                <h3 style="font-size: 14px; font-weight: 700; color: ${c.text}; margin: 0;">${edu.school}</h3>
                <div style="font-size: 13px; color: ${c.text}; margin-bottom: 2px;">${edu.degree}</div>
                <div style="font-size: 12px; color: ${c.muted};">${edu.date}</div>
            </div>
        `;

        return `
            <div style="font-family: ${getFont("'Montserrat', sans-serif")}; background: white; height: 100%; display: flex; ${dirStyle}">
                
                <!-- Sidebar (32%) -->
                <div style="width: 32%; background: ${c.sidebar}; padding: 40px 30px; border-${isRtl ? 'left' : 'right'}: 1px solid #E5E7EB;">
                    
                    ${data.photo ? `
                        <div style="margin-bottom: 30px; text-align: center;">
                            <img src="${data.photo}" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 4px solid white; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
                        </div>
                    ` : ''}

                    <div style="${alignStart}">
                        ${data.email ? `<div style="margin-bottom: 12px; font-size: 13px; color: ${c.text}; word-break: break-all;"><strong>Email</strong><br><span style="color:${c.muted}">${data.email}</span></div>` : ''}
                        ${data.phone ? `<div style="margin-bottom: 12px; font-size: 13px; color: ${c.text};"><strong>Phone</strong><br><span style="color:${c.muted}">${data.phone}</span></div>` : ''}
                        ${data.address ? `<div style="margin-bottom: 12px; font-size: 13px; color: ${c.text};"><strong>Address</strong><br><span style="color:${c.muted}">${data.address}</span></div>` : ''}
                    </div>

                    <div style="margin-top: 40px; ${alignStart}">
                        <h2 style="font-size: 16px; font-weight: 700; color: ${c.text}; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px; border-bottom: 2px solid ${c.primary}; padding-bottom: 8px;">${t('resume.skills')}</h2>
                        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                            ${(data.skills || []).map(skill => `
                                <span style="background: white; padding: 6px 12px; border-radius: 4px; font-size: 12px; color: ${c.text}; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #E5E7EB;">${skill}</span>
                            `).join('')}
                        </div>
                    </div>

                    ${data.education && data.education.length > 0 ? `
                        <div style="margin-top: 40px; ${alignStart}">
                            <h2 style="font-size: 16px; font-weight: 700; color: ${c.text}; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px; border-bottom: 2px solid ${c.primary}; padding-bottom: 8px;">${t('resume.education')}</h2>
                            ${data.education.map(renderEdu).join('')}
                        </div>
                    ` : ''}
                </div>

                <!-- Main Content (68%) -->
                <div style="flex: 1; padding: 40px 40px; ${alignStart}">
                    
                    <header style="margin-bottom: 40px;">
                        <h1 style="font-size: 36px; font-weight: 800; color: ${c.text}; margin: 0 0 8px 0; line-height: 1.2;">${data.fullName || t('resume.name')}</h1>
                        <p style="font-size: 18px; color: ${c.primary}; font-weight: 500; margin: 0; letter-spacing: 0.5px;">${data.jobTitle || t('resume.jobTitle')}</p>
                    </header>

                    ${data.summary ? `
                        <section style="margin-bottom: 35px;">
                            <h2 style="font-size: 16px; font-weight: 700; color: ${c.text}; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 16px; display: flex; align-items: center; gap: 10px;">
                                <span style="width: 20px; height: 3px; background: ${c.primary}; display: block;"></span>
                                ${t('resume.profile')}
                            </h2>
                            <p style="font-size: 14px; color: ${c.text}; line-height: 1.7;">${data.summary}</p>
                        </section>
                    ` : ''}

                    ${data.experience && data.experience.length > 0 ? `
                        <section>
                            <h2 style="font-size: 16px; font-weight: 700; color: ${c.text}; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 24px; display: flex; align-items: center; gap: 10px;">
                                <span style="width: 20px; height: 3px; background: ${c.primary}; display: block;"></span>
                                ${t('resume.experience')}
                            </h2>
                            ${data.experience.map(renderExp).join('')}
                        </section>
                    ` : ''}
                </div>
            </div>
        `;
    },

    /**
     * 2. Clean Minimal Design
     * Simplistic, centered, focus on typography.
     */
    minimal: (data) => {
        const isRtl = document.documentElement.dir === 'rtl';
        const t = window.i18n.t.bind(window.i18n);

        const alignStart = isRtl ? 'text-align: right;' : 'text-align: left;';

        const renderExp = (job) => `
            <div style="margin-bottom: 30px; position: relative; padding-${isRtl ? 'right' : 'left'}: 20px; border-${isRtl ? 'right' : 'left'}: 1px solid #000;">
                <div style="position: absolute; ${isRtl ? 'right' : 'left'}: -4px; top: 0; width: 7px; height: 7px; background: #000; border-radius: 50%;"></div>
                <h3 style="font-size: 16px; font-weight: 600; color: #000; margin: 0;">${job.role}</h3>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                     <span style="font-size: 14px; font-style: italic; color: #333;">${job.company}</span>
                     <span style="font-size: 12px; font-weight: 600; color: #000; background: #EEE; padding: 2px 8px; border-radius: 10px;">${job.date}</span>
                </div>
                <p style="font-size: 14px; color: #444; line-height: 1.6;">${job.desc}</p>
            </div>
        `;

        const renderEdu = (edu) => `
            <div style="margin-bottom: 20px;">
                <div style="font-weight: 600; font-size: 15px;">${edu.school}</div>
                <div style="font-size: 14px; color: #333;">${edu.degree}</div>
                <div style="font-size: 12px; color: #666; margin-top: 2px;">${edu.date}</div>
            </div>
        `;

        return `
            <div style="font-family: ${getFont("'Lora', serif")}; background: #fff; padding: 60px; color: #111; height: 100%;">
                
                <header style="text-align: center; margin-bottom: 50px;">
                     ${data.photo ? `
                        <img src="${data.photo}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 50%; margin-bottom: 20px; filter: grayscale(100%);">
                    ` : ''}
                    <h1 style="font-size: 32px; letter-spacing: 2px; text-transform: uppercase; font-weight: 400; margin: 0 0 10px 0;">${data.fullName || t('resume.name')}</h1>
                    <p style="font-size: 14px; color: #666; letter-spacing: 3px; text-transform: uppercase; margin: 0;">${data.jobTitle || t('resume.jobTitle')}</p>
                    
                    <div style="margin-top: 25px; display: flex; justify-content: center; gap: 20px; font-size: 13px; flex-wrap: wrap;">
                         ${data.email ? `<span>${data.email}</span>` : ''}
                         ${data.phone ? `<span>•</span><span>${data.phone}</span>` : ''}
                         ${data.address ? `<span>•</span><span>${data.address}</span>` : ''}
                    </div>
                </header>

                <div style="display: flex; gap: 50px; ${isRtl ? 'flex-direction: row-reverse;' : ''}">
                    
                    <!-- Main (Left) -->
                    <div style="flex: 2; ${alignStart}">
                         ${data.summary ? `
                            <section style="margin-bottom: 40px;">
                                <h2 style="font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #000; padding-bottom: 10px; margin-bottom: 20px;">${t('resume.profile')}</h2>
                                <p style="font-size: 14px; line-height: 1.8; color: #444;">${data.summary}</p>
                            </section>
                        ` : ''}

                        ${data.experience && data.experience.length > 0 ? `
                             <section>
                                <h2 style="font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #000; padding-bottom: 10px; margin-bottom: 20px;">${t('resume.experience')}</h2>
                                ${data.experience.map(renderExp).join('')}
                             </section>
                        ` : ''}
                    </div>

                    <!-- Sidebar (Right) -->
                    <div style="flex: 1; ${alignStart}">
                         ${data.skills && data.skills.length > 0 ? `
                            <section style="margin-bottom: 40px;">
                                <h2 style="font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #000; padding-bottom: 10px; margin-bottom: 20px;">${t('resume.skills')}</h2>
                                <div style="display: flex; flex-direction: column; gap: 10px;">
                                    ${data.skills.map(s => `<span style="font-size: 14px; color: #333;">${s}</span>`).join('')}
                                </div>
                            </section>
                        ` : ''}

                         ${data.education && data.education.length > 0 ? `
                            <section>
                                <h2 style="font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #000; padding-bottom: 10px; margin-bottom: 20px;">${t('resume.education')}</h2>
                                ${data.education.map(renderEdu).join('')}
                            </section>
                        ` : ''}
                    </div>

                </div>
            </div>
        `;
    },

    /**
     * 3. Creative
     * Bold header, creative layout, unique color blocks.
     */
    creative: (data) => {
        // ... (Similar structure, distinct style)
        const isRtl = document.documentElement.dir === 'rtl';
        const t = window.i18n.t.bind(window.i18n);

        const bg = '#343a40'; // Dark Slate
        const accent = '#FFC107'; // Amber
        const alignStart = isRtl ? 'text-align: right;' : 'text-align: left;';

        const renderExp = (job) => `
            <div style="margin-bottom: 25px;">
                <div style="display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 5px;">
                     <h3 style="font-size: 16px; font-weight: 700; color: #212529; margin: 0;">${job.role}</h3>
                     <span style="font-size: 12px; font-weight: 700; color: ${bg}; opacity: 0.7;">${job.date}</span>
                </div>
                <div style="font-size: 14px; font-weight: 600; color: #6c757d; margin-bottom: 8px;">${job.company}</div>
                <p style="font-size: 13px; color: #495057; line-height: 1.6;">${job.desc}</p>
            </div>
         `;

        return `
            <div style="font-family: ${getFont("'Roboto', sans-serif")}; background: #fff; height: 100%;">
                
                <!-- Header Block -->
                <div style="background: ${bg}; padding: 40px 50px; color: white; display: flex; align-items: center; ${isRtl ? 'flex-direction: row-reverse;' : ''}">
                    ${data.photo ? `
                         <div style="margin-${isRtl ? 'left' : 'right'}: 30px;">
                            <img src="${data.photo}" style="width: 110px; height: 110px; border-radius: 12px; object-fit: cover; border: 3px solid ${accent};">
                        </div>
                    ` : ''}
                    <div style="${alignStart}; flex: 1;">
                         <h1 style="font-size: 38px; font-weight: 900; margin: 0 0 5px 0; text-transform: uppercase;">${data.fullName || t('resume.name')}</h1>
                         <p style="font-size: 18px; color: ${accent}; font-weight: 500; margin: 0;">${data.jobTitle || t('resume.jobTitle')}</p>
                    </div>
                </div>

                <div style="display: flex; ${isRtl ? 'flex-direction: row-reverse;' : ''}">
                    
                    <!-- Left Column (Contact & Skills) -->
                    <div style="width: 30%; background: #f1f3f5; padding: 40px 30px; ${alignStart}">
                        
                        <div style="margin-bottom: 40px;">
                            <h3 style="font-size: 14px; font-weight: 800; text-transform: uppercase; color: ${bg}; margin-bottom: 15px; border-bottom: 2px solid ${accent}; padding-bottom: 5px;">${t('resume.details')}</h3>
                            <div style="font-size: 13px; color: #495057; line-height: 2;">
                                ${data.email ? `<div>${data.email}</div>` : ''}
                                ${data.phone ? `<div>${data.phone}</div>` : ''}
                                ${data.address ? `<div>${data.address}</div>` : ''}
                            </div>
                        </div>

                        ${data.education && data.education.length > 0 ? `
                             <div style="margin-bottom: 40px;">
                                <h3 style="font-size: 14px; font-weight: 800; text-transform: uppercase; color: ${bg}; margin-bottom: 15px; border-bottom: 2px solid ${accent}; padding-bottom: 5px;">${t('resume.education')}</h3>
                                ${data.education.map(edu => `
                                    <div style="margin-bottom: 15px;">
                                        <div style="font-weight: 700; font-size: 13px;">${edu.school}</div>
                                        <div style="font-size: 13px;">${edu.degree}</div>
                                        <div style="font-size: 12px; color: #868e96;">${edu.date}</div>
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}

                         ${data.skills && data.skills.length > 0 ? `
                             <div>
                                <h3 style="font-size: 14px; font-weight: 800; text-transform: uppercase; color: ${bg}; margin-bottom: 15px; border-bottom: 2px solid ${accent}; padding-bottom: 5px;">${t('resume.skills')}</h3>
                                <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                                    ${data.skills.map(s => `
                                        <span style="background: white; padding: 5px 10px; border-radius: 4px; font-size: 12px; font-weight: 600; color: ${bg}; border: 1px solid #dee2e6;">${s}</span>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>

                    <!-- Right Column (Profile & Experience) -->
                    <div style="flex: 1; padding: 40px; ${alignStart}">
                         ${data.summary ? `
                            <section style="margin-bottom: 40px;">
                                <h2 style="font-size: 20px; font-weight: 800; color: ${bg}; margin-bottom: 15px;">${t('resume.profile')}</h2>
                                <p style="font-size: 14px; color: #495057; line-height: 1.7;">${data.summary}</p>
                            </section>
                         ` : ''}

                          ${data.experience && data.experience.length > 0 ? `
                            <section>
                                <h2 style="font-size: 20px; font-weight: 800; color: ${bg}; margin-bottom: 25px;">${t('resume.experience')}</h2>
                                ${data.experience.map(renderExp).join('')}
                            </section>
                         ` : ''}
                    </div>

                </div>
            </div>
         `;
    },

    /**
     * 4. Corporate Formal
     * Serious, traditional, trusted by big firms.
     */
    executive: (data) => {
        const isRtl = document.documentElement.dir === 'rtl';
        const t = window.i18n.t.bind(window.i18n);
        const alignStart = isRtl ? 'text-align: right;' : 'text-align: left;';

        const borderColor = '#102a43'; // Navy

        const renderExp = (job) => `
            <div style="margin-bottom: 20px;">
                <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 15px; color: #000; margin-bottom: 2px;">
                    <span>${job.role}</span>
                    <span>${job.date}</span>
                </div>
                <div style="font-size: 14px; font-style: italic; color: #333; margin-bottom: 5px;">${job.company}</div>
                <ul style="margin: 0; padding-${isRtl ? 'right' : 'left'}: 16px; font-size: 13px; line-height: 1.5; color: #444;">
                    <li>${job.desc}</li>
                </ul>
            </div>
        `;

        return `
             <div style="font-family: ${getFont("'Open Sans', sans-serif")}; background: #fff; padding: 50px; color: #243b53; height: 100%;">
                
                <header style="border-bottom: 4px solid ${borderColor}; padding-bottom: 25px; margin-bottom: 30px; ${alignStart}">
                    <h1 style="font-size: 34px; font-weight: 700; text-transform: uppercase; color: ${borderColor}; margin: 0 0 5px 0;">${data.fullName || t('resume.name')}</h1>
                    <p style="font-size: 16px; color: #486581; font-weight: 600; margin: 0 0 15px 0;">${data.jobTitle || t('resume.jobTitle')}</p>
                    
                    <div style="font-size: 13px; color: #333; display: flex; gap: 20px; ${isRtl ? 'flex-direction: row-reverse;' : ''}">
                         ${data.email ? `<strong>${data.email}</strong>` : ''}
                         ${data.phone ? `<span>|</span><strong>${data.phone}</strong>` : ''}
                         ${data.address ? `<span>|</span><strong>${data.address}</strong>` : ''}
                    </div>
                </header>

                <div style="columns: 2; column-gap: 40px; margin-bottom: 30px;">
                     ${data.summary ? `
                        <div style="break-inside: avoid; margin-bottom: 20px; ${alignStart}">
                             <h3 style="font-size: 14px; font-weight: 800; text-transform: uppercase; border-bottom: 1px solid #ccc; padding-bottom: 5px; margin-bottom: 10px; color: ${borderColor};">${t('resume.profile')}</h3>
                             <p style="font-size: 13px; text-align: justify; line-height: 1.6;">${data.summary}</p>
                        </div>
                     ` : ''}
                     
                     ${data.skills && data.skills.length > 0 ? `
                        <div style="break-inside: avoid; margin-bottom: 20px; ${alignStart}">
                             <h3 style="font-size: 14px; font-weight: 800; text-transform: uppercase; border-bottom: 1px solid #ccc; padding-bottom: 5px; margin-bottom: 10px; color: ${borderColor};">${t('resume.skills')}</h3>
                             <div style="font-size: 13px; line-height: 1.6;">${data.skills.join(' • ')}</div>
                        </div>
                     ` : ''}

                      ${data.education && data.education.length > 0 ? `
                        <div style="break-inside: avoid; margin-bottom: 20px; ${alignStart}">
                             <h3 style="font-size: 14px; font-weight: 800; text-transform: uppercase; border-bottom: 1px solid #ccc; padding-bottom: 5px; margin-bottom: 10px; color: ${borderColor};">${t('resume.education')}</h3>
                             ${data.education.map(edu => `
                                <div style="margin-bottom: 8px;">
                                    <div style="font-weight: 700; font-size: 13px;">${edu.school}</div>
                                    <div style="font-size: 13px;">${edu.degree} (${edu.date})</div>
                                </div>
                             `).join('')}
                        </div>
                     ` : ''}
                </div>

                ${data.experience && data.experience.length > 0 ? `
                    <section style="${alignStart}">
                        <h3 style="font-size: 14px; font-weight: 800; text-transform: uppercase; border-bottom: 1px solid #ccc; padding-bottom: 5px; margin-bottom: 20px; color: ${borderColor};">${t('resume.experience')}</h3>
                        ${data.experience.map(renderExp).join('')}
                    </section>
                ` : ''}

             </div>
        `;
    },

    /**
     * 5. Elegant Premium
     * Gentle Serif fonts, gold accents, luxurious feel.
     */
    technical: (data) => {
        const isRtl = document.documentElement.dir === 'rtl';
        const t = window.i18n.t.bind(window.i18n);
        const alignStart = isRtl ? 'text-align: right;' : 'text-align: left;';

        const accent = '#D4AF37'; // Gold
        const text = '#2C2C2C';

        const renderExp = (job) => `
            <div style="margin-bottom: 25px;">
                <h3 style="font-size: 16px; font-weight: 700; color: ${text}; margin: 0 0 2px 0;">${job.role}</h3>
                <div style="display: flex; justify-content: space-between; font-size: 13px; font-style: italic; color: #555; margin-bottom: 8px; border-bottom: 1px solid #eee; padding-bottom: 4px;">
                     <span>${job.company}</span>
                     <span>${job.date}</span>
                </div>
                <p style="font-size: 14px; color: #444; line-height: 1.7;">${job.desc}</p>
            </div>
         `;

        return `
             <div style="font-family: ${getFont("'Playfair Display', serif")}; background: #fffcf5; padding: 60px; color: ${text}; height: 100%;">
                 
                 <header style="text-align: center; margin-bottom: 50px;">
                     <h1 style="font-size: 42px; margin: 0; font-weight: 700; letter-spacing: 0.5px;">${data.fullName || t('resume.name')}</h1>
                     <div style="width: 60px; height: 3px; background: ${accent}; margin: 15px auto;"></div>
                     <p style="font-family: 'Lato', sans-serif; font-size: 14px; text-transform: uppercase; letter-spacing: 3px; color: #555;">${data.jobTitle || t('resume.jobTitle')}</p>
                     
                     <div style="margin-top: 20px; font-family: 'Lato', sans-serif; font-size: 12px; color: #666;">
                        ${data.email ? `<span style="margin: 0 10px;">${data.email}</span>` : ''}
                        ${data.phone ? `<span style="margin: 0 10px;">${data.phone}</span>` : ''}
                     </div>
                 </header>

                 <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 40px; font-family: 'Lato', sans-serif; ${isRtl ? 'direction: rtl;' : ''}">
                    
                    <!-- Main Col -->
                    <div style="${alignStart}">
                         ${data.summary ? `
                             <section style="margin-bottom: 40px;">
                                 <h2 style="font-family: 'Playfair Display', serif; font-size: 18px; color: ${text}; border-bottom: 1px solid ${accent}; display: inline-block; padding-bottom: 5px; margin-bottom: 20px; font-style: italic;">${t('resume.profile')}</h2>
                                 <p style="font-size: 14px; line-height: 1.8; color: #444;">${data.summary}</p>
                             </section>
                         ` : ''}

                         ${data.experience && data.experience.length > 0 ? `
                             <section>
                                 <h2 style="font-family: 'Playfair Display', serif; font-size: 18px; color: ${text}; border-bottom: 1px solid ${accent}; display: inline-block; padding-bottom: 5px; margin-bottom: 20px; font-style: italic;">${t('resume.experience')}</h2>
                                 ${data.experience.map(renderExp).join('')}
                             </section>
                         ` : ''}
                    </div>

                    <!-- Side Col -->
                    <div style="${alignStart}">
                         ${data.education && data.education.length > 0 ? `
                             <section style="margin-bottom: 40px;">
                                 <h2 style="font-family: 'Playfair Display', serif; font-size: 18px; color: ${text}; border-bottom: 1px solid ${accent}; display: inline-block; padding-bottom: 5px; margin-bottom: 20px; font-style: italic;">${t('resume.education')}</h2>
                                 ${data.education.map(edu => `
                                     <div style="margin-bottom: 20px;">
                                        <div style="font-weight: 700; font-size: 14px;">${edu.school}</div>
                                        <div style="font-size: 13px; margin: 4px 0;">${edu.degree}</div>
                                        <div style="font-size: 12px; color: #888;">${edu.date}</div>
                                     </div>
                                 `).join('')}
                             </section>
                         ` : ''}

                         ${data.skills && data.skills.length > 0 ? `
                             <section>
                                 <h2 style="font-family: 'Playfair Display', serif; font-size: 18px; color: ${text}; border-bottom: 1px solid ${accent}; display: inline-block; padding-bottom: 5px; margin-bottom: 20px; font-style: italic;">${t('resume.skills')}</h2>
                                 <ul style="list-style: none; padding: 0; margin: 0;">
                                     ${data.skills.map(s => `
                                         <li style="margin-bottom: 8px; font-size: 13px; border-${isRtl ? 'right' : 'left'}: 2px solid ${accent}; padding-${isRtl ? 'right' : 'left'}: 10px;">${s}</li>
                                     `).join('')}
                                 </ul>
                             </section>
                         ` : ''}
                    </div>

                 </div>
             </div>
         `;
    }
};

window.templates = templates;
