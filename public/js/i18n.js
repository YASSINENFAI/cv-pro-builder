const translations = {
    en: {
        nav: {
            home: "Home",
            create: "Create CV",
            signIn: "Sign In",
            lang: "العربية",
            theme: "Theme",
            colorBlue: "Blue",
            colorEmerald: "Emerald",
            colorPurple: "Purple",
            colorRose: "Rose"
        },
        auth: {
            benefit: "Sign in to save to cloud & access anywhere"
        },
        tips: {
            fullName: "Enter your full legal name as it appears on official documents.",
            jobTitle: "Use a professional title that matches the job you're applying for.",
            email: "Use a professional email address, avoid nicknames.",
            phone: "Include country code for international applications.",
            photo: "Use a professional headshot with a neutral background.",
            summary: "Write 2-3 sentences highlighting your key achievements and career goals.",
            experience: "Start with your most recent job. Use action verbs like 'Led', 'Developed', 'Achieved'.",
            education: "List your highest degree first. Include relevant certifications.",
            skills: "Include both technical and soft skills. Match keywords from job descriptions."
        },
        hero: {
            title: "Build a Professional CV in Minutes",
            subtitle: "Fast, Easy, and Free. Create a resume that gets you hired.",
            cta: "Start Now - It's Free"
        },
        steps: {
            personal: "Personal Details",
            experience: "Experience",
            education: "Education",
            skills: "Skills",
            finish: "Finish"
        },
        resume: {
            name: "YOUR NAME",
            jobTitle: "Job Title",
            profile: "Professional Profile",
            experience: "Experience",
            education: "Education",
            skills: "Skills",
            contact: "Contact",
            present: "Present",
            mock: {
                role: "Senior Developer",
                company: "Tech Company Inc.",
                desc: "Led frontend development team. Improved site performance."
            }
        },
        form: {
            fullName: "Full Name",
            jobTitle: "Job Title",
            email: "Email",
            phone: "Phone Number",
            photo: "Profile Photo",
            summary: "Professional Summary",
            addExperience: "Add Experience",
            addEducation: "Add Education",
            generateAI: "✨ Improve with AI",
            photoUploaded: "Photo Uploaded",
            school: "University / School",
            degree: "Degree / Certificate",
            date: "Date (e.g. 2020 - 2024)",
            skillsPlaceholder: "JavaScript, Python, Design...",
            skillsLabel: "Comma separated list"
        },
        features: {
            fast: { title: "Fast & Easy", desc: "Fill in the blanks and get a professional resume instantly." },
            ats: { title: "ATS Friendly", desc: "Designs optimized for Applicant Tracking Systems.", tooltip: "What is ATS?" },
            pdf: { title: "Free PDF", desc: "Download high-quality PDF. No hidden fees." }
        },
        builder: {
            details: "CV Details",
            saved: "Auto-saved",
            savedLocal: "Saved locally",
            step: "Step",
            back: "Back",
            next: "Next",
            finish: "Finish",
            download: "Download PDF",
            share: "Share",
            template: "Template:",
            templates: {
                modern: "Modern Professional",
                minimal: "Minimalist Clean",
                creative: "Creative Designer",
                executive: "Corporate Formal",
                technical: "Elegant Premium"
            }
        },
        dashboard: {
            title: "My CVs",
            subtitle: "Manage your resumes",
            createNew: "Create New CV",
            edit: "Edit",
            duplicate: "Duplicate",
            download: "Download",
            delete: "Delete",
            confirmDelete: "Are you sure?",
            confirmDeleteDesc: "The resume \"<strong>{name}</strong>\" will be permanently deleted.",
            confirmDeleteWarning: "⚠️ This action cannot be undone!",
            cancel: "Cancel",
            yesDelete: "Yes, Delete",
            deleteSuccess: "Resume deleted successfully! 🗑️",
            noCV: "No CVs yet",
            createFirst: "Create your first resume now",
            welcomeTitle: "Welcome to CV Pro!",
            welcomeDesc: "Create your first professional resume in minutes. It's free!",
            onboardFast: "Fast & Easy",
            onboardAI: "AI-Powered",
            onboardPDF: "Free PDF",
            backupInfo: "Save a backup copy of your resume to your computer",
            import: "Import File",
            exportAll: "Export All",
            export: "Export JSON",
            exportSuccess: "File exported successfully! ✅",
            importSuccess: "Resume imported successfully!",
            importError: "Invalid file!",
            importReadError: "Error reading file!",
            noCVExport: "No CVs to export",
            multiExportSuccess: "{count} Resumes exported successfully!",
            multiImportSuccess: "{count} Resumes imported successfully!",
            importedSuffix: " (Imported)"
        },
        share: {
            needName: "Please enter your name first",
            copied: "Copied to clipboard!",
            error: "Could not copy"
        },
        howItWorks: {
            title: "How to design your CV?",
            step1: { title: "Choose Template", desc: "A variety of professional templates for all fields." },
            step2: { title: "Enter Data", desc: "Fill in the fields easily. We handle the formatting automatically." },
            step3: { title: "Download File", desc: "Instant export to high-quality PDF ready to send." }
        },
        ai: {
            title: "AI Suggestion",
            loading: "Thinking...",
            close: "Close",
            replace: "Apply",
            error: "An error occurred. Please try again.",
            minWords: "Type at least 3 words first",
            replaced: "Suggestion applied! ✨"
        }
    },
    ar: {
        nav: {
            home: "الرئيسية",
            create: "ابدأ التصميم",
            dashboard: "ملفاتي",
            signIn: "تسجيل الدخول",
            lang: "English",
            theme: "اللون",
            colorBlue: "أزرق",
            colorEmerald: "أخضر",
            colorPurple: "بنفسجي",
            colorRose: "وردي"
        },
        auth: {
            benefit: "سجّل لتحفظ سيرتك على السحابة"
        },
        tips: {
            fullName: "أدخل اسمك الكامل كما يظهر في الوثائق الرسمية.",
            jobTitle: "استخدم مسمى وظيفي احترافي يتناسب مع الوظيفة المستهدفة.",
            email: "استخدم بريد إلكتروني رسمي، تجنب الألقاب غير الرسمية.",
            phone: "أضف مفتاح الدولة للتقديم على وظائف دولية.",
            photo: "استخدم صورة شخصية احترافية بخلفية محايدة.",
            summary: "اكتب 2-3 جمل تبرز أهم إنجازاتك وأهدافك المهنية.",
            experience: "ابدأ بأحدث وظيفة. استخدم أفعال قوية مثل 'قُدت'، 'طورت'، 'حققت'.",
            education: "ضع أعلى شهادة أولاً. أضف الشهادات المهنية ذات الصلة.",
            skills: "أضف المهارات التقنية والشخصية. طابق الكلمات المفتاحية من إعلانات الوظائف."
        },
        hero: {
            title: "اصنع سيرة ذاتية احترافية تفتح لك أبواب المستقبل",
            subtitle: "صمم سيرة ذاتية بمواصفات عالمية في دقائق معدودة. قوالب، نصوص جاهزة، وتنسيق تلقائي يضمن لك التميز أمام مسؤولي التوظيف.",
            cta: "أنشئ سيرتك الذاتية مجاناً"
        },
        steps: {
            personal: "البيانات الشخصية",
            experience: "الخبرات العملية",
            education: "المؤهلات العلمية",
            skills: "المهارات واللغات",
            finish: "مراجعة وتصدير"
        },
        resume: {
            name: "الاسم هنا",
            jobTitle: "المسمى الوظيفي",
            profile: "الملف التعريفي",
            experience: "الخبرة المهنية",
            education: "التعليم والمؤهلات",
            skills: "المهارات التقنية والشخصية",
            contact: "معلومات التواصل",
            details: "تواصل معي",
            present: "حتى الآن",
            mock: {
                role: "مدير مشاريع",
                company: "شركة الحلول التقنية",
                desc: "قيادة فرق العمل لتحقيق أهداف المشروع ضمن الجدول الزمني والميزانية المحددة. تطوير استراتيجيات العمل وتحسين الأداء العام."
            }
        },
        form: {
            fullName: "الاسم الثلاثي",
            jobTitle: "المسمى الوظيفي الحالي",
            email: "البريد الإلكتروني الرسمي",
            phone: "رقم الهاتف (مع مفتاح الدولة)",
            photo: "الصورة الشخصية",
            summary: "نبذة مهنية مختصرة",
            address: "العنوان (المدينة، الدولة)",
            addExperience: "+ إضافة خبرة عمل جديدة",
            addEducation: "+ إضافة مؤهل علمي جديد",
            generateAI: "✨ صيغة احترافية (AI)",
            photoUploaded: "تم رفع الصورة بنجاح",
            school: "الجامعة / المدرسة",
            degree: "الدرجة العلمية / الشهادة",
            date: "التاريخ (مثلاً 2020 - 2024)",
            skillsPlaceholder: "جاوا سكريبت، بايثون، تصميم...",
            skillsLabel: "قائمة مهارات (مفصولة بفاصلة)"
        },
        features: {
            fast: { title: "سهولة وسرعة فائقة", desc: "واجهة سهلة الاستخدام تتيح لك بناء سيرتك الذاتية خطوة بخطوة دون تعقيد." },
            ats: { title: "مقبولة لدى الشركات", desc: "تصاميم مدروسة لتجتاز أنظمة الفرز الآلي (ATS) وتصل ليد مسؤول التوظيف.", tooltip: "ما هو ATS؟" },
            pdf: { title: "تحميل PDF عالي الجودة", desc: "احصل على ملف PDF جاهز للطباعة والنشر فور انتهائك من التصميم." }
        },
        builder: {
            details: "بيانات السيرة الذاتية",
            saved: "تم الحفظ تلقائياً",
            savedLocal: "حفظ محلي مؤقت",
            step: "الخطوة",
            back: "رجوع",
            next: "التالي: القسم القادم",
            finish: "إنهاء وتصدير",
            download: "تحميل الملف (PDF)",
            share: "مشاركة",
            template: "القالب:",
            templates: {
                modern: "النمط الاحترافي الحديث",
                minimal: "النمط البسيط (Minimal)",
                creative: "النمط الإبداعي للمصممين",
                executive: "النمط الرسمي للشركات",
                technical: "النمط الفاخر (Premium)"
            }
        },
        dashboard: {
            title: "مكتبة السير الذاتية",
            subtitle: "قم بإدارة وتعديل جميع نسخ سيرتك الذاتية من مكان واحد",
            createNew: "تصميم سيرة ذاتية جديدة",
            edit: "تعديل المحتوى",
            duplicate: "إنشاء نسخة مطابقة",
            download: "تحميل PDF",
            delete: "حذف نهائي",
            confirmDelete: "هل أنت متأكد؟",
            confirmDeleteDesc: "سيتم حذف السيرة الذاتية \"<strong>{name}</strong>\" نهائياً.",
            confirmDeleteWarning: "⚠️ لا يمكن التراجع عن هذا الإجراء!",
            cancel: "إلغاء",
            yesDelete: "نعم، احذف",
            deleteSuccess: "تم حذف السيرة الذاتية بنجاح! 🗑️",
            noCV: "لا توجد سير ذاتية محفوظة",
            welcomeTitle: "مرحباً بك في CV Pro!",
            welcomeDesc: "أنشئ سيرة ذاتية احترافية في دقائق. مجاناً!",
            onboardFast: "سريع وسهل",
            onboardAI: "مدعوم بالذكاء الاصطناعي",
            onboardPDF: "PDF مجاني",
            createFirst: "ابدأ رحلتك المهنية بإنشاء سيرتك الذاتية الأولى الآن",
            backupInfo: "احفظ نسخة احتياطية من سيرتك الذاتية على جهازك",
            import: "استيراد ملف",
            exportAll: "تصدير الكل",
            export: "تصدير JSON",
            exportSuccess: "تم تصدير الملف بنجاح! ✅",
            importSuccess: "تم استيراد السيرة الذاتية بنجاح!",
            importError: "ملف غير صالح!",
            importReadError: "خطأ في قراءة الملف!",
            noCVExport: "لا توجد سير ذاتية للتصدير",
            multiExportSuccess: "تم تصدير {count} سيرة ذاتية بنجاح!",
            multiImportSuccess: "تم استيراد {count} سيرة ذاتية بنجاح!",
            importedSuffix: " (مستورد)"
        },
        share: {
            needName: "الرجاء إدخال اسمك أولاً",
            copied: "تم النسخ إلى الحافظة!",
            error: "تعذر النسخ"
        },
        howItWorks: {
            title: "كيف تصمم سيرتك الذاتية؟",
            step1: { title: "اختر القالب", desc: "مجموعة متنوعة من القوالب الاحترافية تناسب جميع المجالات." },
            step2: { title: "أدخل بياناتك", desc: "املأ الخانات بسهولة. نحن نهتم بالتنسيق تلقائياً." },
            step3: { title: "حمل الملف", desc: "تصدير فوري بجودة عالية PDF جاهز للإرسال." }
        },
        ai: {
            title: "اقتراح الذكاء الاصطناعي",
            loading: "جارٍ التفكير...",
            close: "إغلاق",
            replace: "تطبيق",
            error: "حدث خطأ. حاول مرة أخرى.",
            minWords: "اكتب 3 كلمات على الأقل",
            replaced: "تم تطبيق الاقتراح! ✨"
        }
    }
};

class I18n {
    constructor() {
        const browserLang = navigator.language || navigator.userLanguage || 'en';
        this.lang = browserLang.startsWith('ar') ? 'ar' : 'en';
    }

    setLanguage(lang) {
        this.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
        this.updateDOM();
    }

    t(key, params = {}) {
        const keys = key.split('.');
        let value = translations[this.lang];
        for (const k of keys) {
            value = value?.[k];
        }

        let result = value || key;

        // Replace {param} with values from params object
        Object.keys(params).forEach(p => {
            result = result.replace(`{${p}}`, params[p]);
        });

        return result;
    }

    updateDOM() {
        // Text content
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            el.textContent = this.t(key);
        });

        // Placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.dataset.i18nPlaceholder;
            el.placeholder = this.t(key);
        });

        // Tooltips / Titles
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.dataset.i18nTitle;
            el.title = this.t(key);
        });
    }
}

window.i18n = new I18n();
