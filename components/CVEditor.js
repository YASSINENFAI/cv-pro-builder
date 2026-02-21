import { useState, useEffect } from 'react';

export default function CVEditor({ initialData, onSave, onNavigateHome }) {
    const [cvData, setCvData] = useState(initialData || {
        title: 'Untitled CV',
        template: 'modern',
        lang: 'ar',
        resume: {
            fullName: '',
            jobTitle: '',
            email: '',
            phone: '',
            summary: '',
            photo: null,
            experience: [],
            education: [],
            skills: []
        }
    });

    const [currentStep, setCurrentStep] = useState(1);
    const totalSteps = 4;

    // Synchronize preview whenever data changes
    useEffect(() => {
        if (typeof window !== 'undefined') {
            // Update legacy state to keep sync with templates
            if (window.store) {
                window.store.state.resume = cvData.resume;
                window.store.state.template = cvData.template;
                window.store.state.title = cvData.title;
            }
            if (window.app?.renderPreview) {
                window.app.renderPreview(cvData);
            }
            if (window.lucide) {
                window.lucide.createIcons();
            }
        }
    }, [cvData, currentStep]);

    const handleSave = async () => {
        if (typeof window !== 'undefined' && window.authManager) {
            await window.authManager.saveCV(cvData.id || 'new', cvData);
            alert('Saved to cloud!');
        }
    };

    const updateResume = (field, value) => {
        setCvData(prev => ({
            ...prev,
            resume: {
                ...prev.resume,
                [field]: value
            }
        }));
    };

    const updateItem = (type, index, field, value) => {
        setCvData(prev => {
            const newList = [...prev.resume[type]];
            newList[index] = { ...newList[index], [field]: value };
            return {
                ...prev,
                resume: { ...prev.resume, [type]: newList }
            };
        });
    };

    const addItem = (type) => {
        const newItem = type === 'experience'
            ? { role: '', company: '', date: '', desc: '' }
            : { school: '', degree: '', date: '' };

        setCvData(prev => ({
            ...prev,
            resume: {
                ...prev.resume,
                [type]: [...prev.resume[type], newItem]
            }
        }));
    };

    const removeItem = (type, index) => {
        setCvData(prev => {
            const newList = [...prev.resume[type]];
            newList.splice(index, 1);
            return {
                ...prev,
                resume: { ...prev.resume, [type]: newList }
            };
        });
    };

    const renderPersonalInfo = () => (
        <div className="form-section animate-fade-in">
            <h3 className="form-section-title">Personal Information</h3>
            <div className="form-row">
                <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-input" value={cvData.resume.fullName}
                        onChange={(e) => updateResume('fullName', e.target.value)} />
                </div>
                <div className="form-group">
                    <label className="form-label">Job Title</label>
                    <input type="text" className="form-input" value={cvData.resume.jobTitle}
                        onChange={(e) => updateResume('jobTitle', e.target.value)} />
                </div>
            </div>
            <div className="form-row">
                <div className="form-group">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-input" value={cvData.resume.email}
                        onChange={(e) => updateResume('email', e.target.value)} />
                </div>
                <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input type="tel" className="form-input" value={cvData.resume.phone}
                        onChange={(e) => updateResume('phone', e.target.value)} />
                </div>
            </div>
            <div className="form-group">
                <label className="form-label">Professional Summary</label>
                <textarea className="form-input" rows="4" value={cvData.resume.summary}
                    onChange={(e) => updateResume('summary', e.target.value)} />
            </div>
        </div>
    );

    const renderExperience = () => (
        <div className="form-section animate-fade-in">
            <h3 className="form-section-title">Work Experience</h3>
            {cvData.resume.experience.map((job, index) => (
                <div key={index} className="repeater-item">
                    <div className="repeater-header">
                        <span>{job.role || 'New Item'}</span>
                        <button className="btn-icon" onClick={() => removeItem('experience', index)}><i data-lucide="trash-2"></i></button>
                    </div>
                    <div className="form-row">
                        <input type="text" className="form-input" placeholder="Role" value={job.role} onChange={(e) => updateItem('experience', index, 'role', e.target.value)} />
                        <input type="text" className="form-input" placeholder="Company" value={job.company} onChange={(e) => updateItem('experience', index, 'company', e.target.value)} />
                    </div>
                    <textarea className="form-input" placeholder="Description" value={job.desc} onChange={(e) => updateItem('experience', index, 'desc', e.target.value)} />
                </div>
            ))}
            <button className="btn btn-outline btn-full" onClick={() => addItem('experience')}>+ Add Experience</button>
        </div>
    );

    const renderEducation = () => (
        <div className="form-section animate-fade-in">
            <h3 className="form-section-title">Education</h3>
            {cvData.resume.education.map((edu, index) => (
                <div key={index} className="repeater-item">
                    <div className="repeater-header">
                        <span>{edu.school || 'University'}</span>
                        <button className="btn-icon" onClick={() => removeItem('education', index)}><i data-lucide="trash-2"></i></button>
                    </div>
                    <input type="text" className="form-input" placeholder="School" value={edu.school} onChange={(e) => updateItem('education', index, 'school', e.target.value)} />
                    <input type="text" className="form-input" placeholder="Degree" value={edu.degree} onChange={(e) => updateItem('education', index, 'degree', e.target.value)} />
                </div>
            ))}
            <button className="btn btn-outline btn-full" onClick={() => addItem('education')}>+ Add Education</button>
        </div>
    );

    const renderSkills = () => (
        <div className="form-section animate-fade-in">
            <h3 className="form-section-title">Skills</h3>
            <textarea className="form-input" rows="5" placeholder="List your skills, separated by commas..."
                value={cvData.resume.skills.join(', ')}
                onChange={(e) => updateResume('skills', e.target.value.split(',').map(s => s.trim()))} />
        </div>
    );

    return (
        <div className="builder-layout">
            <aside className="editor-sidebar">
                <div className="editor-header">
                    <div className="cv-title-edit">
                        <input type="text" className="cv-title-input" value={cvData.title}
                            onChange={(e) => setCvData({ ...cvData, title: e.target.value })} />
                        <i data-lucide="edit-2" className="edit-icon"></i>
                    </div>
                    <div className="step-indicator">
                        Step {currentStep}/{totalSteps}
                    </div>
                </div>

                <div className="editor-forms">
                    {currentStep === 1 && renderPersonalInfo()}
                    {currentStep === 2 && renderExperience()}
                    {currentStep === 3 && renderEducation()}
                    {currentStep === 4 && renderSkills()}
                </div>

                <div className="editor-footer">
                    <button className="btn btn-outline" disabled={currentStep === 1} onClick={() => setCurrentStep(prev => prev - 1)}>Back</button>
                    {currentStep < totalSteps ? (
                        <button className="btn btn-primary" onClick={() => setCurrentStep(prev => prev + 1)}>Next</button>
                    ) : (
                        <button className="btn btn-primary" onClick={() => onNavigateHome()}>Finish</button>
                    )}
                </div>
            </aside>

            <main className="preview-area">
                <div className="preview-toolbar">
                    <select value={cvData.template} onChange={(e) => setCvData({ ...cvData, template: e.target.value })}>
                        <option value="modern">Modern Professional</option>
                        <option value="minimal">Minimalist Clean</option>
                        <option value="creative">Creative Designer</option>
                        <option value="executive">Corporate Formal</option>
                        <option value="technical">Elegant Premium</option>
                    </select>
                    <button className="btn btn-success" onClick={() => window.app?.pdf?.download()}>
                        Download PDF
                    </button>
                </div>
                <div className="resume-paper" id="resume-preview">
                    {/* The vanilla JS renderer will populate this via useEffect */}
                </div>
            </main>
        </div>
    );
}
